
import './App.css';
import TextUtils from './Components/TextUtils';
import About from './Components/About';
import Alert from './Components/Alert';
import Navbar from './Components/Navbar';
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Components/Home';



function App() {
  const [mode, setmode] = useState('light');
  const [alert, setAlert] = useState(null);
  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert();
    }, 2000);
  }
  const togglemode = () => {

    if (mode === 'light') {
      setmode('dark');
      showAlert("Dark Mode has been Enabled...", "success ");
      document.title = "Dark Mode Enabled";
    }
    else {
      setmode('light');
      showAlert("Light Mode has been Enabled...", "success ");
      document.title = "Light Mode Enabled";
    }
  }

  return (
    <>
      <Router>

        <Navbar title="TextUtils_Change text" mode={mode} togglemode={togglemode} />
        <Alert alert={alert} />
        <div className="container mt-3" >
          <Routes>
          <Route path='/'
          element={<TextUtils />}>
          </Route>
          <Route path='/Textform'
          element={<Home showAlert={showAlert} mode={mode} heading="Enter Text Below" />}>
          </Route>
          
      <Route path='/About'
      element={<About mode={mode}/>}>
       </Route>
          </Routes>
        </div>
      </Router>

    </>
  );
}

export default App;
