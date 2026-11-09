import { useState, useRef, useEffect } from "react";

import ExpensesTable from "./elements/ExpensesTable";
import { useNavigate } from "react-router-dom";
import PageTitle from "../../layouts/PageTitle";
import expensesApi from "../../../api/expensesApi";
import { toast } from "react-toastify";

const Expenses = () => {
  const [expenseTitle, setExpenseTitle] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseCategory, setExpenseCategory] = useState("");
  const [expenseDate, setExpenseDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [expenseDescription, setExpenseDescription] = useState("");
  const [expenses, setExpenses] = useState([]);

  const nav = useNavigate();

  const submitHandle = async (e) => {
    try {
      e.preventDefault();
      const data = {
        title: expenseTitle,
        amount: expenseAmount,
        category: expenseCategory,
        date: expenseDate,
        description: expenseDescription,
      };
      await expensesApi.postNewExpense(data);
      toast.success("✅ Member added successfully!");
    } catch (error) {
      toast.error(`❌ Cannot add Expense: ${expenseTitle}`);
      return error;
    }
  };

  const fetchExpense = async () => {
    try {
      const { data } = await expensesApi.getAll();
      setExpenses(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchExpense();
  }, []);

  return (
    <>
      <PageTitle motherMenu={"Dashboard"} activeMenu={"Finance"} />
      <div className="container-fluid">
        <div className="row">
          <div className="col-xxl-3 col-xl-4">
            <div className="card h-auto">
              <div className="card-header">
                <h4 className="card-title">Add New Expense </h4>
              </div>
              <div className="card-body">
                <form>
                  <div className="form-group mb-3">
                    <label className="form-label"> Expense Title</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Expense Title"
                      value={expenseTitle}
                      onChange={(e) => setExpenseTitle(e.target.value)}
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label className="form-label"> Amount</label>
                    <div className="input-group">
                      <div className="input-group-text">TND</div>
                      <input
                        type="text"
                        className="form-control"
                        value={expenseAmount}
                        onChange={(e) => setExpenseAmount(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="form-group mb-3">
                    <label className="form-label"> Category</label>
                    <select
                      id="statusFilter"
                      className="selectpicker form-select"
                      value={expenseCategory}
                      onChange={(e) => setExpenseCategory(e.target.value)}
                    >
                      <option value="">Select category</option>
                      <option value="rent">Rent</option>
                      <option value="salary">Salary</option>
                      <option value="equipment">Equipment</option>
                      <option value="maintenance">Maintenance</option>
                      <option value="other">other</option>
                    </select>
                  </div>

                  <div className="form-group mb-3">
                    <label className="form-label">Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={expenseDate}
                      onChange={(e) => setExpenseDate(e.target.value)}
                    />
                  </div>

                  <div className="form-group mb-3">
                    <label className="form-label">Description</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="..."
                      value={expenseDescription}
                      onChange={(e) => setExpenseDescription(e.target.value)}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={submitHandle}
                    className="btn btn-primary"
                  >
                    Save
                  </button>
                </form>
              </div>
            </div>
          </div>
          <div className="col-xxl-9 col-xl-8">
            <ExpensesTable expenses={expenses} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Expenses;
