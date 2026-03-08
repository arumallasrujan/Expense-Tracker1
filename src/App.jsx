import React, { useState } from "react";
import Register from "./components/Register";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";

function App() {
  const [step, setStep] = useState(1); 
  const [user, setUser] = useState("");
  const [salary, setSalary] = useState(0);
  const [expenses, setExpenses] = useState([]);

  const handleNameSubmit = (name) => {
    setUser(name);
    setStep(2); 
  };

  const handleIncomeSubmit = (income) => {
    setSalary(Number(income));
    setStep(3); 
  };

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (id) => {
    const updated = expenses.filter((e) => e.id !== id);
    setExpenses(updated);
  };

  if (step === 1) {
    return <Register onNameSubmit={handleNameSubmit} step={1} />;
  }
    
  else if (step === 2) {
    return <Register onIncomeSubmit={handleIncomeSubmit} step={2} user={user} />;
  }
  
  else {
    return (
      <>
        <Navbar user={user} />
        <Dashboard
          salary={salary}
          expenses={expenses}
          addExpense={addExpense}
          deleteExpense={deleteExpense}
        />
      </>
    );
  }
}

export default App;
