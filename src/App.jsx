import "./App.css";
import { Routes, Route } from "react-router";
import Home from "./components/Home";
import AddMuse from "./components/AddMuse";
import DeleteMuses from "./components/DeleteMuse";
import MuseDetails from "./components/MusesDetail";

function App() {
  return (
    <div className="layout">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/muses/:slug" element={<MuseDetails />} />
        <Route path="/addmuse" element={<AddMuse />} />
        <Route path="/admin/delete-muses" element={<DeleteMuses />} />
      </Routes>
    </div>
  );
}

export default App;
