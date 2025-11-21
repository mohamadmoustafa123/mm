import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import { Route, Routes } from 'react-router-dom';
import Students from './components/Students';


function App() {
  return (
    <div>
      <h2>;as,lac</h2>
      <h1>afl,aafa</h1>
      <Navbar/>
      <Routes>
        <Route path='/students' element={<Students/>}/>
      </Routes>

    </div>
  );
}

export default App;
