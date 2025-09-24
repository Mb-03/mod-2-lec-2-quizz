import styles from "./Question.module.css";

const Question = ({ question, handleAnswer }) => {
  return (
    <div className={styles.quizContainer}>
      <h2>{question.question}</h2>
      {question.options.map((option) => (
        <button onClick={() => handleAnswer(option)} className={styles.option}>
          {option}
        </button>
      ))}
    </div>
  );
};

export default Question;
