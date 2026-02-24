const players = [
    "Messi - Forward",
    "Ronaldo - Forward",
    "Neymar - Forward",
    "De Bruyne - Midfielder",
    "Kante - Midfielder",
    "Van Dijk - Defender",
    "Alisson - Goalkeeper"
];

function displayPlayers(players) {
    for (let i = 0; i < players.length; i++) {
        console.log(players[i]);
    }
}

displayPlayers(players);