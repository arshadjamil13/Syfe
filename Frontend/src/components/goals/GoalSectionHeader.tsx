import { useState } from "react"
import AddGoalModal from "../modals/AddGoalModal"


export default function GoalSectionHeader(){
    const [showAddGoalModal,setShowAddGoalModal] = useState(false)

    return(
        <div className="flex justify-between items-center mb-4 mx-20">
            <h2 className="text-xl font-semibold text-gray-800">
                Your Goals
            </h2>
            <button onClick={()=>setShowAddGoalModal(true)} className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-500 flex items-center gap-2">
                +  Add Goal
            </button>
            {showAddGoalModal && (
                <AddGoalModal
                onClose={() => setShowAddGoalModal(false)}
                />
            )}
        </div>
    )
}