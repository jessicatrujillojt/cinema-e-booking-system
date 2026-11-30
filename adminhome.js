const API_BASE = "http://localhost:8080";
let editingMovieId = null;


async function checkAdminAccess() {

    try {

        const response = await fetch(
            `${API_BASE}/api/admin/check`,
            {
                method: "GET",
                credentials: "include"
            }
        );

        if (!response.ok) {

            window.location.href =
                "login.html";
        }

    } catch (error) {

        console.error(
            "Admin access check error:",
            error
        );

        window.location.href =
            "login.html";
    }
}


async function logout() {

    try {

        await fetch(
            `${API_BASE}/api/auth/logout`,
            {
                method: "POST",
                credentials: "include"
            }
        );

        window.location.href =
            "login.html";

    } catch (error) {

        console.error(
            "Logout error:",
            error
        );
    }
}

async function addMovie(event) {
    event.preventDefault();

    const isEditing = editingMovieId !== null;

    const movie = {
        title: document.getElementById("Title").value.trim(),
        description: document.getElementById("Description").value.trim(),
        posterUrl: document.getElementById("PosterURL").value.trim(),
        trailerUrl: document.getElementById("TrailerURL").value.trim(),
        rating: document.getElementById("rating").value,
        genre: document.getElementById("Genre").value,
        status: document.getElementById("status").value
    };

    const url = isEditing
        ? `${API_BASE}/api/movies/${editingMovieId}`
        : `${API_BASE}/api/movies`;

    try {
        const response = await fetch(url, {
            method: isEditing ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify(movie)
        });

        if (!response.ok) {
            const errorMessage = await response.text();
            showNotification(errorMessage, "error");
            return;
        }

        const savedMovie = await response.json();

        showNotification(
            isEditing
                ? `Movie "${savedMovie.title}" updated successfully.`
                : `Movie "${savedMovie.title}" added successfully.`,
            "success"
        );

        resetMovieForm();

        await loadMovies();

    } catch (error) {
        console.error("Save movie error:", error);

        showNotification(
            isEditing
                ? "Unable to update movie."
                : "Unable to add movie.",
            "error"
        );
    }
}

async function loadMovies() {
    try {
        const response = await fetch(
            `${API_BASE}/api/movies/admin/all`,
            {
                method: "GET",
                credentials: "include"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to load movies.");
        }

        const movies = await response.json();


        // Populate Schedule Showtime movie dropdown
        const movieSelect =
            document.getElementById("showtimeMovie");

        movieSelect.innerHTML =
            '<option value="">Select a movie</option>';

        movies
            .filter(movie => movie.visible)
            .forEach(function (movie) {

                const option =
                    document.createElement("option");

                option.value = movie.id;
                option.textContent = movie.title;

                movieSelect.appendChild(option);
            });


        // Populate admin movie table
        const movieTableBody =
            document.getElementById("movieTableBody");

        const headerRow =
            movieTableBody.querySelector("tr");

        movieTableBody.innerHTML = "";

        movieTableBody.appendChild(headerRow);


        movies.forEach(function (movie) {

            const row =
                document.createElement("tr");


            const imageCell =
                document.createElement("td");

            const image =
                document.createElement("img");

            image.src = movie.posterUrl;
            image.alt = movie.title;
            image.classList.add("imgtable");

            imageCell.appendChild(image);


            const titleCell =
                document.createElement("td");

            titleCell.textContent = movie.title;


            const genreCell =
                document.createElement("td");

            genreCell.textContent = movie.genre;


            const showroomCell =
                document.createElement("td");

            showroomCell.textContent =
                "Scheduled separately";


            const ratingCell =
                document.createElement("td");

            ratingCell.textContent =
                movie.rating;


            const visibilityCell =
                document.createElement("td");

            visibilityCell.textContent =
                movie.visible
                    ? "Visible"
                    : "Hidden";


            const actionsCell =
                document.createElement("td");


            const editButton =
                document.createElement("button");

            editButton.textContent =
                "Edit";

            editButton.addEventListener(
                "click",
                function () {
                    editMovie(movie);
                }
            );


            const visibilityButton =
                document.createElement("button");

            visibilityButton.textContent =
                movie.visible
                    ? "Hide"
                    : "Show";

            visibilityButton.addEventListener(
                "click",
                function () {
                    toggleMovieVisibility(
                        movie.id
                    );
                }
            );


            const deleteButton =
                document.createElement("button");

            deleteButton.textContent =
                "Delete";

            deleteButton.addEventListener(
                "click",
                function () {
                    deleteMovie(
                        movie.id,
                        movie.title
                    );
                }
            );


            actionsCell.append(
                editButton,
                visibilityButton,
                deleteButton
            );


            row.append(
                imageCell,
                titleCell,
                genreCell,
                showroomCell,
                ratingCell,
                visibilityCell,
                actionsCell
            );


            movieTableBody.appendChild(row);
        });

    } catch (error) {

        console.error(
            "Load movies error:",
            error
        );
    }
}


async function loadShowrooms() {
    try {
        const response = await fetch(
            `${API_BASE}/api/showrooms`,
            {
                method: "GET",
                credentials: "include"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to load showrooms.");
        }

        const showrooms = await response.json();

        const showroomSelect =
            document.getElementById("showroom");

        showroomSelect.innerHTML =
            '<option value="">Select a showroom</option>';

        showrooms.forEach(function (showroom) {
            const option =
                document.createElement("option");

            option.value = showroom.id;
            option.textContent = showroom.name;

            showroomSelect.appendChild(option);
        });

    } catch (error) {
        console.error(
            "Load showrooms error:",
            error
        );
    }
}


async function addShowtime(event) {
    event.preventDefault();

    const showtime = {
        movieId: Number(
            document.getElementById(
                "showtimeMovie"
            ).value
        ),

        showroomId: Number(
            document.getElementById(
                "showroom"
            ).value
        ),

        showDate:
            document.getElementById(
                "event-date"
            ).value,

        showTime:
            document.getElementById(
                "showtime"
            ).value
    };

    try {
        const response = await fetch(
            `${API_BASE}/api/showtimes`,
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                credentials: "include",

                body: JSON.stringify(showtime)
            }
        );

        if (!response.ok) {
            const errorMessage =
                await response.text();

            showNotification(errorMessage, "error");
            return;
        }

        await response.json();

        showNotification(
            "Showtime added successfully.",
            "success"
        );

        document
            .getElementById("showtimeForm")
            .reset();

    } catch (error) {
        console.error(
            "Add showtime error:",
            error
        );

        showNotification(
            "Unable to add showtime.",
            "error"
        );
    }
}

async function toggleMovieVisibility(movieId) {

    try {

        const response = await fetch(
            `${API_BASE}/api/movies/${movieId}/visibility`,
            {
                method: "PATCH",
                credentials: "include"
            }
        );

        if (!response.ok) {
            throw new Error(
                "Unable to update movie visibility."
            );
        }

        await response.json();

        await loadMovies();

    } catch (error) {

        console.error(
            "Visibility error:",
            error
        );

        showNotification(
            "Unable to update movie visibility.",
            "error"
        );
    }
}


async function deleteMovie(
    movieId,
    movieTitle
) {

    const confirmed = await showConfirmation({
        title: "Delete Movie?",
        message: `Are you sure you want to delete "${movieTitle}"?`,
        description: "This action cannot be undone.",
        confirmText: "Delete Movie"
    });

    if (!confirmed) {
        return;
    }

    try {

        const response = await fetch(
            `${API_BASE}/api/movies/${movieId}`,
            {
                method: "DELETE",
                credentials: "include"
            }
        );

        const result =
            await response.json();

        if (!response.ok) {

            showNotification(
                result.error || "Unable to delete movie.",
                "error"
            );

            return;
        }

        showNotification(
            result.message || "Movie deleted successfully.",
            "success"
        );

        await loadMovies();

    } catch (error) {

        console.error(
            "Delete movie error:",
            error
        );

        showNotification(
            "Unable to delete movie.",
            "error"
        );
    }
}


function editMovie(movie) {

    editingMovieId = movie.id;

    document.getElementById("Title").value =
        movie.title;

    document.getElementById("Description").value =
        movie.description;

    document.getElementById("PosterURL").value =
        movie.posterUrl;

    document.getElementById("TrailerURL").value =
        movie.trailerUrl;

    document.getElementById("rating").value =
        movie.rating;

    document.getElementById("Genre").value =
        movie.genre;

    document.getElementById("status").value =
        movie.status;

    document.getElementById("cardFormTitle").textContent =
        "Edit Movie";

    document.getElementById("saveCardButton").textContent =
        "Save Changes";

    document.getElementById("cardFormSection").scrollIntoView({
        behavior: "smooth"
    });
}

function resetMovieForm() {

    editingMovieId = null;

    document.getElementById("cardForm").reset();

    document.getElementById("cardFormTitle").textContent =
        "Add Movie";

    document.getElementById("saveCardButton").textContent =
        "Save Movie";
}

document.addEventListener(
    "DOMContentLoaded",
    function () {

        checkAdminAccess();

        loadMovies();
        loadShowrooms();

        document
            .getElementById("logout-button")
            .addEventListener(
                "click",
                logout
            );

        document
            .getElementById("cardForm")
            .addEventListener(
                "submit",
                addMovie
            );

        document
            .getElementById("showtimeForm")
            .addEventListener(
                "submit",
                addShowtime
            );

        document
            .getElementById("addCardButton")
            .addEventListener("click", function () {

                resetMovieForm();

                document
                    .getElementById("cardFormSection")
                    .scrollIntoView({
                        behavior: "smooth"
                    });
        });

        document
            .getElementById("cancelCardButton")
            .addEventListener("click", function () {

                resetMovieForm();
        });
    }

    
);