
const { membership, tourMain, events } = window.SITE_DATA;

document.querySelector("#tourMainLink").href = tourMain.url;

document.querySelector("#membershipGrid").innerHTML = membership.map(item => `
  <a class="guide-card" href="${item.url}" target="_blank" rel="noopener">
    <div>
      <span class="status ${item.status}">${item.statusText}</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </div>
    <div class="card-foot">
      <span>查看官方資訊</span>
      <span class="arrow">↗</span>
    </div>
  </a>
`).join("");

document.querySelector("#eventGrid").innerHTML = events.map(item => {
  const active = Boolean(item.url);
  const tag = active ? "a" : "article";
  const attrs = active ? `href="${item.url}" target="_blank" rel="noopener"` : "";
  return `
    <${tag} class="city-card ${active ? "active" : "disabled"}" ${attrs}>
      <div>
        <span class="flag">${item.flag}</span>
        <h3>${item.city}</h3>
      </div>
      <div class="card-foot">
        <span class="status ${item.status}">${item.statusText}</span>
        ${active ? '<span class="arrow">↗</span>' : ''}
      </div>
    </${tag}>
  `;
}).join("");
