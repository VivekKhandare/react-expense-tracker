import { useEffect, useState } from "react";
import "./App.css"

export default function Task1() {
     
    const [expenses, setExpenses] = useState([]);

    const [title, setTitle] = useState("");

    const [amount, setAmount] = useState("");
 
    useEffect(() => {
         const savedExpenses = localStorage.getItem("expenses");

         if(savedExpenses) {
            setExpenses(JSON.parse(savedExpenses));
         }
    },[]);

    useEffect(() => {
         localStorage.setItem("expenses", JSON.stringify(expenses));
    },[expenses]);


    const addExpense = () => {
          if(!title || !amount) return;

          const newExpense = {
              id: Date.now(),
              title,
              amount: Number(amount)
          };

          setExpenses([...expenses, newExpense]);
          setTitle("");
          setAmount("");
    };

    const deleteExpense = (id) => {
         const filtered = expenses.filter((item) => item.id !== id);

         setExpenses(filtered);
    };

    const total = expenses.reduce((sum, item) => sum + item.amount, 0);

    return(
        <>
        <div className="container">

            <h1>Expense Tracker</h1>

            <div className="form">
           <input 
           type="text"
           placeholder="Expense Name"
           value={title}
           onChange={(e) => setTitle(e.target.value)}
           />

           <input
           type="number"
           placeholder="Amount"
           value={amount}
           onChange={(e) => setAmount(e.target.value)}
           />

           <button onClick={addExpense}>Add</button>

            </div>

            <ul className="list">
                {expenses.map((item) => (
                    <li key={item.id}>{item.title} - ${item.amount}
                    
                    <button className="delete" 
                      onClick={() => deleteExpense(item.id)}
                    >Delete</button>
                    </li>
                ))}
            </ul>

            <h2>Total: ${total}</h2>


        </div>
         
        </>
    );
}