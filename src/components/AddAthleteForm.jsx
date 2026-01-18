import React, { useState } from "react";

function AddAthleteForm({ onAdd }) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    sport: "",
    heartRate: "",
    speed: "",
    agility: "",
    strength: "",
    reaction: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const heartRate = Number(formData.heartRate);
    const speed = Number(formData.speed);
    const agility = Number(formData.agility);
    const strength = Number(formData.strength);
    const reaction = Number(formData.reaction);
    const age = Number(formData.age);

    // For normalized scores, you need "best" values
    // Here, we can use static example values or you can compute dynamically
    const bestHeartRate = 60; // example: lowest bpm is best
    const bestSpeed = 1.8; // 10m sprint in seconds (lower is better)
    const bestAgility = 6.0; // Zig-Zag run time in seconds (lower is better)
    const bestStrength = 50; // max push-ups count
    const bestReaction = 200; // reaction time in ms (lower is better)

    // Normalize each score to 0-100 (higher is better)
    const heartRateScore = Math.min((bestHeartRate / heartRate) * 100, 100);
    const speedScore = Math.min((bestSpeed / speed) * 100, 100);
    const agilityScore = Math.min((bestAgility / agility) * 100, 100);
    const strengthScore = Math.min((strength / bestStrength) * 100, 100);
    const reactionScore = Math.min((bestReaction / reaction) * 100, 100);

    // Weighted performance (equal weights)
    const performanceScore = Math.round(
      0.2 * heartRateScore +
        0.2 * speedScore +
        0.2 * agilityScore +
        0.2 * strengthScore +
        0.2 * reactionScore
    );

    // Call onAdd with calculated data
    onAdd({
      ...formData,
      age,
      heartRate,
      speed,
      agility,
      strength,
      reaction,
      performanceScore,
    });

    // Reset form
    setFormData({
      name: "",
      age: "",
      gender: "",
      sport: "",
      heartRate: "",
      speed: "",
      agility: "",
      strength: "",
      reaction: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="add-athlete-form">
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="age"
        placeholder="Age"
        value={formData.age}
        onChange={handleChange}
        required
      />
      <select
        name="gender"
        value={formData.gender}
        onChange={handleChange}
        required
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
      <input
        type="text"
        name="sport"
        placeholder="Sport"
        value={formData.sport}
        onChange={handleChange}
      />
      <input
        type="number"
        name="heartRate"
        placeholder="Heart Rate [bpm]"
        value={formData.heartRate}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="speed"
        placeholder="Speed [10m sprint test sec]"
        value={formData.speed}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="agility"
        placeholder="Agility [Zig-Zag Run sec]"
        value={formData.agility}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="strength"
        placeholder="Strength [Push-Up test reps]"
        value={formData.strength}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="reaction"
        placeholder="Reaction [Sound Reaction Test ms]"
        value={formData.reaction}
        onChange={handleChange}
        required
      />
      <button type="submit">Add Athlete</button>
    </form>
  );
}

export default AddAthleteForm;
