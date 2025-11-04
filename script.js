// List of movies (array)
const movies = [
    "Inception",
    "Interstellar",
    "Avengers: Endgame",
    "The Dark Knight",
    "Iron Man",
    "Titanic",
    "Jurassic Park",
    "Avatar",
    "The Matrix",
    "Frozen",
    "Toy Story",
    "Spider-Man: No Way Home"
  ];
  
  const movieList = document.getElementById("movieList");
  const searchBox = document.getElementById("searchBox");
  
  // Function to display movies
  function displayMovies(filteredMovies) {
    movieList.innerHTML = ""; // Clear old list
    filteredMovies.forEach(movie => {
      const li = document.createElement("li");
      li.textContent = movie;
      movieList.appendChild(li);
    });
  }
  
  // Show all movies initially
  displayMovies(movies);
  
  // Filter movies as user types
  searchBox.addEventListener("input", () => {
    const query = searchBox.value.toLowerCase();
    const filtered = movies.filter(movie =>
      movie.toLowerCase().includes(query)
    );
    displayMovies(filtered);
  });
  