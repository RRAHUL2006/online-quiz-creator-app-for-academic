const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
    question: String,
    type: { type: String, enum: ['mcq', 'truefalse', 'short'] },
    options: [String],
    answer: mongoose.Schema.Types.Mixed
});

const QuizSchema = new mongoose.Schema({
    title: String,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    questions: [QuestionSchema]
});

module.exports = mongoose.model('Quiz', QuizSchema);