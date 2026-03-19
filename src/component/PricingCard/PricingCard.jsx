import React from 'react';
import Feature from './Feature';

const PricingCard = ({ card }) => {
    console.log(card);

    const {plan, price, features}=card

    return (
        <div className='flex flex-col border-2 border-primary bg-slate-950 text-slate-300 p-5 space-y-5 rounded-2xl'>
            <div>
                <h1 className='text-4xl font-bold text-slate-300'>{plan}</h1>
                <h1 className='text-2xl font-bold'>Price: {price}</h1>
               
            </div>
            <div className='flex-1'>
                <h1 className='text-3xl font-semibold'>Top Features</h1>
                {
                    features.map(feature=> <Feature feature={feature}></Feature>)
                }
            </div>
                <button className='text-slate-300 btn btn-primary btn-outline w-full'>Subscribe</button>
        </div>

    );
};

export default PricingCard;