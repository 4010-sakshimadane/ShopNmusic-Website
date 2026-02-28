import React, { useState } from "react";
import client from "./api";

function AIChat() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message) return;
    setLoading(true);
    try {
        const res = await client.post("/ai/chat/", { message });
        setReply(res.data.reply);
    } catch (error) {
        console.error(error);
        setReply("Error communicating with AI.");
    }
    setLoading(false);
  };

  return (
    <div className="ai-box">
      <h3>AI Assistant</h3>
      <div className="chat-window">
        {reply && <p className="ai-reply"><strong>AI:</strong> {reply}</p>}
      </div>
      <div className="chat-input">
        <input 
            value={message} 
            onChange={(e) => setMessage(e.target.value)} 
            placeholder="Ask me anything..." 
        />
        <button onClick={sendMessage} disabled={loading}>
            {loading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
}

export default AIChat;
