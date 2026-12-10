const music = document.getElementById("profile-music");

const albumArt = document.getElementById("album-art");

const titleDisplay = document.getElementById("song-title");
const artistDisplay = document.getElementById("song-artist");

const previousButton = document.getElementById("music-previous-button");
const playButton = document.getElementById("music-play-button");
const nextButton = document.getElementById("music-next-button");

const volumeSlider = document.getElementById("volume-slider");

const defaultCover = "Assets/Icons/RedIpod.gif";

//Album artwork and metadata handling
let currentArtworkURL = null;
let metadataRequest = 0;

//Volume variables
music.volume = 0.5;

//Your music collection
const songs = [
    "Assets/Audio/REDRED.mp3",
    "Assets/Audio/WelcomeToParadise.mp3",
    "Assets/Audio/YoureUnderArrest.mp3",
    "Assets/Audio/Stateside.mp3",
    "Assets/Audio/ACAI.mp3"
];

let currentSong = 0;

//Load a song and read its data
function loadSong(index, autoplay = true) {

    currentSong = (index + songs.length) % songs.length;

    const file = songs[currentSong];
    const fullPath = new URL(file, document.baseURI).href;

    titleDisplay.textContent = "Loading...";
    artistDisplay.textContent = "Loading...";

    //Reset album icon
    albumArt.src = defaultCover;

    //Reset artwork URL
    if (currentArtworkURL) {
        URL.revokeObjectURL(currentArtworkURL);
        currentArtworkURL = null;
    }

    music.src = fullPath;

    const requestID = ++metadataRequest;

    jsmediatags.read(fullPath, {

        onSuccess: function(tag) {

            //Ignore outdated requests
            if (requestID !== metadataRequest) return;

            titleDisplay.textContent =
                tag.tags.title || "Unknown title";

            artistDisplay.textContent =
                tag.tags.artist || "Unknown artist";

            //Extract album icon
            const picture = tag.tags.picture;

            if (picture) {

                const byteArray = new Uint8Array(picture.data);

                const blob = new Blob([byteArray], {
                    type: picture.format
                });

                currentArtworkURL = URL.createObjectURL(blob);

                albumArt.src = currentArtworkURL;
            }
        },

        onError: function(error) {

            if (requestID !== metadataRequest) return;

            console.error("Metadata error:", error);

            titleDisplay.textContent = "Unknown title";
            artistDisplay.textContent = "Unknown artist";
        }
    });

    playButton.textContent = "▶";

    if (autoplay) {
        music.play().then(() => {
            playButton.textContent = "❚❚";
        }).catch(error => {
            console.error("Playback error:", error);
        });
    }
}

playButton.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        playButton.textContent = "❚❚";
    } 
    else {
        music.pause();
        playButton.textContent = "▶";
    }
});

previousButton.addEventListener("click", () => {
    loadSong(currentSong - 1);
});

nextButton.addEventListener("click", () => {
    loadSong(currentSong + 1);
});

//Automatically play the next song
music.addEventListener("ended", () => {
    loadSong(currentSong + 1);
});

// Adjust volume when slider moves
volumeSlider.addEventListener("input", () => {
    music.volume = volumeSlider.value / 100;
});

// Start with the first song
loadSong(0, false);


// STATUS
async function loadStatus() {
    const response = await fetch("Data/status.json");
    const data = await response.json();

    document.getElementById("statusText").textContent =
        data.status;

    document.getElementById("statusEmoji").textContent =
        data.emoji;

    document.getElementById("statusLastUpdated").textContent =
        "Last updated: " + data.lastUpdated;
}

loadStatus();

let countLabel = document.getElementById("countLabel");
let countButton = document.getElementById("countButton");

let count = 0;
// COUNTING
countButton.onclick = function(){
    count++;
    countLabel.textContent = count;
}