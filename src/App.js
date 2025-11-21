import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import { Route, Routes } from 'react-router-dom';
import Students from './components/Students';


function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/students' element={<Students/>}/>
      </Routes>

    </div>
  );
}

export default App;
