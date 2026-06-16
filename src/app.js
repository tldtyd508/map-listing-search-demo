const listings = [
  { id: 1, complex: "트리아츠", room: "A-1203", dealType: "매매", price: 42000, area: 41, floor: 12, lat: 37.486, lng: 126.895 },
  { id: 2, complex: "트리아츠", room: "B-801", dealType: "임대", price: 8000, area: 28, floor: 8, lat: 37.487, lng: 126.896 },
  { id: 3, complex: "G밸리 센터", room: "C-517", dealType: "전매", price: 26000, area: 35, floor: 5, lat: 37.484, lng: 126.893 }
];

const state = { keyword: "", dealType: "", maxPrice: "" };

function render() {
  const filtered = listings.filter((item) => {
    const keywordMatched = item.complex.includes(state.keyword) || item.room.includes(state.keyword);
    const dealMatched = !state.dealType || item.dealType === state.dealType;
    const priceMatched = !state.maxPrice || item.price <= Number(state.maxPrice);
    return keywordMatched && dealMatched && priceMatched;
  });

  document.querySelector("#result-count").textContent = `${filtered.length}건`;
  document.querySelector("#listing-list").innerHTML = filtered.map((item) => `
    <article class="listing-card">
      <div>
        <strong>${item.complex} ${item.room}</strong>
        <p>${item.dealType} · ${item.price.toLocaleString()}만원 · ${item.area}평 · ${item.floor}층</p>
      </div>
      <button type="button">상담</button>
    </article>
  `).join("");

  document.querySelector("#map").innerHTML = filtered.map((item, index) => `
    <button class="marker" style="left:${20 + index * 22}%;top:${35 + index * 12}%">${item.dealType}</button>
  `).join("");
}

document.querySelector("#keyword").addEventListener("input", (event) => {
  state.keyword = event.target.value.trim();
  render();
});
document.querySelector("#dealType").addEventListener("change", (event) => {
  state.dealType = event.target.value;
  render();
});
document.querySelector("#maxPrice").addEventListener("change", (event) => {
  state.maxPrice = event.target.value;
  render();
});

render();

