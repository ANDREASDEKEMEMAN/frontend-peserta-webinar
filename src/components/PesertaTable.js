import React, { useState, useEffect } from "react";
import axios from "axios";
import "./table.css";
import { useNavigate } from "react-router-dom";

export default function PesertaTable() {
    const [peserta, setPeserta] = useState([]);
    const navigate = useNavigate();

    // GET semua peserta
    const loadPeserta = async () => {
        const res = await axios.get("http://localhost:5000/peserta");
        setPeserta(res.data);
    };

    useEffect(() => {
        loadPeserta();
    }, []);

    // DELETE peserta
    const deletePeserta = async (id) => {
        if (window.confirm("Yakin ingin menghapus peserta?")) {
            await axios.delete(`http://localhost:5000/peserta/${id}`);
            loadPeserta();
        }
    };

    return (
        <div className="table-container">
            <h2>Daftar Peserta Webinar</h2>

            <button
                className="btn-add"
                onClick={() => navigate("/add")}
            >
                + Tambah Peserta
            </button>

            <table className="blue-table">
                <thead>
                    <tr>
                        <th>Nama</th>
                        <th>Email</th>
                        <th>No HP</th>
                        <th>Webinar</th>
                        <th>Aksi</th>
                    </tr>
                </thead>

                <tbody>
                    {peserta.map((p) => (
                        <tr key={p.id}>
                            <td>{p.nama}</td>
                            <td>{p.email}</td>
                            <td>{p.no_hp}</td>
                            <td>{p.webinar?.judul}</td>

                            <td>
                                <button
                                    className="btn-edit"
                                    onClick={() => navigate(`/edit/${p.id}`)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn-delete"
                                    onClick={() => deletePeserta(p.id)}
                                >
                                    Hapus
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <a href="/webinar" className="lihat-webinar">Lihat Webinar</a>
        </div>
    );
}
