// Line Chart - Automation Runs
const automationCtx = document.getElementById("automationChart");

new Chart(automationCtx, {
  type: "line",
  data: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Automations",
        data: [180, 220, 200, 260, 300, 280, 320],
        borderColor: "#1E8AE0",
        backgroundColor: "rgba(30, 138, 224, 0.15)",
        tension: 0.4,
        fill: true,
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
  },
});

// Doughnut Chart - Automation Type
const typeCtx = document.getElementById("typeChart");

new Chart(typeCtx, {
  type: "doughnut",
  data: {
    labels: ["RPA", "AI"],
    datasets: [
      {
        data: [65, 35],
        backgroundColor: ["#1E8AE0", "#0F4876"],
      },
    ],
  },
  options: {
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  },
});
