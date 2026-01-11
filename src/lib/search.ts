import { readFile } from "fs/promises";
import { join } from "path";
import { GoogleGenerativeAI } from "@google/generative-ai";

// ------------------------- Configuration ----------------------
const EMBEDDING_MODEL = "text-embedding-004"; // Model for understanding intent

// ------------------------- Types ---------------------------
export interface DatasetItem {
    question?: string;
    answer?: string;
}

export interface ContextItem {
    item: CachedItem;
    score: number;
}

export interface CachedItem extends DatasetItem {
    vector?: number[];
    text?: string;
}

// ------------------------- Globals ---------------------------
// Note: In Next.js dev mode, globals are preserved across HMR.
declare global {
    var knowledgeBase: {
        dataset: CachedItem[] | null;
        embeddings: { text: string; vector: number[] }[] | null;
    } | undefined;
}

if (!global.knowledgeBase) {
    global.knowledgeBase = {
        dataset: null,
        embeddings: null
    };
}

const genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;
const STATIC_KNOWLEDGE: DatasetItem[] = []; // Placeholder if you have static data

// ----------------------- Utilities ---------------------------
function normalize(text = ""): string {
    return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

function debugLog(category: string, message: string, data?: any) {
    // Simple debug wrapper - can be expanded or replaced with existing logger
    if (process.env.NODE_ENV === 'development') {
        console.log(`[${category}] ${message}`, data || '');
    }
}

// --------------------- Core Logic ----------------------

async function loadDataset(): Promise<CachedItem[]> {
    if (global.knowledgeBase?.dataset) return global.knowledgeBase.dataset;

    try {
        // Try loading cached embeddings first
        const cachePath = join(process.cwd(), "src/data/embeddings_cache.json");
        try {
            const rawCache = await readFile(cachePath, "utf-8");
            const data = JSON.parse(rawCache) as CachedItem[];
            global.knowledgeBase!.dataset = data;
            return data;
        } catch (e) { /* Cache not found */ }

        // Fallback to raw dataset
        const p = join(process.cwd(), "src/data/1rrce_dataset_updated.json");
        const raw = await readFile(p, "utf-8");
        const fileData = JSON.parse(raw) as DatasetItem[];
        global.knowledgeBase!.dataset = [...STATIC_KNOWLEDGE, ...fileData];
    } catch (e) {
        console.error("Failed to load dataset file:", e);
        global.knowledgeBase!.dataset = STATIC_KNOWLEDGE;
    }
    return global.knowledgeBase!.dataset!;
}

// Calculate embedding for a single text string
async function getEmbedding(text: string): Promise<number[]> {
    if (!genAI) return [];
    try {
        const model = genAI.getGenerativeModel({ model: EMBEDDING_MODEL });
        const result = await model.embedContent(text);
        return result.embedding.values;
    } catch (e) {
        console.error("Embedding Error:", e);
        return [];
    }
}

// Initialize Knowledge Base Embeddings
async function ensureEmbeddings() {
    if (global.knowledgeBase?.embeddings) return global.knowledgeBase.embeddings;

    const data = await loadDataset();

    // Check if loaded data already has embeddings (from cache)
    const hasEmbeddings = data.some(item => item.vector && item.vector.length > 0);

    if (hasEmbeddings) {
        global.knowledgeBase!.embeddings = data
            .filter(item => item.vector && item.vector.length > 0)
            .map(item => ({
                text: item.text || `${item.question} ${item.answer}`,
                vector: item.vector!
            }));
        return global.knowledgeBase!.embeddings;
    }

    // Generate at runtime if missing
    const promises = data.map(async (item) => {
        const content = `${item.question || ""} ${item.answer || ""}`;
        const vector = await getEmbedding(content);
        if (vector.length > 0) {
            return { text: content, vector };
        }
        return null;
    });

    const results = await Promise.all(promises);
    global.knowledgeBase!.embeddings = results.filter((item): item is { text: string; vector: number[] } => item !== null);
    return global.knowledgeBase!.embeddings;
}

function cosineSimilarity(vecA: number[], vecB: number[]) {
    let dot = 0, normA = 0, normB = 0;
    for (let i = 0; i < vecA.length; i++) {
        dot += vecA[i] * vecB[i];
        normA += vecA[i] * vecA[i];
        normB += vecB[i] * vecB[i];
    }
    return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

export interface SearchResult {
    question: string;
    answer: string;
    score: number;
}

export async function semanticSearch(query: string, top = 5): Promise<SearchResult[]> {
    const data = await loadDataset();
    const vectors = await ensureEmbeddings();

    if (!vectors || vectors.length === 0) return [];

    const queryVector = await getEmbedding(query);
    if (queryVector.length === 0) return [];

    const scored = data.map((item, index) => {
        if (!vectors[index]) return { item, score: 0 };

        let score = cosineSimilarity(queryVector, vectors[index].vector);

        // Hybrid keyword boost
        if (item.question && normalize(item.question).includes(normalize(query))) {
            score += 0.3;
        }
        return { item, score };
    });

    return scored
        .sort((a, b) => b.score - a.score)
        .slice(0, top)
        .map(s => ({
            question: s.item.question || "",
            answer: s.item.answer || "",
            score: s.score
        }));
}

export async function findExactMatch(query: string): Promise<string | null> {
    const data = await loadDataset();
    const normalizedQuery = normalize(query);

    for (const item of data) {
        if (!item.question || !item.answer) continue;

        if (normalize(item.question) === normalizedQuery) {
            let ans = item.answer;

            // Remove placeholders like [PLACEHOLDER: ...] case-insensitively
            ans = ans.replace(/\[(placeholder|todo|note|verify).*?\]/gi, "").trim();

            // Filter out if the remainder is just "placeholder", "todo", or too short/empty
            if (!ans || /^(placeholder|todo|tbd)$/i.test(ans) || ans.length < 5) {
                continue; // Treat as no match found
            }

            return ans;
        }
    }

    return null;
}
