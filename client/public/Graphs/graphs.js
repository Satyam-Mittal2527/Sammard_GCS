
let chart, chart_pressure, chart_voltage, chart_velocity, chart_velocitySpeed, chart_AltitudeGPSAltitude,chart_Acceleration, chart_Gyro;
const canvasAltitude = document.getElementById("AltitdueChart");
const canvasPressure = document.getElementById("PressureChart");
const canvasVoltage = document.getElementById("VoltageChart");
const canvasVelocity = document.getElementById("VelocityChart");
const canvasVelocitySpeed = document.getElementById("VelocitySpeedChart");
const canvasAltitudeGPSAltitude = document.getElementById("AltitudeGPSAltitudeChart");
const canvasAcceleration = document.getElementById("AccChart");
const canvasGyro = document.getElementById("GyroChart");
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
  if (canvasVelocitySpeed) {
  const ctx_VelocitySpeed = canvasVelocitySpeed.getContext("2d");
  chart_velocitySpeed = new Chart(ctx_VelocitySpeed, {
    type: "line",
    data: {
      labels: [],
      datasets: [
        { data: [], tension: 0.4, label: "Velocity 1" },
        { data: [], tension: 0.4, label: "Velocity 2" }
      ]
    },
    options: { responsive: true, animation: false, plugins: { legend: { display: false } } },
  });
  }
  if (canvasAltitudeGPSAltitude) {
    const ctx_AltitudeGPSAltitude = canvasAltitudeGPSAltitude.getContext("2d");
    chart_AltitudeGPSAltitude = new Chart(ctx_AltitudeGPSAltitude, {
      type: "line",
      data: {
        labels: [],
        datasets: [
          { data: [], tension: 0.4, label: "Altitude" },
          { data: [], tension: 0.4, label: "GPS Altitude" }
        ]
      },
      options: { responsive: true, animation: false, plugins: { legend: { display: false } } },
    });
  }
  if (canvasAcceleration) {
    const ctx_Acceleration = canvasAcceleration.getContext("2d");
    chart_Acceleration = new Chart(ctx_Acceleration, {
      type: "line",
      data: {
        labels: [],
        datasets: [
          { data: [], tension: 0.4, label: "x" },
          { data: [], tension: 0.4, label: "y" },
          { data: [], tension: 0.4, label: "z" }
        ]
      },
      options: { responsive: true, animation: false, plugins: { legend: { display: false } } },
    });
  }
  if (canvasGyro) {
    const ctx_Gyro = canvasGyro.getContext("2d");
    chart_Gyro = new Chart(ctx_Gyro, {
      type: "line",
      data: {
        labels: [],
        datasets: [
          { data: [], tension: 0.4, label: "x" },
          { data: [], tension: 0.4, label: "y" },
          { data: [], tension: 0.4, label: "z" }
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
  if(chart_velocitySpeed){
  const timeIndexVelocitySpeed = chart_velocitySpeed.data.labels.length + 1;
  chart_velocitySpeed.data.labels.push(timeIndexVelocitySpeed);
  chart_velocitySpeed.data.datasets[0].data.push(row[keys[20]]);
  chart_velocitySpeed.data.datasets[1].data.push(row[keys[9]]);
  if (chart_velocitySpeed.data.labels.length > 6) {
    chart_velocitySpeed.data.labels.shift();
    chart_velocitySpeed.data.datasets[0].data.shift();
    chart_velocitySpeed.data.datasets[1].data.shift();
  }
  chart_velocitySpeed.update();
  const e4 = document.querySelector("#velocity_header-text");
  const e5 = document.querySelector("#GPSSpeed_header-text");
  if (e5) e5.innerHTML = `GPS SPEED: ${row[keys[9]]} m/h`;
  if (e4) e4.innerHTML = `VELOCITY: ${row[keys[20]]} m/h`;
}
  if(chart_AltitudeGPSAltitude){
    const timeIndexAltitudeGPSAltitude = chart_AltitudeGPSAltitude.data.labels.length + 1;
    chart_AltitudeGPSAltitude.data.labels.push(timeIndexAltitudeGPSAltitude);
    chart_AltitudeGPSAltitude.data.datasets[0].data.push(row[keys[3]]);
    chart_AltitudeGPSAltitude.data.datasets[1].data.push(row[keys[8]]);
    if (chart_AltitudeGPSAltitude.data.labels.length > 6) {
      chart_AltitudeGPSAltitude.data.labels.shift();
      chart_AltitudeGPSAltitude.data.datasets[0].data.shift();
      chart_AltitudeGPSAltitude.data.datasets[1].data.shift();
    }
    chart_AltitudeGPSAltitude.update();
    const e6 = document.querySelector("#al_header-text");
    const e7 = document.querySelector("#GPSAltitude_header-text");
    if (e6) e6.innerHTML = `ALTITUDE: ${row[keys[3]]} feet`;
    if (e7) e7.innerHTML = `GPS ALTITUDE: ${row[keys[8]]} feet`;
  }
  if(chart_Acceleration){
    const timeIndexAcceleration = chart_Acceleration.data.labels.length + 1;
    chart_Acceleration.data.labels.push(timeIndexAcceleration);
    chart_Acceleration.data.datasets[0].data.push(row[keys[14]]);
    chart_Acceleration.data.datasets[1].data.push(row[keys[15]]);
    chart_Acceleration.data.datasets[2].data.push(row[keys[16]]);
    if (chart_Acceleration.data.labels.length > 6) {
      chart_Acceleration.data.labels.shift();
      chart_Acceleration.data.datasets[0].data.shift();
      chart_Acceleration.data.datasets[1].data.shift();
      chart_Acceleration.data.datasets[2].data.shift();
    }
    chart_Acceleration.update();
    const e8 = document.querySelector("#Acc_header-text");
    if (e8) e8.innerHTML = `X: ${row[keys[14]]} °/s,Y: ${row[keys[15]]} °/s, Z:${row[keys[16]]} °/s`;
  }
  if(chart_Gyro){
    const timeIndexGyro = chart_Gyro.data.labels.length + 1;
    chart_Gyro.data.labels.push(timeIndexGyro);
    chart_Gyro.data.datasets[0].data.push(row[keys[17]]);
    chart_Gyro.data.datasets[1].data.push(row[keys[18]]);
    chart_Gyro.data.datasets[2].data.push(row[keys[19]]);
    if (chart_Gyro.data.labels.length > 6) {
      chart_Gyro.data.labels.shift();
      chart_Gyro.data.datasets[0].data.shift();
      chart_Gyro.data.datasets[1].data.shift();
      chart_Gyro.data.datasets[2].data.shift();
    }
    chart_Gyro.update();
    const e9 = document.querySelector("#Gyro_header-text");
    if (e9) e9.innerHTML = `X: ${row[keys[17]]} °/s,Y: ${row[keys[18]]} °/s, Z:${row[keys[19]]} °/s`;
  }
});
document.addEventListener("DOMContentLoaded", function() {
    // Tab buttons (top of graphs page)
    const tabLinks = document.querySelectorAll('.tab-btn');
    const currentPath = window.location.pathname.replace(/\/$/, '').toLowerCase();

    tabLinks.forEach(link => {
        link.classList.remove('active');
        let href = link.getAttribute('href').replace(/\/$/, '').toLowerCase();
        if (currentPath === href) {
            link.classList.add('active');
        }
    });

    // Sidebar nav buttons (if present)
    const navLinks = document.querySelectorAll('.nav-btn');
    navLinks.forEach(link => {
        link.classList.remove('active');
        let href = link.getAttribute('href').replace(/\/$/, '').toLowerCase();
        // Home special case
        if ((href === "" || href === "/") && (currentPath === "" || currentPath === "/")) {
            link.classList.add('active');
        }
        // Section match (e.g. /Graphs, /Graphs/Tab/1, etc.)
        else if (href && href !== "/" && currentPath.startsWith(href)) {
            link.classList.add('active');
        }
    });
});