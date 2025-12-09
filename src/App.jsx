import React from 'react'
import './index.css'
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from './components/Layout';
import Home from './components/Home';
import About from './components/About';


const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/about/:id" element={<About />} />
        </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
