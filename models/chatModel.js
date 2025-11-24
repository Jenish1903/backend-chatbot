const db = require('../config/db');

const ChatModel = {
    saveMessage: async (sessionId, senderType, message) => {
        const sql = 'CALL sp_save_message(?, ?, ?)';
        return db.execute(sql, [sessionId, senderType, message]);
    },

    getChatHistory: async (sessionId) => {
        const sql = 'CALL sp_get_chat_history(?)';
        const [rows] = await db.execute(sql, [sessionId]);
        return rows[0]; // SP returns result in first index
    },

    getActiveChats: async () => {
        const sql = 'CALL sp_get_active_chats()';
        const [rows] = await db.execute(sql);
        return rows[0];
    }
};

module.exports = ChatModel;