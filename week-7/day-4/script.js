const searchBox = document.getElementById("search-box");
const searchButton = document.getElementById("search-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");
const myListBox = document.getElementById("my-list");
const clearButton = document.getElementById("clear-btn");

let myList = [];

//Actor search area
async function search() {
    console.log("Asking for:", searchBox.value);

    const url = `https://api.tvmaze.com/search/people?q=${searchBox.value}`;

    console.log("From URL:", url);

    const response = await fetch(url);
    const data = await response.json();

    const items = data;

    results.textContent = "";
    statusText.textContent = "";

    if (items.length === 0) {
        statusText.textContent = "Nothing found.";
    }

    items.forEach(function(item) {
        results.appendChild(makeCard(item));
    });
}

searchButton.addEventListener("click", search);

function makeCard(item) {
    const name = item.person.name;

        const card = document.createElement("div");
        card.className = "bg-white rounded-xl shadow p-4";

        if (myList.includes(name)) {
            card.classList.add("ring-2", "ring-amber-400");
        }

        if (item.person.image) {
           const picture = document.createElement("img");
           picture.src = item.person.image.medium; 
           picture.alt = name;
           picture.className = "h-64 mx-auto rounded-lg mb-3";
           card.appendChild(picture);
        }
        
        const title = document.createElement("h2");
        title.className = "text-lg font-semibold";
        title.textContent = name;

        const addButton = document.createElement("button");
        addButton.className = "mt-3 text-sm border rounded-full px-3 py-1 hover:bg-amber-100";
        addButton.textContent = "★ Add";
        addButton.addEventListener("click", function() {
            addToList(name);
            card.classList.add("ring-2", "ring-amber-400");
        });

        card.appendChild(title);
        card.appendChild(addButton);
        return card;
}

//Favorites list
function addToList(name) {
    if (myList.includes(name)) {
        return;
    }

    myList.push(name);
    localStorage.setItem("myList", JSON.stringify(myList));
    showList();
}

//Favorite actor button
function showList() {
  myListBox.textContent = "";
  myList.forEach(function (name) {
    const row = document.createElement("li");
    row.className = "list-group-item";
    row.textContent = `★ ${name}`;
    myListBox.appendChild(row);
  });
}

//No repeat actors
const saved = localStorage.getItem("myList");
    if (saved) {
        myList = JSON.parse(saved);
    }
showList();

//Clear favorites button
clearButton.addEventListener("click", function() {
    myList = [];

    localStorage.removeItem("myList");

    showList();
});