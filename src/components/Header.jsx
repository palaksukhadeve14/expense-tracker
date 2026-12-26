export default function Header(){
    const date= new Date().toLocaleDateString('en-GB',{
        day:'2-digit',
        month:'short',
        year:'numeric'
    });
    return(
        <section className="w-full border-b border-[#303038] px-6 py-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h3 className="text-xl font-semibold text-[#f5f5f5]">Expense Tracker</h3>
                    <p className="mt-1 text-sm text-[#b4b4be]">Track your money. Stay in Control</p>
                </div>
                <div>
                    <p className="text-xs font-medium tracking-widest text-[#85858f]">TODAY</p>
                    <p className="mt-1 text-sm font-medium text-[#f5f5f5]">{date}</p>
                </div>
            </div>
        </section>
    )
}