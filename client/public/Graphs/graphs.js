let chart,
  chart_pressure,
  chart_voltage,
  chart_velocity,
  chart_velocitySpeed,
  chart_AltitudeGPSAltitude,
  chart_Acceleration,
  chart_Gyro;
const canvasAltitude = document.getElementById("AltitdueChart");
const canvasPressure = document.getElementById("PressureChart");
const canvasVoltage = document.getElementById("VoltageChart");
const canvasVelocity = document.getElementById("VelocityChart");
const canvasVelocitySpeed = document.getElementById("VelocitySpeedChart");
const canvasAltitudeGPSAltitude = document.getElementById(
  "AltitudeGPSAltitudeChart"
);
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
      options: {
        responsive: true,
        animation: false,
        plugins: { legend: { display: false } },
      },
    });
  }

  if (canvasPressure) {
    const ctx_pressure = canvasPressure.getContext("2d");
    chart_pressure = new Chart(ctx_pressure, {
      type: "line",
      data: { labels: [], datasets: [{ data: [], tension: 0.4 }] },
      options: {
        responsive: true,
        animation: false,
        plugins: { legend: { display: false } },
      },
    });
  }

  if (canvasVoltage) {
    const ctx_voltage = canvasVoltage.getContext("2d");
    chart_voltage = new Chart(ctx_voltage, {
      type: "line",
      data: { labels: [], datasets: [{ data: [], tension: 0.4 }] },
      options: {
        responsive: true,
        animation: false,
        plugins: { legend: { display: false } },
      },
    });
  }

  if (canvasVelocity) {
    const ctx_velocity = canvasVelocity.getContext("2d");
    chart_velocity = new Chart(ctx_velocity, {
      type: "line",
      data: { labels: [], datasets: [{ data: [], tension: 0.4 }] },
      options: {
        responsive: true,
        animation: false,
        plugins: { legend: { display: false } },
      },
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
          { data: [], tension: 0.4, label: "Velocity 2" },
        ],
      },
      options: {
        responsive: true,
        animation: false,
        plugins: { legend: { display: false } },
      },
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
          { data: [], tension: 0.4, label: "GPS Altitude" },
        ],
      },
      options: {
        responsive: true,
        animation: false,
        plugins: { legend: { display: false } },
      },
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
          { data: [], tension: 0.4, label: "z" },
        ],
      },
      options: {
        responsive: true,
        animation: false,
        plugins: { legend: { display: false } },
      },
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
          { data: [], tension: 0.4, label: "z" },
        ],
      },
      options: {
        responsive: true,
        animation: false,
        plugins: { legend: { display: false } },
      },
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

  //VELOCITYSPEED
  if (chart_velocitySpeed) {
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
  //ALTITUDEGPSALTITUDE
  if (chart_AltitudeGPSAltitude) {
    const timeIndexAltitudeGPSAltitude =
      chart_AltitudeGPSAltitude.data.labels.length + 1;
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
  //ACCELERATION
  if (chart_Acceleration) {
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
    if (e8)
      e8.innerHTML = `X: ${row[keys[14]]} °/s,Y: ${row[keys[15]]} °/s, Z:${
        row[keys[16]]
      } °/s`;
  }
  //GYRO
  if (chart_Gyro) {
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
    if (e9)
      e9.innerHTML = `X: ${row[keys[17]]} °/s,Y: ${row[keys[18]]} °/s, Z:${
        row[keys[19]]
      } °/s`;
  }

  //PACKET
  if (window.packet)
    window.packet.textContent = `PACKET COUNT: ${row[keys[0]]}`;

  //MISSION_TIME
  if (window.mission_time)
    window.mission_time.textContent = `MISSION TIME: ${row[keys[1]]}`;

  //TRIGGER
  if (window.trigger) window.trigger.textContent = `TRIGGER: ${row[keys[27]]}`;

  //ALTITUDE_TEXT
  if (window.altitude_text)
    window.altitude_text.textContent = `ALTITUDE: ${row[keys[8]]} feet`;

  //SPEED_TEXT
  if (window.speed_text)
    window.speed_text.textContent = `SPEED: ${row[keys[9]]} m/h`;

  //TEMP_TEXT
  if (window.temp_text) window.temp_text.textContent = `TEMPERATURE: ${row[keys[5]]} °C`;

  //ACC_X_TEXT
  if (window.acc_x) window.acc_x.textContent = `ACC X: ${row[keys[14]]} ft/s²`;

  //ACC_Y_TEXT
  if (window.acc_y) window.acc_y.textContent = `ACC Y: ${row[keys[15]]} ft/s²`;

  //ACC_Z_TEXT
  if (window.acc_z) window.acc_z.textContent = `ACC Z: ${row[keys[16]]} ft/s²`;

  //GYRO_X_TEXT
  if (window.gyro_x) window.gyro_x.textContent = `GYRO X: ${row[keys[17]]} °/s`;

  //GYRO_Y_TEXT
  if (window.gyro_y) window.gyro_y.textContent = `GYRO Y: ${row[keys[18]]} °/s`;

  //GYRO_Z_TEXT
  if (window.gyro_z) window.gyro_z.textContent = `GYRO Z: ${row[keys[19]]} °/s`;
});
document.addEventListener("DOMContentLoaded", function () {
  // Tab buttons (top of graphs page)

  //PACKET_COUNT
  const packet = document.querySelector(".packet-count");
  window.packet = packet;

  //MISSION_TIME
  const mission_time = document.querySelector(".mission-time");
  window.mission_time = mission_time;

  //TRIGGER
  const trigger = document.querySelector(".trigger");
  window.trigger = trigger;

  //ALTITUDE_TEXT
  const altitude_text = document.querySelector("#altitude_text");
  window.altitude_text = altitude_text;

  //SPEED_TEXT
  const speed_text = document.querySelector("#speed_text");
  window.speed_text = speed_text;

  //TEMP_TEXT
  const temp_text = document.querySelector("#temp_text");
  window.temp_text = temp_text;

  //ACC_X_TEXT
  const acc_x = document.querySelector("#acc_x_text");
  window.acc_x = acc_x;

  //ACC_Y_TEXT
  const acc_y = document.querySelector("#acc_y_text");
  window.acc_y = acc_y;

  //ACC_Z_TEXT
  const acc_z = document.querySelector("#acc_z_text");
  window.acc_z = acc_z;

  //GYRO_X_TEXT
  const gyro_x = document.querySelector("#gyro_x_text");
  window.gyro_x = gyro_x;

  //GYRO_Y_TEXT
  const gyro_y = document.querySelector("#gyro_y_text");
  window.gyro_y = gyro_y;

  //GYRO_Z_TEXT
  const gyro_z = document.querySelector("#gyro_z_text");
  window.gyro_z = gyro_z;

  const tabLinks = document.querySelectorAll(".tab-btn");
  const currentPath = window.location.pathname.replace(/\/$/, "").toLowerCase();

  tabLinks.forEach((link) => {
    link.classList.remove("active");
    let href = link.getAttribute("href").replace(/\/$/, "").toLowerCase();
    if (currentPath === href) {
      link.classList.add("active");
    }
  });

  // Sidebar nav buttons (if present)
  const navLinks = document.querySelectorAll(".nav-btn");
  navLinks.forEach((link) => {
    link.classList.remove("active");
    let href = link.getAttribute("href").replace(/\/$/, "").toLowerCase();
    // Home special case
    if (
      (href === "" || href === "/") &&
      (currentPath === "" || currentPath === "/")
    ) {
      link.classList.add("active");
    }
    // Section match (e.g. /Graphs, /Graphs/Tab/1, etc.)
    else if (href && href !== "/" && currentPath.startsWith(href)) {
      link.classList.add("active");
    }
  });
});
