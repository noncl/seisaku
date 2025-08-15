// ポケモンデータを取得して表示
async function getPokemonData(pokemonName) {
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`);
    if (!response.ok) throw new Error("ポケモンが見つかりません");
    const data = await response.json();

    document.getElementById("result").innerHTML = `
      <h2>${data.name}</h2>
      <img src="${data.sprites.front_default}" alt="${data.name}">
      <p>高さ: ${data.height}</p>
      <p>重さ: ${data.weight}</p>
    `;
  } catch (error) {
    document.getElementById("result").textContent = error.message;
  }
}

// 検索ボタンのイベント
document.getElementById("searchBtn").addEventListener("click", () => {
  const pokemonName = document.getElementById("pokemonName").value;
  if (!pokemonName) {
    document.getElementById("result").textContent = "ポケモン名を入力してください。";
    return;
  }
  getPokemonData(pokemonName);
});
