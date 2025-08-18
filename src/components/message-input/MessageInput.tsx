import { useState, useEffect } from "react";

import styles from "./MessageInput.module.css";

interface MessageInputProps {
  onSend: (text: string) => void;
  defaultValue: string; 
};

const MessageInput = ({ onSend, defaultValue = "" }: MessageInputProps) => {
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  useEffect(() => {
    if (defaultValue) {
      setText(defaultValue);
    }
  }, [defaultValue]);

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        className={styles.input}
        placeholder="Type your message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" disabled={!text.trim()} className={styles.sendBtn}>Send</button>
    </form>
  );
}

export default MessageInput;
