import { Trash2, Pencil } from "lucide-react";
export default function TransactionItem({ transaction, onDeleteTransaction, onEditTransaction }) {
    const formatter = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    });
    return (
        <section className=" rounded-xl border border-[#303038] bg-[#19191f] p-5 transition duration-200 hover:border-[#a78bfa]/40 hover:bg-[#1d1d24]">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <p className="font-semibold text-[#f5f5f5]">
                        {transaction.title}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-[#85858f]">
                        <span className="rounded-md bg-[#a78bfa]/10 px-2 py-1 text-xs font-medium text-[#c4b5fd]">
                            {transaction.category}
                        </span>
                        <span>.</span>
                        <span>{transaction.date}</span>
                    </div>
                </div>
                <p className={`shrink-0 text-base font-semibold tabular-nums ${transaction.type === 'income' ? "text-[#86d6a0]" : "text-[#e69a9a]"}`}>
                    {transaction.type === 'income' ? "+" : "-"}{" "}
                    {formatter.format(transaction.amount)}
                </p>
                <div className="flex shrink-0 items-center gap-3">
                <button onClick={() => onDeleteTransaction(transaction.id)}
                   className="shrink-0 rounded-lg bg-[#e69a9a]/10 p-2 text-[#e69a9a] transition duration-200 hover:scale-105 hover:bg-[#e69a9a]/20"
                    title="Delete transaction" aria-label={`Delete ${transaction.title}`}>
                    <Trash2 size={18} />
                </button>
                <button onClick={() => onEditTransaction(transaction)} title="Edit transaction" className="shrink-0 rounded-lg bg-[#a78bfa]/10 p-2 text-[#a78bfa] transition hover:bg-[#a78bfa]/20" aria-label={`Edit ${transaction.title}`}>
                    <Pencil size={18} />
                </button>
                </div>
            </div>
        </section>
    )
}
