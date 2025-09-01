async function getWeather() {
  const location = document.getElementById("locationInput").value;
  const apiKey = ;
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=no`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();

    const temp = data.current.temp_c;
    const condition = data.current.condition.text;
    const icon = data.current.condition.icon;

    document.getElementById("weatherResult").innerHTML = `
      <img src="https:${icon}" alt="Weather Icon" class="weather-icon">
      <p><strong>${location}</strong></p>
      <p>${temp}°C</p>
      <p>${condition}</p>
    `;
  } catch (error) {
    document.getElementById("weatherResult").innerHTML =
      "<p>Unable to fetch weather data. Check city name!</p>";
  }
}
