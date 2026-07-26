import { useEffect, useRef, useState } from "react";
import { askAI } from "../api/client";
import { IconSparkles, IconX, IconSend } from "./Icons";

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, thinking, open]);

  async function send(e) {
    e.preventDefault();
    const question = input.trim();
    if (!question || thinking) return;
    setMessages((m) => [...m, { role: "user", text: question }]);
    setInput("");
    setThinking(true);
    try {
      const answer = await askAI(question);
      setMessages((m) => [...m, { role: "bot", text: answer }]);
    } catch (err) {
      setMessages((m) => [...m, { role: "bot", text: err.message }]);
    } finally {
      setThinking(false);
    }
  }

  return (
    <>
      {open && (
        <div className="ai-panel">
          <div className="ai-panel-head">
            <IconSparkles size={17} />
            <div>
              <h4>Study Buddy</h4>
              <p>an AI, not a classmate</p>
            </div>
            <button className="ai-close" onClick={() => setOpen(false)}><IconX size={16} /></button>
          </div>
          <div className="ai-messages" ref={scrollRef}>
            {messages.length === 0 && (
              <div className="ai-empty">
                Ask about deadlines, courses, campus life — anything. Answers come from the AI, not other students.
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`ai-msg ${m.role}`}>{m.text}</div>
            ))}
            {thinking && (
              <div className="ai-msg bot typing">
                <span className="dot" /><span className="dot" /><span className="dot" />
              </div>
            )}
          </div>
          <form className="ai-input-row" onSubmit={send}>
            <input
              placeholder="Ask the study buddy…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="ai-send" type="submit" disabled={!input.trim() || thinking}>
              <IconSend size={15} />
            </button>
          </form>
        </div>
      )}
      <button className="ai-launcher" onClick={() => setOpen((o) => !o)} aria-label="Open AI study buddy">
        {open ? <IconX size={22} /> : <IconSparkles size={22} />}
      </button>
    </>
  );
}
