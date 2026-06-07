import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from "./MainLayout";
import Home from "./Home";
import FantasyMovies from "./FantasyMovies";
import "./App.css"
import './Home';
import Sidebar from "./Sidebar";
import WarMovies from './WarMovies';
import Cartoons from './Cartoons';


function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="/" element={<Sidebar/>}/>
          <Route path='/' element={<FantasyMovies/>}/>
          <Route path='/' element={<WarMovies/>}/>

         
         
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;