import React, { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'

const App = () => {
const[userData, setUserData] =useState([]);

  const getData = async  () => {
  const responce = await axios.get('https://picsum.photos/v2/list?page=2&limit=30');
  setUserData(responce.data);
}
useEffect(() => {
  getData();
},[])

let printUserData= 'No User Available';
if(userData.length > 0){

  printUserData = userData.map((elem,idx) =>{
    return <div key={idx}>
     <a href={elem.url} target='-blank'>
       <div className='h-40 w-44 overflow-hidden rounded-xl '>
      <img src={elem.download_url} alt={elem.author} 
      className='h-full w-full object-cover'/>
   </div>  
    <h2 className='font-bold text-lg'>{elem.author}</h2>
     </a>
    </div>
  })
}

  return(

    <div className='bg-black h-screen p-4 overflow-auto text-white'>
    <div className='flex flex-wrap gap-3'>
     {printUserData}
    </div>
    <div className='flex justify-center items-center mt-4 gap-4 py-2'>
      <button className='bg-amber-400 active:scale-95 mb-3 px-2 py-2 rounded text-black'>
        Prev
      </button>
      <button className='bg-amber-400 active:scale-95 mb-3 px-2 py-2 rounded text-black'>
        Next
      </button>
    </div>

    </div>

    
  
  )
}

export default App