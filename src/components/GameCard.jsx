import { useState } from 'react'
import { LiaSteam } from 'react-icons/lia'
import StarButton from './StarButton'

export default function GameCard() {
   const [game, setGame] = useState('Skyrim')

   function wishlistOnSteam() {
      console.log(`Wishlist ${game} on Steam!`)
   }

   return (
      <div className="p-4 m-4 h-full w-fit bg-[#171a21] items-center justify-start flex flex-row rounded-full">
         <a
            href="https://store.steampowered.com"
            target="_blank"
            rel="noopener noreferrer"
         >
            <LiaSteam size={33} color="#c5c7c9" />
         </a>

         <a className="cursor-pointer text-blue-500 ml-2 mr-4"> {game} </a>

         <StarButton wishlistONsteam={wishlistOnSteam} />
      </div>
   )
}
