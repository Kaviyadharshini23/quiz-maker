 import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchQuizzes } from '../api';

const Home = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuizzes();
  }, []);

  const loadQuizzes = async () => {
    try {
      const data = await fetchQuizzes();
      setQuizzes(data);
    } catch (error) {
      console.error('Error loading quizzes:', error);
    } finally {
      setLoading(false);
    }
  };

  const getQuestionCount = (quiz) => {
    return quiz.questions ? quiz.questions.length : 0;
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1>Welcome to Quiz Maker</h1>
          <p>Challenge your knowledge with interactive quizzes created by experts</p>
          <div className="hero-buttons">
            <Link to="/register" className="btn btn-primary btn-lg">
              <span>🚀</span> Get Started
            </Link>
            <Link to="/quizzes" className="btn btn-outline btn-lg">
              Browse Quizzes
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <h2>Why Choose Quiz Maker?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Learn & Grow</h3>
            <p>Expand your knowledge with diverse quizzes across various topics</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <h3>Track Progress</h3>
            <p>Monitor your scores and see your improvement over time</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Instant Results</h3>
            <p>Get immediate feedback and detailed explanations</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Create Quizzes</h3>
            <p>Admins can create engaging quizzes for everyone</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="cta-section">
        <div className="cta-content">
          <h2>Ready to Test Your Knowledge?</h2>
          <p>Join thousands of users who are already learning and growing with Quiz Maker</p>
          <div className="cta-buttons">
            <Link to="/login" className="btn btn-primary btn-lg">User Login</Link>
            <Link to="/admin/login" className="btn btn-secondary btn-lg">Admin Login</Link>
          </div>
        </div>
      </div>

      {/* Quizzes Section */}
      <div className="quizzes-section">
        <h2>Available Quizzes</h2>
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading quizzes...</p>
          </div>
        ) : quizzes.length === 0 ? (
          <div className="empty-quizzes">
            <div className="empty-icon">📝</div>
            <h3>No Quizzes Available</h3>
            <p>Check back later for new quizzes!</p>
          </div>
        ) : (
          <div className="quiz-grid">
            {quizzes.map((quiz, index) => (
              <div key={quiz._id} className={`quiz-card fade-in stagger-${index + 1}`}>
                <div className="quiz-card-header">
                  <span className="quiz-badge-icon">📋</span>
                  <span className="quiz-category">Quiz</span>
                </div>
                <div className="quiz-card-body">
                  <h3>{quiz.title}</h3>
                  <p>{quiz.description || 'Test your knowledge with this quiz'}</p>
                  <div className="quiz-info">
                    <span className="quiz-info-item">
                      <span className="info-icon">❓</span>
                      {getQuestionCount(quiz)} Questions
                    </span>
                  </div>
                </div>
                <div className="quiz-card-footer">
                  <Link to={`/quiz/${quiz._id}`} className="btn btn-start">
                    Take Quiz →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;

