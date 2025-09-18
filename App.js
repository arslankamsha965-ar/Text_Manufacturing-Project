
import './App.css';
import About from './Components/About';
import Navbar from './Components/Navbar';
import Textform from './Components/Textform';
function App() {
  return (
    <>
      <Navbar title="TextUtils_Change text" /> 
      <div className="container mt-3" >

      <Textform heading="Enter Text Below"/>
      <About />
      </div>
      </>
  );
}

export default App;
