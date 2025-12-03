'use client';
import { useState } from 'react';

type MessageType = {
  id: number;
  text: string;
  sender: 'user' | 'bot';
};

type OptionType = {
  question: string;
  answer: string;
};

export default function SimpleChatbot() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<MessageType[]>([
    { id: 1, text: 'Hello! What would you like to know?', sender: 'bot' }
  ]);

  const options: OptionType[] = [
    { question: 'Are you available for work right now?', answer: 'Yes! Currently I am open to work, just message me at my contact' },
    { question: 'What skills do you have?', answer: 'I have skills in Next.js, JavaScript, and web development. Also I have experience as a Prodcut Manager' },
    { question: 'How to contact you?', answer: 'You can email me at my email that is provided in the contact section.' },
    { question: 'What is your experience?', answer: 'I have experience in frontend development and product management.' }
  ];

  const handleOptionClick = (option: OptionType): void => {
    // Add user question
    setMessages(prev => [...prev, 
      { id: Date.now(), text: option.question, sender: 'user' }
    ]);
    
    // Add bot answer after delay
    setTimeout(() => {
      setMessages(prev => [...prev, 
        { id: Date.now() + 1, text: option.answer, sender: 'bot' }
      ]);
    }, 500);
  };

  return (
    <>
      {/* Chat button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-gray-800 text-white p-4 rounded-full shadow-lg hover:bg-gray-900 z-50"
      >
        💬
      </button>

      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 h-[500px] bg-white rounded-lg shadow-xl border z-50 flex flex-col">
          {/* Header */}
          <div className="flex justify-between items-center p-4 border-b bg-gray-50 rounded-t-lg">
            <h3 className="font-bold text-gray-800">Chat Assistant</h3>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-gray-800"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg: MessageType) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] p-3 rounded-lg ${
                  msg.sender === 'user' 
                    ? 'bg-blue-100 text-blue-900' 
                    : 'bg-gray-100 text-gray-900'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Options */}
          <div className="p-4 border-t bg-gray-50 rounded-b-lg">
            <p className="text-sm text-gray-600 mb-3">Choose a question:</p>
            <div className="space-y-2">
              {options.map((option: OptionType, index: number) => (
                <button
                  key={index}
                  onClick={() => handleOptionClick(option)}
                  className="w-full text-left p-3 bg-white border rounded-lg hover:bg-gray-50 transition-colors text-gray-700"
                >
                  {option.question}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}