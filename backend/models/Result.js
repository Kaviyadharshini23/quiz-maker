const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  quizId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Quiz',
    required: true
  },
  score: {
    type: Number,
    required: true,
    min: 0
  },
  totalQuestions: {
    type: Number,
    required: true,
    min: 1
  },
  answers: [{
    questionId: {
      type: mongoose.Schema.Types.ObjectId
    },
    selectedAnswer: Number,
    correctAnswer: Number,
    isCorrect: Boolean
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Result', resultSchema);

