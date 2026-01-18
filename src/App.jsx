import React, { useState, useEffect } from "react";
import AthleteList from "./components/AthleteList";
import AddAthleteForm from "./components/AddAthleteForm";
import {
  getAllAthletes,
  addAthlete,
  deleteAthlete
} from "./api/athleteApi";

function App() {
  const [athletes, setAthletes] = useState([]);

  const fetchAthletes = async () => {
    const data = await getAllAthletes();
    setAthletes(data);
  };

  useEffect(() => {
    fetchAthletes();
  }, []);

  // ✅ Add athlete
  const handleAddAthlete = async (athlete) => {
    await addAthlete(athlete);
    fetchAthletes();
  };

  // ✅ Delete athlete (coach)
  const handleDeleteAthlete = async (id) => {
    await deleteAthlete(id);
    fetchAthletes();
  };

  return (
    <div className="container">
      <h1>Athlete Performance Tracker</h1>

      <AddAthleteForm onAdd={handleAddAthlete} />

      {/* pass delete function */}
      <AthleteList
        athletes={athletes}
        onDelete={handleDeleteAthlete}
      />
    </div>
  );
}

export default App;
