import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/dashboard";
import ScanRoom from "./pages/ScanRoom";
import FurnitureCatalog from "./pages/FurnitureCatalog";
import RoomDesigner from "./components/RoomDesigner";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/scan" element={<ScanRoom />} />
        <Route path="/furniture" element={<FurnitureCatalog />} />
        <Route path="/furniture" element={<RoomDesigner />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;