import React, { useEffect, useState } from 'react';
import { getAllResults } from '../api';

const AdminDashboard = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    try {
      const data = await getAllResults();
      setResults(data);
    } catch (err) {
      setError('Failed to load results');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getScoreClass = (score, total) => {
    const percentage = (score / total) * 100;
    if (percentage >= 70) return 'success';
    if (percentage >= 40) return 'warning';
    return 'error';
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="results-list">
        <h2>All User Results</h2>
        {loading ? (
          <div className="results-loading">
            <div className="loading-spinner"></div>
            <p>Loading results...</p>
          </div>
        ) : results.length === 0 ? (
          <div className="admin-empty-state">
            <div className="empty-icon">📊</div>
            <h3>No Results Yet</h3>
            <p>No users have completed any quizzes yet.</p>
          </div>
        ) : (
          <table className="results-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Quiz</th>
                <th>Score</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {results.map((result, index) => (
                <tr key={index}>
                  <td>
                    <div className="user-badge">
                      <div className="user-avatar">{getInitials(result.userId?.name)}</div>
                      <span className="user-name">{result.userId?.name || 'Unknown'}</span>
                    </div>
                  </td>
                  <td>
                    <span className="quiz-badge">{result.quizId?.title || 'Unknown'}</span>
                  </td>
                  <td>
                    <span className={`score-badge ${getScoreClass(result.score, result.totalQuestions)}`}>
                      <span className="score-icon">✓</span>
                      {result.score} / {result.totalQuestions}
                    </span>
                  </td>
                  <td>
                    <div className="date-badge">
                      <span className="date-icon">📅</span>
                      {new Date(result.createdAt).toLocaleDateString()}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

