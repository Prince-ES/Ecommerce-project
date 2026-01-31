import axios from 'axios';
import { useState, useEffect } from 'react';//we wrap them into curly brackets because they're named exports from wherever they're being exported.
import { OrdersGrid } from './OrdersGrid';
import './OrdersPage.css';
import { Header } from '../../components/Header'

export function OrdersPage({ cart, loadCart }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async()=>{
      let response = await axios.get('/api/orders?expand=products');
      setOrders(response.data);
    }
    fetchOrders();
  }, []);


  return (
    <>
      <title>Orders</title>
      <link rel="icon" type="image/svg+xml" href="orders-favicon.png" />

      <Header cart={cart} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>
        <OrdersGrid orders={orders} loadCart={loadCart}/>
      </div>
    </>
  )
}