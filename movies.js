

let omdb = {

    apikey:"fe0b3cc4", 

    searchMovie: function(movie){ 
        fetch(
            "https://www.omdbapi.com/?apikey=" +
            this.apikey + 
            "&t=" +
            encodeURIComponent(movie) + 
            "&plot=full"
        )

        .then((response)=>{ 

            return response.json(); 
        })

        
        
        .then((data)=>{ 
            console.log("API RESPONSE", data);
            let result = document.querySelector("#movieresult");
            console.log("RESULT SECTION:", result);

            if(data.Response === "False"){

            result.innerHTML = "<div class='moviemssg'><h3>Movie not found!</h3><p>Try searching for another movie.</p></div>"; // displays a message if the movie does not exist//

            return; }

            result.innerHTML = ""; // clears search//

            let card = document.createElement("div"); // creates a new div//
            card.classList.add("moviecard"); // gives the div the class from css//

            let poster = document.createElement("img"); // creates an image element//

            if(data.Poster !== "N/A"){ // checks if movie has a poster//

            poster.src = data.Poster; // sets the image source//
            poster.alt = data.Title; // adds the movie title as text//
            card.appendChild(poster);}

           let info = document.createElement("div"); 
           info.classList.add("movieinfo"); 

           let genre = document.createElement("span"); // creates a span//
           genre.textContent = data.Genre; // displays genre//

           let title = document.createElement("h3"); // creates a heading//
           title.textContent = data.Title; // displays title//

           let year = document.createElement("p"); // creates a parg for year//
           year.textContent = "Year: " + data.Year; // displays release year//

           let rating = document.createElement("p"); 
           rating.innerHTML = "<i class='ri-star-fill'></i> " + data.imdbRating + " / 10";
           let description = document.createElement("p"); 
           description.textContent = data.Plot;

           info.appendChild(genre); // adds the genre inside the movie information//
           info.appendChild(title); 
           info.appendChild(year); 
           info.appendChild(rating); 
           info.appendChild(description); 
           card.appendChild(info); 
           result.appendChild(card); 
           result.scrollIntoView({ behavior: "smooth" }); //so that it automatically scrolls to the movie//
        });

    }

};
document.querySelector("#search").addEventListener("submit", function(event){

    event.preventDefault();

    let movieName = document.querySelector("#searchinput").value.trim();

    if(movieName !== ""){

        console.log("Searching for: " + movieName);

        omdb.searchMovie(movieName); // searches using OMDb//

    }

});
