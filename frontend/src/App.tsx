import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AddFood from "./pages/AddFood";
import FoodList from "./pages/FoodList";
import EditFood from "./pages/EditFood";


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add-food" element={<AddFood />} />
        <Route path="/foods" element={<FoodList />} />
        <Route path="/edit-food/:id" element={<EditFood />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;