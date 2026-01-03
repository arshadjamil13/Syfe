import { useExchangeRate } from "../../context/ExchangeRateContext"
import { useGoals } from "../../context/GoalContext"
import { convertAmount } from "../../utils/currency"

export default function Banner(){
    const {goals} = useGoals()
    const {rate,lastUpdated,loading,refreshRate} = useExchangeRate()
    const totalTargetINR = goals.reduce((sum,goal)=>{
        const amountInINR = goal.currency == "INR" ? goal.targetAmount : convertAmount(goal.targetAmount,"USD","INR",rate)
        return sum + amountInINR
    },0)

    const totalSavedINR = goals.reduce((sum, goal) => {
      const saved = goal.contributions.reduce((s, c) => s + c.amount, 0);

      const savedInINR =
        goal.currency === "INR"
          ? saved
          : convertAmount(saved, "USD", "INR", rate);

      return sum + savedInINR;
    }, 0);

    const overallProgress =
      totalTargetINR > 0 ? (totalSavedINR / totalTargetINR) * 100 : 0;

    const totalTargetUSD = rate
      ? convertAmount(totalTargetINR, "INR", "USD", rate)
      : 0;

    const totalSavedUSD = rate
      ? convertAmount(totalSavedINR, "INR", "USD", rate)
      : 0;

    return(
        <div className="bg-indigo-600 text-white rounded-xl p-6 mb-8 mx-20">
            <div className="flex justify-between mb-6 items-center">
                <div className="flex items-center gap-2">
                    <span className="text-lg">📈</span>
                    <p>Financial Overview</p>
                </div>
                
                <button onClick={refreshRate} disabled={loading} className="bg-indigo-500 rounded-lg hover:bg-indigo-400 px-4 py-2 text-sm flex items-center gap-2 hover:cursor-pointer">{loading ? "Refreshing..." : "Refresh Rates"}</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <p className="text-sm text-indigo-200 mb-1">Total Target</p>
                    <p className="text-xl font-semibold">₹{totalTargetINR.toLocaleString()}</p>
                    <p className="text-sm text-indigo-200">${totalTargetUSD.toFixed(2)}</p>
                </div>
                <div>
                    <p className="text-sm text-indigo-200 mb-1">Total Saved</p>
                    <p className="text-xl font-semibold">₹{totalSavedINR.toLocaleString()}</p>
                    <p className="text-sm text-indigo-200">${totalSavedUSD.toFixed(2)}</p>
                </div>
                <div>
                    <p className="text-sm text-indigo-200 mb-1">Overall Progress</p>
                    <p className="text-xl font-semibold">{overallProgress.toFixed(1)}%</p>
                    <p className="text-sm text-indigo-200">Total goals completion</p>
                </div>
            </div>
            <div className="flex justify-between text-sm text-indigo-200 mt-6 border-t border-indigo-500 pt-4">
                <p>Exchange Rate: 1 USD = ₹{rate.toFixed(2)}</p>
                <p>Last updated: {lastUpdated}</p>
            </div>
        </div>
    )
}