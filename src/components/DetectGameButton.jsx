import { useState } from 'react'

export default function DetectGameButton({ fetchGameData }) {
    const [loading, setLoading] = useState(false)

    async function handleClick() {
        console.log('Detect Game button clicked')
        setLoading(true)
        fetchGameData()
        setLoading(false)
    }
 
   return (
      <div className="p-4 m-4 h-full w-fit bg-[#171a21] items-center justify-start flex flex-row rounded-full cursor-pointer" onClick={handleClick}>
        {loading ? (
            <span className='text-white'>Detecting...</span>
         ) : (
          <h1 className="text-white">Detect Game</h1>
        )}
      </div>
   )
}
