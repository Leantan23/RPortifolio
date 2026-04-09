
import './App.css';
import Navbar from './COMPONENTS/Navbar';
import About from './new/About';
import Contact from './new/Contact';
import Home from './new/Home';
import This from './new/This';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Footer from './COMPONENTS/Footer';
import Project from './new/Project';


function App() {
  return (
      <Router>
     
    <div className="App">

   

        <Navbar />
        <main className="content">
       

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/project" element={<Project />} />
        </Routes>
        </main>





<Footer />
  
    </div>
     </Router>
        
  );
}

export default App;
