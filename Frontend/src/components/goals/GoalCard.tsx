import AddContributionModal from "../modals/AddContributionModal";
import { useState } from "react";
import type{ Goal } from "../../types";
import { convertAmount } from "../../utils/currency";
import { useExchangeRate } from "../../context/ExchangeRateContext";

interface Props {
  goal: Goal;
}

export default function GoalCard({goal}:Props){
    const {rate} = useExchangeRate()
    const convertedAmount = rate ? convertAmount(goal.targetAmount,goal.currency,goal.currency === "INR" ? "USD" : "INR",rate) : 0
    const[showAddContributions,setShowAddContributions] = useState(false)
    const totalSaved = goal.contributions.reduce((sum,c)=>sum + c.amount ,0)
    const progress = Math.min((totalSaved / goal.targetAmount) * 100)
     const isGoalCompleted = totalSaved >= goal.targetAmount;

    return (
      <div className="bg-white rounded-xl p-5 shadow-sm">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-gray-800">{goal.name}</h3>
          <span className="text-xs bg-gray-100 px-2 py-1 rounded-xl">{(progress).toFixed(2)}%</span>
        </div>

        <p className="text-indigo-600 font-bold text-lg">
                        {goal.currency === "INR" ? "₹" : "$"}
                        {goal.targetAmount.toLocaleString()}
                        </p>
        <p className="text-sm text-gray-500">{goal.currency === "INR" ? "$" : "₹"}{convertedAmount.toFixed(2)}</p>

        <div className="mt-4">
          <div className="h-2 bg-gray-200 rounded">
            <div className="h-2 bg-black rounded" style={{width:`${progress}%`}}></div>
          </div>

          <div className="flex justify-between text-sm text-gray-600 mt-2">
            <span>{goal.currency === "INR" ? "₹" : "$"}{totalSaved} saved</span>
            <span>{goal.currency === "INR" ? "₹" : "$"}{goal.targetAmount - totalSaved} remaining</span>
          </div>
        </div>

        <p className="text-sm text-gray-500 mt-3">{goal.contributions.length} Contribution</p>
        <button className={`mt-4 w-full border border-gray-300 rounded-lg py-2 text-sm ${isGoalCompleted? "bg-gray-200 text-gray-400 cursor-not-allowed" : "border hover:bg-gray-50"}`} onClick={()=>setShowAddContributions(true)}>{isGoalCompleted ? "Goal Completed" : "+ Add Contribution"}</button>
        {showAddContributions &&
          <AddContributionModal goalId={goal.id} onClose={()=>setShowAddContributions(false)}/>}
      </div>
    );
}