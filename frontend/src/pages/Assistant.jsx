import { useState, useRef, useEffect } from "react";
import Header from "../components/Header";
import "./Assistant.css";

function Assistant() {
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! 👋 I'm your AI Financial Assistant. I can help you with budgeting, savings, expenses, and financial planning. How can I help you today?",
    },
  ]);

  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Automatically scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // Send message to Ollama
  const sendMessage = async (event) => {
    event?.preventDefault();

    if (!input.trim() || loading) return;

    const userMessage = {
      role: "user",
      content: input.trim(),
    };

    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:11434/api/chat",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            model: "phi3:latest",

            messages: [
              {
                role: "system",
                content: `You are an intelligent AI Financial Assistant.

Your responsibilities:
1. Explain personal finance in simple English.
2. Help users create monthly budgets.
3. Provide savings suggestions.
4. Explain income and expenses.
5. Suggest ways to reduce unnecessary spending.
6. Help users understand financial concepts.

Instructions:
- Give clear and practical answers.
- Use examples when helpful.
- Format answers using headings and bullet points.
- Never invent the user's financial information.
- If you don't know something, say so.
- Do not present guesses as financial facts.`,
              },

              ...updatedMessages.map((message) => ({
                role: message.role,
                content: message.content,
              })),
            ],

            stream: false,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Ollama error: ${response.status}`);
      }

      const data = await response.json();

      const assistantMessage = {
        role: "assistant",
        content: data.message.content,
      };

      setMessages([...updatedMessages, assistantMessage]);
    } catch (error) {
      console.error("Ollama Error:", error);

      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content:
            "Sorry, I couldn't connect to Ollama. Please check whether Ollama is running.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Clear conversation
  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        content:
          "Hello! 👋 I'm your AI Financial Assistant. How can I help you today?",
      },
    ]);
  };

  return (
    <div className="assistant-page">
      <Header
        title="AI Financial Assistant"
        subtitle="Your personal AI-powered financial assistant"
      />

      <div className="assistant-chat-container">

        {/* Chat Header */}
        <div className="assistant-chat-header">
          <div>
            <h3>Financial Assistant</h3>

            <span className="assistant-status">
              ● Online 
            </span>
          </div>

          <button
            className="clear-chat-button"
            onClick={clearChat}
            disabled={loading}
          >
            Clear Chat
          </button>
        </div>

        {/* Messages */}
        <div className="assistant-messages">

          {messages.map((message, index) => (
            <div
              key={index}
              className={`message ${
                message.role === "user"
                  ? "user-message"
                  : "assistant-message"
              }`}
            >
              <div className="message-sender">
                {message.role === "user" ? "You" : "AI Assistant"}
              </div>

              <div className="message-content">
                {message.content}
              </div>
            </div>
          ))}

          {/* Loading Indicator */}
          {loading && (
            <div className="message assistant-message">
              <div className="message-sender">
                AI Assistant
              </div>

              <div className="message-content">
                Thinking... Please wait.
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />

        </div>

        {/* Input Area */}
        <form
          className="assistant-input-area"
          onSubmit={sendMessage}
        >
          <input
            type="text"
            placeholder="Ask about budgeting, savings, expenses..."
            value={input}
            onChange={(event) => setInput(event.target.value)}
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
          >
            {loading ? "Thinking..." : "Send"}
          </button>
        </form>

        {/* Disclaimer */}
        <p className="assistant-disclaimer">
          AI responses are informational and may not always be accurate.
        </p>

      </div>
    </div>
  );
}

export default Assistant;