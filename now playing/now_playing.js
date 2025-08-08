const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3OTJjNTVkMDBhMWQzNDg2MmNlODIzM2MzZjE4NmY0ZSIsIm5iZiI6MTc1NDUyMjAwMC4xNTI5OTk5LCJzdWIiOiI2ODkzZTE5MDJhNDBiMmFhOWU0ZDhmNDAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.uBoeneeWozSPJ7dgH7kQEIn-IJLTxwUxHCY8ax8sX_Y'
  }
};

//Collect Movies 
function collectMovies(arr, data, category, currentPage) {
  for (let i = 0; i < data.results.length; i++) {
    arr.push(data.results[i]);
  }

  if (currentPage === 5 && category === "now_playing") {
    renderMovieCards(arr,category);
    attachClickEventsToCards()
    localStorage.setItem("now_playing", JSON.stringify(now_playing_movies));
  }
}



//NOW PLAYING
const now_playing_movies=[]
  for (let page = 1; page <= 5; page++) {
    fetch(`https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=${page}`, options)
    .then(res => res.json())
    .then(res => collectMovies(now_playing_movies,res,'now_playing',page))
    .catch(err => console.error(err));
  }
//   console.log(now_playing_movies)
 
  


