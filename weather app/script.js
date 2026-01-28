const apiKey = "d7a6755258c77377eef87c15961f8eda";

function getWeather() {
  const city = document.getElementById("city").value;
  if (!city) return alert("Enter city name");

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
    .then(res => res.json())
    .then(data => {
      if (data.cod !== 200) {
        alert("City not found");
        return;
      }

      const weatherBox = document.getElementById("weather");
      weatherBox.classList.remove("hidden");

      document.getElementById("location").innerText = data.name;
      document.getElementById("temp").innerText = `${data.main.temp}°C`;
      document.getElementById("condition").innerText = data.weather[0].main;
      document.getElementById("humidity").innerText = `💧 ${data.main.humidity}%`;
      document.getElementById("wind").innerText = `🌬️ ${data.wind.speed} m/s`;

      // Icon logic
      const condition = data.weather[0].main;
      const icon = document.getElementById("icon");

      if (condition === "Clear") icon.innerText = "☀️";
      else if (condition === "Clouds") icon.innerText = "☁️";
      else if (condition === "Rain") icon.innerText = "🌧️";
      else if (condition === "Snow") icon.innerText = "❄️";
      else icon.innerText = "🌦️";
    });
}
