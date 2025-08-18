const CHAT_API_URL = import.meta.env.VITE_CHAT_API_URL;

const fetchFromAPI = async (path, options = {}) => {
  try {
    const res = await fetch(`${CHAT_API_URL}${path}`, options);
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Network response was not ok: ${errorText}`);
    }
    return await res.json();
  } catch (error) {
    console.error("API Error:", error);
    return { response: "Error: Unable to reach server.", error: error.message };
  }
};

const sendMessageToAPI = async (message : string) => {
  return fetchFromAPI("/message", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
};

const getGreetingMessage = async () => {
  return fetchFromAPI("/greeting", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
};

const getAllQuestions = async () => {
  return fetchFromAPI("/questions", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
};
export { sendMessageToAPI, getGreetingMessage, getAllQuestions };