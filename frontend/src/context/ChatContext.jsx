import { createContext, useState, useEffect } from "react";
import { fetchThreads } from "../services/api";

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
    const [threads, setThreads] = useState([]);
    const [currentThread, setCurrentThread] = useState(null);

    useEffect(() => {
        loadThreads();
    }, []);

    const loadThreads = async () => {
        const data = await fetchThreads();
        setThreads(data);
    };

    return (
        <ChatContext.Provider value={{
            threads,
            setThreads,
            currentThread,
            setCurrentThread,
            loadThreads
        }}>
            {children}
        </ChatContext.Provider>
    );
};