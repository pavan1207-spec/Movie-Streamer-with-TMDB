function renderMovieCards(movies,category) {
  const div = document.querySelector(".movie");
  div.innerHTML = ""; 

  for (let i = 0; i < 100; i++) {
    const movie = movies[i];
    div.innerHTML += ` 
          <div class="movieCard col-3" id="${i} ${category}">
            <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}" class="movie-img img-fluid rounded" />
            <p class="movie-title text-white mt-2">${movie.title}</p>
          </div>
      `;
  }
}


//click events for all cards
let movieId;
function attachClickEventsToCards() {
  const cards = document.querySelectorAll(".movieCard");

  cards.forEach(card => {
    card.addEventListener("click", () => {
        movieId = card.id; 
        window.location.href = `../single movie/singlemovie.html?movieId=${movieId}`;
    });
  });
}



