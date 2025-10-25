const express = require('express');
const jwt = require('jsonwebtoken');
const Quiz = require('../models/Quiz');
const router = express.Router();

function auth(req, res, next) {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token' });
    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch {
        res.status(401).json({ error: 'Invalid token' });
    }
}

router.post('/', auth, async (req, res) => {
    if (req.user.role !== 'teacher') return res.status(403).json({ error: 'Only teachers can create quizzes' });
    const quiz = await Quiz.create({ ...req.body, createdBy: req.user.id });
    res.json(quiz);
});

router.get('/', auth, async (req, res) => {
    const quizzes = await Quiz.find();
    res.json(quizzes);
});

router.get('/:id', auth, async (req, res) => {
    const quiz = await Quiz.findById(req.params.id);
    res.json(quiz);
});

module.exports = router;