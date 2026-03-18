import React, { use } from 'react';
import PricingCard from '../../PricingCard/PricingCard';

const Pricing = ({pricingPromise}) => {
    const pricingData = use(pricingPromise)
    console.log(pricingData);
    
    return (
        <div className='w-11/12 mx-auto mt-5'>
            <h2>My Features</h2>
            <div className='grid grid-cols-3 gap-6'>
                {
                    pricingData.map(card=> <PricingCard card={card}></PricingCard>)
                }
            </div>
        </div>
    );
};

export default Pricing;