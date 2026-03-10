import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchQuizzes } from '../api';

const QUIZ_CACHE_KEY = 'quiz_list_cache_v1';
const QUIZ_CACHE_TTL_MS = 60 * 1000;

const QuizList = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadQuizzes();
  }, []);

  const loadQuizzes = async () => {
    const cachedQuizzes = getCachedQuizzes();

    if (cachedQuizzes) {
      setQuizzes(cachedQuizzes);
      setLoading(false);
      return;
    }

    try {
      const data = await fetchQuizzes();
      setQuizzes(data);
      cacheQuizzes(data);
    } catch (err) {
      setError('Failed to load quizzes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getQuestionCount = (quiz) => {
    return quiz.questions ? quiz.questions.length : 0;
  };

  const quizCards = useMemo(() => {
    return quizzes.map((quiz) => ({
      ...quiz,
      questionCount: getQuestionCount(quiz),
      formattedDate: new Date(quiz.createdAt).toLocaleDateString()
    }));
  }, [quizzes]);

  return (
    <div className="quiz-list-page">
      <section className="quiz-list-hero">
        <div className="quiz-list-hero-copy">
          <span className="quiz-list-kicker">Quiz Library</span>
          <h1>Available Quizzes</h1>
          <p>
            Pick a challenge, sharpen your thinking, and move through curated quizzes
            with a cleaner, faster browsing experience.
          </p>
        </div>
        <div className="quiz-list-summary">
          <div className="quiz-list-summary-card">
            <span className="summary-label">Live quizzes</span>
            <strong>{loading ? '--' : quizzes.length}</strong>
          </div>
          <div className="quiz-list-summary-card accent">
            <span className="summary-label">Format</span>
            <strong>Timed practice</strong>
          </div>
        </div>
      </section>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading quiz-list-loading">
          <div className="loading-spinner"></div>
          <p>Loading quizzes...</p>
        </div>
      ) : quizzes.length === 0 ? (
        <div className="quiz-list-empty">
          <span className="quiz-list-empty-tag">Nothing published yet</span>
          <h2>No quizzes available right now.</h2>
          <p>New quizzes will appear here as soon as they are published.</p>
        </div>
      ) : (
        <section className="quiz-list-content">
          <div className="quiz-list-toolbar">
            <p>{quizzes.length} quiz{quizzes.length === 1 ? '' : 'zes'} ready to start</p>
          </div>
          <div className="quiz-list-grid">
          {quizCards.map(quiz => (
            <article key={quiz._id} className="quiz-list-card">
              <div className="quiz-list-card-top">
                <span className="quiz-list-card-type">Knowledge Check</span>
                <span className="quiz-list-card-date">{quiz.formattedDate}</span>
              </div>
              <div className="quiz-list-card-body">
                <h3>{quiz.title}</h3>
                <p>{quiz.description || 'Test your knowledge with this quiz.'}</p>
              </div>
              <div className="quiz-list-card-meta">
                <span>{quiz.questionCount} questions</span>
                <span>Single attempt flow</span>
              </div>
              <div className="quiz-list-card-footer">
                <Link to={`/quiz/${quiz._id}`} className="btn quiz-list-start-btn">
                  Start Quiz
                </Link>
              </div>
            </article>
          ))}
          </div>
        </section>
      )}

      <div className="quiz-list-footer">
        <div className="quiz-list-footer-card">
          <div>
            <span className="quiz-list-footer-label">Need a different starting point?</span>
            <h2>Return to the homepage overview.</h2>
          </div>
          <div className="quiz-list-footer-action">
            <Link to="/" className="btn quiz-list-back-btn">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const getCachedQuizzes = () => {
  try {
    const cachedValue = sessionStorage.getItem(QUIZ_CACHE_KEY);
    if (!cachedValue) {
      return null;
    }

    const parsed = JSON.parse(cachedValue);
    if (!parsed.timestamp || !Array.isArray(parsed.data)) {
      return null;
    }

    if (Date.now() - parsed.timestamp > QUIZ_CACHE_TTL_MS) {
      sessionStorage.removeItem(QUIZ_CACHE_KEY);
      return null;
    }

    return parsed.data;
  } catch {
    return null;
  }
};

const cacheQuizzes = (quizzes) => {
  try {
    sessionStorage.setItem(
      QUIZ_CACHE_KEY,
      JSON.stringify({
        timestamp: Date.now(),
        data: quizzes
      })
    );
  } catch {
    // Ignore cache write failures and keep the network result.
  }
};

export default QuizList;

