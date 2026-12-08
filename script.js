// defines (html)
const menuDiv = document.getElementById("menuDiv");
const gameDiv = document.getElementById("gameDiv");
const endingDiv = document.getElementById("endingDiv");
const endingListDiv = document.getElementById("endingListDiv");

const startBtn = document.getElementById("startBtn");
const mainBtn = document.getElementById("buton");

const endingTitle = document.getElementById("endingTitle");
const endingDesc = document.getElementById("endingDesc");

// defines (values)
let isGame = false;
let currentPrompt = "";

// defines (local values)
let gottenEndings = loadData("gottenEndings", []);
let endingsAmount = gottenEndings.length;

// tables
const endingList = [
	{
		name: "button",
		desc: "you clicked the button. good job bro"
	},
	{
		name: "prompt",
		desc: "whered u get that from?",
	},
	{
		name: "car",
		desc: "too bad theres no way to drive it lmao",
	},
	{
		name: "burger",
		desc: "mmm chezburger",
	}
]

const promptList = [
	{promp: "car"},
	{promp: "burger"},
	{promp: "website"},
	{promp: "game"},
]

// functions
function saveData(key, data) {
	try {
		localStorage.setItem(key, JSON.stringify(data));
		return true;
	} catch (error) {
		console.error("game cannot save data:", error);
		return false;
	}
}
function loadData(key, fallback) {
	try {
		const saved = localStorage.getItem(key);
		if (saved === null) {
			return fallback;
		}
		return JSON.parse(saved);
	} catch (error) {
		console.error("game cannot load data: ", error);
		return fallback;
	}
}

function showEnding(ending) {
	if (!ending) return console.error("no");
	
	const selectedEnding = endingList.find(
		thing => thing.name === ending
	)
	if (!selectedEnding) {
		return console.error("oh shit go check code broski the isEnding no work");
	}
	
	gameDiv.replaceChildren();
	gameDiv.style.display = "none";
	endingDiv.style.display = "block";
	
	endingTitle.innerHTML = `${selectedEnding.name} ending`;
	endingDesc.innerHTML = selectedEnding.desc;
	if (!gottenEndings.includes(ending)) {
		gottenEndings.push(ending);
		saveData("gottenEndings", gottenEndings);
	}
}

function listEndings() {
	const counter = document.getElementById("amount");
	const list = document.getElementById("list");
	
	list.replaceChildren();
	for (let i = 0; i < gottenEndings.length; i++) {
		const item = gottenEndings[i];
		const itemDiv = document.createElement("div");
		
		itemDiv.innerHTML = `
			<h2>${item} ending</h2>
			<p>description here</p>
			<hr>
		`;
		list.appendChild(itemDiv);
	}
	
	counter.textContent = `You have ${gottenEndings.length}/${endingList.length}`;
}

function checkPrompt() {
	if (!currentPrompt) return console.error();
	if (currentPrompt === "burger") {
		alert("burger");
		showEnding("burger");
	} else if (currentPrompt === "car") {
		alert("i like cars");
		showEnding("car");
	} else if (currentPrompt === "website") {
		console.log("website");
	} else if (currentPrompt === "game") {
		changeGameDiv("gameMenu");
	}
}

function changeGameDiv(keyword) {
	if (!keyword) return console.error("no keyword!");
	if (keyword === "search") {
		gameDiv.replaceChildren();
		const searchBar = document.createElement("input");
		searchBar.type = "search";
		searchBar.id = "searchBar";
		gameDiv.appendChild(searchBar);
		searchBar.onsearch = function() {
			currentPrompt = searchBar.value.toLowerCase().trim();
			
			const foundPrompt = promptList.some(function(thing) {
				return thing.promp === currentPrompt;
			});
			if (foundPrompt) {
				checkPrompt();
			} else {
				showEnding("prompt");
			}
		}
	} else if (keyword === "gameMenu") {
		gameDiv.replaceChildren();
		
		const title = document.createElement("h1");
		const subtitle = document.createElement("p");
		const hr = document.createElement("hr");
		const playBtn = document.createElement("button");
		
		// title // subtitle // hr
		title.textContent = "THE GAME OF GAME";
		subtitle.textContent = "this is the game of games.";
		subtitle.id = "subtitle";
		// btn
		playBtn.innerHTML = "PLAY";
		playBtn.id = "playBtn";
		// appendChild
		gameDiv.appendChild(title);
		gameDiv.appendChild(subtitle);
		gameDiv.appendChild(hr);
		gameDiv.appendChild(playBtn);
	}
}

// document
document.addEventListener("click", function(event) {
	if (event.target.id === "startBtn") {
		menuDiv.style.display = "none";
		gameDiv.style.display = "block";
		isGame = true;
	} else if (event.target.id === "endingBtn") {
		menuDiv.style.display = "none";
		endingListDiv.style.display = "block";
		listEndings();
	} else if (event.target.id === "buton") {
		showEnding("button");
	} else if (event.target.id === "searchBar") {
		console.log("what will you search on this very game? :)");
	}
})
document.addEventListener("keydown", function(event) {
	if (event.key) {
		if (!isGame) return;
		if (event.key === "`") {
			console.log("search");
			changeGameDiv("search");
		}
	}
})

console.log(gottenEndings);
console.log(endingsAmount);