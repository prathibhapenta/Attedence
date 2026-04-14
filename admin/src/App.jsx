import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "./pages/AdminLayout";
import StartClass from "./pages/StartClass";
import Attendance from "./pages/Attendance";
import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* redirect root */}
        <Route path="/" element={<Navigate to="/admin" />} />

        {/* admin layout */}
        <Route path="/admin" element={<AdminLayout />}>

          {/* default page */}
          <Route index element={<Home />} />

          <Route path="home" element={<Home />} />
          <Route path="start-class" element={<StartClass />} />
          <Route path="attendance" element={<Attendance />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;