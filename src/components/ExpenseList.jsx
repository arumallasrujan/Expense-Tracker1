import React from "react";

function ExpenseList({expenses,deleteExpense}){

return(

<table>

<thead>
<tr>
<th>Category</th>
<th>Amount</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{expenses.map((e)=>(
<tr key={e.id}>

<td>{e.category}</td>

<td>₹ {e.amount}</td>

<td>
<button
onClick={()=>deleteExpense(e.id)}
className="delete-btn"
>
Delete
</button>
</td>

</tr>
))}

</tbody>

</table>

);

}

export default ExpenseList;