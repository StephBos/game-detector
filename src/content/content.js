console.log('Content script loaded')

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
   if (request.type === 'VIDEO_DETECTED') {
      const videoId = getCurrentVideoId()
      console.log('Detected video ID:', videoId)
      const videoGames = identifyGame(videoId)

      return true
   }
})

function getCurrentVideoId() {
   const urlParams = new URLSearchParams(window.location.search)
   return urlParams.get('v')
}

async function identifyGame(videoId) {
   const response = await fetch('localhost:3000/gameRoutes', {
      method: 'POST',
      body: JSON.stringify({ videoId })
   })
}

