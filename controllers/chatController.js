const ChatModel = require('../models/chatModel');

const ChatController = {
    // API: Get Specific User History
    getHistory: async (req, res) => {
        try {
            const { sessionId } = req.params;
            const history = await ChatModel.getChatHistory(sessionId);
            res.json({ success: true, data: history });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // API: Get All Active Chats (For Admin Sidebar)
    getActiveChats: async (req, res) => {
        try {
            const chats = await ChatModel.getActiveChats();
            res.json({ success: true, data: chats });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};

module.exports = ChatController;