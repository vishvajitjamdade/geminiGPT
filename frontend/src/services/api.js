const BASE_URL = import.meta.env.VITE_API_URL;

// ✅ Fetch all threads
export const fetchThreads = async () => {
    try {
        const res = await fetch(`${BASE_URL}/thread`);

        if (!res.ok) throw new Error("Failed to fetch threads");

        return await res.json();
    } catch (err) {
        console.error("fetchThreads error:", err);
        return [];
    }
};

// ✅ Fetch messages of a thread
export const fetchMessages = async (threadId) => {
    try {
        if (!threadId) return [];

        const res = await fetch(`${BASE_URL}/thread/${threadId}`);

        if (!res.ok) return [];

        const data = await res.json();

        // 🔥 Ensure array always
        return Array.isArray(data) ? data : [];
    } catch (err) {
        console.error("fetchMessages error:", err);
        return [];
    }
};

// ✅ Send message
export const sendMessage = async (threadId, message) => {
    try {
        const res = await fetch(`${BASE_URL}/chat`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ threadId, message })
        });

        const data = await res.json();

        // ❗ Handle API error properly
        if (!res.ok) {
            throw new Error(data.error || "API Error");
        }

        return data;

    } catch (err) {
        console.error("sendMessage error:", err);
        throw err;
    }
};

// ✅ Delete thread
export const deleteThread = async (threadId) => {
    try {
        await fetch(`${BASE_URL}/thread/${threadId}`, {
            method: "DELETE"
        });
    } catch (err) {
        console.error("deleteThread error:", err);
    }
};