export async function chatWithAI(prompt, context = "") {
  try {
    const response = await fetch("http://127.0.0.1:8000/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: prompt }),
    });

    const data = await response.json();
    return data.answer;
  } catch (error) {
    console.error("API Error:", error);
    return "Sorry, I couldn't reach the server.";
  }
}

// Kept for compatibility with App.jsx import
export const MOCK_CONTEXTS = {};
