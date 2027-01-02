import { useEffect, useState } from "react";
import Header from "../components/Header";
import Summary from "../components/Summary";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import TransactionFilters from "../components/TransactionFilters";

export default function Dashboard() {
    const [transactions, setTransactions] = useState(() => {
        const retrieveTransactions = localStorage.getItem("transactions");
        if (!retrieveTransactions)
            return [];

        return JSON.parse(retrieveTransactions)
    });
    const [editingTransaction, setEditingTransaction] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    useEffect(() => {
        localStorage.setItem("transactions", JSON.stringify(transactions));
    }, [transactions])

    const addTransaction = (transaction) => {
        setTransactions((prev) => [...prev, transaction]);
    }

    const deleteTransaction = (id) => {
        setTransactions((prev) => {
            return prev.filter((transaction) => {
                return transaction.id !== id;
            });
        })
    }
    const updateTransaction = (updatedTransaction) => {
        setTransactions((prev) => {
            return prev.map((transaction) => {
                if (transaction.id === updatedTransaction.id) {
                    return updatedTransaction;
                }
                return transaction;
            });
        })
    }
    const handleEditingTransaction = (transaction) => {
        setEditingTransaction(transaction);
    }
    const clearEditingTransaction = () => {
        setEditingTransaction(null);
    }
    const handleSearchChange = (value) => {
        setSearchTerm(value);
    }
    const filteredTransactions = transactions.filter((transaction) => {
        const matchesSearch = transaction.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === "All"
            || selectedCategory === transaction.category;

        return matchesSearch && matchesCategory;
    })
    return (
        <div className="min-h-screen bg-[#090909] text-[#f5f5f5]" >
            <Header />
            <Summary transactions={transactions} />
            <TransactionForm onAddTransaction={addTransaction} editingTransaction={editingTransaction} updateTransaction={updateTransaction} clearEditingTransaction={clearEditingTransaction} />
            <TransactionFilters searchTerm={searchTerm} onSearchChange={handleSearchChange} selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />
            <TransactionList transactions={filteredTransactions} onDeleteTransaction={deleteTransaction} onEditTransaction={handleEditingTransaction} />
        </div>
    )
}