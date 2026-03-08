import React,{useState} from "react";

function ExpenseForm({addExpense}){

const [amount,setAmount] = useState("");
const [category,setCategory] = useState("Food");
const [other,setOther] = useState("");

const submit = (e)=>{

e.preventDefault();

const finalCategory =
category === "Others" ? other : category;

const expense = {
id:Date.now(),
amount,
category:finalCategory
};

addExpense(expense);

setAmount("");
setOther("");

};

return(

<form className="form" onSubmit={submit}>

<input
type="number"
placeholder="Expense amount"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
required
/>

<select
value={category}
onChange={(e)=>setCategory(e.target.value)}
>

<option>Food</option>
<option>PG</option>
<option>Travel</option>
<option>Shopping</option>
<option>Bills</option>
<option>Entertainment</option>
<option>Others</option>

</select>

{category === "Others" && (

<input
type="text"
placeholder="Enter Category"
value={other}
onChange={(e)=>setOther(e.target.value)}
required
/>

)}

<button>Add Expense</button>

</form>

);

}

export default ExpenseForm;