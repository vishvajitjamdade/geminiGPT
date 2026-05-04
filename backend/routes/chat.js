import express from "express";
import Thread from "../models/Thread.js";
import getgenAIAPIResponse from "../utils/genai.js";


const router = express.Router();

//test
router.post("/test", async (req, res) => {
    try {
        const thread = new Thread({
            threadId: "xyz",
            title: "Testing New Thread"
        });
        const response = await thread.save();
        res.send(response);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: "Failed to save in DB" });
    }
});

//get all threads
router.get("/thread", async (req, res) => {
    try {
        const threads = await Thread.find({}).sort({ updatedAt: -1 });
        //descending order of updatedAt... most recent data on top
        res.json(threads);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: "failed to fetch threads" });
    }
});

router.get("/thread/:threadId", async (req, res) => {
    const { threadId } = req.params;

    try {
        const thread = await Thread.findOne({ threadId });

        if (!thread) {
            return res.json([]); // ALWAYS RETURN ARRAY
        }

        res.json(thread.messages);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: "failed to fetch chats" });
    }
});

router.delete("/thread/:threadId", async (req, res) => {
    const { threadId } = req.params;
    try {
        const deletedThread = await Thread.findOneAndDelete({ threadId });

        if (!deletedThread) {
            res.status(404).json({ error: "Thread not found" });
        }

        res.status(200).json({ success: "Thread deleted successfully" });
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: "failed to delete thread" });
    }
});

router.post("/chat", async (req, res) => {
    const { threadId, message } = req.body;

    if (!threadId || !message) {
        return res.status(400).json({ error: "missing required details" });
    }

    try {
        // ✅ STEP 1: Add user message + create thread if not exists (atomic)
        await Thread.findOneAndUpdate(
            { threadId },
            {
                $setOnInsert: {
                    threadId,
                    title: message,
                    createdAt: new Date()
                },
                $push: {
                    messages: { role: "user", content: message }
                },
                $set: {
                    updatedAt: new Date()
                }
            },
            { upsert: true }
        );

        // ✅ STEP 2: Get AI response
        const assistantReply = await getgenAIAPIResponse(message);

        // ✅ STEP 3: Add AI response
        await Thread.findOneAndUpdate(
            { threadId },
            {
                $push: {
                    messages: { role: "model", content: assistantReply }
                }
            }
        );

        // ✅ STEP 4: Send response
        res.json({ reply: assistantReply });

    } catch (err) {
        console.log(err);

        res.status(500).json({
            reply: "Server error"
        });
    }
});

export default router;