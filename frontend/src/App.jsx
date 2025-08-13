import { useState } from 'react'

import Login from './Component/Login.jsx'
import Home from  './Component/Home.jsx'
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";


function App() {


  return (
   <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/home"
          element={
              <Home />
          }
        />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  )
}

export default App
