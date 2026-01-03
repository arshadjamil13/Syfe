import GoalCard from "./GoalCard";
import { useGoals } from "../../context/GoalContext";

export default function GoalList(){
    const {goals} = useGoals()

    if(goals.length === 0){
        return (
            <p className="text-center text-gray-500 mt-10"> No Goals Added yet
            </p>
        )
    }
    return(
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 mx-20">
            {goals.map((goal)=>(
                <GoalCard goal={goal} key={goal.id} />
            ))}
        </div>
    )
}