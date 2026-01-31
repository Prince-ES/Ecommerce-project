import axios from 'axios';
import { Routes, Route } from 'react-router';
import { HomePage } from './Pages/home/HomePage'
import { Checkoutpage } from './Pages/Checkout/CheckoutPage';
import { OrdersPage } from './Pages/Orders/OrdersPage';
import { TrackingPage } from './Pages/TrackingPage';
import { Errorpage } from './Pages/ErrorPage';
import './App.css'
import { useEffect, useState } from 'react';

function App() {
  const [cart, setCart] = useState([]);
  const loadCart = async() => {
      const response = await axios.get('/api/cart-items?expand=product')//? is a query parameter backend will add additional data to the cart
          setCart(response.data);
    }
  useEffect(() => {    
    loadCart();
  }, [])

  return (
    <>
      <Routes>{/**Tells react about all the pages in our website. to add a page, we use Route component which comes from React-router package from node modules */}
        <Route index element={<HomePage cart={cart} loadCart={loadCart}/>} />{/**when we go to this url path, react will display homepage */}
        <Route path="/checkout" element={<Checkoutpage cart={cart} loadCart={loadCart} />} />
        <Route path="/orders" element={<OrdersPage cart={cart} loadCart={loadCart} />} />
        <Route path="/tracking/:orderid/:productId" element={<TrackingPage cart={cart} />} />
        <Route path="*" element={<Errorpage cart={cart} />} />
      </Routes>
    </>
  )
}

export default App
