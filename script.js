// Check if user is logged in
window.addEventListener("DOMContentLoaded", function () {
  console.log("Main page loaded");
  const currentUser = localStorage.getItem("currentUser");
  console.log("Current logged in user:", currentUser);

  if (!currentUser) {
    console.log("No user logged in, redirecting to login");
    window.location.href = "login.html";
    return;
  }

  // Display username
  console.log("User authenticated, showing interface");
  document.getElementById("displayUsername").textContent = currentUser;
  document.getElementById("userInfo").style.display = "flex";
});

// Logout functionality
if (document.getElementById("logoutBtn")) {
  document.getElementById("logoutBtn").addEventListener("click", function () {
    console.log("Logout clicked");
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
  });
}

document.getElementById("searchBtn").addEventListener("click", getWeather);

async function getWeather() {
  const location = document.getElementById("locationInput").value.trim();
  const weatherInfo = document.getElementById("weatherInfo");

  if (location === "") {
    weatherInfo.innerHTML = "<p>Please enter a location.</p>";
    return;
  }

  const apiKey = "41d0e4de873a4e9cbf425427250811";
  const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Location not found");
    const data = await response.json();

    const tempC = data.current.temp_c;
    const condition = data.current.condition.text;
    const icon = data.current.condition.icon;
    const city = data.location.name;
    const country = data.location.country;

    weatherInfo.innerHTML = `
      <h2>${city}, ${country}</h2>
      <img src="https:${icon}" alt="Weather Icon" />
      <div class="temp">${tempC}°C</div>
      <div class="condition">${condition}</div>
    `;
  } catch (error) {
    weatherInfo.innerHTML = `<p>${error.message}</p>`;
  }
}
