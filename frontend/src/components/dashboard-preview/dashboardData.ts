import {
  Wallet,
  Users,
  Receipt,
} from "lucide-react";


export const stats = [

  {
    title: "Total Expense",
    value: "₹24,560",
    icon: Wallet,
  },

  {
    title: "Trip Members",
    value: "7 Friends",
    icon: Users,
  },

  {
    title: "AI Settled",
    value: "₹18,240",
    icon: Receipt,
  },

];



export const expenses = [

  {
    emoji: "🏨",
    title: "Hotel Booking",
    amount: "₹12,000",
    split: "Paid by Priyam • Split among 7",
  },


  {
    emoji: "🍛",
    title: "Food & Dinner",
    amount: "₹4,600",
    split: "Paid by Rahul • Split among 5",
  },


  {
    emoji: "🛵",
    title: "Scooty Rental",
    amount: "₹3,500",
    split: "Paid by Aman • Split among 3",
  },


  {
    emoji: "🚣",
    title: "River Rafting",
    amount: "₹4,460",
    split: "Paid by Neha • Split among 7",
  },

];



export const aiInsight = {

  title: "TripMind AI Recommendation",

  message:
    "Priyam has paid ₹8,400 more than others. AI suggests 3 simple settlements to balance the trip.",

};