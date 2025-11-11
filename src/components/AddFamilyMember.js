import React, { useState } from 'react';

const AddFamilyMember = ({ onAddMember }) => {
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [placeOfBirth, setPlaceOfBirth] = useState('');
  const [dob, setDob] = useState('');
  const [job, setJob] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMember = { id: Date.now(), name, relationship, placeOfBirth, dob, job };
    onAddMember(newMember);
    setName('');
    setRelationship('');
    setPlaceOfBirth('');
    setDob('');
    setJob('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Nama" value={name} onChange={(e) => setName(e.target.value)} required />
      <input type="text" placeholder="Hubungan" value={relationship} onChange={(e) => setRelationship(e.target.value)} required />
      <input type="text" placeholder="Tempat Lahir" value={placeOfBirth} onChange={(e) => setPlaceOfBirth(e.target.value)} required />
      <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} required />
      <input type="text" placeholder="Pekerjaan" value={job} onChange={(e) => setJob(e.target.value)} required />
      <button type="submit">Tambah Anggota Keluarga</button>
    </form>
  );
};

export default AddFamilyMember;
