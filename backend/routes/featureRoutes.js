const express = require('express');
const router = express.Router();
const featureController = require('../controllers/featureController');
const authMiddleware = require('../middleware/auth');

router.post('/analyze-symptoms', authMiddleware, featureController.analyzeSymptoms);
router.get('/questions', authMiddleware, featureController.getQuestions);
router.post('/analyze-routine', authMiddleware, featureController.analyzeRoutine);
router.get('/history', authMiddleware, featureController.getHistory);

module.exports = router;
