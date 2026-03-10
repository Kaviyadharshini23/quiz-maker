import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchQuizById, submitQuiz } from '../api';

const TakeQuiz = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [quiz, setQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadQuiz();
  }, [id]);

  const loadQuiz = async () => {
    try {
      const data = await fetchQuizById(id);
      setQuiz(data);
    } catch (err) {
      setError('Failed to load quiz');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (answerIndex) => {
    setAnswers({
      ...answers,
      [currentQuestion]: answerIndex
    });
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    
    try {
      // Convert answers object to array format
      const answersArray = {};
      quiz.questions.forEach((_, index) => {
        answersArray[index] = answers[index] !== undefined ? answers[index] : -1;
      });

      const result = await submitQuiz(id, answersArray);
      
      // Store result in localStorage for result page
      localStorage.setItem('quizResult', JSON.stringify({
        ...result,
        quizTitle: quiz.title
      }));
      
      navigate('/result');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit quiz');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="loading-page"><p>Loading quiz...</p></div>;
  }

  if (error && !quiz) {
    return (
      <div className="error-page">
        <p className="error-message">{error}</p>
        <button onClick={() => navigate('/quizzes')} className="btn btn-primary">
          Back to Quizzes
        </button>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];
  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / quiz.questions.length) * 100;

  return (
    <div className="take-quiz-page">
      <div className="quiz-header">
        <h1>{quiz.title}</h1>
        <div className="quiz-progress">
          <p>Question {currentQuestion + 1} of {quiz.questions.length}</p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <p className="answered-count">{answeredCount} answered</p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="question-container">
        <div className="question-card">
          <h3>Question {currentQuestion + 1}</h3>
          <p className="question-text">{question.questionText}</p>
          
          <div className="options-list">
            {question.options.map((option, index) => (
              <label 
                key={index}
                className={`option-label ${answers[currentQuestion] === index ? 'selected' : ''}`}
              >
                <input
                  type="radio"
                  name={`question-${currentQuestion}`}
                  value={index}
                  checked={answers[currentQuestion] === index}
                  onChange={() => handleAnswerSelect(index)}
                />
                <span className="option-text">{option}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="quiz-navigation">
        <button 
          onClick={handlePrevious} 
          disabled={currentQuestion === 0}
          className="btn btn-outline"
        >
          Previous
        </button>

        {currentQuestion === quiz.questions.length - 1 ? (
          <button 
            onClick={handleSubmit} 
            disabled={submitting}
            className="btn btn-primary"
          >
            {submitting ? 'Submitting...' : 'Submit Quiz'}
          </button>
        ) : (
          <button 
            onClick={handleNext} 
            className="btn btn-primary"
          >
            Next
          </button>
        )}
      </div>

      <div className="question-dots">
        {quiz.questions.map((_, index) => (
          <span 
            key={index}
            className={`dot ${index === currentQuestion ? 'active' : ''} ${answers[index] !== undefined ? 'answered' : ''}`}
            onClick={() => setCurrentQuestion(index)}
          >
            {index + 1}
          </span>
        ))}
      </div>
    </div>
  );
};

export default TakeQuiz;

