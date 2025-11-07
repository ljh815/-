const team1 = {
  '박예성': 1,
  '이해인': 2,
  '임지환': 3
};

for (let k in team1) {
  if (k === '이해인') {
    console.log('스프린트');
  }else {
    console.log(k)
  }
}