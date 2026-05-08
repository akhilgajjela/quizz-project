function Quiz({ questionData, onAnswer, index, total, feedback,timeLeft }) {
    const progress = ((index + 1) / total) * 100;
  return (
    

    
    <div className="card">
        <div className="progress-container">
        <div
          className="progress-bar"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
        <p>{Math.round(progress)}%</p>
        
        <h4>Time Left: {timeLeft}s</h4>
      <h3>
        Question {index + 1} / {total}
      </h3>

      <h2>{questionData.question}</h2>

      {questionData.options.map((opt, i) => (
        <button key={i} onClick={() => onAnswer(opt)}>
          {opt}
        </button>
      ))}

      <p>{feedback}</p>
    </div>
    
  );
}

export default Quiz;