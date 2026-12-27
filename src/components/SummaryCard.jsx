export default function SummaryCard({ title, amount, icon, type }) {
    return (
        <section className="bg-[#19191f] border border-[#303038] rounded-2xl p-5">
            <div className="flex items-center justify-between gap-4">
                <div>
                    <p className="text-[#b4b4be] text-sm font-medium">{title}</p>
                    <p className="mt-3 text-2xl font-semibold text-[#f5f5f5]" >{amount}</p>
                </div>
                <div className={`flex items-center justify-center rounded-xl p-3
            ${type === 'income' ? "bg-[#86d6a0]/10 text-[#86d6a0]"
                        : type === "expense" ? "bg-[#e69a9a]/10 text-[#e69a9a]"
                            : "bg-[#a78bfa]/10 text-[#a78bfa]"} 
                `}>
                    {icon}
                </div>
            </div>
        </section>
    )
}