import React, { useEffect, useState } from 'react';

function TakeQuiz({ token, quizId, goBack }) {
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    fetch(`http://localhost:5000/api/quizzes/${quizId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setQuiz(data));
  }, [quizId, token]);

  if (!quiz) return <div>Loading...</div>;

  const handleChange = (qIdx, value) => {
    setAnswers({ ...answers, [qIdx]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let score = 0;
    quiz.questions.forEach((q, idx) => {
      if (q.type === 'mcq' || q.type === 'truefalse') {
        if (String(answers[idx]) === String(q.answer)) score++;
      }
    });
    alert(`Score: ${score}/${quiz.questions.length}`);
    goBack();
  };

  return (
    <div>
      <h2>{quiz.title}</h2>
      <form onSubmit={handleSubmit}>
        {quiz.questions.map((q, idx) => (
          <div key={idx}>
            <p>{q.question}</p>
            {q.type === 'mcq' &&
              q.options.map((opt, i) => (
                <label key={i}>
                  <input type="radio" name={`q${idx}`} value={opt}
                    onChange={e => handleChange(idx, opt)} />
                  {opt}
                </label>
              ))}
            {q.type === 'truefalse' && (
              <>
                <label>
                  <input type="radio" name={`q${idx}`} value="true"
                    onChange={e => handleChange(idx, 'true')} />True
                </label>
                <label>
                  <input type="radio" name={`q${idx}`} value="false"
                    onChange={e => handleChange(idx, 'false')} />False
                </label>
              </>
            )}
            {q.type === 'short' && (
              <input type="text" onChange={e => handleChange(idx, e.target.value)} />
            )}
          </div>
        ))}
        <button type="submit">Submit Quiz</button>
        <button type="button" onClick={goBack}>Back</button>
      </form>
    </div>
  );
}

export default TakeQuiz;