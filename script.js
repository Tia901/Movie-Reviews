
var homeSwiper = new Swiper(".home-swiper", {
    loop: true,
    slidesPerView: 1,
   
}); 
const navmenu = document.getElementById("navmenu");
const navtoggle = document.getElementById("navtoggle");
const navclose = document.getElementById("navclose");


let movies = {

    apikey: "dcaa5cf5600607fd98d468683dab1ef9",

    searchMovie: function(movie){
// fetch sends a request to th api//
        fetch(
            "https://api.themoviedb.org/3/search/movie?api_key=" +
            this.apikey +// accesses the api key insidethe object//
            "&query=" +
            encodeURIComponent(movie) //converts the movie nme into url format and helps with letter spacing or special charc//
        )

        .then((response)=>{//.then waits for api response , response represents the answer received//

            if(!response.ok){//if the request failed//

                alert("Movie not found!");

                return; // stops this part of the function//

            }

            return response.json();//to convert the response to js data// 

        })

        .then((data)=>{ //recieves the converted JSON data//

            if(!data){ //if there is no data stop the func//
                return;
            }

            if(data.results.length === 0){// checks if the api returns 0 results//

                alert("No movie found!");

                return;

            }

            console.log(data);// to check the api info in the console//

            this.changeBackground(data.results);// ends the api info to the change bg function//

        })

        .catch((error)=>{// if there is any connection problems or errors it tells the user//

            console.log(error);// displays the error in console//

            alert("Unable to connect to the API!");

        });

    },


    changeBackground: function(results){

        let movieImages = []; // array to store movie urls inside//

        results.forEach((movie)=>{ // for each goes through every result in array//

            let image = movie.backdrop_path;

            if(!image){

                image = movie.poster_path; // if thete is no bg use movie poster instead//

            }

            if(image){

                movieImages.push( //adds a new item to the array//
                    "https://image.tmdb.org/t/p/original" + image
                );

            }

        });


        if(movieImages.length === 0){

            alert("No movie images available!");

            return;

        }


        homeSwiper.slides.forEach((slide)=>{

            let index = Number(//converts string into a num//
                slide.getAttribute("data-swiper-slide-index")//gets attribute from html//
            );

            let image = movieImages[index] || movieImages[0];//if img at index exists use it otherwise use the first index//

            slide.querySelector(".bg").style.backgroundImage =// using js to change css//
                "url('" + image + "')";

        });


        homeSwiper.slideToLoop(0);

    }

};





document.querySelector("#search").addEventListener("submit", function(event){

    event.preventDefault();

    let movieName = document.querySelector("#searchinput").value.trim();

    if(movieName !== ""){

        console.log("Searching for: " + movieName);

        movies.searchMovie(movieName); 

    }

});


