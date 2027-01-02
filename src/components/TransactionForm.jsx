import { useState, useEffect } from "react";

export default function TransactionForm({ onAddTransaction, editingTransaction, updateTransaction, clearEditingTransaction }) {
    const [formData, setFormData] = useState({
        title: "",
        amount: "",
        type: "expense",
        category: "",
        date: ''
    })
    const [error, setError] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }))
        setError("");
    }
    const handleSubmit = (event) => {
        event.preventDefault();
        const { title, amount, category, date } = formData;
        const numericAmount = Number(amount);
        if (!title.trim() || !Number.isFinite(numericAmount) || numericAmount <= 0 || !category || !date) {
            setError("every field is required");
            return;
        }
        if (editingTransaction) {
            const updatedTransaction = {
                id: editingTransaction.id,
                title: title,
                amount: numericAmount,
                type: formData.type,
                category: category,
                date: date
            };
            updateTransaction(updatedTransaction);
            clearEditingTransaction();
        }
        else {
            const newTransaction = {
                id: crypto.randomUUID(),
                title: formData.title,
                amount: numericAmount,
                type: formData.type,
                category: formData.category,
                date: formData.date
            }

            onAddTransaction(newTransaction);
        }
        setFormData({
            title: "",
            amount: "",
            type: "expense",
            category: "",
            date: ""
        });
        setError("");
    }

    const handleCancel=()=>{
        clearEditingTransaction();
        setFormData({
            title:"",
            amount:"",
            type:"expense",
            category:"",
            date:""
        });
        setError("");
    }


    useEffect(() => {
        if (editingTransaction) {
            setFormData({
                ...editingTransaction,
                amount: String(editingTransaction.amount)
            })
        }
    }, [editingTransaction])
    return (
        <section className="mx-6 my-6 rounded-2xl border border-[#303038] bg-[#19191f] p-6">
            <h2 className="mb-6 text-lg font-semibold text-[#f5f5f5]">
                {editingTransaction ? "Edit Transaction" : "Add Transaction"}
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="flex flex-col gap-2 md:col-span-2">
                    <label htmlFor="title" className="text-sm text-[#b4b4be]">Title</label>
                    <input value={formData.title} onChange={handleChange} id="title" name="title" type="text" placeholder="e.g. Monthly salary"
                        className="rounded-lg border border-[#303038] bg-[#22222a] px-4 py-3 text-[#f5f5f5] outline-none focus:border-[#a78bfa]" />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="amount" className="text-sm text-[#b4b4be]">Amount</label>
                    <input value={formData.amount} onChange={handleChange} id="amount" name="amount" type="number" placeholder="Enter Amount"
                        step="0.01"
                        min="0"
                        className="rounded-lg border border-[#303038] bg-[#22222a] px-4 py-3 text-[#f5f5f5] outline-none focus:border-[#a78bfa]" />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="type" className="text-sm text-[#b4b4be]">Type</label>
                    <select value={formData.type} onChange={handleChange} id="type" name="type"
                        className="rounded-lg border border-[#303038] bg-[#22222a] px-4 py-3 text-[#f5f5f5] outline-none focus:border-[#a78bfa]">
                        <option value="expense">Expense</option>
                        <option value="income">Income</option>
                    </select>
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="category" className="text-sm text-[#b4b4be]">Category</label>
                    <select value={formData.category} onChange={handleChange} id="category" name="category"
                        className="rounded-lg border border-[#303038] bg-[#22222a] px-4 py-3 text-[#f5f5f5] outline-none focus:border-[#a78bfa]">
                        <option value="">Select Categorys</option>
                        <option value="food">Food</option>
                        <option value="transport">Transport</option>
                        <option value="shopping">Shopping</option>
                        <option value="bills">Bills</option>
                        <option value="entertainment">Entertainment</option>
                        <option value="health">Health</option>
                        <option value="education">Education</option>
                        <option value="salary">Salary</option>
                        <option value="other">Other</option>
                    </select>
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="date" className="text-sm text-[#b4b4be]">Date</label>
                    <input value={formData.date} onChange={handleChange} id="date" name="date" type="date"
                        className="rounded-lg border border-[#303038] bg-[#22222a] px-4 py-3 text-[#f5f5f5] outline-none focus:border-[#a78bfa]" />
                </div>
                {error && (
                    <p className="mb-4 text-lg text-[#e69a9a] md:col-span-2">{error}</p>
                )}
                <button type="submit"
                    className="rounded-lg bg-[#a78bfa] px-4 py-3 font-medium text-[#090909] transition hover:bg-[#9275e8] md:col-span-2">{editingTransaction ? "Edit Transaction" : "Add Transaction"}</button>
                {
                    editingTransaction &&
                    (
                        <button
                        type="button"
                        onClick={handleCancel}
                        className="rounded-lg border border-[#303038] bg-[#22222a] px-4 py-3 font-medium text-[#b4b4be] transition hover:bg-[#303038] md:col-span-2">Cancel Editing</button>
                    )
                }
            </form>
        </section>
    )
}