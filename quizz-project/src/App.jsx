import questions from "./data/questions";
import { useState, useEffect } from "react";
import Quiz from "./components/quizz";
import Result from "./components/results";
import "./App.css";

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(10);

  
  useEffect(() => {
  if (loading || showResult) return;

  const timer = setInterval(() => {
    setTimeLeft((prev) => {
      if (prev === 1) {
        handleAnswer(null);
        return 10;
      }
      return prev - 1;
    });
  }, 1000);

  return () => clearInterval(timer);
}, [currentQuestion, loading, showResult]);

  useEffect(() => {
    setTimeout(() => {
      setData(questions);
      setLoading(false);
    }, 1000);

     
  }, []);

  const restartQuiz = () => {
    setScore(0);
    setShowResult(false);
    setCurrentQuestion(0);
  };

  const handleAnswer = (selectedOption) => {
    setTimeLeft(10);
    if (selectedOption === data[currentQuestion].answer) {
      setScore((prev) => prev + 1);
      setFeedback("Correct ✅");
    } else {
      setFeedback("Wrong ❌");
    }


    setTimeout(() => {
      if (currentQuestion < data.length - 1) {
        setCurrentQuestion((prev) => prev + 1);
      } else {
        setShowResult(true);
      }
      setFeedback("");
    }, 1000);
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      {showResult ? (
        <Result
          score={score}
          total={data.length}
          onRestart={restartQuiz}
        />
      ) : (
        <Quiz
          questionData={data[currentQuestion]}
          onAnswer={handleAnswer}
          index={currentQuestion}
          total={data.length}
          feedback={feedback}
          timeLeft = {timeLeft}
        />
      )}
    </div>
  );
}

export default App;