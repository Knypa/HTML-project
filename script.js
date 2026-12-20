function addMovie() {
    var movieTitle = document.getElementById("titleInput").value.trim();
    var movieYear = document.getElementById("yearInput").value.trim();
    var movieActors = document.getElementById("actorsInput").value.trim();

    if (!movieTitle || !movieYear || !movieActors) {
        alert("Please fill in all fields before adding a movie.");
        return;
    }

    var li = document.createElement("li");

    var checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    var details = document.createElement("div");
    details.className = "movie-details";

    var title = document.createElement("strong");
    title.textContent = movieTitle;

    var information = document.createElement("span");
    information.textContent = " (" + movieYear + ") — " + movieActors;

    details.appendChild(title);
    details.appendChild(information);
    li.appendChild(checkbox);
    li.appendChild(details);

    document.getElementById("movieList").appendChild(li);

    document.getElementById("titleInput").value = "";
    document.getElementById("yearInput").value = "";
    document.getElementById("actorsInput").value = "";
}

function removeMovie() {
    var checkedBoxes = document.querySelectorAll("#movieList input[type='checkbox']:checked");
    for (var i = 0; i < checkedBoxes.length; i++) {
        checkedBoxes[i].parentNode.remove();
    }
}
