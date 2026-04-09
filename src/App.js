import './App.css';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import React, { useState } from 'react';
import Alert from './components/Alert';
import About from './components/About';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({ msg: message, type: type });
    setTimeout(() => setAlert(null), 1800);
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.setAttribute('data-theme', 'dark');
      showAlert('Dark mode enabled', 'success');
    } else {
      setMode('light');
      document.body.removeAttribute('data-theme');
      showAlert('Light mode enabled', 'success');
    }
  };

  return (
    <div className={`app app--${mode}`}>
      <Router>
        <Navbar title="Cool Text App" aboutText="About"mode={mode} toggleMode={toggleMode} />
        <Alert alert={alert} />
        <div className="app__content">
          <Routes>
            <Route path="/about" element={<About />} />
            <Route path="/" element={<Textform showAlert={showAlert} heading="Convert text" mode={mode} />} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;