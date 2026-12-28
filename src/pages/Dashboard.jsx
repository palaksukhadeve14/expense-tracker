import { useState } from "react";
import Header from "../components/Header";
import Summary from "../components/Summary";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";

export default function Dashboard(){
    const [transactions,setTransactions]=useState([]);
    const [editingTransaction,setEditingTransaction]=useState(null);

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
const updateTransaction=(updateTransaction)=>{
    setTransactions((prev)=>{
        return prev.map((transaction)=>{
            if(transaction.id===updateTransaction.id)
            {
                return updateTransaction;
            }
            return transaction;
        });
    })
}
const handleEditingTransaction=(transaction)=>{
    setEditingTransaction(transaction);
}
const clearEditingTransaction=()=>{
    setEditingTransaction(null);
}
    return(
        <div className="min-h-screen bg-[#090909] text-[#f5f5f5]" >
        <Header />
        <Summary transactions={transactions}/>
        <TransactionForm onAddTransaction={addTransaction} editingTransaction={editingTransaction} updateTransaction={updateTransaction} clearEditingTransaction={clearEditingTransaction}/>
        <TransactionList transactions={transactions} onDeleteTransaction={deleteTransaction} onEditTransaction={handleEditingTransaction}/>
        </div>
    )
}