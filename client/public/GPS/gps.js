const socket = io();

socket.on("telemetry", (row) => {
  const keys = Object.keys(row);
  //PACKET
  if (window.packet)
    window.packet.textContent = `PACKET COUNT: ${row[keys[0]]}`;

  //MISSION_TIME
  if (window.mission_time)
    window.mission_time.textContent = `MISSION TIME: ${row[keys[1]]}`;

  //TRIGGER
  if (window.trigger) window.trigger.textContent = `TRIGGER: ${row[keys[27]]}`;

  //SATS
  if (window.sats) window.sats.textContent = `${row[keys[13]]}`;

  //LATITUDE
  if (window.Gps_Lat) window.Gps_Lat.textContent = `${row[keys[6]]}`;

  //LONGITUDE
  if (window.Gps_Lon) window.Gps_Lon.textContent = `${row[keys[7]]}`;

  //ALTITUDE
  if (window.altitude_text)
    window.altitude_text.textContent = `${row[keys[8]]}`;

  //SPEED
  if (window.speed_text) window.speed_text.textContent = `${row[keys[9]]}`;

  //GPS_HEADING
    if (window.gps_heading) window.gps_heading.textContent = `${row[keys[10]]}`;

    //MAG_HEADING
    if (window.mag_heading) window.mag_heading.textContent = `${row[keys[24]]}`;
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
document.addEventListener("DOMContentLoaded", function () {
  //PACKET_COUNT
  const packet = document.querySelector(".packet-count");
  window.packet = packet;

  //MISSION_TIME
  const mission_time = document.querySelector(".mission-time");
  window.mission_time = mission_time;

  //TRIGGER
  const trigger = document.querySelector(".trigger");
  window.trigger = trigger;

  //SATS
  const sats = document.querySelector("#sats_no");
  window.sats = sats;

  //LATITUDE
  const Gps_Lat = document.querySelector("#latitude");
  window.Gps_Lat = Gps_Lat;

  //LONGITUDE
  const Gps_Lon = document.querySelector("#longitude");
  window.Gps_Lon = Gps_Lon;

  //ALTITUDE
  const altitude_text = document.querySelector("#altitude");
  window.altitude_text = altitude_text;

  //SPEED
  const speed_text = document.querySelector("#speed");
  window.speed_text = speed_text;

  //GPS_HEADING
    const gps_heading = document.querySelector("#gps_heading");
  window.gps_heading = gps_heading;

  //MAG_HEADING
    const mag_heading = document.querySelector("#mag_heading");
    window.mag_heading = mag_heading;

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
