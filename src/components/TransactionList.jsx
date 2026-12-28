import TransactionItem from "./TransactionItem";

export default function TransactionList({transactions}){
    
    return(
        <>
       {
        transactions.length===0?(
            <p>No Transaction yet</p>
        ):(
            <div className="flex flex-col gap-3">
                {
            transactions.map((transaction)=>(
                <TransactionItem key={transaction.id} transaction={transaction} />
            ))
        }
            </div>
        )
       }
        </>
    )
}