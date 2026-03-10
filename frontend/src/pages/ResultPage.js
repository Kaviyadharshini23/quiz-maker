import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getResults } from '../api';

const ResultPage = () => {
  const navigate = useNavigate();
  const [recentResult, setRecentResult] = useState(null);
  const [allResults, setAllResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    // Get recent result from localStorage
    const storedResult = localStorage.getItem('quizResult');
    if (storedResult) {
      setRecentResult(JSON.parse(storedResult));
    }
    
    loadResults();
  }, []);

  const loadResults = async () => {
    try {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        const user = JSON.parse(userStr);
        const results = await getResults(user._id);
        setAllResults(results);
      }
    } catch (err) {
      console.error('Failed to load results:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRetake = () => {
    localStorage.removeItem('quizResult');
    navigate('/quizzes');
  };

  if (loading) {
    return <div className="loading-page"><p>Loading results...</p></div>;
  }

  return (
    <div className="result-page">
      {recentResult && !showAll && (
        <div className="recent-result">
          <h1>Quiz Completed!</h1>
          <h2>{recentResult.quizTitle}</h2>
          
          <div className="score-card">
            <div className="score-circle">
              <span className="score-percentage">{recentResult.percentage}%</span>
            </div>
            <div className="score-details">
              <p className="score-text">
                You scored <strong>{recentResult.score}</strong> out of <strong>{recentResult.totalQuestions}</strong>
              </p>
              <p className="score-message">
                {recentResult.percentage >= 80 ? 'Excellent!' : 
                 recentResult.percentage >= 60 ? 'Good job!' : 
                 'Keep practicing!'}
              </p>
            </div>
          </div>

          <div className="result-actions">
            <button onClick={handleRetake} className="btn btn-primary">
              Take Another Quiz
            </button>
            {allResults.length > 0 && (
              <button onClick={() => setShowAll(true)} className="btn btn-outline">
                View All Results
              </button>
            )}
          </div>
        </div>
      )}

      {(!recentResult || showAll) && (
        <div className="all-results">
          <h1>My Results</h1>
          
          {allResults.length === 0 ? (
            <div className="empty-state">
              <p>No quiz results yet.</p>
              <Link to="/quizzes" className="btn btn-primary">Take a Quiz</Link>
            </div>
          ) : (
            <div className="results-list">
              {allResults.map((result, index) => (
                <div key={index} className="result-card">
                  <h3>{result.quizId?.title || 'Quiz'}</h3>
                  <div className="result-score">
                    <span className="score">{result.score}/{result.totalQuestions}</span>
                    <span className="percentage">
                      {Math.round((result.score / result.totalQuestions) * 100)}%
                    </span>
                  </div>
                  <p className="result-date">
                    {new Date(result.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}

          {showAll && (
            <button onClick={() => setShowAll(false)} className="btn btn-outline">
              Back to Recent Result
            </button>
          )}
        </div>
      )}

      {!recentResult && !showAll && (
        <div className="no-result">
          <Link to="/quizzes" className="btn btn-primary">Browse Quizzes</Link>
        </div>
      )}
    </div>
  );
};

export default ResultPage;

