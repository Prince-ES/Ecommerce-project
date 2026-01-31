import dayjs from 'dayjs';
import {Link} from 'react-router';
import {useParams} from 'react-router';
import {useState} from 'react';
import axios from 'axios';
import './TrackingPage.css';
import {Header} from '../components/Header'
import { useEffect } from 'react';


export function TrackingPage({cart}) {
  const {orderid, productId} = useParams();
  console.log(orderid, productId);
  const [order,setOrder] = useState(null);

  useEffect(()=>{
    const fetchTrackingData = async ()=>{
      const response = await axios.get(`/api/orders/${orderid}?expand=products`);
      setOrder(response.data);
    }
    fetchTrackingData();
  },[orderid])
  

  if(!order){return null};

  const productData = order.products.find((orderProduct) => {
    return orderProduct.productId === productId;
  });

  const totalDeliveryTimeMs = productData.estimatedDeliveryTimeMs * 1.3 - order.orderTimeMs;
  const timePassedMs = dayjs().valueOf() - order.orderTimeMs;

  let deliveryPercent = (timePassedMs / totalDeliveryTimeMs) * 100;

  let deliveryStatus= 'Arriving on';
  let isPreparing = false;
  let isShipped= false;
  let isDelivered = false;

  if(deliveryPercent < 33){
    isPreparing=true;
  }else if(deliveryPercent >=33 && deliveryPercent < 100){
    isShipped = true;
  }else{
    isDelivered = true;
  }
  if (deliveryPercent > 100) {
    deliveryPercent = 100;
    deliveryStatus= 'Delivered On';
  }
  console.log(deliveryPercent);
  // const product = cart.find((item)=>{
  //   return item.productId === params.productId;
  // })
  // console.log(product);
  // console.log(cart);
  return (
    <>
      <title>Tracking</title>
      <link rel="icon" type="image/svg+xml" href="tracking-favicon.png" />
      <Header cart={cart}/>
      {console.log(order)}
      <div className="tracking-page">
        <div className="order-tracking">
          <a className="back-to-orders-link link-primary" href="/orders">
            View all orders
          </a>

          <div className="delivery-date">
            {deliveryStatus} {dayjs(productData.estimatedDeliveryTimeMs).format('dddd, MMMM, D')}
          </div>

          <div className="product-info">
            {productData.product.name}
          </div>

          <div className="product-info">
            Quantity: {productData.quantity}
          </div>

          <img className="product-image" src={productData.product.image} />

          <div className="progress-labels-container">
            <div className={`progress-label ${isPreparing && 'current-status'}`}>
              Preparing
            </div>
            <div className={`progress-label ${isShipped && 'current-status'}`}>
              Shipped
            </div>
            <div className={`progress-label ${isDelivered && 'current-status'}`}>
              Delivered
            </div>
          </div>

          <div className="progress-bar-container">
            <div className="progress-bar" style={{width:`${deliveryPercent}%`}} ></div>
          </div>
        </div>
      </div>
    </>
  )
}