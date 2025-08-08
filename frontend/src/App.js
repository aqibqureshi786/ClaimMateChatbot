import React, { useState } from 'react';

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);

    try {
      const res = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      });

      const data = await res.json();
      const botMessage = { sender: 'bot', text: data.response };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      setMessages(prev => [...prev, { sender: 'bot', text: 'Error connecting to backend.' }]);
    }

    setInput('');
  };

  return (
    <div style={styles.container}>
      <h1>Medical Billing Assistant</h1>
      <div style={styles.chatBox}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              ...styles.message,
              alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
              background: msg.sender === 'user' ? '#daf8cb' : '#f1f0f0'
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>
      <div style={styles.inputArea}>
        <input
          style={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Ask a billing question..."
        />
        <button style={styles.button} onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: '100%',
    maxWidth: 600,
    margin: '30px auto',
    fontFamily: 'Arial, sans-serif',
    textAlign: 'center'
  },
  chatBox: {
    display: 'flex',
    flexDirection: 'column',
    border: '1px solid #ccc',
    padding: 20,
    height: 400,
    overflowY: 'auto',
    marginBottom: 20
  },
  message: {
    padding: 10,
    margin: 5,
    borderRadius: 10,
    maxWidth: '80%'
  },
  inputArea: {
    display: 'flex',
    justifyContent: 'center'
  },
  input: {
    flex: 1,
    padding: 10,
    fontSize: 16
  },
  button: {
    padding: '10px 20px',
    fontSize: 16,
    marginLeft: 10
  }
};

export default App;
