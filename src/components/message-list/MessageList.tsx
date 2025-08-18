import { useEffect, useRef } from "react";
import styles from "./MessageList.module.css";

import type { MessageStored } from "../../types/Chat";

interface MessageListProps {
  messages: MessageStored[];
  setDefaultQuestion: (text: string) => void;
}

const MessageList = ({ messages, setDefaultQuestion }: MessageListProps) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTimeout(() => {
      if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, 0);
  }, [messages]);

  return (
    <div className={styles.messages} role="list">
      {messages.map((msg: MessageStored, idx: number) => (
        <div
          key={idx}
          role="listitem"
          className={msg.sender === "user" ? styles.userMsg : styles.botMsg}
          onClick={msg.isRelatedQuestion ? () => setDefaultQuestion(msg.text) : undefined}
        >
          {msg.text}
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;