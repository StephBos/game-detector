import GameCard from '../components/GameCard.jsx'
import DetectGameButton from '../components/DetectGameButton.jsx'
import { identifyGame } from '../content/content'
import { useState } from 'react'

export default function Popup() {
   const [detectedGame, setDetectedGame] = useState(null)

   function fetchGameData() {
      const identifiedGame = identifyGame()
      setDetectedGame(identifiedGame)
      return
   }

   return (
      <div className="flex flex-col items-center gap-4 bg-gray-800 p-4 bg-gray-900 min-w-[300px] min-h-[200px] ">
         <h1 className="text-white text-3xl">Game Detector</h1>
         <div className="p-4 items-center justify-center">
            <div className="p-4 items-center justify-center">
               {!detectedGame ? (
                  <DetectGameButton fetchGameData={fetchGameData} />
               ) : (
                  <GameCard game={detectedGame} />
               )}
            </div>
         </div>
      </div>
   )
}
