import { useState } from "react";

interface ChatInputProps {
  onSend: (message: string) => void;
}

const ChatInput = ({ onSend }: ChatInputProps) => {
  const [message, setMessage] = useState("");

  const send = () => {
    if (!message.trim()) return;

    onSend(message);
    setMessage("");
  };

  return (
    <div className="mt-6 flex gap-3">
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your answer..."
        className="flex-1 rounded-xl border border-white/10 bg-[#12121a] px-5 py-3 text-white outline-none focus:border-violet-500"
      />

      <button
        onClick={send}
        className="rounded-xl bg-violet-600 px-6 text-white hover:bg-violet-500"
      >
        Send
      </button>
    </div>
  );
};

export default ChatInput;