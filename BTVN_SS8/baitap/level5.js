const players = [
    "Messi - Forward - 25 - 15",
    "Ronaldo - Forward - 30 - 10",
    "Neymar - Forward - 18 - 20",
    "De Bruyne - Midfielder - 8 - 25",
    "Kante - Midfielder - 2 - 5",
    "Van Dijk - Defender - 5 - 3",
    "Alisson - Goalkeeper - 0 - 1",
];

function reportTopPerformers(minPerformance, players) {
  const total = players
    .map(player => {
      const parts = player.split(" - ");
      const name = parts[0];
      const goals = parseInt(parts[2], 10);
      const assists = parseInt(parts[3], 10);
      const perf = goals + assists;
      return { name, perf };
    })
    .filter(p => p.perf >= minPerformance)
    .map(p => {
      console.log(`${p.name}: ${p.perf}`);
      return p.perf;
    })
    .reduce((sum, perf) => sum + perf, 0);

  console.log(`Tổng hiệu suất: ${total}`);
  return total;
}