import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import OpenAI from "openai";
import bodyParser from "body-parser";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: 'https://openrouter.ai/api/v1', 
  defaultHeaders: {
    'HTTP-Referer': 'http://localhost:3000', 
    'X-Title': 'html-css-chatbot',
  },
});

async function generateCode(prompt) {
  const response = await openai.chat.completions.create(
    {
      model: "mistralai/devstral-2512:free", 
      messages: [
        {
          role: "system",
          content: `
            You are an expert UI generator.
            ALWAYS return a **complete HTML file** with:
            - <html>, <head>, <style>, <body>
            - CSS embedded inside <style>        
            - No explanation text
            -NEVER use markdown.
            -NEVER use backticks.
            -NEVER wrap in \`\`\`.
            - Only valid HTML5 markup
            
          `
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.5
    }
  );

  let html = response.choices[0].message.content;

  // 🔥 CLEAN THE OUTPUT (remove any markdown fences)
  html = html
    .replace(/```html/gi, "")
    .replace(/```/g, "")
    .trim();

  return html;
}

app.post('/generatecode', async(req,res) =>
{
    try{
        const { prompt } = req.body;

        if(!prompt){
            return res.status(400).json({ error: 'Prompt is required' });
        }

        const code = await generateCode(prompt);
        res.json({ code });

        console.log('Generated code for prompt:', prompt);
        console.log('Generated HTML:', code);

    }catch(error){
        console.error('Error generating code:', error);
        res.status(500).json({ error: 'Failed to generate code' });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

