import { useState, useRef, useEffect } from 'react';
import { Send, User, Bot } from 'lucide-react';
import { motion } from 'framer-motion';
import './IntelligenceAgent.css';

export default function IntelligenceAgent() {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'ai', text: 'Hello. I am the AI Safety Intelligence Agent. I have access to all historical incident reports, safety regulations (OISD, Factory Act), and real-time plant data. How can I assist you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Mock AI response
    setTimeout(() => {
      let aiText = "I'm analyzing the data. Based on the RAG knowledge base, there are no immediate matches for that specific query.";
      
      if (userMessage.text.toLowerCase().includes('hot work') || userMessage.text.toLowerCase().includes('permit')) {
        aiText = "Based on OISD guidelines and historical incident data (Incident #2019-4A), performing hot work near a sector with active gas pressure anomalies has a 78% probability of resulting in a near-miss or accident. I recommend halting Permit #491 immediately.";
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', text: aiText }]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <motion.div 
      className="chat-container"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div style={{ padding: '1.25rem', borderBottom: '1px solid var(--glass-border)', background: 'rgba(15, 23, 42, 0.5)' }}>
        <h2 style={{ fontSize: '1.25rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Bot size={24} color="var(--color-primary)" />
          Digital Safety Assistant
        </h2>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', margin: '0.25rem 0 0 0' }}>
          Powered by RAG Intelligence • OISD & DGMS Compliance Ready
        </p>
      </div>

      <div className="chat-messages">
        {messages.map((msg, index) => (
          <motion.div 
            key={msg.id} 
            className={`message ${msg.sender}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="message-avatar">
              {msg.sender === 'ai' ? <Bot size={20} /> : <User size={20} />}
            </div>
            <div className="message-content">
              {msg.text}
            </div>
          </motion.div>
        ))}
        
        {isTyping && (
          <div className="message ai">
            <div className="message-avatar"><Bot size={20} /></div>
            <div className="message-content" style={{ padding: '0.75rem' }}>
              <div className="typing-indicator">
                <div className="dot"></div>
                <div className="dot"></div>
                <div className="dot"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <input 
          type="text" 
          className="chat-input"
          placeholder="Ask about safety regulations, active permits, or past incidents..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button 
          className="send-btn" 
          onClick={handleSend}
          disabled={!input.trim() || isTyping}
        >
          <Send size={20} />
        </button>
      </div>
    </motion.div>
  );
}
