import TransactionItem from "./TransactionItem";

export default function TransactionList({ transactions, onDeleteTransaction, onEditTransaction }) {
    return (
        <>
            {
                transactions.length === 0 ? (
                    <div className="mx-6 my-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#303038] bg-[#19191f] px-6 py-12 text-center lg:mx-auto lg:max-w-3xl">
                        <p className="text-lg font-semibold text-[#f5f5f5]">
                            No transactions found
                        </p>
                        <p className="mt-2 text-sm text-[#85858f]">
                            Add a transaction or try changing your search and filters.
                        </p>
                    </div>
                ) : (

                    <div className="mx-6 my-6 flex max-w-3xl flex-col gap-4 lg:mx-auto">
                        <h2 className="mb-4 text-lg font-semibold text-[#f5f5f5]">
                            Recent Transactions
                        </h2>
                        {
                            transactions.map((transaction) => (
                                <TransactionItem key={transaction.id} transaction={transaction} onDeleteTransaction={onDeleteTransaction} onEditTransaction={onEditTransaction} />
                            ))
                        }
                    </div>
                )
            }
        </>
    )
}