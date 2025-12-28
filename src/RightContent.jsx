import React from 'react'
import Card from './Card'
const RightContent = ({travelCards}) => {
  return (
    <div id='Right' className=' h-screen p-6 w-1/2 overflow-hidden justify-end items-end absolute  left-1/2'>
       <div className='flex  items-end flex-row gap-6 overflow-x-auto  flex-nowrap  '> {travelCards.map(card =>(
  <Card
    key={card.id}
    card={card}
  />
))}
</div>
       </div>
  )
}

export default RightContent