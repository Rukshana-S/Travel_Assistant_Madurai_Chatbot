import express from "express";
import cors from "cors";
import fs from "fs";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// Load dataset
const data = JSON.parse(fs.readFileSync("./madurai_full_dataset.json"));

// CHAT API
app.post("/chat", async (req, res) => {
  const userMsg = req.body.message;

  const response = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      {
        role: "system",
        content: `
You are a Madurai travel assistant.
Use this dataset:
${JSON.stringify(data)}

Always reply using markdown formatting:
- Use **bold** for place/food/hotel names
- Use bullet points for lists
- Use headings like ## for sections if needed
- Keep answers short and structured
`
      },
      {
        role: "user",
        content: userMsg
      }
    ]
  });

  res.json({
    reply: response.choices[0].message.content
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));