import SummaryCard from "./SummaryCard";
import {TrendingUp,TrendingDown,Wallet} from "lucide-react"

export default function Summary({transactions}){
    const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
});

const incomeTransaction= transactions.filter((t)=>{
    return t.type==='income'
})
const expenseTransaction=transactions.filter((t)=>{
   return t.type==='expense'
})
const totalIncome=incomeTransaction.reduce((sum,income)=>{
    return sum+income.amount;
},0);
const totalExpense=expenseTransaction.reduce((sum,expense)=>{
    return sum+expense.amount;
},0);
const balance=totalIncome-totalExpense;
    return(
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 px-6 py-6">
        <SummaryCard title={"Total Income"} 
                     amount={formatter.format(totalIncome)}
                     type={"income"}
                     icon={<TrendingUp />} />
        <SummaryCard title={"Total Expenses"} 
                     amount={formatter.format(totalExpense)}
                     type={"expense"}
                     icon={<TrendingDown />} />
        <SummaryCard title={"Total Balance"} 
                     amount={formatter.format(balance)}
                     type={"balance"}
                     icon={<Wallet />} />
        
        </section>
    )
}