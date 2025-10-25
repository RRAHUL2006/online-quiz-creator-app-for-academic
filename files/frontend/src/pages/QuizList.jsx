import React, { useEffect, useState } from 'react';

function QuizList({ token, takeQuiz }) {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/quizzes', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setQuizzes(data));
  }, [token]);

  return (
    <div>
      <h2>Available Quizzes</h2>
      <ul>
        {quizzes.map(q => (
          <li key={q._id}>
            {q.title}
            <button onClick={() => takeQuiz(q._id)}>Take Quiz</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default QuizList;