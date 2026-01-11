const fs = require('fs');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Manually parse .env.local
const envPath = path.join(process.cwd(), '.env.local');
let API_KEY = process.env.GEMINI_API_KEY;

if (fs.existsSync(envPath)) {
    const envConfig = fs.readFileSync(envPath, 'utf-8');
    const match = envConfig.match(/GEMINI_API_KEY=(.*)/);
    if (match && match[1]) {
        API_KEY = match[1].trim().replace(/^["']|["']$/g, ''); // Remove quotes
    }
}

const DATASET_PATH = path.join(process.cwd(), 'src/data/amc_embedding_based_dataset.json');
const OUTPUT_PATH = path.join(process.cwd(), 'src/data/embeddings_cache.json');

if (!API_KEY) {
    console.error("Error: GEMINI_API_KEY is not defined in .env.local or environment");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: "text-embedding-004" });

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function getEmbedding(text) {
    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            const result = await model.embedContent(text);
            return result.embedding.values;
        } catch (e) {
            if (attempt === 3) {
                console.error(`\n[Fatal] Embedding failed for: "${text.substring(0, 30)}..." after 3 attempts. Error: ${e.message}`);
                return null;
            }
            // Exponential backoff: 2s, 4s, 8s
            const waitTime = 2000 * Math.pow(2, attempt - 1);
            console.warn(`\n[Warn] Rate limit hit? Retrying in ${waitTime / 1000}s (Attempt ${attempt}/3)...`);
            await delay(waitTime);
        }
    }
    return null;
}

const STATIC_PATH = path.join(process.cwd(), 'src/data/static_knowledge.json');

async function main() {
    console.log("Reading datasets...");

    if (!fs.existsSync(DATASET_PATH)) {
        console.error(`Main dataset not found at ${DATASET_PATH}`);
        process.exit(1);
    }

    let dataset = [];

    // Load Main Dataset
    try {
        const rawData = fs.readFileSync(DATASET_PATH, 'utf-8');
        const mainData = JSON.parse(rawData);
        console.log(`Loaded ${mainData.length} items from main dataset.`);
        dataset = [...mainData];
    } catch (e) {
        console.error("Failed to parse main dataset JSON", e);
        process.exit(1);
    }

    // Load Static Knowledge
    if (fs.existsSync(STATIC_PATH)) {
        try {
            const rawStatic = fs.readFileSync(STATIC_PATH, 'utf-8');
            const staticData = JSON.parse(rawStatic);
            console.log(`Loaded ${staticData.length} items from static knowledge.`);
            dataset = [...dataset, ...staticData];
        } catch (e) {
            console.warn("Failed to parse static knowledge JSON", e);
        }
    } else {
        console.warn("Static knowledge file not found, skipping.");
    }

    console.log(`Found ${dataset.length} items. Generating embeddings...`);

    const cache = [];
    const BATCH_SIZE = 5;

    for (let i = 0; i < dataset.length; i += BATCH_SIZE) {
        const batch = dataset.slice(i, i + BATCH_SIZE);
        const promises = batch.map(async (item) => {
            const content = `Question: ${item.question || ""} Answer: ${item.answer || ""} Domain: ${item.domain || ""}`;
            const vector = await getEmbedding(content);
            if (vector) {
                return { text: content, vector, ...item };
            }
            return null;
        });

        try {
            const results = await Promise.all(promises);
            results.forEach(r => {
                if (r) cache.push(r);
            });
            process.stdout.write(`\rProcessed ${Math.min(i + BATCH_SIZE, dataset.length)}/${dataset.length}`);
        } catch (err) {
            console.error("\nBatch failed:", err);
        }

        await new Promise(resolve => setTimeout(resolve, 500));
    }

    console.log("\nWriting cache to file...");
    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(cache, null, 2));
    console.log(`Success! Saved ${cache.length} embeddings to ${OUTPUT_PATH}`);
}

main();
