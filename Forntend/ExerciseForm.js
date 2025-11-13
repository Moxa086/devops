import React, { useState } from 'react';
import axios from 'axios';

function ExerciseForm() {
  const [username, setUsername] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/exercises', {
        username,
        description,
        duration: Number(duration)
      });
      alert('Exercise logged!');
      setUsername('');
      setDescription('');
      setDuration('');
    } catch (err) {
      console.error(err);
      alert('Error logging exercise');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required /><br/><br/>
      <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required /><br/><br/>
      <input placeholder="Duration (min)" type="number" value={duration} onChange={(e) => setDuration(e.target.value)} required /><br/><br/>
      <button type="submit">Add Exercise</button>
    </form>
  );
}

export default ExerciseForm;
