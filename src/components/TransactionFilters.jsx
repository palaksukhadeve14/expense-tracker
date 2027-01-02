export default function TransactionFilters({ selectedCategory, onCategoryChange, searchTerm, onSearchChange }) {
    return (
        <section className="mx-6 my-6 grid max-w-3xl grid-cols-1 gap-4 md:grid-cols-2 lg:mx-auto">
            <input
                type="text"
                value={searchTerm}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search Transaction"
                className="w-full rounded-lg border border-[#303038] bg-[#22222a] px-4 py-3 text-[#f5f5f5] outline-none placeholder:text-[#85858f] focus:border-[#a78bfa]"
            />

            <select
                value={selectedCategory}
                onChange={(event) => onCategoryChange(event.target.value)}
                className="w-full rounded-lg border border-[#303038] bg-[#22222a] px-4 py-3 text-[#f5f5f5] outline-none focus:border-[#a78bfa]"
            >
                <option value="All">All Categories</option>
                <option value="food">Food</option>
                <option value="shopping">Shopping</option>
                <option value="transport">Transport</option>
                <option value="entertainment">Entertainment</option>
                <option value="bills">Bills</option>
                <option value="health">Health</option>
                <option value="education">Education</option>
                <option value="salary">Salary</option>
                <option value="other">Other</option>
            </select>
        </section>
    );
}