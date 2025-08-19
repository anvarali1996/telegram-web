// import './App.css';
// import { getData } from './constants/db';
// import Card from './components/card/card';
// import Cart from './components/cart/cart';
// import { useEffect, useState } from 'react';

// const courses = getData();
// const telegram = window.Telegram.WebApp

// const App = () => {
//   const [cartItems, setCartItems] = useState([]);
//   useEffect(() => {
//     telegram.ready();
//   })
//   const onAddItem = item => {
//     const existItem = cartItems.find(i => i.id == item.id);
//     console.log('EXIST_ITEM', existItem);

//     if (existItem) {
//       const newData = cartItems.map(i => i.id == item.id ? { ...existItem, quantity: existItem.quantity + 1 } : i);
//       console.log('ADD_QUANTITY_EXIST_ITEM', newData);
//       setCartItems(newData);
//     } else {
//       const newData = [...cartItems, { ...item, quantity: 1 }];
//       console.log('ADD_ITEM', newData);
//       setCartItems(newData);
//     }
//   };

//   const onRemoveItem = item => {
//     const existItem = cartItems.find(i => i.id == item.id);
//     console.log('EXIST_ITEM', existItem);

//     if (existItem.quantity == 1) {
//       const newData = cartItems.filter(i => i.id !== existItem.id);
//     console.log('DELETE_ITEM_QUANTITY_0', newData);

//       setCartItems(newData)
//     } else {
//       const newData = cartItems.map(i => i.id == existItem.id
//         ? { ...existItem, quantity: existItem.quantity - 1 }
//         : i);
//     console.log('DELETE_ITEM', newData);
//       setCartItems(newData)
      
//     }
//   }

//   useEffect(() => {
//     telegram.ready();
//   }, []);
//   const totalPrice = parseFloat(
//     cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
//   );
//   const onCheckout = () => {
//     telegram.MainButton.text = "sotib olish";
//     telegram.MainButton.show();
//   }

//   return (
//     <>
//       <h1 className='heading'>Anvarjon's courses</h1>
//       <Cart price={totalPrice} onCheckout={onCheckout} />
//     <div className="cards_container">
//   {courses.map(course => (
//     <Card
//       key={course.id}
//       course={course}
//       quantity={
//         cartItems.find(i => i.id === course.id)?.quantity || 0
//       }
//       onAddItem={onAddItem}
//       onRemoveItem={onRemoveItem}
//     />
//   ))}
// </div>
//     </>
//   )
// }

// export default App

import { useCallback, useEffect, useState } from 'react';
import './App.css';
import Card from './components/card/card';
import Cart from './components/cart/cart';
import { getData } from './constants/db';

const courses = getData();

const telegram = window.Telegram.WebApp;

const App = () => {
	const [cartItems, setCartItems] = useState([]);

	useEffect(() => {
		telegram.ready();
	});

	const onAddItem = item => {
		const existItem = cartItems.find(c => c.id == item.id);

		if (existItem) {
			const newData = cartItems.map(c =>
				c.id == item.id
					? { ...existItem, quantity: existItem.quantity + 1 }
					: c
			);
			setCartItems(newData);
		} else {
			const newData = [...cartItems, { ...item, quantity: 1 }];
			setCartItems(newData);
		}
	};

	const onRemoveItem = item => {
		const existItem = cartItems.find(c => c.id == item.id);

		if (existItem.quantity === 1) {
			const newData = cartItems.filter(c => c.id !== existItem.id);
			setCartItems(newData);
		} else {
			const newData = cartItems.map(c =>
				c.id === existItem.id
					? { ...existItem, quantity: existItem.quantity - 1 }
					: c
			);
			setCartItems(newData);
		}
	};

	const onCheckout = () => {
		telegram.MainButton.text = 'Sotib olish :)';
		telegram.MainButton.show();
	};

	const onSendData = useCallback(() => {
		const queryID = telegram.initDataUnsafe?.query_id;

		if (queryID) {
			fetch(
				'https://telegramwebapibot-b671371abfbb.herokuapp.com/web-data',
				{
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify({
						products: cartItems,
						queryID: queryID,
					}),
				}
			);
		} else {
			telegram.sendData(JSON.stringify(cartItems));
		}
	}, [cartItems]);

	useEffect(() => {
		telegram.onEvent('mainButtonClicked', onSendData);

		return () => telegram.offEvent('mainButtonClicked', onSendData);
	}, [onSendData]);

	return (
		<>
			<h1 className='heading'>Sammi kurslar</h1>
			<Cart cartItems={cartItems} onCheckout={onCheckout} />
			<div className='cards__container'>
				{courses.map(course => (
					<Card
						key={course.id}
						course={course}
						onAddItem={onAddItem}
						onRemoveItem={onRemoveItem}
					/>
				))}
			</div>
		</>
	);
};

export default App;
