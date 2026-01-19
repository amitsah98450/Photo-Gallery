import axios from 'axios'
import React, { useEffect, useState } from 'react'


const App = () => {

  const [response, setResponse] = useState([])
  const [page, setPage] = useState(1);

  useEffect(() => {
    async function apiCalling() {
      const response = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=20`);
      const data = response.data;
      console.log(data[0].id);
      console.log(data[0].author);
      console.log(data[0].url);
      setResponse(data)
    }
    apiCalling();
  }, [page])

  function handlePrevious(){
    if(page >1){
      setPage(page-1);
    }
  }

  function handleNext(){
    setPage(page+1)
  }


  return (

    <div className='min-h-screen bg-slate-900 px-5 pb-4 pt-3'>
      <div className='text-yellow-300 text-5xl text-center mb-5'>Photo Gallery</div>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4'>
        {response.map((el) => (
          <div key={el.id} className="">
            <img src={el.download_url} alt={el.author} className='h-50 w-70 rounded-2xl' />
            <div className='text-white text-center font-bold mt-2 text-xl'>{el.author}</div>
          </div>
        ))}
      </div>
      <div className='flex justify-center items-center gap-5 mt-4'>
        <button onClick={handlePrevious} disabled={page === 1} className='text-white bg-yellow-500 hover:bg-yellow-400 px-4 py-2 rounded-2xl disabled:bg-gray-400'>Previous</button>
        <span className='text-white font-bold text-xl'>{page}</span>
        <button onClick={handleNext} className='text-white bg-yellow-500 hover:bg-yellow-400 px-4 py-2 rounded-2xl w-[95px]'>Next</button>
      </div>

    </div >

  )
}

export default App