import React, { useState, useEffect } from "react";
import axios from "axios";
import "./form.css";
import { useNavigate, useParams } from "react-router-dom";

export default function EditPeserta() {
  const { id } = useParams();
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [no_hp, setNoHp] = useState("");
  const [webinarId, setWebinarId] = useState("");
  const [webinar, setWebinar] = useState([]);

  const navigate = useNavigate();

  const loadPeserta = async () => {
    const res = await axios.get(`http://localhost:5000/peserta/${id}`);
    setNama(res.data.nama);
    setEmail(res.data.email);
    setNoHp(res.data.no_hp);
    setWebinarId(res.data.webinar_id);
  };

  const loadWebinar = async () => {
    const res = await axios.get("http://localhost:5000/webinar");
    setWebinar(res.data);
  };

  useEffect(() => {
    loadPeserta();
    loadWebinar();
  }, []);

  const updateData = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:5000/peserta/${id}`, {
      nama, email, no_hp, webinar_id: webinarId
    });

    navigate("/");
  };

  return (
    <div className="container">
      <h2>Edit Peserta</h2>

      <form onSubmit={updateData} className="form-box">
        <input value={nama} onChange={(e) => setNama(e.target.value)} />
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
        <input value={no_hp} onChange={(e) => setNoHp(e.target.value)} />

        <select value={webinarId} onChange={(e) => setWebinarId(e.target.value)}>
          <option value="">-- PILIH WEBINAR --</option>
          {webinar.map((w) => (
            <option key={w.id} value={w.id}>{w.judul}</option>
          ))}
        </select>

        <button className="btn-save">Update</button>
      </form>
    </div>
  );
}
