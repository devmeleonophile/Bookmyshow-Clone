import React,{useState} from 'react'
import logo from '../../public/Images/Bookmyshow_logo.png'
import Hamburger from 'hamburger-react'
import Carousel from '../Components/Carousel'
const HomePage = () => {

    const [isOpen, setOpen] = useState(false)
  return (
   <>
     <nav class='mx-4 px-4 bg-white-200 shaddow-lg shadow-blue-500/40 flex justify-between text-sm' >
        <ul class='flex items-center'>
            <li class='mx-2 cursor-pointer '> 
            <img src={logo} width='115' height='30' alt="logo" />
            </li>
            <li class='mx-2 '>
            <input class='p-3 rounded-md w-auto border-2' type="text" placeholder='Search for Movies, Events, Plays, Sports and Activities'></input>
            </li>
        </ul>
        <ul class='flex items-center cursor-pointer'>
            <select name="location" id="location" class='mx-2 p-3 rounded-md '>
                <option value="Chennai">Chennai</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
            </select>
            <li class='mx-2 cursor-pointer bg-red-500 text-white p-2 rounded-md'>
                <button class='cursor-pointer'>Sign in</button>
            </li>
            <Hamburger toggled={isOpen} toggle={setOpen} />
        </ul>
         
     </nav>
     <nav class='p-4 bg-gray-100 shaddow-lg flex justify-between text-sm' >
        <ul class='flex items-center cursor-pointer'>
            <li class='mx-2 cursor-pointer'>Movies</li>
            <li class='mx-2 cursor-pointer'>Stream</li>
            <li class='mx-2 cursor-pointer'>Events</li>
            <li class='mx-2 cursor-pointer'>Plays</li>
            <li class='mx-2 cursor-pointer'>Sports</li>
            <li class='mx-2 cursor-pointer'>Activities</li>
        </ul>
        <ul class='flex items-center cursor-pointer'>
            <li class='mx-2 cursor-pointer'>ListYouShow</li>   
            <li class='mx-2 cursor-pointer'>Corporates</li>   
            <li class='mx-2 cursor-pointer'>Offers</li>   
            <li class='mx-2 cursor-pointer'>Gift Cards</li>   

        </ul>
     </nav>

     <div className='m-auto pt-3'>
        <Carousel/>
     </div>
   </>
    
  )
}

export default HomePage