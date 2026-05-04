import "dotenv/config";

const getgenAIAPIResponse = async (message) => {
    console.log("API HIT");

    const userMessage = message;

    if (!userMessage) {
        throw new Error("Message is required");
    }

    try {
        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": process.env.GEMINI_API_KEY
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                { text: userMessage }
                            ]
                        }
                    ]
                })
            }
        );

        console.log("STATUS:", response.status);

        const data = await response.json();
        console.log("FULL RESPONSE:", JSON.stringify(data, null, 2));

        // Extract clean text response
        const aiText =
            data?.candidates?.[0]?.content?.parts?.[0]?.text ||
            "No response from Gemini";

        return aiText;

    } catch (error) {
        console.error("ERROR:", error);
        res.status(500).json({ error: "Something went wrong" });
    }
}

export default getgenAIAPIResponse;