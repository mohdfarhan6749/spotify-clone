console.log("Welcome to Spotify Clone");

let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let masterplay = document.getElementById('masterplay');
let myprogressBar = document.getElementById('myprogressBar');
let gif = document.getElementById('gif');
let songItemContainer = document.querySelector('.songItemContainer');
let previous = document.getElementById('previous');
let next = document.getElementById('next');
let currentSongName = document.getElementById('currentSongName');
let currentTime = document.getElementById('currentTime');
let totalTime = document.getElementById('totalTime');
let searchBox = document.getElementById('searchBox');

let songs = [
    {songName: "Afusic - Pal Pal", filePath: "songs/1.mp3", coverPath: "covers/1.jpg"},
    {songName: "Deewaniyat - Harshvardhan", filePath: "songs/2.mp3", coverPath: "covers/2.jpg"},
    {songName: "Dhanda Nyoliwala - Jeelo Jeelo", filePath: "songs/3.mp3", coverPath: "covers/3.jpg"},
    {songName: "Agency - Talha Anjum", filePath: "songs/4.mp3", coverPath: "covers/4.jpg"},
    {songName: "DND - Talvinder", filePath: "songs/5.mp3", coverPath: "covers/5.jpg"},
    {songName: "Russian Bandana - Dhanda Nyoliwala", filePath: "songs/6.mp3", coverPath: "covers/6.jpg"},
    {songName: "Dilva Leja Rumal Me - Pawan Singh", filePath: "songs/7.mp3", coverPath: "covers/7.jpg"},
    {songName: "Wavy - Karan Aujla", filePath: "songs/8.mp3", coverPath: "covers/8.jpg"},
    {songName: "Bhula Dena", filePath: "songs/9.mp3", coverPath: "covers/9.jpg"},
    {songName: "hassen - talvinder", filePath: "songs/10.mp3", coverPath: "covers/10.jpg"},
    {songName: "kahani meri", filePath: "songs/11.mp3", coverPath: "covers/11.jpg"},
    {songName: "bhula dena mujhe", filePath: "songs/12.mp3", coverPath: "covers/12.jpg"},
    {songName: "Tum Hi Ho - Arijit Singh", filePath: "songs/13.mp3", coverPath: "covers/13.jpg"},
    {songName: "Channa Mereya", filePath: "songs/14.mp3", coverPath: "covers/14.jpg"},
    {songName: "Apna Bana Le", filePath: "songs/15.mp3", coverPath: "covers/15.jpg"},
    {songName: "coke studio - dhanda nyolivala", filePath: "songs/16.mp3", coverPath: "covers/16.jpg"},
    {songName: "raat ki sikari", filePath: "songs/17.mp3", coverPath: "covers/17.jpg"},
    {songName: "2 khatola - masoom sharma", filePath: "songs/18.mp3", coverPath: "covers/18.jpg"},
    {songName: "teri ramjhol bolegi - masoom sharma", filePath: "songs/19.mp3", coverPath: "covers/19.jpg"},
    {songName: "ishq", filePath: "songs/20.mp3", coverPath: "covers/20.jpg"},
];

function formatTime(seconds) {
    let min = Math.floor(seconds / 60);
    let sec = Math.floor(seconds % 60);
    if (sec < 10) sec = "0" + sec;
    return `${min}:${sec}`;
}

function makeAllPlays() {
    Array.from(document.getElementsByClassName('songItemplay')).forEach(el => {
        el.classList.replace('fa-pause-circle', 'fa-play-circle');
    });
}

function updateBottomPlayer() {
    currentSongName.textContent = songs[songIndex].songName;
    let tempAudio = new Audio(songs[songIndex].filePath);
    tempAudio.addEventListener('loadedmetadata', () => {
        totalTime.textContent = formatTime(tempAudio.duration);
        currentTime.textContent = "0:00";
    });
}

songs.forEach((song, i) => {
    let songItem = document.createElement('div');
    songItem.classList.add('songItem');

    let tempAudio = new Audio(song.filePath);
    tempAudio.addEventListener('loadedmetadata', () => {
        let duration = formatTime(tempAudio.duration);
        songItem.innerHTML = `
            <img src="${song.coverPath}" alt="cover">
            <span class="songName">${song.songName}</span>
            <span class="songlistplay">
              <span class="timestamp">${duration} 
                <i id="${i}" class="far songItemplay fa-play-circle"></i>
              </span>
            </span>
        `;
        songItemContainer.appendChild(songItem);

        let playBtn = songItem.querySelector('.songItemplay');
        playBtn.addEventListener('click', () => {
            playSongAtIndex(i);
        });
    });
});

function playSongAtIndex(index) {
    songIndex = index;
    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();
    masterplay.classList.replace('fa-play', 'fa-pause');
    gif.style.opacity = 1;
    updateBottomPlayer();
    makeAllPlays();
    let currentBtn = document.getElementById(songIndex);
    if (currentBtn) currentBtn.classList.replace('fa-play-circle', 'fa-pause-circle');
}

masterplay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterplay.classList.replace('fa-play', 'fa-pause');
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterplay.classList.replace('fa-pause', 'fa-play');
        gif.style.opacity = 0;
    }
});

audioElement.addEventListener('timeupdate', () => {
    let progress = audioElement.currentTime;
    let total = audioElement.duration || 0;
    myprogressBar.value = total ? (progress / total) * 100 : 0;
    currentTime.textContent = formatTime(progress);
    totalTime.textContent = total ? formatTime(total) : "0:00";
});

myprogressBar.addEventListener('change', () => {
    audioElement.currentTime = (myprogressBar.value * audioElement.duration) / 100;
});

next.addEventListener('click', () => {
    playSongAtIndex((songIndex + 1) % songs.length);
});

previous.addEventListener('click', () => {
    playSongAtIndex((songIndex - 1 + songs.length) % songs.length);
});


searchBox.addEventListener('input', () => {
    let filter = searchBox.value.toLowerCase();
    let songItems = document.getElementsByClassName('songItem');

    Array.from(songItems).forEach(item => {
        let songName = item.querySelector('.songName').textContent.toLowerCase();
        if (songName.includes(filter)) {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }
    });
});
