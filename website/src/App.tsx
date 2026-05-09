import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import Orders from './pages/Orders';

function App() {
  return (
    <AuthProvider>
    <CartProvider>
      <BrowserRouter>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar />
          <Cart />
          <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:slug" element={<ProductDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/about" element={
              <div className="animate-in page-header" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h1>About Micro Tel</h1>
                <p style={{ maxWidth: '600px', margin: '2rem auto' }}>
                  Micro Tel Electronics & Telecom has been a trusted system integrator since 2005. We specialize in the design, supply, installation, and maintenance of enterprise-grade EPABX, CCTV, Access Control, and Video Door Phone systems.
                </p>
                <p style={{ maxWidth: '600px', margin: '0 auto' }}>
                  Authorized partners for CP Plus, Hikvision, Panasonic, NEC, eSSL, and Crystal.
                </p>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
    </CartProvider>
    </AuthProvider>
  );
}

export default App;
