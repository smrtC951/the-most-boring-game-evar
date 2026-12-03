const menuDiv = document.getElementById("menuDiv");
const gameDiv = document.getElementById("gameDiv");
const endingDiv = document.getElementById("endingDiv");

const startBtn = document.getElementById("startBtn");
const mainBtn = document.getElementById("buton");

// endingDiv
const endingTitle = document.getElementById("endingTitle");
const endingDesc = document.getElementById("endingDesc");

startBtn.addEventListener("click", function() {
	menuDiv.style.display = "none";
	gameDiv.style.display = "block";
});

const endingList = [
	{
		name: "placeholder",
		desc: "hello world"
	},
	{
		name: "burger",
		desc: "wioeg90urijoew",
	}
]

function showEnding(ending) {
	if (!ending) return console.error("no");
	let isEnding = false;
	let selectedEnding = 0;
	
	for (let i = 0; i < endingList.length; i++) {
		const thing = endingList[i];
		if (ending !== thing.name) {
			console.warn("wrong one buddy");
			continue;
		} else {
			console.log(`${ending} ending`);
			isEnding = true;
			selectedEnding = i;
		}
	}
	if (isEnding !== true) return console.error("oh shit go check code broski the isEnding no work");
	gameDiv.style.display = "none";
	endingDiv.style.display = "block";
	
	endingTitle.innerHTML = `${endingList[selectedEnding].name} Ending`;
	endingDesc.innerHTML = endingList[selectedEnding].desc;
}

document.addEventListener("click", function(event) {
	if (event.target.id === "startBtn") {
		menuDiv.style.display = "none";
		gameDiv.style.display = "block";
	} else if (event.target.id === "buton") {
		showEnding("placeholder");
	}
})