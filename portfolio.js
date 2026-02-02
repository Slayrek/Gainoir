// 1. Твій список треків
const myTracks = [
    { 
        name: "music/Karma.mp3", // Шлях до папки music
        title: "KARMA" 
    },
    { 
        name: "music/WorshipToMe.mp3", 
        title: "WORSHIP TO ME" 
    },
    { 
        name: "music/DownLow.mp3", // Можна навіть у вкладених папках
        title: "DOWN LOW" 
    },
    { 
        name: "music/Twinkle.mp3", // Можна навіть у вкладених папках
        title: "TWINKLE" 
    },
    { 
        name: "music/StopGra.mp3", // Можна навіть у вкладених папках
        title: "СТОП ГРА" 
    },
    { 
        name: "music/VelvetStatic.mp3", // Можна навіть у вкладених папках
        title: "VELVET STATIC" 
    },
    { 
        name: "music/Innocence.mp3", // Можна навіть у вкладених папках
        title: "INNOCENCE" 
    },
    { 
        name: "music/Nivoria.mp3", // Можна навіть у вкладених папках
        title: "NIVORIA" 
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('playlist-container');

    // 2. Функція форматування часу
    const formatTime = (time) => {
        if (isNaN(time)) return "00:00";
        let mins = Math.floor(time / 60);
        let secs = Math.floor(time % 60);
        return `${mins < 10 ? '0' + mins : mins}:${secs < 10 ? '0' + secs : secs}`;
    };

    // 3. Генеруємо HTML для кожного треку
    myTracks.forEach((track, index) => {
        const playerHTML = `
            <div class="gainoir-plugin-player" style="margin-bottom: 20px;">
                <audio id="audio-${index}" src="${track.name}" preload="metadata"></audio>
                
                <div class="plugin-header">
                    <span class="signal-led" id="led-${index}"></span>
                    <span class="plugin-name">GAIN-P1 VIRTUAL PLAYER</span>
                    <span class="bitrate">24-BIT / 48KHZ</span>
                </div>

                <div class="plugin-main">
                    <button id="play-btn-${index}" class="transport-btn">
                        <span id="state-${index}">PLAY</span>
                    </button>

                    <div class="scrubber-section">
                        <div class="time-readout">
                            <span class="file-name">FILE: ${track.title}</span>
                            <span class="timer">
                                <span id="current-${index}">00:00</span>
                                <span style="color: #444">/</span>
                                <span id="total-${index}">00:00</span>
                            </span>
                        </div>
                        <div class="scrubber-bar" id="container-${index}">
                            <div class="scrubber-fill" id="bar-${index}"></div>
                        </div>
                    </div>

                    <div class="gain-section">
                        <div class="knob-label">OUTPUT</div>
                        <div class="slider-wrapper">
                            <input type="range" class="volume-control" id="vol-${index}" min="0" max="1" step="0.01" value="0.7">
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += playerHTML;
    });

    // 4. Додаємо логіку для кожного створеного плеєра
    myTracks.forEach((track, index) => {
        const audio = document.getElementById(`audio-${index}`);
        const playBtn = document.getElementById(`play-btn-${index}`);
        const btnText = document.getElementById(`state-${index}`);
        const progressBar = document.getElementById(`bar-${index}`);
        const progressContainer = document.getElementById(`container-${index}`);
        const timeDisplay = document.getElementById(`current-${index}`);
        const durationDisplay = document.getElementById(`total-${index}`);
        const volumeSlider = document.getElementById(`vol-${index}`);
        const led = document.getElementById(`led-${index}`);

        // Відображення тривалості
        audio.addEventListener('loadedmetadata', () => {
            durationDisplay.textContent = formatTime(audio.duration);
        });

        // Toggle Play/Stop
        playBtn.addEventListener('click', () => {
            if (audio.paused) {
                // Зупиняємо інші треки перед початком нового
                document.querySelectorAll('audio').forEach(a => a.pause());
                document.querySelectorAll('.transport-btn span').forEach(s => s.textContent = 'PLAY');
                document.querySelectorAll('.signal-led').forEach(l => l.style.boxShadow = 'none');

                audio.play();
                btnText.textContent = 'STOP';
                led.style.boxShadow = '0 0 10px var(--accent)';
            } else {
                audio.pause();
                btnText.textContent = 'PLAY';
                led.style.boxShadow = 'none';
            }
        });

        // Оновлення прогресу
        audio.addEventListener('timeupdate', () => {
            const percent = (audio.currentTime / audio.duration) * 100;
            progressBar.style.width = `${percent}%`;
            timeDisplay.textContent = formatTime(audio.currentTime);
        });

        // Клік по смужці (перемотка)
        progressContainer.addEventListener('click', (e) => {
            const width = progressContainer.clientWidth;
            const clickX = e.offsetX;
            audio.currentTime = (clickX / width) * audio.duration;
        });

        // Гучність
        volumeSlider.addEventListener('input', (e) => {
            audio.volume = e.target.value;
        });

        // Скидання при завершенні
        audio.addEventListener('ended', () => {
            btnText.textContent = 'PLAY';
            progressBar.style.width = '0%';
            led.style.boxShadow = 'none';
        });
    });
});