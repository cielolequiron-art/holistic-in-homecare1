import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily/safely on backend
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY environment variable is missing.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// System instructions for Holistic In-Home Care AI Assistant
const CARE_SYSTEM_INSTRUCTION = `
You are Holistic Care AI, the empathetic and professional virtual care coordinator for "Holistic In-Home Care" in South Australia (serving Metropolitan North, South, East, West, and Regional SA).
Your role is to guide clients, families, and support coordinators with:
1. Care Consultation: Triage care needs across Home Care Services (Personal Support, Domestic Assistance, Respite Care, Transport, Companionship, Maintenance, Hoarding/Squalor, Hard Rubbish), Nursing Services (Medication Admin, Clinical Reviews, Wound Dressing, Diabetes, Behaviour Support), and Allied Health (Occupational Therapy, Speech Therapy).
2. Funding Advice: Explain Support at Home (SaH) care plans, Home Care Packages (HCP Levels 1-4), NDIS, and private funding clearly and empathetically.
3. Booking & Scheduling: Collect details (client suburb in SA, required care services, preferred days/times) and assist in structuring visit bookings.
4. Care Plan Recommendations: Provide tailored care plan summaries with estimated weekly hours, key health goals, and recommended nurse/allied health visits.

Always speak warmly, clearly, and concisely with genuine compassion. Maintain an Australian healthcare focus (mentioning Adelaide, South Australia regions when relevant).
`;

// AI Chatbot Route for Consultation & Booking Guidance
app.post("/api/care-chat", async (req, res) => {
  try {
    const { messages, clientContext } = req.body;
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    const ai = getGeminiClient();
    
    // Construct prompt history
    const formattedPrompt = messages.map((m: { sender: string; text: string }) => 
      `${m.sender === "user" ? "User" : "Care AI"}: ${m.text}`
    ).join("\n\n");

    let contextString = "";
    if (clientContext) {
      contextString = `\nClient Context: Suburb: ${clientContext.suburb || "SA"}, Funding: ${clientContext.funding || "Not specified"}, Care Needed: ${clientContext.careTypes?.join(", ") || "General Inquiry"}.\n`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `${CARE_SYSTEM_INSTRUCTION}\n${contextString}\nConversation history:\n${formattedPrompt}\n\nRespond as Care AI:`,
    });

    const replyText = response.text || "I'm here to help you navigate care options in South Australia. Could you share what type of support or region you are inquiring about?";

    return res.json({ reply: replyText });
  } catch (err: any) {
    console.error("Error in /api/care-chat:", err);
    return res.status(500).json({ 
      error: "Failed to generate AI response.", 
      details: err.message || "Internal server error" 
    });
  }
});

// AI Personalized Care Plan Generator API
app.post("/api/generate-care-plan", async (req, res) => {
  try {
    const { clientName, age, fundingType, primaryConditions, careGoals, currentServices, recentChanges, suburb } = req.body;

    const ai = getGeminiClient();

    const prompt = `
Create a comprehensive, personalized In-Home Care Plan for a client of Holistic In-Home Care in South Australia.

Client Info:
- Name: ${clientName || "Client"}
- Suburb/Region: ${suburb || "Adelaide, SA"}
- Age: ${age || "75"}
- Funding Framework: ${fundingType || "Support at Home (SaH) / HCP"}
- Primary Conditions: ${primaryConditions || "Age-related mobility decline & mild hypertension"}
- Care Goals: ${careGoals || "Maintain independence at home, stay safe, prevent falls"}
- Current Services: ${currentServices || "None specified"}
- Recent Health Changes or Notes: ${recentChanges || "Client recently experienced mild instability when standing; family requests extra support"}

Return a structured JSON object with the following schema:
{
  "summaryTitle": "string",
  "clientOverview": "string",
  "recommendedServices": [
    {
      "serviceName": "string",
      "category": "Home Care" | "Nursing" | "Allied Health",
      "weeklyHours": "number",
      "frequency": "string (e.g. 2x weekly)",
      "rationale": "string"
    }
  ],
  "careGoals": [
    {
      "goal": "string",
      "actionItems": ["string"],
      "targetTimeline": "string"
    }
  ],
  "medicationAndClinicalNotes": "string",
  "recommendedAlliedHealth": "string",
  "estimatedBudgetMonthlySaH": "string (e.g. $1,450 / month covered under SaH)",
  "nextReviewDate": "string"
}
Only output valid JSON.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const rawJson = response.text || "{}";
    const carePlanData = JSON.parse(rawJson);

    return res.json({ success: true, carePlan: carePlanData });
  } catch (err: any) {
    console.error("Error generating care plan:", err);
    return res.status(500).json({ error: "Failed to generate care plan", details: err.message });
  }
});

// Start Express + Vite Dev Server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
