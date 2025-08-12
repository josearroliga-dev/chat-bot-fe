import { useEffect, useState } from "react";
import { getAllQuestions } from "../service/chat-api";
import styles from "./QuestionsList.module.css";

const QuestionsList = () => {
  const [questions, setQuestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const fetchQuestions = async () => {
      const result = await getAllQuestions();
      setQuestions(result);
    };
    fetchQuestions();
  }, []);

  return (
    <div className={styles.dropdownContainer}>
      <div className={styles.dropdownHeader}>
        <h3 className={styles.header}>I can help with the following questions</h3>
      <button 
        className={styles.dropdownToggle}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "Show Less" : "Show More"}
      </button>
      </div>

      {isOpen && (
        <ul className={styles.dropdownList}>
          {questions.map((question, idx) => (
            <li key={idx}>{question}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default QuestionsList;