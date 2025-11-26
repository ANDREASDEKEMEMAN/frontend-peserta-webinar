import React, { useState, useEffect } from "react";
import axios from "axios";
import "./form.css";
import { useNavigate } from "react-router-dom";

export default function AddPeserta() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [no_hp, setNoHp] = useState("");
  const [webinarId, setWebinarId] = useState("");
  const [webinar, setWebinar] = useState([]);

  const navigate = useNavigate();

  const getWebinar = async () => {
    const res = await axios.get("http://localhost:5000/webinar");
    setWebinar(res.data);
  };

  useEffect(() => {
    getWebinar();
  }, []);

  const savePeserta = async (e) => {
    e.preventDefault();

    if (!webinarId) {
      alert("Webinar wajib dipilih!");
      return;
    }

    await axios.post("http://localhost:5000/peserta", {
      nama, email, no_hp, webinar_id: webinarId
    });

    navigate("/");
  };

  return (
    <div className="container">
      <h2>Tambah Peserta</h2>

      <form onSubmit={savePeserta} className="form-box">
        <input placeholder="Nama" value={nama} onChange={(e) => setNama(e.target.value)} />
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input placeholder="No HP" value={no_hp} onChange={(e) => setNoHp(e.target.value)} />

        <select value={webinarId} onChange={(e) => setWebinarId(e.target.value)}>
          <option value="">-- PILIH WEBINAR --</option>
          {webinar.map((w) => (
            <option key={w.id} value={w.id}>{w.judul}</option>
          ))}
        </select>

        <button className="btn-save">Simpan</button>
      </form>
    </div>
  );
}
