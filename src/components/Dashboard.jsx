import React from "react";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";
import ExpenseChart from "./ExpenseChart";

function Dashboard({salary,expenses,addExpense,deleteExpense}){

const totalExpense = expenses.reduce(
(sum,e)=> sum + Number(e.amount),0
);

const balance = salary - totalExpense;

const overspent = totalExpense > salary;

return(

<div className="dashboard">

<div className="cards">

<div className="card">
<h3>Salary</h3>
<p>₹ {salary}</p>
</div>

<div className="card">
<h3>Total Expense</h3>
<p>₹ {totalExpense}</p>
</div>

<div className="card">
<h3>Balance</h3>

<p style={{color:overspent ? "red":"green"}}>
₹ {balance}
</p>

{overspent && (
<p className="warning">⚠ Overspent!</p>
)}

</div>

</div>

<ExpenseForm addExpense={addExpense}/>

<ExpenseChart expenses={expenses}/>

<ExpenseList
expenses={expenses}
deleteExpense={deleteExpense}
/>

</div>

);

}

export default Dashboard;