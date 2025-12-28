import React from 'react'
import RightContent from './RightContent'
import LeftContent from './LeftContent'
import NavBar from './NavBar'


const PageContent = ({travelCards}) => {
  return (
    <div>
        <div className='relative  '>
        <img className='h-screen w-screen overflow-hidden bg-cover bg-center bg-no-repeat -z-10 flex absolute'src="https://i.pinimg.com/1200x/cf/1d/b8/cf1db89fc8b650f69258258cb3423655.jpg" alt="Background Image" />
        </div>
        < RightContent travelCards={travelCards} />
    < LeftContent />
    < NavBar />

    </div>
  )
}

export default PageContent