import { useEffect, useState } from "react";
import { getAllQuestions } from "../service/chat-api";
import styles from "./QuestionsList.module.css";



const QuestionsList = () => {
  const [questions, setQuestions] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const result = await getAllQuestions();
        if (Array.isArray(result)) {
          setQuestions(result);
        } else {
          throw new Error(result || "Unknown error");
        }
      } catch (error) {
        console.error("Error fetching questions:", error);
      }
    };
    fetchQuestions();
  }, []);

  return (
    <div className={styles.dropdownContainer}>
      <div className={styles.dropdownHeader}>
        <h3>I can help with the following questions</h3>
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