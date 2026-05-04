import { useEffect, useState } from "react";
import { fetchThreads, deleteThread } from "../services/api";
import "../styles/Sidebar.css";

function Sidebar({ setCurrentThread }) {
    const [threads, setThreads] = useState([]);

    const loadThreads = async () => {
        const data = await fetchThreads();
        setThreads(data);
    };

    useEffect(() => {
        loadThreads();
    }, []);

    const handleDelete = async (id) => {
        await deleteThread(id);
        loadThreads();
    };

    return (
        <div className="sidebar">
            <button onClick={() => {
                setCurrentThread(null);
            }}>
                + New Chat
            </button>

            {threads.map(thread => (
                <div key={thread.threadId} className="thread">
                    <span onClick={() => setCurrentThread(thread.threadId)}>
                        {thread.title}
                    </span>

                    <button onClick={() => handleDelete(thread.threadId)}>🗑</button>
                </div>
            ))}
        </div>
    );
}

export default Sidebar;