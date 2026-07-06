function playSong(mood) {
  const player = document.getElementById("player");

  if (mood === "happy") {
    player.src = "happy.mp3";
  } 
  else if (mood === "sad") {
    player.src = "sad.mp3";
  } 
  else if (mood === "romantic") {
    player.src = "romantic.mp3";
  }

  player.play();
}
