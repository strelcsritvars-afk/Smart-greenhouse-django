/* globals Chart:false, feather:false */

if (typeof feather!== "undefined")
  {
    feather.replace()
  }


var sensorDataElement = document.getElementById("sensor-data");
var chartElement = document.getElementById("myChart");

if (sensorDataElement && chartElement && typeof Chart !== "undefined") {
  var sensorData = JSON.parse(sensorDataElement.textContent);
  var chartContext = chartElement.getContext("2d");
  var chartGradient = chartContext.createLinearGradient(0, 0, 0, 320);
  chartGradient.addColorStop(0, "rgba(119, 190, 132, 0.28)");
  chartGradient.addColorStop(1, "rgba(119, 190, 132, 0.01)");

  new Chart(chartElement, {
    type: "line",
    data: {
      labels: sensorData.map(function (reading) {
        return new Date(reading.timestamp).toLocaleString();
      }),
      datasets: [{
        label: "Air humidity (%)",
        data: sensorData.map(function (reading) {
          return reading.air_humidity;
        }),
        borderColor: "#8fcf9d",
        backgroundColor: chartGradient,
        borderWidth: 2,
        pointRadius: 2,
        pointHoverRadius: 5,
        pointBackgroundColor: "#a9e3b2",
        tension: 0.35,
        fill: true
      }]
    },
    options: {
      maintainAspectRatio: false,
      responsive: true,
      plugins: {
        legend: {
          labels: {
            color: "#a7b5aa",
            usePointStyle: true,
            boxWidth: 8
          }
        }
      },
      scales: {
        x: {
          grid: { color: "rgba(160, 185, 164, 0.08)" },
          ticks: { color: "#87968a", maxTicksLimit: 7 }
        },
        y: {
          beginAtZero: true,
          grid: { color: "rgba(160, 185, 164, 0.1)" },
          ticks: { color: "#87968a" }
        }
      }
    }
  });
}

var themeToggle = document.getElementById("theme-toggle");
if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    var html = document.documentElement;
    var nextTheme = html.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    var isDark = nextTheme === "dark";

    html.setAttribute("data-bs-theme", nextTheme);
    this.innerHTML = isDark
      ? '<i class="bi bi-sun-fill" aria-hidden="true"></i>'
      : '<i class="bi bi-moon-fill" aria-hidden="true"></i>';
    this.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    this.setAttribute("aria-pressed", isDark);
  });
}
