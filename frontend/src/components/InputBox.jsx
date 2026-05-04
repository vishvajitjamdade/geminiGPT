import { useState } from "react";
import { sendMessage } from "../services/api";
import "../styles/InputBox.css";

function InputBox({ currentThread, setMessages, setCurrentThread }) {
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSend = async () => {
        if (!input.trim() || loading) return;

        let threadId = currentThread;

        // ✅ Create thread only once
        if (!threadId) {
            threadId = Date.now().toString();
            setCurrentThread(threadId);
        }

        const userMsg = { role: "user", content: input };
        const typingMsg = { role: "model", content: "Typing..." };

        // ✅ Add both messages in ONE update
        setMessages(prev => [...prev, userMsg, typingMsg]);

        setLoading(true);

        try {
            const res = await sendMessage(threadId, input);

            console.log("API RESPONSE:", res);

            setMessages(prev => [
                ...prev.slice(0, -1), // remove "Typing..."
                {
                    role: "model",
                    content: res?.reply || "⚠️ No response from server"
                }
            ]);

        } catch (err) {
            console.error("ERROR:", err);

            setMessages(prev => [
                ...prev.slice(0, -1),
                {
                    role: "model",
                    content: "⚠️ Error getting response"
                }
            ]);
        }

        setInput("");
        setLoading(false);
    };

    return (
        <div className="inputWrapper">
            <div className="inputBox">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Send a message..."
                    disabled={loading}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />
                <button onClick={handleSend} disabled={loading}>
                    {loading ? "..." : "Send"}
                </button>
            </div>
        </div>
    );
}

export default InputBox;