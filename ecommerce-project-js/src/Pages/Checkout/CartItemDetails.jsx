import axios from 'axios';
import {useState} from 'react';
import {formatMoney} from '../../utils/money'

export function CartItemDetails({cartItem, loadCart}) {
  const [isUpdating, setIsUpdating] = useState(false);
  const [quantity, setQuantity] = useState(cartItem.quantity);
  console.log(cartItem);

  async function toggleQuantityLabel(){
    await axios.put(`/api/cart-items/${cartItem.productId}`,{
      quantity
    })
    await loadCart();
    setIsUpdating(!isUpdating);
  }

  function keyboardWork(event){
    if(event.key === 'Enter'){
      toggleQuantityLabel();
    }else if(event.key === 'Escape'){
      cartItem.quantity = quantity;
      setIsUpdating(false);
      loadCart();
    }
  }
 
  function updateQuantity(event){
    setQuantity(Number(event.target.value));
  }

  const deleteCartItem = async()=>{
    await axios.delete(`/api/cart-items/${cartItem.productId}`)
    await loadCart();
  }

  return (
    <>
      <img className="product-image"
        src={cartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">
          {cartItem.product.name}
        </div>
        <div className="product-price">
          {formatMoney(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            Quantity: {isUpdating ? <input onKeyDown={keyboardWork} onChange={updateQuantity} value={quantity} type="text" className="checkoutPage-quantityUpdate" /> : <span className="quantity-label">{cartItem.quantity}</span>}
          </span>
          <span className="update-quantity-link link-primary" onClick={toggleQuantityLabel}>
            Update
          </span>
          <span className="delete-quantity-link link-primary"
            onClick={deleteCartItem}>
            Delete
          </span>
        </div>
      </div>
    </>
  )
}