import React from "react";
import { Routes, Route } from "react-router-dom";
import PesertaTable from "./components/PesertaTable";
import AddPeserta from "./components/AddPeserta";
import EditPeserta from "./components/EditPeserta";
import WebinarTable from "./components/WebinarTable";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PesertaTable />} />
      <Route path="/add" element={<AddPeserta />} />
      <Route path="/edit/:id" element={<EditPeserta />} />
      <Route path="/webinar" element={<WebinarTable />} />
    </Routes>
  );
}