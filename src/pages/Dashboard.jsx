import { useState } from "react";
import Header from "../components/Header";
import Summary from "../components/Summary";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";

export default function Dashboard(){
    const [transactions,setTransactions]=useState([]);

const addTransaction=(transaction)=>{
    setTransactions((prev)=>[...prev,transaction]);
}

const deleteTransaction=(id)=>{
    setTransactions((prev)=>{
        return prev.filter((transaction)=>{
            return transaction.id!=id;
        });
    })
    }
    return(
        <div className="min-h-screen bg-[#090909] text-[#f5f5f5]" >
        <Header />
        <Summary transactions={transactions}/>
        <TransactionForm onAddTransaction={addTransaction} />
        <TransactionList transactions={transactions} onDeleteTransaction={deleteTransaction} />
        </div>
    )
}