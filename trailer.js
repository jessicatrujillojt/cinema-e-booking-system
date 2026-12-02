
const TRAILER_API_BASE = "http://localhost:8080";

const trailerTrack = document.getElementById("trailer-track");
const nextButton = document.getElementById("next-trailer");
const prevButton = document.getElementById("prev-trailer");

let autoScrollInterval;
let players = [];
let playingPlayers = new Set();

async function loadYouTubeAPI() {
    if (window.YT && window.YT.Player) return;

    await new Promise(resolve => {
        window.onYouTubeIframeAPIReady = resolve;

        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(script);
    });
}

async function loadTrailers() {
    try {
        const response = await fetch(`${TRAILER_API_BASE}/api/movies`);

        if (!response.ok) {
            throw new Error("Unable to load movies.");
        }

        const movies = await response.json();

        const moviesWithTrailers = movies.filter(movie =>
            typeof movie.trailerUrl === "string" &&
            /^https:\/\/(?:www\.)?youtube\.com\/embed\/[A-Za-z0-9_-]{11}(?:[/?#]|$)/.test(
                movie.trailerUrl
            )
        ).slice(0, 6);

        trailerTrack.innerHTML = "";
        players = [];
        playingPlayers.clear();

        if (moviesWithTrailers.length === 0) {
            trailerTrack.textContent = "No trailers available.";
            return;
        }

        await loadYouTubeAPI();

        moviesWithTrailers.forEach((movie, index) => {
            const card = document.createElement("article");
            card.classList.add("trailer-card-home");

            const video = document.createElement("div");
            video.id = `trailer-player-${index}`;

            const title = document.createElement("h3");
            title.textContent = movie.title;

            card.appendChild(video);
            card.appendChild(title);
            trailerTrack.appendChild(card);

            const trailerURL = new URL(movie.trailerUrl);
            const trailerId = trailerURL.pathname.split("/embed/")[1].split("/")[0];

            const player = new YT.Player(video.id, {
                width: "300",
                height: "169",
                videoId: trailerId,
                playerVars: {
                    autoplay: 0,
                    mute: 1,
                    playsinline: 1,
                    enablejsapi: 1
                },
                events: {
    onReady: event => {
        event.target.mute();

        if (index === 0) {
            event.target.playVideo();
        }
    },

    onStateChange: event => {
        if (event.data === YT.PlayerState.PLAYING) {
            playingPlayers.add(index);

            // Start scrolling once at least one trailer plays.
            if (playingPlayers.size >= 1) {
                startAutoScroll();
            }
        }
    },

    onError: event => {
        console.warn(
            `Trailer for ${movie.title} could not play. Error:`,
            event.data
        );

        // Don't let unavailable videos block scrolling.
        if (playingPlayers.size === 0) {
            startAutoScroll();
        }
    }
}
            });

            players.push(player);
        });

    } catch (error) {
        console.error("Error loading trailers:", error);
        trailerTrack.textContent = "Unable to load trailers.";
    }
}

function startAutoScroll() {
    clearInterval(autoScrollInterval);

    autoScrollInterval = setInterval(() => {
        const maxScroll =
            trailerTrack.scrollWidth - trailerTrack.clientWidth;

        if (maxScroll <= 0) return;

        if (trailerTrack.scrollLeft >= maxScroll - 5) {
            trailerTrack.scrollTo({
                left: 0,
                behavior: "smooth"
            });
        } else {
            trailerTrack.scrollBy({
                left: 315,
                behavior: "smooth"
            });
        }
    }, 5000);
}

// Previous button
prevButton.addEventListener("click", () => {
    manualControl = true;
    clearInterval(autoScrollInterval);

    trailerTrack.scrollBy({
        left: -315,
        behavior: "smooth"
    });
});

// Next button
nextButton.addEventListener("click", () => {
    manualControl = true;
    clearInterval(autoScrollInterval);

    trailerTrack.scrollBy({
        left: 315,
        behavior: "smooth"
    });
});

trailerTrack.addEventListener("mouseenter", () => {
    clearInterval(autoScrollInterval);
});

let manualControl = false;

trailerTrack.addEventListener("mouseleave", () => {
    if (!manualControl && playingPlayers.size > 0) {
        startAutoScroll();
    }
});

loadTrailers();
