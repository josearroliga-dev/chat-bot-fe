import { useEffect, useRef } from "react";
import styles from "./MessageList.module.css";

const MessageList = ({ messages, setDefaultQuestion }) => {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    setTimeout(() => {
      if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, 0);
  }, [messages]);

  return (
    <div className={styles.messages} role="list">
      {messages.map((msg, idx) => (
        <div
          key={idx}
          role="listitem"
          className={msg.sender === "user" ? styles.userMsg : styles.botMsg}
          onClick={msg.isRelated ? () => setDefaultQuestion(msg.text) : undefined}
        >
          {msg.text}
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;