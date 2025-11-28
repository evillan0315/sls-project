import React, { useState } from 'react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  tone?: string;
}

type Tone = 'Professional' | 'Casual' | 'Humorous' | 'Empathetic';

const TONE_OPTIONS: Tone[] = ['Professional', 'Casual', 'Humorous', 'Empathetic'];

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [selectedTone, setSelectedTone] = useState<Tone>('Casual');
  const [spellCheckStatus, setSpellCheckStatus] = useState<'ok' | 'issues' | 'analyzing'>('ok');

  const sendMessage = () => {
    if (input.trim() === '') return;

    const newMessage: Message = {
      id: Date.now(),
      text: input,
      sender: 'user',
      tone: selectedTone,
    };
    setMessages((prev) => [...prev, newMessage]);
    setInput('');
    setSpellCheckStatus('analyzing');

    // Simulate API call/processing
    setTimeout(() => {
        // Simulate AI response and spell check result
        const mockAiResponse: Message = {
            id: Date.now() + 1,
            text: `Echoing your message: \"${input}\" with a ${selectedTone} tone. (AI processed)`, 
            sender: 'ai',
        };
        setMessages((prev) => [...prev, mockAiResponse]);
        setSpellCheckStatus(input.length > 50 ? 'issues' : 'ok'); // Simple mock logic
    }, 1000);
  };

  const renderSpellCheckIndicator = () => {
    switch (spellCheckStatus) {
      case 'analyzing':
        return <span className="text-sm text-yellow-500">Analyzing...</span>;
      case 'issues':
        return <span className="text-sm text-red-500 cursor-pointer hover:underline">Spelling Issues Found</span>;
      case 'ok':
        return <span className="text-sm text-green-500">Spelling OK</span>;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 antialiased">
      <div className="flex flex-col w-full max-w-3xl mx-auto my-4 bg-white shadow-xl rounded-lg overflow-hidden">
        {/* Header */}
        <header className="p-4 border-b bg-indigo-600 text-white flex justify-between items-center">
          <h1 className="text-xl font-bold">AI Chat Interface</h1>
          <span className='text-sm'>Connected to NestJS API</span>
        </header>

        {/* Chat Window */}
        <main className="flex-grow p-4 space-y-4 overflow-y-auto">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-xs lg:max-w-md p-3 rounded-lg shadow ${
                  msg.sender === 'user'
                    ? 'bg-indigo-500 text-white rounded-br-none'
                    : 'bg-gray-200 text-gray-800 rounded-tl-none'
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>
                {msg.sender === 'user' && msg.tone && (
                  <p className="text-xs opacity-80 mt-1">Tone: {msg.tone}</p>
                )}
              </div>
            </div>
          ))}
          
          {/* Placeholder for AI typing indicator or system messages */}
          {messages.length > 0 && messages[messages.length - 1].sender === 'ai' && (
            <div className="flex justify-start">
                <div className="max-w-xs lg:max-w-md p-3 rounded-lg shadow bg-gray-100 text-gray-600 rounded-tl-none italic">
                    AI is generating response...
                </div>
            </div>
          )}

        </main>

        {/* Input Area */}
        <footer className="p-4 border-t bg-gray-50">
          
          {/* Tone Selection */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="font-medium text-sm text-gray-600 mr-2 self-center">Adjust Tone:</span>
            {TONE_OPTIONS.map((tone) => (
              <button
                key={tone}
                onClick={() => setSelectedTone(tone)}
                className={`px-3 py-1 text-xs rounded-full transition ${
                  selectedTone === tone
                    ? 'bg-indigo-500 text-white shadow'
                    : 'bg-white text-gray-700 border hover:bg-indigo-50'
                }`}
              >
                {tone}
              </button>
            ))}
          </div>

          <div className="flex items-end space-x-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              rows={3}
              placeholder="Type your message here... (Shift+Enter for new line)"
              className="flex-grow p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 resize-none"
            />
            <div className='flex flex-col space-y-1 items-end'>
                {renderSpellCheckIndicator()}
                <button
                  onClick={sendMessage}
                  disabled={input.trim() === '' || spellCheckStatus === 'analyzing'}
                  className="px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow hover:bg-indigo-700 disabled:bg-indigo-300 transition duration-150"
                >
                  Send
                </button>
            </div>
          </div>
          <p className='text-xs text-gray-500 mt-1'>Spell checking is integrated via AI service.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;