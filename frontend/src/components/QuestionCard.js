import React from 'react';

const QuestionCard = ({ question, index, selectedAnswer, onAnswerSelect, showAnswer }) => {
  return (
    <div className="question-card">
      <h4>Question {index + 1}</h4>
      <p className="question-text">{question.questionText}</p>
      <div className="options-list">
        {question.options.map((option, optionIndex) => (
          <label 
            key={optionIndex} 
            className={`option-label ${
              selectedAnswer === optionIndex ? 'selected' : ''
            } ${showAnswer && question.correctAnswer === optionIndex ? 'correct' : ''} ${
              showAnswer && selectedAnswer === optionIndex && selectedAnswer !== question.correctAnswer ? 'incorrect' : ''
            }`}
          >
            <input
              type="radio"
              name={`question-${index}`}
              value={optionIndex}
              checked={selectedAnswer === optionIndex}
              onChange={() => onAnswerSelect(optionIndex)}
              disabled={showAnswer}
            />
            <span className="option-text">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;

