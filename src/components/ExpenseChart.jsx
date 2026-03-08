import React from "react";
import {PieChart,Pie,Cell,Tooltip} from "recharts";

const COLORS = [
"#0088FE",
"#00C49F",
"#FFBB28",
"#FF8042",
"#AF19FF"
];

function ExpenseChart({expenses}){

const data = [];

expenses.forEach((exp)=>{

const found = data.find(
(d)=> d.name === exp.category
);

if(found){
found.value += Number(exp.amount);
}else{
data.push({
name:exp.category,
value:Number(exp.amount)
});
}

});

return(

<div className="chart-container">

<h3>Expense Analytics</h3>

<PieChart width={250} height={250}>

<Pie
data={data}
dataKey="value"
outerRadius={90}
label
>

{data.map((entry,index)=>(
<Cell
key={index}
fill={COLORS[index % COLORS.length]}
/>
))}

</Pie>

<Tooltip/>

</PieChart>

</div>

);

}

export default ExpenseChart;