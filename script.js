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
let isContextMenu = false;
let currentSection = "";

// defines (local values)
let gottenEndings = loadData("gottenEndings", []);
let endingsAmount = gottenEndings.length;

// tables n other stuff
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
	},
	{
		name: "buttonseption",
		desc: "god there's so many buttons",
	},
	{
		name: "webi",
		desc: "i wonder where did this come from",
	}
]

const promptList = [
	{promp: "car"},
	{promp: "burger"},
	{promp: "website"},
	{promp: "game"},
	{promp: "webi 9"},
	{promp: "train"},
	{promp: "osage"},
]

const contextMenuType = `
	<div id="contextMenu" class="normalContext">
		<button>Inspect?</button>
	</div>
`;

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
	if (!gottenEndings.some(item => item.name === ending)) {
		gottenEndings.push({
			name: selectedEnding.name,
			desc: selectedEnding.desc
		});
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
			<h2>${item.name} ending</h2>
			<p>${item.desc}</p>
			<hr>
		`;
		list.appendChild(itemDiv);
	}
	
	counter.textContent = `You have ${gottenEndings.length}/${endingList.length} (endings you got will only appear. good luck)`;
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
	} else if (currentPrompt === "webi 9") {
		const answer = confirm("you sure?");
		if (answer) {
			showEnding("webi");
		} else {
			alert("ok buddy");
			changeGameDiv("search");
		}
	} else if (currentPrompt === "train") {
		window.location.href = "https://en.wikipedia.org/wiki/Train";
	} else if (currentPrompt === "osage") {
		alert("osage-chan");
	}
}

function changeGameDiv(keyword) {
	if (!keyword) return console.error("no keyword!");
	if (keyword === "search") {
		gameDiv.replaceChildren();
		gameDiv.innerHTML = `
			<input type="search" id="searchBar">
		`;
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
		gameDiv.innerHTML = `
			<h1>THE GAME OF GAME</h1>
			<p id="subtitle">this is the game of the game</p>
			<hr>
			<button id="plyBtn">PLAY</button>
		`;
	} else if (keyword === "theGame") {
		gameDiv.replaceChildren();
		gameDiv.innerHTML = `
			<button id="anotherOne">yes i am butt</button>
		`;
	}
}

function contextMenu() {
	isContextMenu = !isContextMenu;
	
	if (isContextMenu) {
		document.body.insertAdjacentHTML("beforeend", contextMenuType);
	} else {
		const thing = document.getElementById("contextMenu");
		if (thing) thing.remove();
	}
	
	console.log(isContextMenu);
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
	} else if (event.target.id === "backBtn") {
		endingListDiv.style.display = "none";
		menuDiv.style.display = "block";
	} else if (event.target.id === "buton") {
		showEnding("button");
	} else if (event.target.id === "searchBar") {
		console.log("what will you search on this very game? :)");
	} else if (event.target.id === "plyBtn") {
		changeGameDiv("theGame");
	} else if (event.target.id === "subtitle") {
		console.log("what the fuck");
	} else if (event.target.id === "anotherOne") {
		showEnding("buttonseption");
	}
	if (isContextMenu) contextMenu();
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
document.addEventListener("contextmenu", function(e) {
	e.preventDefault();
	contextMenu();
	
	const thing = document.getElementById("contextMenu");
	if (!thing) return;
	
	thing.style.left = `${e.clientX}px`;
	thing.style.top = `${e.clientY}px`;
})

console.log(gottenEndings);
console.log(endingsAmount);