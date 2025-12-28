import React from 'react'
import Section from './Section';

const App = () => {
  const travelCards = [
  {
    id: 1,
    country: "Japan",
    location: "NAGANO PREFECTURE",
    image: "https://i.pinimg.com/736x/45/16/76/4516764922b3778bdb43b4f98e290d65.jpg",
  },
  {
    id: 2,
    country: "Morocco",
    location: "MARRAKECH MERZAUGA",
    image: "https://i.pinimg.com/736x/d5/9c/18/d59c185723969eb7cf1ba2b7d52a9396.jpg",
  },
  {
    id: 3,
    country: "United States",
    location: "YOSEMITE NATIONAL PARK",
    image: "https://i.pinimg.com/1200x/52/5a/53/525a538d13d322a7da31ed6192810c5d.jpg",
  },
  {
    id: 4,
    country: "Spain",
    location: "LOS LANCES BEACH",
    image: "https://i.pinimg.com/736x/b0/fc/33/b0fc33d9bc2bc8f8f66c48d0e501c67c.jpg",
  },
  {
    id: 5,
    country: "Iceland",
    location: "SKOGAFOSS WATERFALL",
    image: "https://i.pinimg.com/736x/8f/6c/7a/8f6c7a6250333883eb5f9e5c49c11e35.jpg",
  },
];

  return (
    <div><Section  travelCards={travelCards} /></div>
  )
}

export default App