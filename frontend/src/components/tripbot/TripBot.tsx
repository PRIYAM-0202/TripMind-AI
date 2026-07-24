import { useState } from "react";
import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";
import { questions } from "./questions";

interface Message {
  sender: "bot" | "user";
  text: string;
}

const TripBot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: questions[0],
    },
  ]);

  const [step, setStep] = useState(0);

  const [tripData, setTripData] = useState({
    destination: "",
    duration: "",
    members: "",
    budget: "",
    preferences: "",
  });

  const handleSend = (text: string) => {
    console.log("Step:", step);
    console.log("Questions:", questions.length);

    const updatedMessages: Message[] = [
      ...messages,
      {
        sender: "user",
        text,
      },
    ];

    const updatedTrip = { ...tripData };

    switch (step) {
      case 0:
        updatedTrip.destination = text;
        break;

      case 1:
        updatedTrip.duration = text;
        break;

      case 2:
        updatedTrip.members = text;
        break;

      case 3:
        updatedTrip.budget = text;
        break;

      case 4:
        updatedTrip.preferences = text;
        break;
    }

    console.log(updatedTrip);

    setTripData(updatedTrip);

    if (step + 1 < questions.length) {
      updatedMessages.push({
        sender: "bot",
        text: questions[step + 1],
      });
    } else {
      updatedMessages.push({
        sender: "bot",
        text: "✅ Perfect! Generating your trip...",
      });
    }

    setMessages(updatedMessages);
    setStep(step + 1);
  };

  return (
  <div className="mx-auto flex h-[75vh] max-w-4xl flex-col rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
    
    <div className="flex-1 space-y-4 overflow-y-auto p-8">
      {messages.map((msg, index) => (
        <ChatMessage
          key={index}
          sender={msg.sender}
          text={msg.text}
        />
      ))}
    </div>

    <div className="border-t border-white/10 p-6">
      <ChatInput onSend={handleSend} />
    </div>

  </div>
);
};

export default TripBot;