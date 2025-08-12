import ChatBot from './components/ChatBot'
import HelloMessage from './components/HelloMessage'
import QuestionsList from './components/QuestionsList'

import styles from './App.module.css'

function App() {
  return (
    <div className={styles.appContainer}>
      <HelloMessage />
      <ChatBot />
      <QuestionsList />
    </div>
  );
}

export default App
