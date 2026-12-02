const API_BASE = "http://localhost:8080";


function loadMovies() {

    fetch(`${API_BASE}/api/movies`)

        .then(response =>
            response.json()
        )

        .then(movies => {

            const featuredContainer =
                document.getElementById(
                    "featured-movies"
                );

            const comingSoonContainer =
                document.getElementById(
                    "coming-soon-movies"
                );


            featuredContainer.innerHTML = "";
            comingSoonContainer.innerHTML = "";


            movies.forEach(function(movie) {

                const card =
                    document.createElement("div");

                card.classList.add("card");


                const image =
                    document.createElement("img");

                image.src =
                    movie.posterUrl;

                image.alt =
                    movie.title;

                image.width = 100;


                const title =
                    document.createElement("h3");

                title.textContent =
                    movie.title;


                const description =
                    document.createElement("h5");

                description.textContent = "Loading showtimes...";

                fetch(`${API_BASE}/api/showtimes/movie/${movie.id}`)
                    .then(response => {
                        if (!response.ok) {
                            throw new Error("Failed to load showtimes");
                        }

                        return response.json();
                    })
                    .then(showtimes => {
                        description.textContent =
                            showtimes.length > 0
                                ? `${showtimes.length} showtimes available`
                                : movie.status === "Coming Soon"
                                    ? "Coming Soon"
                                    : "No showtimes available";
                    })
                    .catch(() => {
                        description.textContent = "Unable to load showtimes";
                    });


                const button =
                    document.createElement("button");

                button.textContent =
                    "See Movie Details";

                button.classList.add("time");


                button.addEventListener(
                    "click",
                    function() {

                        window.location.href =
                            `details.html?id=${movie.id}`;
                    }
                );


                card.appendChild(image);
                card.appendChild(title);
                card.appendChild(description);
                card.appendChild(button);


                if (
                    movie.status ===
                    "Currently Running"
                ) {

                    featuredContainer
                        .appendChild(card);
                }


                if (
                    movie.status ===
                    "Coming Soon"
                ) {

                    comingSoonContainer
                        .appendChild(card);
                }
            });
        })

        .catch(error => {

            console.error(
                "Error loading movies:",
                error
            );
        });
}


document.addEventListener(
    "DOMContentLoaded",
    function() {

        loadMovies();
    }
);

async function loadRecommendations() {

    const container =
        document.getElementById("recommended-movies");

    const message =
        document.getElementById("recommendation-message");

    const button =
        document.getElementById("recommendation-button");

    container.innerHTML = "";

    message.textContent =
        "Generating your personalized recommendations...";

    button.disabled = true;

    try {

        const response = await fetch(
            `${API_BASE}/api/recommendations`,
            {
                credentials: "include"
            }
        );

        if (response.status === 401) {

            message.textContent =
                "Please log in to receive personalized recommendations.";

            return;
        }

        if (!response.ok) {

            throw new Error(
                "Recommendations unavailable"
            );
        }

        const movies = await response.json();

        if (movies.length === 0) {

            message.textContent =
                "Add movies to your favorites to discover new recommendations.";

            return;
        }

        message.textContent =
            "AI-powered recommendations based on your favorite movies.";

        movies.forEach(movie => {

            const card = document.createElement("div");
            card.classList.add("card");

            const image = document.createElement("img");

            image.src = movie.posterUrl;
            image.alt = movie.title;
            image.width = 100;

            const title = document.createElement("h3");
            title.textContent = movie.title;

            const description = document.createElement("h5");
            description.textContent =
                `${movie.genre} | ${movie.status}`;

            const detailsButton =
                document.createElement("button");

            detailsButton.textContent = "See Movie Details";
            detailsButton.classList.add("time");

            detailsButton.addEventListener("click", () => {

                window.location.href =
                    `details.html?id=${movie.id}`;

            });

            card.appendChild(image);
            card.appendChild(title);
            card.appendChild(description);
            card.appendChild(detailsButton);

            container.appendChild(card);

        });

    } catch (error) {

        message.textContent =
            "AI recommendations are temporarily unavailable. Please try again later.";

    } finally {

        button.disabled = false;

    }
}

document.addEventListener("DOMContentLoaded", () => {

    document
        .getElementById("recommendation-button")
        .addEventListener("click", loadRecommendations);

});