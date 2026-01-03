import {createContext,useContext,useState} from "react"
import type {Contribution,Goal} from "../types/index"

interface GoalsContextType{
    goals : Goal[],
    addGoal: (goal:Omit<Goal,"id" | "contributions">) => void,
    addContribution :(goalId:string,contribution:Omit<Contribution,"id">) => void
}

const GoalsContext = createContext<GoalsContextType | undefined>(undefined) 

export const GoalsProvider = ({children}:{children:React.ReactNode}) =>{
    const [goals,setGoals] = useState<Goal[]>([])

    const addGoal =(goal : Omit<Goal,"id" | "contributions">)=>{
        setGoals((prevGoals)=>[...prevGoals,{
            id: crypto.randomUUID(),
            contributions : [],
            ...goal
        }])
    }

    const addContribution=(goalId : string,contribution : Omit<Contribution,"id">)=>{
       
        setGoals((prevGoals)=>
            prevGoals.map((goal)=>
                goal.id === goalId ? {...goal,contributions:[...goal.contributions,{id :crypto.randomUUID(),...contribution}]} : goal
            )
        )
    }

    return(
        <GoalsContext.Provider value={{goals,addGoal,addContribution}}>
            {children}
        </GoalsContext.Provider>
    )
}

export const useGoals=()=>{
    const context = useContext(GoalsContext)
    if(!context){
        throw new Error("useGoals must be used within a GoalsProvider");
    }
    return context
}