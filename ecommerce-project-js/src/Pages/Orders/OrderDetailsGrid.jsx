import axios from 'axios';
import dayjs from 'dayjs';
import {Fragment} from 'react';
import {Link} from 'react-router';
import buyAgain from '../../assets/images/icons/buy-again.png';

export function OrderDetailsGrid({order,loadCart}) {

  return (
    <div className="order-details-grid">
      {order.products.map((orderProduct) => {
        console.log(orderProduct);
        const addToCart = async () => {
          await axios.post('/api/cart-items', {
            // Note: you can also get the productId from
            // orderProduct.productId
            productId: orderProduct.product.id,
            quantity: 1
          });
          await loadCart();
        };
        return (
          <Fragment key={orderProduct.product.id}>
            <div className="product-image-container">
              <img src={orderProduct.product.image} />
            </div>
            {console.log(dayjs(orderProduct.estimateDeliveryTimeMs).format('MMMM, D'))}
            <div className="product-details">
              <div className="product-name">
                {orderProduct.product.name}
              </div>
              <div className="product-delivery-date">
                Arriving on: {dayjs(orderProduct.estimateDeliveryTimeMs).format('MMMM, D')}
              </div>
              <div className="product-quantity">
                Quantity: {orderProduct.quantity}
              </div>
              <button className="buy-again-button button-primary">
                <img className="buy-again-icon" src={buyAgain} />
                <span className="buy-again-message" onClick={addToCart}>Add to Cart</span>
              </button>
            </div>

            <div className="product-actions">
              <Link to={`/tracking/${order.id}/${orderProduct.productId}`}>
                <button className="track-package-button button-secondary">
                  Track package
                </button>
              </Link>
            </div>
          </Fragment>
        );
      })}
    </div>
  )
}
/*
http://localhost:5173/tracking/27cba69d-4c3d-4098-b42d-ac7fa62b7664/e43638ce-6aa0-4b85-b27f-e1d07eb678c6

http://localhost:5173/tracking/27cba69d-4c3d-4098-b42d-ac7fa62b7664/83d4ca15-0f35-48f5-b7a3-1ea210004f2e*/