import Banner from "../components/dashboard/Banner";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import GoalList from "../components/goals/GoalList";
import GoalSectionHeader from "../components/goals/GoalSectionHeader";
// import AddGoalModal from "../components/modals/AddGoalModal";
import { ExchangeRateProvider } from "../context/ExchangeRateContext";

export default function Dashboard(){
    return(
        <ExchangeRateProvider>
        <div className="min-h-screen bg-slate-100 p-6">
            <DashboardHeader />
            <Banner />
            <GoalSectionHeader />
            <GoalList />
           
        </div>
        </ExchangeRateProvider>
    )
}