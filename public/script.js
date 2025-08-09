async function getWeather(city = "Ho Chi Minh") {
  try {
    const res = await fetch(`/weather?city=${city}`);
    const data = await res.json();

    if (data.error) {
      alert(data.error);
      return;
    }

    document.getElementById("temperature").textContent = Math.round(data.main.temp);
    document.getElementById("description").textContent = data.weather[0].description;
    document.getElementById("feelsLike").textContent = `Cảm giác như ${Math.round(data.main.feels_like)}°C`;
    document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById("humidity").textContent = `${data.main.humidity}%`;
    document.getElementById("wind").textContent = `${data.wind.speed} m/s`;
    document.getElementById("visibility").textContent = `${data.visibility / 1000} km`;
    document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    // Ngày hiện tại
    const date = new Date();
    const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    document.getElementById("currentDate").textContent = date.toLocaleDateString("vi-VN", options);

  } catch (error) {
    console.error(error);
    alert("Không thể tải dữ liệu thời tiết");
  }
}

// Tìm kiếm thành phố
document.getElementById("searchBtn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value;
  if (city) {
    getWeather(city);
  }
});

// Tải dữ liệu mặc định khi mở trang
getWeather();
