import SummaryCard from "./SummaryCard";
import {TrendingUp,TrendingDown,Wallet} from "lucide-react"

export default function Summary(){
    return(
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 px-6 py-6">
        <SummaryCard title={"Toatal Income"} 
                     amount={56000}
                     type={"income"}
                     icon={<TrendingUp />} />
        <SummaryCard title={"Total Balance"} 
                     amount={56000}
                     type={"balance"}
                     icon={<Wallet />} />
        <SummaryCard title={"Total Expenses"} 
                     amount={56000}
                     type={"expense"}
                     icon={<TrendingDown />} />
        </section>
    )
}