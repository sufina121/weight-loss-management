import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isLoggedIn, logoutUser } from "../utils/auth";
import {
  addWeight,
  getWeights,
  updateWeight,
  deleteWeight,
  hasAddedToday,
} from "../services/weightservice";

function Dashboard() {
  const navigate = useNavigate();

  const [weight, setWeight] = useState("");
  const [weights, setWeights] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Weight loss calculation
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/login");
    }
    setWeights(getWeights());
  }, [navigate]);

  const handleAddWeight = () => {
    if (!weight) {
      alert("Please enter weight");
      return;
    }

    if (hasAddedToday() && editIndex === null) {
      alert("You can add only one weight per day");
      return;
    }

    const newWeight = {
      value: Number(weight),
      date: new Date().toISOString(),
    };

    if (editIndex !== null) {
      updateWeight(editIndex, newWeight);
      setEditIndex(null);
    } else {
      addWeight(newWeight);
    }

    setWeight("");
    setWeights(getWeights());
  };

  const handleEdit = (index) => {
    setWeight(weights[index].value);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    deleteWeight(index);
    setWeights(getWeights());
  };

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  // Pagination logic
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedWeights = weights.slice(
    startIndex,
    startIndex + itemsPerPage
  );
  const totalPages = Math.ceil(weights.length / itemsPerPage);

  // ✅ FIXED weight loss calculation
  const calculateWeightLoss = () => {
    if (!fromDate || !toDate) {
      alert("Please select both dates");
      return;
    }

    const from = new Date(fromDate);
    const to = new Date(toDate);
    to.setHours(23, 59, 59, 999); // include full end day

    const filtered = weights
      .filter((w) => {
        const d = new Date(w.date);
        return d >= from && d <= to;
      })
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    if (filtered.length < 2) {
      alert("Not enough data between selected dates");
      return;
    }

    const startWeight = Number(filtered[0].value);
    const endWeight = Number(filtered[filtered.length - 1].value);

    setResult(startWeight - endWeight);
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <button onClick={handleLogout}>Logout</button>

      <hr />

      <h3>{editIndex !== null ? "Edit Weight" : "Add Weight"}</h3>

      <input
        type="number"
        placeholder="Enter weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />
      <button onClick={handleAddWeight}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <hr />

      <h3>Weight History</h3>

      <ul>
        {paginatedWeights.map((w, index) => {
          const actualIndex = startIndex + index;
          return (
            <li key={actualIndex}>
              {w.value} kg — {new Date(w.date).toLocaleString()}
              <button onClick={() => handleEdit(actualIndex)}>Edit</button>
              <button onClick={() => handleDelete(actualIndex)}>Delete</button>
            </li>
          );
        })}
      </ul>

      {/* Pagination */}
      <div>
        {Array.from({ length: totalPages }).map((_, i) => (
          <button key={i} onClick={() => setCurrentPage(i + 1)}>
            {i + 1}
          </button>
        ))}
      </div>

      <hr />

      <h3>Find Weight Loss Between Two Dates</h3>

      <input
        type="date"
        value={fromDate}
        onChange={(e) => setFromDate(e.target.value)}
      />

      <input
        type="date"
        value={toDate}
        onChange={(e) => setToDate(e.target.value)}
      />

      <br />
      <br />

      <button onClick={calculateWeightLoss}>Calculate</button>

      {result !== null && (
        <p>
          Weight difference: <b>{result} kg</b>
        </p>
      )}
    </div>
  );
}

export default Dashboard;