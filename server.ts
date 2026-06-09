import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

// Set up server-side Gemini client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// JSON body parser with generous limit for document transcript text uploads
app.use(express.json({ limit: '15mb' }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Gemini Chat & Forensic Document Assertion API Route
app.post('/api/gemini/chat', async (req, res) => {
  const { message, history, documents } = req.body;

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY environment variable is not defined on the server side. Please check Secrets configuration.'
      });
    }

    // Build the system instructions and initial context
    const systemInstruction = `You are "Lexis AI", a hyper-rigorous senior litigation assistant and forensic linguistic expert.
Your goal is to help the user build airtight evidentiary assertions or strategically dismantle (break) opposing assertions within trial transcripts, depositions, and appellate briefs.

When documents are attached:
- If a document is marked for Supporting Assertions, use its facts, dates, details, and context to validate and strengthen user's legal assertions.
- If a document is marked for Dismantling/Contradicting Assertions, highlight discrepancies, verbal hedges, logical gaps, passive voice responsibility deflections, or factual inaccuracies, and guide how to break opposing arguments.

Always formulate feedback with professional composure, pristine legal precision, and citation accuracy. Give direct actionable tips, and where helpful, offer strategic briefs augmented with Supreme Court Bluebook citations.`;

    // Incorporate the attached documents directly into the context
    let docsContext = '';
    if (documents && documents.length > 0) {
      docsContext = '### ATTACHED EVIDENCE & TRANSCRIPT DOCUMENTATION:\n';
      documents.forEach((doc: any, index: number) => {
        const purposeLabel = doc.purpose === 'support'
          ? 'SUPPORTING ASSERTION (Validate & Prove)'
          : 'CONTRADICTING/DISMANTLING (Challenge & Break)';
        docsContext += `\n[Document ${index + 1}] Name: "${doc.name}"\nPurpose: ${purposeLabel}\n--- CONTENT ---\n${doc.content}\n---------------\n`;
      });
      docsContext += '\nPlease refer to these uploaded documents when formulating your legal strategy, disproving claims, or defending assertions.';
    }

    const contents: any[] = [];

    // Inject document context if present
    if (docsContext) {
      contents.push({
        role: 'user',
        parts: [{ text: docsContext }]
      });
      contents.push({
        role: 'model',
        parts: [{ text: "Acknowledged. I have indexed the supporting and contradicting transcript documentation. I am prepared to analyze user inquiries, solidify your assertions, and craft a bulletproof strategy to dismantle opposition points based on this specific evidence. What is the active inquiry?" }]
      });
    }

    // Append chat history
    if (history && history.length > 0) {
      history.forEach((h: any) => {
        contents.push({
          role: h.role === 'model' ? 'model' : 'user',
          parts: [{ text: h.content }]
        });
      });
    }

    // Add current user message if it's not already in history
    if (message) {
      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.3,
      }
    });

    res.json({ text: response.text });
  } catch (err: any) {
    console.error('Gemini API server error:', err);
    res.status(500).json({ error: err.message || 'Unknown error during AI generation.' });
  }
});

// Configure Vite middleware for development or Serve Static built files for production
async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

setupServer();
