import React from 'react';

const FamilyList = ({ members, onDeleteMember }) => {
  return (
    <div>
      <h2>Daftar Anggota Keluarga</h2>
      <table border="1" cellPadding="10" style={{ width: "100%", marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Nama</th>
            <th>Hubungan</th>
            <th>Tempat Lahir</th>
            <th>Tanggal Lahir</th>
            <th>Pekerjaan</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id}>
              <td>{member.name}</td>
              <td>{member.relationship}</td>
              <td>{member.place_of_birth}</td>
              <td>{member.dob}</td>
              <td>{member.job}</td>
              <td>
                <button onClick={() => onDeleteMember(member.id)}>Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FamilyList;
