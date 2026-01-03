import { useState } from "react";
import { useGoals } from "../../context/GoalContext";

interface Props {
  goalId : string
  onClose: () => void;
}

export default function AddContributionModal({goalId,onClose }: Props){
    const {goals,addContribution} = useGoals()
    const goal = goals.find((g) => g.id === goalId);
    if (!goal) return null;

    const totalSaved = goal.contributions.reduce((sum, c) => sum + c.amount, 0);
    const remainingAmount = goal.targetAmount - totalSaved;


    const [amount ,setAmount] = useState("")
    const [date,setDate] = useState("")

    function handleAddContribution(){
      if(Number(amount) <= 0 || !date){
        alert("Please enter valid values")
        return
      }

       if (Number(amount) > remainingAmount) {
         alert(`You can only add up to ${remainingAmount} remaining`);
         return;
       }

      addContribution(goalId,{
        amount : Number(amount),
        date
      })
      onClose()
    }

    return(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg">
        
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h3 className="text-lg font-semibold text-gray-800">
            Add Contribution
          </h3>
          <span className="cursor-pointer text-gray-400" onClick={onClose}>✕</span>
        </div>

        <div className="px-6 py-5 space-y-4">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Amount
            </label>
            <input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e)=>setAmount(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e)=>setDate(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <button
            type="button"
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-500 transition"
            onClick={handleAddContribution}
          >
            Add Contribution
          </button>
        </div>
      </div>
    </div>
    )
}