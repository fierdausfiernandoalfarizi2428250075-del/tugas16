import React, { useState, useEffect } from 'react';
import AddFamilyMember from './components/AddFamilyMember';
import FamilyList from './components/FamilyList';
import './App.css';

const App = () => {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    // Mengambil data keluarga dari data.json
    const fetchData = async () => {
      const response = await fetch('/data.json');
      const data = await response.json();
      setMembers(data.members);
    };

    fetchData();
  }, []);

  const handleAddMember = (newMember) => {
    setMembers((prevMembers) => [...prevMembers, newMember]);
  };

  const handleDeleteMember = (id) => {
    setMembers((prevMembers) => prevMembers.filter(member => member.id !== id));
  };

  return (
    <div className="App">
      <h1>Data Kependudukan Keluarga</h1>
      <AddFamilyMember onAddMember={handleAddMember} />
      <FamilyList members={members} onDeleteMember={handleDeleteMember} />
    </div>
  );
};

export default App;
