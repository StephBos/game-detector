import GameCard from '../components/GameCard.jsx'
import DetectGameButton from '../components/DetectGameButton.jsx'
import { useState } from 'react'

export default function Popup() {
   const [detectedGame, setDetectedGame] = useState(null)

   async function fetchGameData() {
      const [tab] = await chrome.tabs.query({ 
                active: true, 
                currentWindow: true 
            });

            if (!tab || !tab.id) {
                setTitle("Could not get active tab.");
                return;
            }

            // Step B: Send the message to the content script in that tab
            try {
                const videoTitleResponse = await chrome.tabs.sendMessage(tab.id, { 
                    type: 'VIDEO_DETECTED' 
                });

                if(videoTitleResponse && videoTitleResponse.gameTitle) {
                    setDetectedGame(videoTitleResponse.gameTitle);
                } else {
                    setDetectedGame("No game title found on this page.");
                }
            } catch (error) {
                setDetectedGame("Error communicating with content script.");
                console.error(error);
            }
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
