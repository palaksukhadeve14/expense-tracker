import TransactionItem from "./TransactionItem";

export default function TransactionList({transactions,onDeleteTransaction,onEditTransaction}){
    return(
        <>
       {
        transactions.length===0?(
            <p>No Transaction yet</p>
        ):(
            <div className="mx-6  max-w-3xl flex flex-col gap-3 lg:mx-auto">
                {
            transactions.map((transaction)=>(
                <TransactionItem key={transaction.id} transaction={transaction} onDeleteTransaction={onDeleteTransaction} onEditTransaction={onEditTransaction} />
            ))
        }
            </div>
        )
       }
        </>
    )
}