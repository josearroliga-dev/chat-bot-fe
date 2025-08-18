import { useState, useEffect, useCallback } from "react";
import MessageList from "../message-list/MessageList";
import MessageInput from "../message-input/MessageInput";
import { sendMessageToAPI, getGreetingMessage } from "../../service/chat-api";

import type { Message, MessageStored } from "../../types/Chat";

import styles from "./ChatContainer.module.css";

const ChatContainer = () => {
  const [messages, setMessages] = useState<MessageStored[]>([]);
  const [defaultQuestion, setDefaultQuestion] = useState("");

  useEffect(() => {
    getGreetingMessage()
        .then(({ response }) => {
          setMessages([{ sender: "bot", text: response }]);
        })
        .catch((error) => {
          console.error("Failed to fetch greeting message:", error);
        });
  }, []);

  const handleResponse = useCallback((response: Message[]) => {
    const botMessages: MessageStored[] = response.map(msg => ({
      sender: "bot",
      text: msg.text,
      isRelatedQuestion: msg.isRelatedQuestion
    }));
    setMessages(prev => [...prev, ...botMessages]);
  }, []);

  const handleSend = useCallback(async (text: string) => {
    setMessages(prev => [...prev, { sender: "user", text }]);
    try {
      const response: Message[] = await sendMessageToAPI(text);
      handleResponse(response);
    } catch (error) {
      console.error("Failed to send message:", error);
      setMessages(prev => [
        ...prev,
        { sender: "bot", text: "Sorry, something went wrong." },
      ]);
    }
  }, [handleResponse]);

  return (
    <div className={styles.chatContainer} role="main">
      <div className={styles.header} role="heading">Chatbot</div>
      <MessageList messages={messages} setDefaultQuestion={setDefaultQuestion} />
      <MessageInput onSend={handleSend} defaultValue={defaultQuestion} />
    </div>
  );
};

export default ChatContainer;