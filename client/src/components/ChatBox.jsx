import React, { useState } from 'react';
import axios from 'axios';

function ChatBox() {
  const [messages, setMessages] = useState([
    { role: 'system', content: 'You are YawtGPT, an AI assistant.' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/chat', {
        messages: newMessages,
      });

      const reply = res.data.message;
      setMessages([...newMessages, reply]);
    } catch (err) {
      console.error(err);
      alert('Error connecting to YawtGPT server.');
    }

    setLoading(false);
  };

  return (
    <div className="chatbox">
      <div className="messages">
        {messages
          .filter((msg) => msg.role !== 'system')
          .map((msg, idx) => (
            <div key={idx} className={`message ${msg.role}`}>
              <b>{msg.role === 'user' ? 'You' : 'YawtGPT'}:</b> {msg.content}
            </div>
          ))}
        {loading && <div className="message assistant">YawtGPT is typing...</div>}
      </div>

      <div className="input-area">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask me anything..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}

export default ChatBox;