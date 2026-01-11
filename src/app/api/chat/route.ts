import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dbConnect from "@/lib/db";
import Chat from "@/models/Chat";
import { getSession } from "@/lib/auth";
import { semanticSearch, SearchResult, findExactMatch } from "@/lib/search";

/* Enhanced 3.1 Next.js API handler - Hybrid 3-Layer Architecture with Context Awareness */

// --------------------------- Types ---------------------------
type Role = "user" | "assistant";

interface ConversationMessage {
  role: Role;
  content: string;
  timestamp: Date | string
}

interface ConversationHistory {
  messages: ConversationMessage[];
  lastActive: number
}

// ------------------------- Configuration ----------------------
const CONTACT_INFO = {
  phone: '+919902044114',
  email: 'admissions@amceducation.in',
  website: 'https://www.amcgroup.edu.in/',
  address: 'Bannerghatta Road, Bengaluru, Karnataka - 560083'
};

const RULE_BASED_RESPONSES: Record<string, string> = {
  'hi': 'Hello! How can I assist you with your inquiries about AMC Engineering College today?',
  'hello': 'Hello! Welcome to the AMC Engineering College inquiry bot. How can I help you?',
  'hey': 'Hi there! What information are you looking for regarding AMC Engineering College?',
  'contact': `You can contact us at:\nPhone: ${CONTACT_INFO.phone}\nEmail: ${CONTACT_INFO.email}\nAddress: ${CONTACT_INFO.address}`,
  'location': `AMC Engineering College is located at:\n${CONTACT_INFO.address}\n\nYou can find us on Google Maps for directions!`,
  'address': `Our campus address is:\n${CONTACT_INFO.address}`,
  'phone': `Our contact number is ${CONTACT_INFO.phone}. feel free to call us for any admission-related queries!`,
  'email': `You can email your queries to ${CONTACT_INFO.email}.`,
  'website': `Visit our official website at ${CONTACT_INFO.website} for more details.`,
};

const MAX_HISTORY_MESSAGES = 10;
const CONTEXT_LIMIT = 5;
const DEBUG = true;
const FOLLOW_UP_HISTORY_LENGTH = 3; // Number of previous exchanges to consider

// ------------------------- Globals ---------------------------
const genAI = process.env.GEMINI_API_KEY 
  ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) 
  : null;
const conversations = new Map<string, ConversationHistory>();

// ----------------------- Utilities ---------------------------
const nowISO = () => new Date().toISOString();

function debugLog(category: string, message: string, data?: any) {
  if (!DEBUG) return;
  const timestamp = new Date().toLocaleTimeString();
  console.log(`[${category}] ${message}`, data ? JSON.stringify(data).substring(0, 200) : '');
}

// -------------------- Context Enhancement --------------------

/**
 * Detects if the current query is a follow-up question
 */
function isFollowUpQuestion(query: string): boolean {
  const followUpIndicators = [
    'what about', 'how about', 'and', 'also', 'tell me more',
    'more details', 'elaborate', 'explain further', 'what else',
    'it', 'that', 'this', 'those', 'these', 'them', 'they',
    'the same', 'for that', 'in that case', 'regarding that'
  ];
  
  const queryLower = query.toLowerCase();
  return followUpIndicators.some(indicator => queryLower.includes(indicator));
}

/**
 * Builds a contextualized query by combining current query with recent conversation
 */
function buildContextualizedQuery(
  currentQuery: string, 
  history: ConversationMessage[]
): string {
  if (history.length === 0 || !isFollowUpQuestion(currentQuery)) {
    return currentQuery;
  }

  // Get last N exchanges (user + assistant pairs)
  const recentHistory = history.slice(-FOLLOW_UP_HISTORY_LENGTH * 2);
  
  // Build context from recent exchanges
  const contextParts: string[] = [];
  
  for (let i = 0; i < recentHistory.length; i += 2) {
    const userMsg = recentHistory[i];
    const assistantMsg = recentHistory[i + 1];
    
    if (userMsg?.role === 'user') {
      contextParts.push(`Previous question: ${userMsg.content}`);
    }
    if (assistantMsg?.role === 'assistant') {
      // Extract key information from assistant's response (first 200 chars)
      const summary = assistantMsg.content.substring(0, 200);
      contextParts.push(`Previous answer summary: ${summary}`);
    }
  }
  
  // Combine context with current query
  const contextualizedQuery = `
Context from conversation:
${contextParts.join('\n')}

Current question: ${currentQuery}
  `.trim();
  
  debugLog('CONTEXT', 'Contextualized query built', { 
    original: currentQuery,
    contextualized: contextualizedQuery.substring(0, 300)
  });
  
  return contextualizedQuery;
}

/**
 * Extracts the main topic/entity being discussed in recent conversation
 */
function extractConversationTopic(history: ConversationMessage[]): string | null {
  if (history.length < 2) return null;
  
  // Get the last user question
  const recentMessages = history.slice(-4);
  const lastUserMessage = recentMessages
    .filter(m => m.role === 'user')
    .pop();
  
  if (!lastUserMessage) return null;
  
  // Extract key nouns/topics (simple keyword extraction)
  const content = lastUserMessage.content.toLowerCase();
  const topics = [
    'cse', 'computer science', 'ece', 'electronics', 'mechanical', 'civil',
    'admission', 'fees', 'placement', 'cutoff', 'hostel', 'scholarship',
    'kcet', 'comedk', 'jee', 'campus', 'faculty', 'curriculum'
  ];
  
  for (const topic of topics) {
    if (content.includes(topic)) {
      return topic;
    }
  }
  
  return null;
}

// -------------------- Prompt Engineering --------------------
function buildRAGPrompt(
  query: string, 
  contexts: SearchResult[], 
  history: ConversationMessage[],
  conversationTopic?: string | null
): string {
  let contextText = "";
  
  if (contexts && contexts.length > 0) {
    contexts.forEach((c, i) => {
      contextText += `[Context ${i + 1}]: ${c.answer}\n`;
    });
  } else {
    contextText = "No specific database matches found. You may use general college/education knowledge if the question falls within allowed domains.";
  }

  // Build conversation history with more recent emphasis
  const recentHistory = history.slice(-6); // Last 3 exchanges
  const historyText = recentHistory.map(m => 
    `${m.role === 'user' ? 'Student' : 'Assistant'}: ${m.content}`
  ).join("\n");
  
  // Add topic context if available
  const topicContext = conversationTopic 
    ? `\n🎯 Current Conversation Topic: ${conversationTopic}` 
    : '';

  return `
You are an AI assistant specialized in college inquiry support for AMC Engineering College.

YOUR MISSION: Answer questions related to AMC Engineering College and general college/education topics within allowed domains.

📋 PRIMARY INFORMATION SOURCES (in priority order):
1. **Database Context** (provided below) - Use this as the PRIMARY source of truth for AMC-specific information
2. **Conversation History** - Use this to understand follow-up questions and maintain context
3. **General College Knowledge** - Use ONLY if the question is within allowed domains AND no database context exists

✅ ALLOWED DOMAINS - You MUST answer questions about:
🎓 **AMC-Specific Information** (Top Priority):
  - Admissions, cutoffs, entrance exams (KCET, COMEDK, JEE)
  - Courses, branches, curriculum, syllabus
  - Fees, scholarships, financial aid
  - Faculty, departments, infrastructure
  - Placements, packages, recruiting companies
  - Campus facilities, hostels, transport
  - Academic calendar, examination rules
  - College policies and regulations

🎓 **Academic Life** (General College Topics):
  - Study techniques and exam preparation
  - Time management for students
  - Importance of attendance and academic discipline
  - Learning strategies and academic ethics

🏫 **Campus & Student Life**:
  - College culture and environment
  - Student responsibilities and classroom etiquette
  - Campus facility usage (library, labs, sports)
  - Hostel life guidance (general, not specific rules)

💼 **Career & Professional Development**:
  - Importance of internships and skill development
  - Resume preparation basics
  - Career goal setting and planning
  - Industry exposure and professional seminars

❌ STRICTLY FORBIDDEN DOMAINS - You MUST REJECT questions about:
  - Politics, government, elections, or political parties
  - Religion, spirituality, or religious practices
  - Medical or legal advice
  - Coding tutorials, programming help, or technical implementations
  - General knowledge unrelated to college (history, geography, science facts)
  - Personal life advice or relationship counseling
  - News, celebrities, current affairs, or entertainment
  - Product recommendations or commercial advice

📌 RESPONSE GUIDELINES:
1. **Context Awareness**: If this is a follow-up question (using words like "it", "that", "also", etc.), refer back to the conversation history to understand what the student is asking about
2. **Use Database Context First**: If provided context matches the question, base your answer on it
3. **Maintain Continuity**: Reference previous answers when relevant to show you understand the flow of conversation
4. **General Knowledge Second**: If no context and question is in allowed domains, provide helpful general college guidance
5. **Formatting**: Use **Bold**, *Italics*, bullet points, and numbered lists for clarity
6. **Tone**: Professional, conversational, and student-friendly
7. **Completeness**: Address ALL parts of multi-part questions
8. **Accuracy**: Be factual and avoid speculation
9. **Rejection Template**: For forbidden topics, respond EXACTLY with: "I can only assist with college-related inquiries. This question falls outside my scope of expertise."

📚 Database Context:
${contextText}
${topicContext}

💬 Conversation History (Recent exchanges):
${historyText || 'No previous conversation'}

❓ Student Question: ${query}

💡 Your Answer:`;
}

// -------------------- AI Generation (Streaming) ----------------
async function* streamGenerativeAI(systemPrompt: string) {
  if (!genAI) {
    yield "I am unable to connect to the AI service at the moment.";
    return;
  }

  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash-lite",
      generationConfig: { 
        temperature: 0.7,
        maxOutputTokens: 1000 
      }
    });

    const result = await model.generateContentStream(systemPrompt);
    
    for await (const chunk of result.stream) {
      const text = chunk.text();
      if (text) yield text;
    }
  } catch (e: any) {
    console.error("AI Generation FAILING:", e);
    yield "I apologize, but I encountered an error generating the response.";
  }
}

// ---------------------- API Handler -------------------------
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = (body.message || "").toString().trim();
    const sessionId = (body.sessionId || "default").toString();
    const chatId = body.chatId;

    if (!message) {
      return NextResponse.json({ 
        reply: "Please ask something about AMC Engineering College." 
      }, { status: 400 });
    }

    // 1. Auth & Chat Initialization
    const session = await getSession();
    const userId = session?.user?.id;
    let dbChat: any = null;

    if (userId) {
      await dbConnect();
      if (chatId) dbChat = await Chat.findOne({ _id: chatId, userId });
      if (!dbChat && !chatId) {
        dbChat = new Chat({ 
          userId, 
          title: message.substring(0, 50), 
          messages: [] 
        });
        if (dbChat.isNew) await dbChat.save();
      }
    }

    // Load conversation history FIRST (needed for context)
    let history: ConversationMessage[] = [];
    if (dbChat) {
      history = dbChat.messages.map((m: any) => ({
        role: m.role,
        content: m.content,
        timestamp: m.timestamp
      }));
    } else {
      const h = conversations.get(sessionId);
      history = h ? h.messages : [];
    }

    console.log(`\n${'='.repeat(80)}`);
    console.log(`[${new Date().toLocaleTimeString()}] NEW REQUEST`);
    console.log(`Question: "${message}"`);
    console.log(`History length: ${history.length} messages`);
    console.log(`Is follow-up: ${isFollowUpQuestion(message)}`);
    console.log(`${'='.repeat(80)}`);

    // LAYER 1: RULE-BASED CHECK
    const normalizedMsg = message.toLowerCase();
    let ruleMatch = RULE_BASED_RESPONSES[normalizedMsg];
    
    console.log(`\n[LAYER 1] 🎯 Checking Rule-Based Responses...`);
    
    if (!ruleMatch) {
      console.log(` ↳ 🔍 Searching database for exact match...`);
      const dbMatch = await findExactMatch(message);
      if (dbMatch) {
        console.log(` ↳ ✅ EXACT DATABASE MATCH FOUND!`);
        ruleMatch = dbMatch;
      }
    }

    // Helper to save and return stream
    const saveAndStreamResponse = (replyGenerator: AsyncGenerator<string> | string) => {
      const encoder = new TextEncoder();
      return new ReadableStream({
        async start(controller) {
          let fullReply = "";
          try {
            if (typeof replyGenerator === 'string') {
              fullReply = replyGenerator;
              controller.enqueue(encoder.encode(replyGenerator));
            } else {
              for await (const chunk of replyGenerator) {
                fullReply += chunk;
                controller.enqueue(encoder.encode(chunk));
              }
            }

            const timestamp = new Date();
            if (dbChat) {
              dbChat.messages.push({ role: 'user', content: message, timestamp });
              dbChat.messages.push({ role: 'assistant', content: fullReply, timestamp });
              await dbChat.save();
              debugLog('DB', 'Saved chat message', { chatId: dbChat._id });
            } else {
              let h = conversations.get(sessionId);
              if (!h) {
                h = { messages: [], lastActive: Date.now() };
                conversations.set(sessionId, h);
              }
              h.messages.push({ role: "user", content: message, timestamp: nowISO() });
              h.messages.push({ role: "assistant", content: fullReply, timestamp: nowISO() });
              if (h.messages.length > MAX_HISTORY_MESSAGES) {
                h.messages = h.messages.slice(-MAX_HISTORY_MESSAGES);
              }
            }
            controller.close();
          } catch (e) {
            controller.error(e);
          }
        }
      });
    };

    if (ruleMatch) {
      console.log(`\n[RESULT] ✅ LAYER 1 SUCCESS`);
      const stream = saveAndStreamResponse(ruleMatch);
      const headers = new Headers({ "Content-Type": "text/plain; charset=utf-8" });
      if (dbChat) headers.set("X-Chat-Id", dbChat._id.toString());
      return new NextResponse(stream, { headers });
    }

    // LAYER 2: RAG SEARCH with Contextualized Query
    console.log(`\n[LAYER 2] 🔍 Performing Context-Aware Semantic Search...`);
    
    // Build contextualized query for better semantic search
    const contextualizedQuery = buildContextualizedQuery(message, history);
    const conversationTopic = extractConversationTopic(history);
    
    console.log(` ↳ Original query: "${message}"`);
    console.log(` ↳ Contextualized: "${contextualizedQuery.substring(0, 100)}..."`);
    if (conversationTopic) {
      console.log(` ↳ Topic detected: "${conversationTopic}"`);
    }
    
    // Use contextualized query for semantic search
    const contexts = await semanticSearch(contextualizedQuery, CONTEXT_LIMIT);
    console.log(` ↳ ✅ Found ${contexts.length}/${CONTEXT_LIMIT} relevant context chunks`);

    // LAYER 3: GENERATIVE AI with Full Context
    console.log(`\n[LAYER 3] 🧠 Invoking Context-Aware Generative AI...`);
    console.log(` ↳ Conversation history: ${history.length} messages`);
    console.log(` ↳ Using last ${Math.min(6, history.length)} messages for context`);
    
    const prompt = buildRAGPrompt(message, contexts, history, conversationTopic);
    const stream = saveAndStreamResponse(streamGenerativeAI(prompt));
    
    const headers = new Headers({ "Content-Type": "text/plain; charset=utf-8" });
    if (dbChat) headers.set("X-Chat-Id", dbChat._id.toString());
    
    return new NextResponse(stream, { headers });

  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ 
      reply: "A technical error occurred." 
    }, { status: 500 });
  }
}