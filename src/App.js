import './App.css';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Home from './components/pages/Home';
import Weather from './components/pages/Weather';
import About from './components/pages/About';
import Login from './components/pages/Login';
import WeatherObject from './components/WeatherObject';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div className='App'>
        <Header />
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/weather' element={<Weather />} />
          <Route path='/about' element={<About />} />
          <Route path='/Login' element={<Login />} />
        </Routes>
        <WeatherObject />
      </div>
    </Router>
  );
}

export default App;
