document.addEventListener("DOMContentLoaded", () => {
// Step 1: Get the search box and all song cards from the HTML
const searchInput = document.getElementById("searching");
const songCards = document.querySelectorAll(".Song-media");

songCards.forEach((card) => {
    const songName = card.querySelector("h2");
    const artistName = card.querySelector("p");
    

    card.originalSongName = songName ? songName.textContent : "";
    card.originalArtistName = artistName ? artistName.textContent : "";
});


    function highlightMatch(text, searchTerm) {
    // If search box is empty, return original text
    if (!searchTerm) {
        return text;
    }

    // Convert both to lowercase for comparison
    const lowerText = text.toLowerCase();
    const lowerSearch = searchTerm.toLowerCase();

    // Find position of search term in text
    const index = lowerText.indexOf(lowerSearch);

    // If not found, return original text
    if (index === -1) {
        return text;
    }

    // Split the text into three parts
    const before = text.slice(0, index);
    const match = text.slice(index, index + searchTerm.length);
    const after = text.slice(index + searchTerm.length);

    // Highlight the matched part
    return before + `<mark>` + match + `</mark>` + after;
    }


// Step 4: Function to show/hide song cards based on search
function searchSongs(searchTerm) {
    const search = searchTerm.trim().toLowerCase();

    songCards.forEach((card) => {
    const songName = card.originalSongName;
    const artistName = card.originalArtistName;
    const allText = (songName + " " + artistName).toLowerCase();

    // Check if song name or artist contains the search term
    if (!search || allText.includes(search)) {
        // MATCH: Show the card and add highlights
        card.style.display = "block";
        
        const songEl = card.querySelector("h2");
        const artistEl = card.querySelector("p");
        
        if (songEl) songEl.innerHTML = highlightMatch(songName, search);
        if (artistEl) artistEl.innerHTML = highlightMatch(artistName, search);
    } else {
        // NO MATCH: Hide the card
        card.style.display = "none";
    }
    });
}

// Step 5: When user types in search box, run the search
searchInput.addEventListener("input", (event) => {
    const userTyped = event.target.value;
    searchSongs(userTyped);
});

// Step 6: Show all songs when page first loads
searchSongs("");
});