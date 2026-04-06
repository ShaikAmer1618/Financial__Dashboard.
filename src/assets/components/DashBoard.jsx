import { useState } from "react";
function DashBoard(){
     const [role, setRole] = useState("viewer");
    const initialData = [
    { id: 1, date: "2024-04-10", amount: 2500, category: "Salary", type: "income" },
    { id: 2, date: "2024-04-12", amount: 200, category: "Food", type: "expense" },
    { id: 3, date: "2024-04-15", amount: 500, category: "Travel", type: "expense" }
];

  const [transactions, setTransactions] = useState(initialData);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = transactions
    .filter(i => i.category.toLowerCase().includes(search.toLowerCase()))
    .filter(i => (filter === "all" ? true : i.type === filter));

    
  const income = transactions.filter(t => t.type === "income").reduce((a, b) => a + b.amount, 0);
  const expense = transactions.filter(t => t.type === "expense").reduce((a, b) => a + b.amount, 0);
  const balance = income - expense;


   const addTransaction = () => {
    const newItem = {
      id: Date.now(),
      date: "2024-04-20",
      amount: 300,
      category: "Shopping",
      type: "expense"
    };
    setTransactions([...transactions, newItem]);
  };

    return(
        <div className="container">
            <div className="row dashboard-bg">
                <div className="col-12 dashboard-header bg-dark py-4 mb-4">
                 <div className="d-flex justify-content-between align-items-center">
                        <div>
                        <label htmlFor="role" className="role-text me-2">Role :</label>
                        <select
                            id="role"
                            value={role}
                            className="role-dropdown"
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="viewer">Viewer</option>
                            <option value="admin">Admin</option>
                        </select>
                        </div>

                        <div>
                        {role === "admin" && (
                            <button className="admin-button" onClick={addTransaction}>
                            Add Transaction
                            </button>
                        )}
                        </div>
                    </div>
                </div>

               
               <div className="row mt-4">

  
                <div className="col-12 col-sm-6 col-md-4 mb-4">
                    <div className="money-card bg-success text-white d-flex align-items-center gap-3">
                    <div className="icon">
                        <i className="fa-solid fa-wallet"></i>
                    </div>
                    <div>
                        <h6 className="mb-1">Total Income</h6>
                        <h4 className="mb-0">₹{income}</h4>
                    </div>
                    </div>
                </div>

                <div className="col-12 col-sm-6 col-md-4 mb-4">
                    <div className="money-card bg-danger text-white d-flex align-items-center gap-3">
                    <div className="icon">
                        <i className="fa-solid fa-down-long"></i>
                    </div>
                    <div>
                        <h6 className="mb-1">Total Expense</h6>
                        <h4 className="mb-0">₹{expense}</h4>
                    </div>
                    </div>
                </div>

                <div className="col-12 col-sm-6 col-md-4 mb-4">
                    <div className="money-card bg-primary text-white d-flex align-items-center gap-3">
                    <div className="icon">
                        <i className="fa-solid fa-coins"></i>
                    </div>
                    <div>
                        <h6 className="mb-1">Balance</h6>
                        <h4 className="mb-0">₹{balance}</h4>
                    </div>
                    </div>
                </div>
                </div>
    
                <div className="row input-bg">
                  <div className="col-12 col-md-6 py-2">
                      <input
                          placeholder="Search category"
                          className="input-style"
                          onChange={(e) => setSearch(e.target.value)}
                      />
                    </div>
                    <div className="col-12 col-md-6 py-2">
                      <select className="transaction-dropdown m-1" onChange={(e) => setFilter(e.target.value)}>
                          <option value="all">All</option>
                          <option value="income">Income</option>
                          <option value="expense">Expense</option>
                      </select>
                  </div>
                  </div>
        
                <div className="row">
  <div className="col-12">
    
    <div className="table-responsive">
      <table className="table table-bordered mt-4 text-center">
        
        <thead className="table-dark">
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan="4">No data</td>
            </tr>
          ) : (
            filtered.map(t => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>{t.category}</td>
                <td>₹{t.amount}</td>
                <td>{t.type}</td>
              </tr>
            ))
          )}
        </tbody>

      </table>
    </div>

  </div>
</div>
              

      <div className="row py-5">
        <div className="col-12 col-sm-6 col-md-4 mb-4">
            <div className="insight-card text-center">
              <img src="/wallet.png" alt="" className="insight-icon" />
              <hr className="insight-line" />
              <h5 className="insight-heading pt-3">Top Spending</h5>
              <h6 className="insight-heading2">Food & Dining</h6>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4 mb-4">
            <div className="insight-card text-center">
              <img src="/calendar (1).png" alt="" className="insight-icon" />
              <hr className="insight-line" />
              <h5 className="insight-heading pt-3">expense</h5>
              <h6 className="insight-heading2">{expense}</h6>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4 mb-4">
            <div className="insight-card text-center">
              <img src="/coins.png" alt="" className="insight-icon" />
              <hr className="insight-line" />
              <h5 className="insight-heading pt-3">Income</h5>
              <h6 className="insight-heading2">{income}</h6>
            </div>
          </div>

</div>
      
            </div>
        </div>
    )
}
export default DashBoard;