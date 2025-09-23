async function uploadCSV() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".csv";

  input.onchange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://localhost:3000/upload", {
        method: "POST",
        body: formData,
      });

      alert(res.ok ? "Upload successful!" : "Upload failed!");
    } catch (err) {
      console.error("Fetch error:", err);
      alert("Error uploading file!");
    }
  };

  input.click();
}

// Charts
let chart_Altitude, chart_GPSSpeed, chart_pressure, chart_Voltage;
const canvasAltitude = document.getElementById("altitudeChart");
const canvasGPSSpeed = document.getElementById("GPSSpeedChart");
const canvasPressure = document.getElementById("PressureChart");
const canvasVoltage = document.getElementById("VoltageChart");

// Header elements (query once after DOM loaded)
const headerAltitude = document.getElementById("Altitude_header");
const headerGPSSpeed = document.getElementById("GPSSpeed_header");
const headerPressure = document.getElementById("Pressure_header");
const headerVoltage = document.getElementById("Voltage_header");
// Socket connection
const socket = io();

// Initialize charts when headers arrive
socket.on("telemetry-header", () => {
  // Altitude chart
  if (canvasAltitude) {
    chart_Altitude?.destroy();
    chart_Altitude = new Chart(canvasAltitude.getContext("2d"), {
      type: "line",
      data: { labels: [], datasets: [{ data: [], tension: 0.4 }] },
      options: {
        responsive: true,
        animation: false,
        plugins: { legend: { display: false } },
      },
    });
  }

  // GPS Speed chart
  if (canvasGPSSpeed) {
    chart_GPSSpeed?.destroy();
    chart_GPSSpeed = new Chart(canvasGPSSpeed.getContext("2d"), {
      type: "line",
      data: { labels: [], datasets: [{ data: [], tension: 0.4 }] },
      options: {
        responsive: true,
        animation: false,
        plugins: { legend: { display: false } },
      },
    });
  }

  // Pressure chart
  if (canvasPressure) {
    chart_pressure?.destroy();
    chart_pressure = new Chart(canvasPressure.getContext("2d"), {
      type: "line",
      data: { labels: [], datasets: [{ data: [], tension: 0.4 }] },
      options: {
        responsive: true,
        animation: false,
        plugins: { legend: { display: false } },
      },
    });
  }
  // Voltage chart
  if (canvasVoltage) {
    chart_Voltage?.destroy();
    chart_Voltage = new Chart(canvasVoltage.getContext("2d"), {
      type: "line",
      data: { labels: [], datasets: [{ data: [], tension: 0.4 }] },
      options: {
        responsive: true,
        animation: false,
        plugins: { legend: { display: false } },
      },
    });
  }
});

// Update charts and headers when telemetry arrives
socket.on("telemetry", (row) => {
  console.log("temp_text:", window.temp_text);
console.log("course_text:", window.course_text);
console.log("sats_text:", window.sats_text);
  const keys = Object.keys(row);
  // ACCELERATION
  if (window.Acc_X) window.Acc_X.textContent = `X: ${row[keys[14]]} ft/s²`;
  if (window.Acc_Y) window.Acc_Y.textContent = `Y: ${row[keys[15]]} ft/s²`;
  if (window.Acc_Z) window.Acc_Z.textContent = `Z: ${row[keys[16]]} ft/s²`;

  // GYROSCOPE
  if (window.Gyro_X) window.Gyro_X.textContent = `X: ${row[keys[17]]} °/s`;
  if (window.Gyro_Y) window.Gyro_Y.textContent = `Y: ${row[keys[18]]} °/s`;
  if (window.Gyro_Z) window.Gyro_Z.textContent = `Z: ${row[keys[19]]} °/s`;

  // EULER ANGLES
  if (window.Euler_pitch) window.Euler_pitch.textContent = `Pitch: ${row[keys[21]]} °`;
  if (window.Euler_roll) window.Euler_roll.textContent = `Roll: ${row[keys[22]]} °`;
  if (window.Euler_yaw) window.Euler_yaw.textContent = `Yaw: ${row[keys[23]]} °`;

  // GPS COORDINATES
  if (window.Gps_Lat) window.Gps_Lat.textContent = `Lat: ${row[keys[6]]} °`;
  if (window.Gps_Lon) window.Gps_Lon.textContent = `Lon: ${row[keys[7]]} °`;

  //TEMP,COURSE,STATS
  if(window.temp_text) window.temp_text.textContent = `${row[keys[5]]} °C`;
  if(window.course_text) window.course_text.textContent = `${row[keys[10]]} °`;
  if(window.sats_text) window.sats_text.textContent = `${row[keys[13]]}`;

  //PACKET
   if(window.packet) window.packet.textContent = `PACKET COUNT: ${row[keys[0]]}`;

  //MISSION_TIME
  if(window.mission_time) window.mission_time.textContent = `MISSION TIME: ${row[keys[1]]}`;

  //TRIGGER
  if(window.trigger) window.trigger.textContent = `TRIGGER: ${row[keys[27]]}`;
  // ALTITUDE
  if (chart_Altitude) {
    const t = chart_Altitude.data.labels.length + 1;
    chart_Altitude.data.labels.push(t);
    chart_Altitude.data.datasets[0].data.push(row[keys[8]]);
    if (chart_Altitude.data.labels.length > 7) {
      chart_Altitude.data.labels.shift();
      chart_Altitude.data.datasets[0].data.shift();
    }
    chart_Altitude.update();

    if (headerAltitude && row[keys[8]] !== undefined) {
      headerAltitude.textContent = `ALTITUDE: ${row[keys[8]]} meters`;
    }
  }

  // GPS SPEED
  if (chart_GPSSpeed) {
    const t = chart_GPSSpeed.data.labels.length + 1;
    chart_GPSSpeed.data.labels.push(t);
    chart_GPSSpeed.data.datasets[0].data.push(row[keys[9]]);
    if (chart_GPSSpeed.data.labels.length > 7) {
      chart_GPSSpeed.data.labels.shift();
      chart_GPSSpeed.data.datasets[0].data.shift();
    }
    chart_GPSSpeed.update();

    if (headerGPSSpeed && row[keys[9]] !== undefined) {
      headerGPSSpeed.textContent = `GPS SPEED: ${row[keys[9]]} m/h`;
    }
  }

  // PRESSURE
  if (chart_pressure) {
    const t = chart_pressure.data.labels.length + 1;
    chart_pressure.data.labels.push(t);
    chart_pressure.data.datasets[0].data.push(row[keys[4]]);
    if (chart_pressure.data.labels.length > 7) {
      chart_pressure.data.labels.shift();
      chart_pressure.data.datasets[0].data.shift();
    }
    chart_pressure.update();

    if (headerPressure && row[keys[4]] !== undefined) {
      headerPressure.textContent = `PRESSURE: ${row[keys[4]]} Pascal`;
    }
  }

  // VOLTAGE
  if (chart_Voltage) {
    const t = chart_Voltage.data.labels.length + 1;
    chart_Voltage.data.labels.push(t);
    chart_Voltage.data.datasets[0].data.push(row[keys[25]]);
    if (chart_Voltage.data.labels.length > 7) {
      chart_Voltage.data.labels.shift();
      chart_Voltage.data.datasets[0].data.shift();
    }
    chart_Voltage.update();

    if (headerVoltage && row[keys[25]] !== undefined) {
      headerVoltage.textContent = `VOLTAGE: ${row[keys[25]]} Volts`;
    }
  }
});
document.addEventListener("DOMContentLoaded", function () {
  const Acc_X = document.querySelector(".ACC_X");
  const Acc_Y = document.querySelector(".ACC_Y");
  const Acc_Z = document.querySelector(".ACC_Z");

  // Save to window/global if needed elsewhere
  window.Acc_X = Acc_X;
  window.Acc_Y = Acc_Y;
  window.Acc_Z = Acc_Z;

  const Gyro_X = document.querySelector(".GYRO_X");
  const Gyro_Y = document.querySelector(".GYRO_Y");
  const Gyro_Z = document.querySelector(".GYRO_Z");

  // Save to window/global if needed elsewhere
  window.Gyro_X = Gyro_X;
  window.Gyro_Y = Gyro_Y;
  window.Gyro_Z = Gyro_Z;

  const Euler_pitch = document.querySelector(".EULER_Pitch");
  const Euler_roll = document.querySelector(".EULER_Roll");
  const Euler_yaw = document.querySelector(".EULER_Yaw");
  window.Euler_pitch = Euler_pitch;
  window.Euler_roll = Euler_roll;
  window.Euler_yaw = Euler_yaw;

  const Gps_Lat = document.querySelector(".Gps_lat");
  const Gps_Lon = document.querySelector(".Gps_lon");
  window.Gps_Lat = Gps_Lat;
  window.Gps_Lon = Gps_Lon;

  const temp_text = document.querySelector("#temp_text");
  const course_text = document.querySelector("#course_text");
  const sats_text = document.querySelector("#sats_text");
  window.temp_text = temp_text;
  window.course_text = course_text;
  window.sats_text = sats_text;

  //PACKET_COUNT
  const packet = document.querySelector(".packet-count");
  window.packet = packet;
  
  //MISSION_TIME
  const mission_time = document.querySelector(".mission-time");
  window.mission_time = mission_time;

  //TRIGGER
  const trigger = document.querySelector(".trigger");
  window.trigger = trigger;

  const navLinks = document.querySelectorAll(".nav-btn");
  const currentPath = window.location.pathname;

  navLinks.forEach((link) => {
    link.classList.remove("active");
    // Use startsWith for partial match (for subpages)
    if (
      link.getAttribute("href") === currentPath ||
      (link.getAttribute("href") !== "/" &&
        currentPath.startsWith(link.getAttribute("href")))
    ) {
      link.classList.add("active");
    }
    // Special case for home
    if (link.getAttribute("href") === "/" && currentPath === "/") {
      link.classList.add("active");
    }
  });
});
document.addEventListener("DOMContentLoaded", function () {
  var map = L.map("map").setView([20.5937, 78.9629], 20); // Centered on India

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap",
  }).addTo(map);

  // Example marker (remove or update as needed)
  L.marker([20.5937, 78.9629])
    .addTo(map)
    .bindPopup("Rocket Location")
    .openPopup();
});
