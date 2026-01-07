import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home.jsx';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';   
import { Helmet } from 'react-helmet-async';

function App() {
    return(
        <>
        <Helmet>
        <title>KeysTech | Full-Stack Developer - React, Next.js, Node.js</title>
        <meta name="description" content="Portfolio of Eyinmenugun Israel (KeysTech) - Full-stack developer building fast, beautiful, scalable web apps." />
      </Helmet>
        <Router>    
            <div className='bg-bg text-text'>
                <Navbar/>

                <main className='pt-20'></main>
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/about" element={<About/>}/>
                    <Route path="/projects" element={<Projects/>}/>
                    <Route path="/contact" element={<Contact/>}/> 

                    {/* Add more routes */}
                </Routes>
            </div>
        </Router>
        </>
    )
}

export default App;