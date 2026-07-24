import { Sparkles } from "lucide-react";
import { expenses } from "./dashboardData";


const ExpenseList = () => {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">


      <div className="mb-6 flex items-center justify-between">

        <h3 className="text-xl font-semibold text-white">
          Expense Intelligence
        </h3>


        <div className="flex items-center gap-2 rounded-full bg-violet-500/10 px-3 py-1 text-xs text-violet-400">

          <Sparkles className="h-3.5 w-3.5" />

          AI Tracked

        </div>


      </div>




      <div className="space-y-5">


        {expenses.map((expense) => (

          <div
            key={expense.title}
            className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 p-4 transition hover:bg-white/5"
          >


            {/* Left */}

            <div className="flex items-center gap-4">


              <span className="text-3xl">
                {expense.emoji}
              </span>



              <div>


                <p className="font-medium text-white">
                  {expense.title}
                </p>



                <p className="text-sm text-gray-400">
                  {expense.split}
                </p>


              </div>


            </div>





            {/* Amount */}

            <div className="text-right">


              <p className="font-semibold text-white">
                {expense.amount}
              </p>


              <p className="text-xs text-green-400">
                Split calculated ✓
              </p>


            </div>



          </div>


        ))}


      </div>


    </div>
  );
};


export default ExpenseList;