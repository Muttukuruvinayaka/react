import React, { useState, useRef, useEffect } from "react";

const ChatBox = () => {
  const [messages, setMessages] = useState([
    "Hello 👋",
    "How are you?",
    "Welcome to the chat!"
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null); // reference to the last message

  // Scroll to bottom whenever messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (input.trim() === "") return;
    setMessages((prev) => [...prev, input]);
    setInput("");
  };

  return (
    <div style={{ width: "300px", margin: "auto" }}>
      <div
        style={{
          height: "200px",
          border: "1px solid #ccc",
          padding: "10px",
          overflowY: "auto",
          borderRadius: "8px",
        }}
      >
        {messages.map((msg, index) => (
          <div key={index} style={{ margin: "5px 0" }}>
            {msg}
          </div>
        ))}
        {/* dummy div to track bottom */}
        <div ref={bottomRef} />
      </div>

      <div style={{ marginTop: "10px", display: "flex", gap: "5px" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ flex: 1, padding: "5px" }}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
};

export default ChatBox;

