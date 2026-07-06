function playSong(mood) {
  const player = document.getElementById("player");

  if (mood === "happy") {
    player.src = "songs/happy.mp3";
  } 
  else if (mood === "sad") {
    player.src = "songs/sad.mp3";
  } 
  else if (mood === "romantic") {
    player.src = "songs/romantic.mp3";
  }

  player.play();
}
