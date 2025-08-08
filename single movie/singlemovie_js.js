// genres
const genres = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" },
  { id: 10751, name: "Family" },
  { id: 14, name: "Fantasy" },
  { id: 36, name: "History" },
  { id: 27, name: "Horror" },
  { id: 10402, name: "Music" },
  { id: 9648, name: "Mystery" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Science Fiction" },
  { id: 10770, name: "TV Movie" },
  { id: 53, name: "Thriller" },
  { id: 10752, name: "War" },
  { id: 37, name: "Western" }
];


// fetching values from previous page
const params = new URLSearchParams(window.location.search);
const details = params.get("movieId");
let [movieId,category]=details.split(" ")


//get from local storage
var arr=JSON.parse(localStorage.getItem(category))

// set background image
let body=document.querySelector("body");
body.style.backgroundImage=`url(https://image.tmdb.org/t/p/w500${arr[movieId].backdrop_path})`



// assging values
let title=document.querySelector(".title");
let desc=document.querySelector(".desc");
let date=document.querySelector(".date");
let genre_display=document.querySelector(".genre");

title.innerText=arr[movieId].title;
desc.innerText=arr[movieId].overview;
date.innerText=arr[movieId].release_date;

let temp=''
arr[movieId].genre_ids.forEach(element => {
    genres.forEach(genre =>{
        if(element == genre.id){
            temp+=`${genre.name} `
        }
    })
});

genre_display.innerText=temp


//back button
back=document.querySelector(".back");
back.addEventListener("click", () => {
    window.history.back(); 
  });