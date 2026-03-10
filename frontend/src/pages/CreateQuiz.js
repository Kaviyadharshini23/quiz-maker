import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { createQuiz, updateQuiz } from '../api';

const CreateQuiz = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const editQuiz = location.state?.quiz;

  const [title, setTitle] = useState(editQuiz?.title || '');
  const [description, setDescription] = useState(editQuiz?.description || '');
  const [questions, setQuestions] = useState(editQuiz?.questions || []);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        questionText: '',
        options: ['', '', '', ''],
        correctAnswer: 0
      }
    ]);
  };

  const updateQuestion = (index, field, value) => {
    const updatedQuestions = [...questions];
    updatedQuestions[index][field] = value;
    setQuestions(updatedQuestions);
  };

  const updateOption = (questionIndex, optionIndex, value) => {
    const updatedQuestions = [...questions];
    updatedQuestions[questionIndex].options[optionIndex] = value;
    setQuestions(updatedQuestions);
  };

  const removeQuestion = (index) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!title.trim()) {
      setError('Please enter a quiz title');
      return;
    }
    if (questions.length === 0) {
      setError('Please add at least one question');
      return;
    }

    // Validate each question
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.questionText.trim()) {
        setError(`Please enter text for question ${i + 1}`);
        return;
      }
      const filledOptions = q.options.filter(o => o.trim());
      if (filledOptions.length < 2) {
        setError(`Question ${i + 1} must have at least 2 options`);
        return;
      }
    }

    setLoading(true);

    try {
      const quizData = {
        title,
        description,
        questions: questions.map(q => ({
          questionText: q.questionText,
          options: q.options.filter(o => o.trim()),
          correctAnswer: q.correctAnswer
        }))
      };

      if (editQuiz) {
        await updateQuiz(editQuiz._id, quizData);
      } else {
        await createQuiz(quizData);
      }

      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save quiz');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-quiz-page">
      <div className="page-header">
        <h1>{editQuiz ? 'Edit Quiz' : 'Create New Quiz'}</h1>
        <p className="page-subtitle">Build your quiz by adding questions and options below</p>
      </div>
      
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-card">
          <div className="form-group">
            <label>
              <span className="label-icon">📝</span>
              Quiz Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a catchy title for your quiz"
              required
              className="modern-input"
            />
          </div>

          <div className="form-group">
            <label>
              <span className="label-icon">📋</span>
              Description (optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what this quiz is about"
              rows="3"
              className="modern-input"
            />
          </div>
        </div>

        <div className="questions-section">
          <div className="section-header">
            <h2>
              <span className="section-icon">❓</span>
              Questions ({questions.length})
            </h2>
            <button type="button" onClick={addQuestion} className="btn btn-add-question">
              <span>+</span> Add Question
            </button>
          </div>
          
          {questions.length === 0 ? (
            <div className="empty-questions">
              <div className="empty-icon">📝</div>
              <h3>No questions yet</h3>
              <p>Click "Add Question" to create your first question</p>
            </div>
          ) : (
            <div className="questions-list">
              {questions.map((question, qIndex) => (
                <div key={qIndex} className="question-card-modern">
                  <div className="question-card-header">
                    <div className="question-number">
                      <span className="number-badge">{qIndex + 1}</span>
                      <span className="number-label">Question</span>
                    </div>
                    <button 
                      type="button" 
                      onClick={() => removeQuestion(qIndex)}
                      className="btn-remove-question"
                    >
                      <span>×</span> Remove
                    </button>
                  </div>
                  
                  <div className="form-group">
                    <label>
                      <span className="label-icon">💬</span>
                      Question Text
                    </label>
                    <input
                      type="text"
                      value={question.questionText}
                      onChange={(e) => updateQuestion(qIndex, 'questionText', e.target.value)}
                      placeholder="Enter your question here..."
                      required
                      className="modern-input question-input"
                    />
                  </div>

                  <div className="options-section">
                    <div className="options-header">
                      <label>
                        <span className="label-icon">☑️</span>
                        Answer Options
                      </label>
                      <span className="correct-hint">Select the correct answer</span>
                    </div>
                    
                    <div className="options-grid">
                      {question.options.map((option, oIndex) => (
                        <div 
                          key={oIndex} 
                          className={`option-item ${question.correctAnswer === oIndex ? 'is-correct' : ''}`}
                        >
                          <div className="option-radio-wrapper">
                            <input
                              type="radio"
                              id={`q${qIndex}-opt${oIndex}`}
                              name={`correct-${qIndex}`}
                              checked={question.correctAnswer === oIndex}
                              onChange={() => updateQuestion(qIndex, 'correctAnswer', oIndex)}
                              className="correct-radio"
                            />
                            <label htmlFor={`q${qIndex}-opt${oIndex}`} className="radio-label">
                              {question.correctAnswer === oIndex ? '✓' : ''}
                            </label>
                          </div>
                          <div className="option-input-wrapper">
                            <span className="option-letter">{String.fromCharCode(65 + oIndex)}</span>
                            <input
                              type="text"
                              value={option}
                              onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                              placeholder={`Option ${oIndex + 1}`}
                              className="modern-input option-input"
                            />
                            {question.correctAnswer === oIndex && (
                              <span className="correct-badge">Correct</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {questions.length > 0 && (
            <button type="button" onClick={addQuestion} className="btn btn-secondary btn-add-more">
              <span>+</span> Add Another Question
            </button>
          )}
        </div>

        <div className="form-actions-modern">
          <button type="button" onClick={() => navigate('/admin/dashboard')} className="btn btn-cancel">
            Cancel
          </button>
          <button type="submit" className="btn btn-save" disabled={loading}>
            {loading ? (
              <>
                <span className="loading-spinner-small"></span>
                Saving...
              </>
            ) : (
              <>
                <span>💾</span>
                {editQuiz ? 'Update Quiz' : 'Create Quiz'}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateQuiz;

