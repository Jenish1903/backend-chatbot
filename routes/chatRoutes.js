const express = require('express');
const router = express.Router();
const ChatController = require('../controllers/chatController');

router.get('/history/:sessionId', ChatController.getHistory);
router.get('/active-chats', ChatController.getActiveChats);

module.exports = router;