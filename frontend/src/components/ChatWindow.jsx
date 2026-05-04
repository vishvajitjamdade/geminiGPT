import { useEffect, useRef } from "react";
import { fetchMessages } from "../services/api";
import InputBox from "./InputBox";
import "../styles/ChatWindow.css";
import ReactMarkdown from "react-markdown";

function ChatWindow({ messages, setMessages, currentThread, setCurrentThread }) {
    const bottomRef = useRef(null);

    useEffect(() => {
        if (!currentThread) {
            setMessages([]);
            return;
        }

        loadMessages();
    }, [currentThread]);

    const loadMessages = async () => {
        const data = await fetchMessages(currentThread);
        if (Array.isArray(data)) {
            setMessages(data);
        } else {
            setMessages([]);
        }
    };

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    return (
        <div className="chatWindow">
            <div className="chatContainer">
                {Array.isArray(messages) && messages.length > 0 ? (
                    messages.map((msg, i) => (
                        <div key={i} className={`messageRow ${msg.role}`}>
                            <div className="messageBox">
                                <ReactMarkdown>{msg.content}</ReactMarkdown>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="empty">Start a conversation...</p>
                )}
                <div ref={bottomRef}></div>
            </div>

            <InputBox
                currentThread={currentThread}
                setMessages={setMessages}
                setCurrentThread={setCurrentThread}
            />
        </div>
    );
}

export default ChatWindow;