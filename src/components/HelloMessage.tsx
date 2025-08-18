
import styles from "./HelloMessage.module.css"

const HelloMessage = () => (
  <div className={styles.HelloMessage}>
    <h2>Hello 👋</h2>
    <p>Welcome, press "Start Chat" button to get help with your domestic cats questions.</p>
  </div>
);

export default HelloMessage;
