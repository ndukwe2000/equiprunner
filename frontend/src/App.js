import { useEffect } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CartSheet from './components/CartSheet';
import Home from './pages/Home';
import Store from './pages/Store';
import Stores from './pages/Stores';
import Checkout from './pages/Checkout';
import { CartProvider } from './context/CartContext';
import { Toaster } from './components/ui/toaster';

function App() {
  useEffect(() => {
    document.title = 'EquipRunner · Tools & hardware delivered in as fast as 90 min';
  }, []);

  return (
    <div className="App">
      <BrowserRouter>
        <CartProvider>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/stores" element={<Stores />} />
            <Route path="/store/:storeId" element={<Store />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
          <CartSheet />
          <Footer />
          <Toaster />
        </CartProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
