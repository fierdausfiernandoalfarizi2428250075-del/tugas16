import React, { useState, useEffect } from 'react';

const EditFamilyMember = ({ memberToEdit, onSave, onCancel }) => {
  // State untuk menyimpan data yang diedit
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [placeOfBirth, setPlaceOfBirth] = useState('');
  const [dob, setDob] = useState('');
  const [job, setJob] = useState('');

  // Mengisi form dengan data yang ada ketika komponen di-render
  useEffect(() => {
    if (memberToEdit) {
      setName(memberToEdit.name);
      setRelationship(memberToEdit.relationship);
      setPlaceOfBirth(memberToEdit.place_of_birth);
      setDob(memberToEdit.dob);
      setJob(memberToEdit.job);
    }
  }, [memberToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedMember = { ...memberToEdit, name, relationship, placeOfBirth, dob, job };
    onSave(updatedMember);  // Mengirimkan data yang sudah diperbarui
  };

  return (
    <div>
      <h2>Edit Anggota Keluarga</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nama"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Hubungan"
          value={relationship}
          onChange={(e) => setRelationship(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Tempat Lahir"
          value={placeOfBirth}
          onChange={(e) => setPlaceOfBirth(e.target.value)}
          required
        />
        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Pekerjaan"
          value={job}
          onChange={(e) => setJob(e.target.value)}
          required
        />
        <button type="submit">Simpan Perubahan</button>
        <button type="button" onClick={onCancel}>Batal</button>
      </form>
    </div>
  );
};

export default EditFamilyMember;
