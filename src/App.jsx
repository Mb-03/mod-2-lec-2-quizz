import { use, useState } from "react";
import Question from "./Components/Question";
import quizQuestions from "./data/quizData";
import styles from "./Components/Question.module.css";

const App = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (selectedAnswer) => {
    if (selectedAnswer === quizQuestions[currentQuestionIndex].answer) {
      setScore((prev) => prev + 1);
    }

    if (currentQuestionIndex + 1 < quizQuestions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className={styles.questionBox}>
      <h1>Quiz game</h1>
      {showResult ? (
        <p className={styles.score}>
          Final score : {score} / {quizQuestions.length}
        </p>
      ) : (
        <Question
          handleAnswer={handleAnswer}
          question={quizQuestions[currentQuestionIndex]}
        />
      )}
    </div>
  );
};

export default App;
