import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar.jsx';
import Home from './views/Home/Home.jsx';
import Footer from './components/Footer/Footer.jsx';
import RegisterPage from './views/RegisterPage/RegisterPage.jsx';
import LoginPage from './views/LoginPage/LoginPage.jsx';
import Cart from './views/Cart/Cart.jsx';
import Pizza from './views/Pizza/Pizza.jsx';
import Profile from './views/Profile/Profile.jsx';
import NotFound from './views/NotFound/NotFound.jsx';

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/pizza/p001" element={<Pizza />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
