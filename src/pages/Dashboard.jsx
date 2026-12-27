import { useState } from "react";
import Header from "../components/Header";
import Summary from "../components/Summary";

export default function Dashboard(){
    const [transactions,setTransactions]=useState([
    { id: "1", title: "Salary", type: "income", amount: 50000 },
    { id: "2", title: "Freelancing", type: "income", amount: 10000 },
    { id: "3", title: "Food", type: "expense", amount: 1200 },
    { id: "4", title: "Travel", type: "expense", amount: 800 }
]);
    return(
        <div className="min-h-screen bg-[#090909] text-[#f5f5f5]" >
        <Header />
        <Summary transactions={transactions}/>

        </div>
    )
}