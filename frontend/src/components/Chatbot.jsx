import React, { useState, useRef, useEffect } from 'react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { text: "Hi! I'm Alula's AI assistant. Ask me anything about his skills, experience, or projects!", sender: 'bot' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const getBotResponse = (text) => {
    const lowerInput = text.toLowerCase();
    
    if (lowerInput.includes('react') || lowerInput.includes('frontend')) {
      return "Yes! Alula is highly proficient in React and Next.js for frontend development, along with modern CSS frameworks like Tailwind.";
    } else if (lowerInput.includes('backend') || lowerInput.includes('node')) {
      return "For the backend, Alula works with Node.js, Express, and Python. He's experienced with databases like MongoDB and PostgreSQL.";
    } else if (lowerInput.includes('contact') || lowerInput.includes('email') || lowerInput.includes('hire')) {
      return "You can reach Alula at alulamuzey@gmail.com, or use the contact form at the bottom of the page. He is currently looking for opportunities!";
    } else if (lowerInput.includes('project') || lowerInput.includes('portfolio') || lowerInput.includes('work') || lowerInput.includes('tenaye')) {
      return "Alula has built several impressive projects including Tenaye-info, Python Mini Projects, and completed multiple complex web dev tasks during his Future Intern program.";
    } else if (lowerInput.includes('do') || lowerInput.includes('skills')) {
      return "Alula is a Full Stack Developer. His skills include HTML5, CSS3, JavaScript, React, Next.js, Node.js, Python, and MongoDB.";
    } else if (lowerInput.includes('hello') || lowerInput.includes('hi ') || lowerInput === 'hi') {
      return "Hello! How can I help you today? Feel free to ask about Alula's skills, projects, or how to contact him!";
    } else if (lowerInput.includes('who are you')) {
      return "I am an AI assistant integrated into Alula's portfolio to help you quickly find information about his professional background.";
    } else {
      const fallbacks = [
        "That's a great question! I recommend reaching out to Alula directly at alulamuzey@gmail.com for more detailed information.",
        "I might not have the exact details on that, but Alula is always happy to discuss it! You can use the contact form below to ask him.",
        "I'm an AI assistant focused on Alula's portfolio, so I don't know the answer to that. For specific inquiries, emailing him at alulamuzey@gmail.com is best!"
      ];
      return fallbacks[Math.floor(Math.random() * fallbacks.length)];
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const newMessages = [...messages, { text: input, sender: 'user' }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    // Simulate thinking delay
    setTimeout(() => {
      const response = getBotResponse(input);
      setMessages([...newMessages, { text: response, sender: 'bot' }]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <>
      <div className={`fixed bottom-24 left-5 w-[calc(100vw-2.5rem)] max-w-80 md:max-w-none md:w-96 bg-white dark:bg-[#0e162b] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 transform origin-bottom-left ${isOpen ? 'scale-100 opacity-100 z-50' : 'scale-0 opacity-0 pointer-events-none'}`}>
        <div className="bg-slate-100 dark:bg-[#090d1a] border-b border-slate-200 dark:border-white/10 p-4 flex justify-between items-center">
          <div className="flex items-center gap-2 text-primary font-semibold">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>
            Quick Chat
          </div>
          <button onClick={() => setIsOpen(false)} className="text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        <div className="p-4 h-80 overflow-y-auto flex flex-col gap-3 custom-scrollbar bg-slate-50 dark:bg-[#090d1a]/60">
          {messages.map((msg, idx) => (
            <div key={idx} className={`max-w-[85%] p-3 rounded-2xl text-sm ${msg.sender === 'user' ? 'bg-primary text-white self-end rounded-br-sm' : 'bg-slate-200 dark:bg-white/10 text-slate-800 dark:text-white self-start border border-slate-300/60 dark:border-white/5 rounded-bl-sm'}`}>
              {msg.text}
            </div>
          ))}
          {isTyping && (
            <div className="bg-slate-200 dark:bg-white/10 text-slate-800 dark:text-white self-start border border-slate-300/60 dark:border-white/5 p-3 rounded-2xl rounded-bl-sm text-sm flex gap-1">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSend} className="p-3 bg-slate-100 dark:bg-[#090d1a] border-t border-slate-200 dark:border-white/10 flex gap-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about Alula..." 
            className="flex-1 bg-white dark:bg-white/5 border border-slate-300 dark:border-white/10 rounded-full px-4 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-primary/50"
          />
          <button type="submit" className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors shrink-0">
            <svg className="w-4 h-4 transform translate-x-px -translate-y-px" fill="currentColor" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
          </button>
        </form>
      </div>

      <button 
        onClick={() => setIsOpen(!isOpen)} 
        aria-label="Open quick chat"
        className={`fixed bottom-5 left-5 w-14 h-14 bg-primary text-white rounded-2xl shadow-[0_8px_32px_rgba(255,0,0,0.35),inset_0_0_0_1px_rgba(255,255,255,0.1)] flex items-center justify-center hover:bg-red-600 hover:scale-105 transition-all z-40 ${isOpen ? 'rotate-90 scale-0' : 'rotate-0 scale-100'}`}
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>
      </button>
    </>
  );
};

export default Chatbot;
