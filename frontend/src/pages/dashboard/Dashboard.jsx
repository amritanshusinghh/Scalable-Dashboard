import React from "react";
import { Routes, Route } from "react-router-dom";
import Profile from "./Profile";
import Tasks from "./Tasks";
import Navbar from "../../components/common/Navbar";

const Dashboard = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Tasks />} />
        <Route path="profile" element={<Profile />} />
      </Routes>
    </>
  );
};

export default Dashboard;
