export default function TransactionItem({transaction}){
   const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
});
    return(
        <section className="rounded-xl border border-[#303038] bg-[#19191f] p-4">
            <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <p className="font-medium text-[#f5f5f5]">
                        {transaction.title}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-[#b4b4be]">
                        <span>{transaction.category}</span>
                        <span>.</span>
                        <span>{transaction.date}</span>
                    </div>
                </div>
                <p className={`shrink-0 font-semibold ${transaction.type==='income'?"text-[#86d6a0]":"text-[#e69a9a]"}`}>
                    {transaction.type==='income'?"+":"-"}{" "}
                    {formatter.format(transaction.amount)}
                </p>
            </div>
        </section>
    )
}
