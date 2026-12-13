const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const gameItems = document.querySelectorAll(".game-item");

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const searchText = searchInput.value.toLowerCase().trim();

    gameItems.forEach(function(item) {
        const gameName = item.querySelector(".card-title").textContent.toLowerCase();

        if (gameName.includes(searchText)) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }
    });
});

