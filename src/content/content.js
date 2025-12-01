console.log('Content script loaded')


function getCurrentVideoId() {
  const urlParams = new URLSearchParams(window.location.search)
  return urlParams.get('v')
}

export function identifyGame() {
    const videoId = getCurrentVideoId()

    console.log('videoId:', videoId)

    return 'Example Game Title'
}

console.log("Current video ID:", getCurrentVideoId())

