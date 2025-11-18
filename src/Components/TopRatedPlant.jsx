import React from 'react';
import { FaStar } from 'react-icons/fa6';
import { Link } from 'react-router';

const TopRatedPlant = ({plants}) => {
    const {plantId,image, plantName, price, rating,careLevel,providerName} =plants
    return (
        <div className="card bg-base-100 shadow-sm hover:scale-105 transition-all">
  <figure>
    <img className='h-72 w-full' src={image}/>
  </figure>
  <div className="card-body">
    <h2 className="card-title text-[#2f6658]">
      {plantName}
      <div className="badge bg-[#2f6658] text-base-100">{careLevel} </div>
    </h2>
<p>{providerName} </p>
    <div className="card-actions justify-between">
      <div className="badge bg-[#2f6658] font-semibold text-base-100  px-5 py-3"><FaStar className='text-orange-400'/> {rating}</div>
      <div className="badge bg-[#2f6658] font-semibold text-base-100 px-5 py-3">$ {price} </div>
    </div>
    <Link to={`/plantDetails/${plantId}`} className='btn border-0'>View Details</Link>
  </div>
</div>
    );
};

export default TopRatedPlant;