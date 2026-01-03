import {useState} from "react"
import { useGoals } from "../../context/GoalContext";
import type{ Currency } from "../../types";

interface Props {
  onClose: () => void;
}

export default function AddGoalModal({ onClose }: Props){
    const {addGoal} = useGoals()

    const [goalName,setGoalname] = useState("")
    const [targetAmount,setTargetAmount] = useState("")
    const [currency,setCurrency] = useState<Currency>("INR")

    function handleonAdd(){
      if(!goalName || Number(targetAmount) <= 0){
        alert("Please Enter valid details")
        return
      }
      console.log(goalName,targetAmount,currency)
      addGoal({
        name : goalName,
        targetAmount : Number(targetAmount),
        currency : currency
      })
      onClose()
    }
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
        <div className="bg-white w-full max-w-md rounded-2xl shadow-lg">
          <div className="flex justify-between items-center px-6 py-4 border-b">
            <h3 className="text-lg font-semibold text-gray-800">
              Add New Goal
            </h3>
            <span className="cursor-pointer text-gray-400" onClick={onClose}>✕</span>
          </div>

        <div className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Goal Name
            </label>
            <input
              type="text"
              placeholder="e.g. Emergency Fund"
              value={goalName}
              onChange = {(e)=>setGoalname(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Target amount
            </label>
            <input
              type="number"
              placeholder="Enter target amount"
              value={targetAmount}
              onChange = {(e)=>setTargetAmount(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Currency
            </label>
            <select value={currency} onChange={(e)=>setCurrency(e.target.value as Currency)} className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none">
              <option>INR</option>
              <option>USD</option>
            </select>
          </div>

          <button
            type="button"
            onClick={handleonAdd}
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-500 transition"
          >
            Add Goal
          </button>
        </div>
        </div>
      </div>
    );
}