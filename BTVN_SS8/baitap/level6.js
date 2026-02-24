const players = [
  "Messi - Forward - 25 - 15 - 34",
  "Ronaldo - Forward - 30 - 10 - 38",
  "Neymar - Forward - 18 - 20 - 32",
  "De Bruyne - Midfielder - 8 - 25 - 35",
  "Kante - Midfielder - 2 - 5 - 36",
  "Van Dijk - Defender - 5 - 3 - 33",
  "Alisson - Goalkeeper - 0 - 1 - 37"
];

function reportByPosition(players) {
  const minGoals = 5;

  const playerData = players.map(p => {
    const parts = p.split(" - ");
    return [
      parts[0],                   
      parts[1],                   
      parseInt(parts[2], 10),     
      parseInt(parts[3], 10),     
      parseInt(parts[4], 10)     
    ];
  });

  const filtered = playerData.filter(p => p[2] >= minGoals);

  const positions = [];
  filtered.forEach(p => {
    if (!positions.includes(p[1])) {
      positions.push(p[1]);
    }
  });

  console.log("BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ");

  positions.forEach(pos => {
    const playersAtPos = filtered.filter(p => p[1] === pos);
    
    const count = playersAtPos.length;
    let totalGoals = 0, totalAssists = 0, totalMatches = 0;
    playersAtPos.forEach(p => {
      totalGoals += p[2];
      totalAssists += p[3];
      totalMatches += p[4];
    });
    const totalPerf = totalGoals + totalAssists;
    const avg = (totalPerf / totalMatches).toFixed(2);

    console.log(`\n${pos}:`);
    console.log(`- Số cầu thủ: ${count}`);
    console.log(`- Tổng bàn thắng: ${totalGoals}`);
    console.log(`- Tổng kiến tạo: ${totalAssists}`);
    console.log(`- Tổng số trận: ${totalMatches}`);
    console.log(`- Trung bình hiệu suất/trận: ${avg}`);
  });

  const totalGoalsAll = filtered.reduce((sum, p) => sum + p[2], 0);
  console.log("\n------------------------");
  console.log(`Tổng bàn thắng toàn đội : ${totalGoalsAll}`);
}