import React from 'react'
import {Search} from 'lucide-react'
import {User} from 'lucide-react'
import {Globe} from 'lucide-react'
import {Bookmark} from 'lucide-react'


const NavBar = () => {
  return (
    <div className=' flex justify-between fixed top-3 left-0 w-full z-50 '>
     <div className=''>
        <h3 className='gap-2 font-bold flex flex-row px-4 text-gray-900' > < Globe size={24} />GLOBE EXPRESS</h3>

     </div>
     <div className='flex gap-5 '>
     <div className='flex flex-row font-medium text-gray-900 gap-5'> 
       <button>HOME</button>
       <button>HOLIDAYS</button>
       <button>DESTINATIONS</button>
       <button>OFFERS</button>
      <button>CONTACT</button>

     </div>
     <div  className='gap-2 text-gray-900 px-4 font-bold flex flex-row'>
     <button> <Search size={24}></Search></button>
     <button> <User size={24}></User></button>
     </div>
     </div>



    </div>
  )
}

export default NavBar