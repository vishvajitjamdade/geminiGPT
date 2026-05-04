import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js"

const app = express(); // use 5000 to avoid port conflicts

app.use(express.json());
app.use(cors());

app.use("/api",chatRoutes);

// Health check route
app.get("/", (req, res) => {
    res.send("Server is running ✅");
});

const PORT = process.env.PORT;



const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("connected with database");
    } 
    catch (err) {
        console.log("failed to connect with Database ",err);
    }
}

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${process.env.PORT}`);
    connectDB();
});

// Gemini test route
// app.post("/test", async (req, res) => {
//     console.log("API HIT");

//     const userMessage = req.body.message;

//     if (!userMessage) {
//         return res.status(400).json({ error: "Message is required" });
//     }

//     try {
//         const response = await fetch(
//             "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
//             {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                     "x-goog-api-key": process.env.GEMINI_API_KEY
//                 },
//                 body: JSON.stringify({
//                     contents: [
//                         {
//                             parts: [
//                                 { text: userMessage }
//                             ]
//                         }
//                     ]
//                 })
//             }
//         );

//         console.log("STATUS:", response.status);

//         const data = await response.json();
//         console.log("FULL RESPONSE:", JSON.stringify(data, null, 2));

//         // Extract clean text response
//         const aiText =
//             data?.candidates?.[0]?.content?.parts?.[0]?.text ||
//             "No response from Gemini";

//         res.send(aiText);

//     } catch (error) {
//         console.error("ERROR:", error);
//         res.status(500).json({ error: "Something went wrong" });
//     }
// });

// Start server
