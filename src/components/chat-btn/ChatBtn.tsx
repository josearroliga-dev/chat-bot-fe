import styles from "./ChatBtn.module.css";

const ChatBtn = ({ onClick }) => {
  return (
    <button className={`${styles.chatBtn}`} onClick={onClick}>
      Start Chat
    </button>
  );
};

export default ChatBtn;
