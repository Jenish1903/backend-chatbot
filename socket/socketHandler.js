const ChatModel = require('../models/chatModel');

module.exports = (io) => {
    io.on("connection", (socket) => {
        console.log(`⚡ User Connected: ${socket.id}`);

        // 1. યુઝર રૂમ જોઈન કરે ત્યારે
        socket.on("join_room", (sessionId) => {
            socket.join(sessionId);
            console.log(`User joined room: ${sessionId}`);
        });

        // 2. યુઝર મેસેજ મોકલે ત્યારે (Event Name Updated)
        socket.on("user_send_message", async (data) => {
            console.log("🔍 RAW DATA RECEIVED:", data);

            const { sessionId, message } = data;

            if (!sessionId || !message) {
                console.error("❌ MISSING DATA! Session:", sessionId, "Message:", message);
                return;
            }

            try {
                // A. ડેટાબેઝમાં સેવ કરો
                await ChatModel.saveMessage(sessionId, 'user', message);
                console.log(`✅ Success: Saved message from ${sessionId}`);

                // B. Admin ને જાણ કરો (જેથી Dashboard માં દેખાય)
                io.emit("admin_receive_message", {
                    sessionId,
                    message,
                    sender_type: 'user', // AdminPanel માટે sender_type જરૂરી છે
                    created_at: new Date()
                });
            } catch (err) {
                console.error("❌ DB SAVE ERROR:", err.message);
            }
        });

        // 3. Admin રિપ્લાય આપે ત્યારે
        socket.on("admin_send_reply", async (data) => {
             const { sessionId, message } = data;
             
             try {
                // A. ડેટાબેઝમાં સેવ કરો (sender 'admin' તરીકે)
                await ChatModel.saveMessage(sessionId, 'admin', message);

                // B. ચોક્કસ યુઝરને મેસેજ મોકલો (Event Name Updated)
                // આ 'user_receive_message' નામ ChatWidget માં સાંભળવામાં આવે છે.
                io.to(sessionId).emit("user_receive_message", {
                    message,
                    sender_type: 'admin',
                    created_at: new Date()
                });

                // C. Admin ને કન્ફર્મેશન મોકલો (જેથી Admin Chat માં મેસેજ દેખાય)
                socket.emit("admin_message_sent", {
                    sessionId,
                    message,
                    sender_type: 'admin',
                    created_at: new Date()
                });
             } catch (err) { 
                 console.error("❌ ADMIN REPLY ERROR:", err.message); 
             }
        });

        socket.on("disconnect", () => {
            console.log("User Disconnected");
        });
    });
};