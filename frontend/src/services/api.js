// src/services/api.js

// Matches your Java DTO
export const translateText = async (text, targetLanguage) => {
    // 1. Efficiency: Skip if empty or English (assuming source is English for now)
    if (!text || targetLanguage === 'en') return text;

    try {
        // 2. Call YOUR Java Backend
        const response = await fetch("http://localhost:8081/api/translate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                text: text,
                targetLang: targetLanguage
            }),
        });

        if (!response.ok) {
             throw new Error('Translation request failed');
        }

        const data = await response.json();
        // 3. Return the result from Java
        return data.translatedText || text;

    } catch (error) {
        console.error("Backend Connection Failed:", error);
        // Fallback to original text if Java is down
        return text;
    }
};