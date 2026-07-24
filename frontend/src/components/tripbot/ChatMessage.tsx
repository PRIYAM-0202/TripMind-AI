interface ChatMessageProps {
  text: string;
  sender: "bot" | "user";
}

const ChatMessage = ({ text, sender }: ChatMessageProps) => {
  const isBot = sender === "bot";

  return (
    <div
      className={`flex ${
        isBot ? "justify-start" : "justify-end"
      }`}
    >
      <div
        className={`max-w-md rounded-2xl px-5 py-3 ${
          isBot
            ? "bg-[#1b1b25] text-white"
            : "bg-violet-600 text-white"
        }`}
      >
        {text}
      </div>
    </div>
  );
};

export default ChatMessage;