const menuDiv = document.getElementById("menuDiv");
const gameDiv = document.getElementById("gameDiv");

const startBtn = document.getElementById("startBtn");
const mainBtn = document.getElementById("buton");

startBtn.addEventListener("click", function() {
	menuDiv.style.display = "none";
	gameDiv.style.display = "block";
});

const endingList = [
	{
		name: "hello",
		desc: "hel"
	},
]


function showEnding(ending) {
	if (!ending) {
		console.error("no ending found!");
		return;
	}
	
}

document.addEventListener("click", function(event) {
	if (event.target.id === "startBtn") {
		menuDiv.style.display = "none";
		gameDiv.style.display = "block";
	} else if (event.target.id === "buton") {
		showEnding();
	}
})