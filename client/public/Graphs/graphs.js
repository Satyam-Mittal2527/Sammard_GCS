
let chart, chart_pressure, chart_voltage, chart_velocity;
const canvasAltitude = document.getElementById("AltitdueChart");
const canvasPressure = document.getElementById("PressureChart");
const canvasVoltage = document.getElementById("VoltageChart");
const canvasVelocity = document.getElementById("VelocityChart");
const canvasVelocitySpeed = document.getElementById("VelocitySpeedChart")

// Connect to socket.io
const socket = io();

// Initialize charts after receiving telemetry headers
socket.on("telemetry-header", (headers) => {
  if (canvasAltitude) {
    const ctx = canvasAltitude.getContext("2d");
    chart = new Chart(ctx, {
      type: "line",
      data: { labels: [], datasets: [{ data: [], tension: 0.4 }] },
      options: { responsive: true, animation: false, plugins: { legend: { display: false } } },
    });
  }

  if (canvasPressure) {
    const ctx_pressure = canvasPressure.getContext("2d");
    chart_pressure = new Chart(ctx_pressure, {
      type: "line",
      data: { labels: [], datasets: [{ data: [], tension: 0.4 }] },
      options: { responsive: true, animation: false, plugins: { legend: { display: false } } },
    });
  }

  if (canvasVoltage) {
    const ctx_voltage = canvasVoltage.getContext("2d");
    chart_voltage = new Chart(ctx_voltage, {
      type: "line",
      data: { labels: [], datasets: [{ data: [], tension: 0.4 }] },
      options: { responsive: true, animation: false, plugins: { legend: { display: false } } },
    });
  }

  if (canvasVelocity) {
    const ctx_velocity = canvasVelocity.getContext("2d");
    chart_velocity = new Chart(ctx_velocity, {
      type: "line",
      data: { labels: [], datasets: [{ data: [], tension: 0.4 }] },
      options: { responsive: true, animation: false, plugins: { legend: { display: false } } },
    });
  }
  if(canvasVelocitySpeed){
    const ctx_VelocitySpeed = canvasVelocitySpeed.getContext("2d");
    chart_velocitySpeed = new Chart(ctx_VelocitySpeed, {
      type: "line",
      data: { labels: [], datasets: 
        [
          { data: [],
           tension: 0.4 
          }
          {
            data: [],
            tension: 0.4
          }
        ] 
      },
      options: { responsive: true, animation: false, plugins: { legend: { display: false } } },
    });
  }
});

// Update charts when telemetry data arrives
socket.on("telemetry", (row) => {
  const keys = Object.keys(row);

  // ALTITUDE
  if (chart) {
    const timeIndex = chart.data.labels.length + 1;
    chart.data.labels.push(timeIndex);
    chart.data.datasets[0].data.push(row[keys[8]]);
    if (chart.data.labels.length > 7) {
      chart.data.labels.shift();
      chart.data.datasets[0].data.shift();
    }
    chart.update();
    const el = document.querySelector("#altitude_header-text");
    if (el) el.innerHTML = `ALTITUDE: ${row[keys[8]]} feet`;
  }

  // PRESSURE
  if (chart_pressure) {
    const timeIndex = chart_pressure.data.labels.length + 1;
    chart_pressure.data.labels.push(timeIndex);
    chart_pressure.data.datasets[0].data.push(row[keys[4]]);
    if (chart_pressure.data.labels.length > 6) {
      chart_pressure.data.labels.shift();
      chart_pressure.data.datasets[0].data.shift();
    }
    chart_pressure.update();
    const el = document.querySelector("#pressure_header-text");
    if (el) el.innerHTML = `PRESSURE: ${row[keys[4]]} Pascal`;
  }

  // VOLTAGE
  if (chart_voltage) {
    const timeIndex = chart_voltage.data.labels.length + 1;
    chart_voltage.data.labels.push(timeIndex);
    chart_voltage.data.datasets[0].data.push(row[keys[25]]);
    if (chart_voltage.data.labels.length > 6) {
      chart_voltage.data.labels.shift();
      chart_voltage.data.datasets[0].data.shift();
    }
    chart_voltage.update();
    const el = document.querySelector("#voltage_header-text");
    if (el) el.innerHTML = `VOLTAGE: ${row[keys[25]]} VOLT`;
  }

  // VELOCITY
  if (chart_velocity) {
    const timeIndex = chart_velocity.data.labels.length + 1;
    chart_velocity.data.labels.push(timeIndex);
    chart_velocity.data.datasets[0].data.push(row[keys[20]]);
    if (chart_velocity.data.labels.length > 6) {
      chart_velocity.data.labels.shift();
      chart_velocity.data.datasets[0].data.shift();
    }
    chart_velocity.update();
    const el = document.querySelector("#velocity_header-text");
    if (el) el.innerHTML = `VELOCITY: ${row[keys[20]]} m/h`;
  }
});
