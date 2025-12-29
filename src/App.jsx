import { useState, useRef, useEffect, useMemo } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  const titleInputRef = useRef(null);

  // Auto focus on title input
  useEffect(() => {
    titleInputRef.current.focus();
  }, []);

  // Add expense
  const addExpense = () => {
    if (!title || !amount) {
      alert("Please fill all fields");
      return;
    }

    const newExpense = {
      id: Date.now(),
      title: title,
      amount: Number(amount),
    };

    setExpenses([...expenses, newExpense]);
    setTitle("");
    setAmount("");
    titleInputRef.current.focus();
  };

  // Delete expense
  const deleteExpense = (id) => {
    const updatedExpenses = expenses.filter((exp) => exp.id !== id);
    setExpenses(updatedExpenses);
  };

  // Total expense calculation
  const totalExpense = useMemo(() => {
    return expenses.reduce((sum, exp) => sum + exp.amount, 0);
  }, [expenses]);

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "400px",
        margin: "auto",
        fontFamily: "Arial",
      }}
    >
      <h2 style={{ textAlign: "center" }}>Expense Tracker</h2>

      <input
        ref={titleInputRef}
        type="text"
        placeholder="Expense title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ width: "100%", padding: "8px" }}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ width: "100%", padding: "8px" }}
      />

      <br /><br />

      <button
        onClick={addExpense}
        style={{ width: "100%", padding: "10px" }}
      >
        Add Expense
      </button>

      <hr />

      <h3>Total Expense: ₹{totalExpense}</h3>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {expenses.map((exp) => (
          <li
            key={exp.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "8px",
            }}
          >
            <span>
              {exp.title} – ₹{exp.amount}
            </span>
            <button onClick={() => deleteExpense(exp.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;