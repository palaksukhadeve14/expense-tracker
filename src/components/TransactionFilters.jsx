export default function TransactionFilters({selectedCategory,onCategoryChange,searchTerm,onSearchChange}){
    return(
        <section className="mx-6 my-6 max-w-3xl lg:mx-auto">
        <input 
        type="text"
        value={searchTerm}
        onChange={(event)=>onSearchChange(event.target.value)}
        placeholder="Search Transaction"
        className="w-full rounded-lg border border-[#303038] bg-[#22222a] px-4 py-3 text-[#f5f5f5] outline-none placeholder:text-[#85858f] focus:border-[#a78bfa]"
        />
        <select value={selectedCategory} onChange={(event)=>onCategoryChange(event.target.value)} 
            className="w-full rounded-lg border border-[#303038] bg-[#22222a] px-4 py-3 text-[#f5f5f5] outline-none focus:border-[#a78bfa]">
            <option value="All">All Categories</option>
            <option>Food</option>
            <option>Shopping</option>
            <option>Transport</option>
            <option>Entertainment</option>
            <option>Bills</option>
            <option>Health</option>
            <option>Education</option>
            <option>Salary</option>
            <option>Other</option>
        </select>
        </section>
    );
}