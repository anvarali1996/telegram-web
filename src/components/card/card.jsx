// import Button from '../button/button';
// import './card.css';

// const Card = props => {
//     const { course, quantity, onAddItem, onRemoveItem } = props;
//   return (
//       <div className='card'>
//           <span className="card_badge">{ quantity }</span>
//           <div className="image_container">
//               <img src={course.Image} alt={course.title} width={"100%"} height={"230px"} />
//           </div>
//           <div className="card_body"><h2 className="card_title">{course.title}</h2>
//                 <div className="card_price">
//                     {course.price.toLocaleString('en-US', {
//                         style: 'currency',
//                         currency: 'USD',
//                     })}
//             </div>
//           </div>

//           <div className="hr"></div>

//           <div className="btn_container">
//               <Button title= {'+'} onClick={()=> onAddItem(course)} type={'add'}/>
//               <Button title={'-'} onClick={()=> onRemoveItem(course)} type={'remove'} />
//           </div>
//       </div>
//   )
// }

// export default Card

import { useState } from 'react';
import Button from '../button/button';
import './card.css';

const Card = props => {
	const [count, setCount] = useState(0);
	const { course, onAddItem, onRemoveItem } = props;

	const handleIncrement = () => {
		setCount(prev => prev + 1);
		onAddItem(course);
	};

	const handleDecrement = () => {
		setCount(prev => prev - 1);
		onRemoveItem(course);
	};

	return (
		<div className='card'>
			<span
				className={`${
					count !== 0 ? 'card__badge' : 'card__badge-hidden'
				}`}
			>
				{count}
			</span>

			<div className='image__container'>
				<img
					src={course.Image}
					alt={course.title}
					width={'100%'}
					height={'230px'}
				/>
			</div>

			<div className='card__body'>
				<h2 className='card__title'>{course.title}</h2>
				<div className='card__price'>
					{course.price.toLocaleString('en-US', {
						style: 'currency',
						currency: 'USD',
					})}
				</div>
			</div>

			<div className='hr'></div>

			<div className='btn__container'>
				<Button title={'+'} onClick={handleIncrement} type={'add'} />
				{count !== 0 && (
					<Button
						title={'-'}
						type={'remove'}
						onClick={handleDecrement}
					/>
				)}
			</div>
		</div>
	);
};

export default Card;