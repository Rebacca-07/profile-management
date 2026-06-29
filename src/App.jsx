import { Box, Toolbar } from "@mui/material";
import { Routes, Route } from "react-router-dom";

import Navbar from "./layout/Navbar";
import Sidebar from "./layout/Sidebar";

import bg from "./assets/bg.png";

import StudentProfile from "./pages/StudentProfile";
import AlumniProfile from "./pages/AlumniProfile";
import StartupProfile from "./pages/StartupProfile";

function App() {
  return (
    <Box sx={{ display: "flex" }}>
      <Navbar />
      <Sidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          bgcolor: "#F7F4EC",
          minHeight: "100vh",

          // Background Image
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
        }}
      >
        <Toolbar />

        <Routes>
          <Route path="/" element={<StudentProfile />} />
          <Route path="/student" element={<StudentProfile />} />
          <Route path="/alumni" element={<AlumniProfile />} />
          <Route path="/startup" element={<StartupProfile />} />
        </Routes>
      </Box>
    </Box>
  );
}

export default App;