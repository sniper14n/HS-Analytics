require("dotenv").config();

const express = require("express");
const OpenAI = require("openai");
const path = require("path");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/chat", async (req, res) => {

  try {

    const userMessage = req.body.message;

    const response =
    await client.chat.completions.create({

      model: "gpt-4.1-mini",

      messages: [
        {
          role: "system",
          content:
          "You are Sports & Health AI. Help users with sports, fitness, nutrition and health questions."
        },
        {
          role: "user",
          content: userMessage
        }
      ]

    });

    res.json({
      reply:
      response.choices[0].message.content
    });

  } catch(error){

    console.error(error);

    res.status(500).json({
      reply:
      "Server Error"
    });

  }

});

app.listen(3000, () => {

  console.log(
    "✅ Server running at http://localhost:3000"
  );

});