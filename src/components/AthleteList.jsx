import React from "react";

function AthleteList({ athletes, onDelete }) {
  const userRole = "coach";

  return (
    <table border="1" width="100%">
      <thead>
        <tr>
          <th>Name</th>
          <th>Age</th>
          <th>Gender</th>
          <th>Sport</th>
          <th>Performance</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {athletes.map((athlete) => (
          <tr key={athlete._id}>
            <td>{athlete.name}</td>
            <td>{athlete.age}</td>
            <td>{athlete.gender}</td>
            <td>{athlete.sport}</td>
            <td>{athlete.performanceScore}</td>

            <td>
              {userRole === "coach" && (
                <button
                  onClick={() => onDelete(athlete._id)}
                  style={{
                    background: "red",
                    color: "white",
                    border: "none",
                    padding: "5px 10px",
                    cursor: "pointer",
                    borderRadius:"15px",
                  }}
                >
                  Delete
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default AthleteList;
