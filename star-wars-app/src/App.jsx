import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import StarshipDetail from './pages/StarshipDetail';
import './App.css'; 

function App() {
  return (
    
    <div style={{ minHeight: '100vh', backgroundColor: '#111' }}>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/starship/:id" element={<StarshipDetail />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;