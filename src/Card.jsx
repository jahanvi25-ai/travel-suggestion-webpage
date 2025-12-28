import React from 'react'

const Card = ({card}) => {
  return ( <div className=''>
    <div id='card' className='w-56 shrink-0 p-4  h-80 rounded-3xl overflow-hidden mt-96 flex justify-center bottom-24 relative overflow-x-auto z-20  transition-all duration-300 ease-out
    hover:-translate-y-3 hover:shadow-2xl hover:scale-[1.03] hover:shadow-black/40'>
      <img className='inset-0 w-full h-full object-cover rounded-3xl  rounded-t-3xl absolute'  src={card.image}  />
     <div className='absolute rounded-xl bottom-28 left-4'>
       <p className='text-sm font-bold text-white flex p-2 inset-0 tracking-wide'>{card.country} </p>
     </div>
    

     <div className='absolute bottom-24 wrap-break whitespace-normal left-4' >
        <p className='text-2xl text-white flex absolute  '>{card.location} </p>
     </div>
</div>
</div>
  )
}

export default Card