import "./DataFill.css";

function DataFill() {
  const total = 100.0;
  const categories = [
    "Food",
    "Transport",
    "Entertainment",
    "Shopping",
    "Grocery",
    "Health",
    "Education",
    "Travel",
    "Personal Care",
    "Gifts",
    "Subscriptions",
  ];
  const addTotal = () => {
    alert("Welcome to Daily Expense Tracker!");
  }
  const onChangeFn = () => {
    alert("stage changed");
  }
  return (
    
    <div className="expense-card">
      <div className="form-group">
        <label htmlFor="amount">Amount</label>
        <input id="amount" type="number" placeholder="Enter Amount" />
      </div>
      <div className="form-group">
        <label htmlFor="category">Category</label>
        <select id="category" defaultValue="" onChange={onChangeFn}>
          <option value="" disabled>
            Select Category
          </option>
          {categories.map((category) => (
            <option key={category} value={category.toLowerCase()}>
              {category}
            </option>
          ))}
        </select>
      </div>
      <div className="button-group">
        <button className="add-button" onClick={addTotal}>
          Add Expense
        </button>
        <button className="reset-button">Reset</button>
      </div>
      <hr />
      <div className="total-section">
        <h2>Total Expenses</h2>
        <div className="total-amount">
          <span className="rupee">₹</span>
          <span>{total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

export default DataFill;
