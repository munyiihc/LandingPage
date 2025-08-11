import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './navbar.jsx'
import Card from './Card.jsx'
import Footer from './Footer.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar />
    <App />
    <div id="cards">
      <Card /> 
      <Card />
      <Card />
      <Card />
      <Card /> 
      <Card />
      <Card />
      <Card />
    </div>
    <Footer />
  </StrictMode>
)
