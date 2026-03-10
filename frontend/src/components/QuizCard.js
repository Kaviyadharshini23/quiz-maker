import React from 'react';
import { Link } from 'react-router-dom';

const QuizCard = ({ quiz, onDelete, onEdit, isAdmin }) => {
  const questionCount = quiz.questions ? quiz.questions.length : 0;

  return (
    <div className="quiz-card-modern">
      <div className="quiz-card-modern-header">
        <div className="quiz-card-icon">📝</div>
        <div className="quiz-card-badge">Quiz</div>
      </div>
      <div className="quiz-card-modern-body">
        <h3>{quiz.title}</h3>
        <p>{quiz.description || 'Test your knowledge with this engaging quiz'}</p>
        <div className="quiz-card-modern-meta">
          <span className="meta-tag">
            <span className="meta-tag-icon">❓</span>
            {questionCount} Questions
          </span>
          <span className="meta-tag">
            <span className="meta-tag-icon">📅</span>
            {new Date(quiz.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
      <div className="quiz-card-modern-footer">
        {isAdmin ? (
          <div className="quiz-card-actions">
            <button onClick={() => onEdit(quiz)} className="btn-edit-modern">
              <span>✏️</span> Edit
            </button>
            <button onClick={() => onDelete(quiz._id)} className="btn-delete-modern">
              <span>🗑️</span> Delete
            </button>
          </div>
        ) : (
          <Link to={`/quiz/${quiz._id}`} className="btn-start-modern">
            <span>▶️</span> Start Quiz
          </Link>
        )}
      </div>
    </div>
  );
};

export default QuizCard;

