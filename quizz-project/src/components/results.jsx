function Result({ score, total, onRestart }) {
  return (
    <div>
      <h1>Your Score: {score} / {total}</h1>
      <button onClick={onRestart}>Restart</button>
    </div>
  );
}

export default Result;