// import React from 'react'
// import Button from '../button/button'
// import "./cart.css"

// const Cart = ({price, cartItems,onCheckout}) => {
//   return (
//       <div className='cart-container'>
//       <p>Umumiy narxi { price}</p>
//           <Button title={`${cartItems.length == 0 ? 'Buyutma' : "tulov"}`} disable={cartItems.length == 0 ? true : false} type={'checkout'} />
//           </div>
//   )
// }

// export default Cart
import { totalPrice } from '../../units/total-price';
import Button from '../button/button';
import './cart.css';

const Cart = ({ cartItems, onCheckout }) => {
	return (
		<div className='cart__container'>
			<p>
				Umumiy narx:{' '}
				{totalPrice(cartItems).toLocaleString('en-US', {
					style: 'currency',
					currency: 'USD',
				})}
			</p>

			<Button
				title={`${
					cartItems.length === 0 ? 'Buyurtma berish' : "To'lov"
				}`}
				disable={cartItems.length === 0 ? true : false}
				type={'checkout'}
				onClick={onCheckout}
			/>
		</div>
	);
};

export default Cart;