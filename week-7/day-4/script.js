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

            const badge = document.createElement("span");
            badge.className = "text-xs bg-amber-100 text-amber-800 rounded-full px-2 py-1";
            badge.textContent = "On my list";

            card.appendChild(badge);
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

        if (item.person.birthday) {
            const info = document.createElement("p");
            info.className = "text-sm text-slate-500";
            info.textContent = item.person.birthday;
            card.appendChild(info);
        }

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

const noteName = document.getElementById("note-name");
const noteStars = document.getElementById("note-stars");
const noteText = document.getElementById("note-text");
const noteSaveButton = document.getElementById("note-save");
const notesBox = document.getElementById("notes");

let notes = [];

function saveNote() {

    if (noteName.value === "") {
        return;
    }

    const note = {
        name: noteName.value,
        stars: Number(noteStars.value),
        text: noteText.value
    };

    notes.unshift(note);

    localStorage.setItem("notes", JSON.stringify(notes));

    showNotes();

    noteName.value = "";
    noteStars.value = "5";
    noteText.value = "";
}

noteSaveButton.addEventListener("click", saveNote);

function showNotes() {
    notesBox.textContent = "";

    notes.forEach(function(note) {

        const card = document.createElement("div");
        card.className = "bg-white rounded-xl shadow p-4";

        if (note.stars === 5) {
            card.classList.add("ring-2", "ring-amber-400");
        }

        const title = document.createElement("h3");
        title.textContent = note.name;

        const stars = document.createElement("p");
        stars.textContent = "★".repeat(note.stars);

        const text = document.createElement("p");
        text.textContent = note.text;

        card.appendChild(title);
        card.appendChild(stars);
        card.appendChild(text);

        notesBox.appendChild(card);
    });
}

const savedNotes = localStorage.getItem("notes");

if (savedNotes) {
    notes = JSON.parse(savedNotes);
}

showNotes();