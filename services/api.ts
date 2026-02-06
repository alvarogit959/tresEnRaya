export async function getScores() {
  const res = await fetch("localhost:5000/score");
  return res.json();

}
