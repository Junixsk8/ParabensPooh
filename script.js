function toggleMusic() {
    const music = document.getElementById('bgMusic');
    const btn = document.getElementById('musicBtn');

    if (music.paused) {
        music.play();
        btn.innerText = "Pausar Música ⏸️";
    } else {
        music.pause();
        btn.innerText = "Dar Play na Música 🎵";
    }
}

// Opcional: Efeito de boas-vindas no console
console.log("Site carregado com sucesso! Feliz aniversário para ela!");