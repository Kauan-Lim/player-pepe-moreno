    const musicas = [
      "musicas/pepe1.mp3",
      "musicas/pepe2.mp3",
      "musicas/pepe3.mp3"
    ];
    fotos = [
    "fotos/pepe1.jpeg",
    "fotos/pepe2.jpeg"

    ];
    function tocarAleatoria() {
      const player = document.getElementById("player");
      const index = Math.floor(Math.random() * musicas.length);
      player.src = musicas[index];
      player.play();
    }