import React, { useState } from 'react';
import Login from './pages/Login';
import QuizList from './pages/QuizList';
import TakeQuiz from './pages/TakeQuiz';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [page, setPage] = useState('quizzes');
  const [quizId, setQuizId] = useState(null);

  if (!token) return <Login setToken={setToken} />;

  if (page === 'take') return <TakeQuiz token={token} quizId={quizId} goBack={() => setPage('quizzes')} />;
  return <QuizList token={token} takeQuiz={(id) => { setQuizId(id); setPage('take'); }} />;
}

export default App;