const claveApi = "3d0301e53bd14bc099711314252109";
const btn = document.getElementById("btn-buscar");
const input = document.getElementById("input-ciudad");
const info = document.getElementById("clima-info");

btn.addEventListener("click", async () => {
  const ciudad = input.value;
  if (!ciudad) return;
  const url = `https://api.weatherapi.com/v1/current.json?q=${ciudad}&lang=es&key=${claveApi}`;
  const res = await fetch(url);
  const data = await res.json();
  mostrarClima(data);
});

function mostrarClima(data) {
  info.innerHTML = `
    <h2>${data.location.name}, ${data.location.country}</h2>
    <p>🌡️ ${data.current.temp_c}°C</p>
    <p>💧 Humedad: ${data.current.humidity}%</p>
    <p>💨 Viento: ${data.current.wind_kph} km/h</p>
    <img src="https:${data.current.condition.icon}" alt="clima">
  `;
}
