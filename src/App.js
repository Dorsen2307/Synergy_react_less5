import './App.css';
import NavMenu from "./components/Navigation/NavMenu";
import HomePage from './pages/Home/HomePage';
import ClosePage from './pages/Close/ClosePage';
import OpenPage from './pages/Open/OpenPage';
import RedirectPage from './pages/Redirect/RedirectPage';
import {Routes, Route} from "react-router";

function App() {
  return (
    <div className="App">
      <NavMenu />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/close" element={<ClosePage />} />
          <Route path="/open" element={<OpenPage />} />
          <Route path="/redirect" element={<RedirectPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
