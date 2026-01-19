//const Athlete_API_URL = process.env.REACT_APP_API_URL;// Backend URL
const Athlete_API_URL = import.meta.env.VITE_API_URL;

console.log("API URL:", import.meta.env.VITE_API_URL);

export const getAllAthletes = async () => {
  try {
    const res = await fetch(`${Athlete_API_URL}/api/athletes`);
    return await res.json();
  } catch (error) {
    console.error("Error fetching athletes:", error);
    return [];
  }
};

export const addAthlete = async (athlete) => {
  try {
    console.log("Sending athlete:", athlete); // DEBUG
    const res = await fetch(`${Athlete_API_URL}/api/athletes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(athlete),
    });
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    console.error("Error adding athlete:", error);
    return null;
  }
};


export const deleteAthlete = async (id) => {
  try {
    await fetch(`${Athlete_API_URL}/${id}`, {
      method: "DELETE",
    });
  } catch (error) {
    console.error("Delete error:", error);
  }
};
