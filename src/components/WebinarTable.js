import React, { useEffect, useState } from "react";
import axios from "axios";
import "./table.css";
import { Link } from "react-router-dom";

export default function WebinarTable() {
  const [webinar, setWebinar] = useState([]);

  const loadWebinar = async () => {
    const res = await axios.get("http://localhost:5000/webinar");
    setWebinar(res.data);
  };

  useEffect(() => {
    loadWebinar();
  }, []);

  return (
    <div className="table-container">
      <h2>Daftar Webinar</h2>

      <table>
        <thead>
          <tr>
            <th>Judul</th>
            <th>Tanggal</th>
          </tr>
        </thead>
        <tbody>
          {webinar.map((w) => (
            <tr key={w.id}>
              <td>{w.judul}</td>
              <td>{w.tanggal}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Link to="/" className="btn-webinar">Kembali</Link>
    </div>
  );
}
