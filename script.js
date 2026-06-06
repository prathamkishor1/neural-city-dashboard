let globalData = [];

fetch("data/city_pollution_score.csv")
  .then(r => r.text())
  .then(csv => {
    const rows = csv.trim().split("\n");
    globalData = rows.slice(1).map(row => {
      const cols = row.split(",");
      return { city: cols[0], pollution_score: parseFloat(cols[1]) };
    });
    initializeDashboard();
  });

function initializeDashboard() {
  document.getElementById("cityCount").innerText = globalData.length;

  const polluted = globalData[0];
  const cleanest = globalData[globalData.length - 1];

  document.getElementById("pollutedCity").innerText = polluted.city;
  document.getElementById("cleanestCity").innerText = cleanest.city;

  const avg = globalData.reduce((s, i) => s + i.pollution_score, 0) / globalData.length;
  document.getElementById("avgScore").innerText = avg.toFixed(1);

  renderTable(globalData);
  renderChart();
}

function getCategory(score) {
  if (score < 30) return "Good";
  if (score < 60) return "Moderate";
  return "Poor";
}

function renderTable(data) {
  const tbody = document.getElementById("tableBody");
  tbody.innerHTML = "";

  data.forEach((item, index) => {
    const medals = ["🥇","🥈","🥉"];
    const medal = medals[index] || "";
    const score = item.pollution_score;

    let badgeClass = "badge-poor";
    if (score < 30) badgeClass = "badge-good";
    else if (score < 60) badgeClass = "badge-moderate";

    tbody.innerHTML += `
      <tr>
        <td>${medal} ${index + 1}</td>
        <td>${item.city}</td>
        <td>${score.toFixed(2)}</td>
        <td><span class="${badgeClass}">${getCategory(score)}</span></td>
      </tr>`;
  });
}

function renderChart() {
  const top10 = globalData.slice(0, 10);

  new Chart(document.getElementById("aqiChart"), {
    type: "bar",
    data: {
      labels: top10.map(x => x.city),
      datasets: [{
        label: "Pollution Score",
        data: top10.map(x => x.pollution_score),
        backgroundColor: top10.map(x => {
          const s = x.pollution_score;
          if (s < 30) return "rgba(74,222,128,0.35)";
          if (s < 60) return "rgba(251,191,36,0.35)";
          return "rgba(248,113,113,0.35)";
        }),
        borderColor: top10.map(x => {
          const s = x.pollution_score;
          if (s < 30) return "#4ade80";
          if (s < 60) return "#fbbf24";
          return "#f87171";
        }),
        borderWidth: 1.5,
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          labels: { color: "#64748b", font: { family: "'Space Mono', monospace", size: 11 } }
        }
      },
      scales: {
        x: {
          ticks: {
            color: "#94a3b8",
            font: { family: "'Syne', sans-serif", size: 12 },
            maxRotation: 30
          },
          grid: { color: "rgba(255,255,255,0.04)" }
        },
        y: {
          ticks: {
            color: "#94a3b8",
            font: { family: "'Space Mono', monospace", size: 11 }
          },
          grid: { color: "rgba(255,255,255,0.04)" }
        }
      }
    }
  });
}

document.getElementById("search").addEventListener("keyup", e => {
  const term = e.target.value.toLowerCase();
  const filtered = globalData.filter(c => c.city.toLowerCase().includes(term));
  renderTable(filtered);
});