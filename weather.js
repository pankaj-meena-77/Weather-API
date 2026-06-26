let searchBtn = document.querySelector("#search");
let resultBox = document.querySelector("#result");

let apikey = "6ba5698894493b9aff9baf79d2ecb11b";

searchBtn.addEventListener("click", async () => {
    let cityName = document.getElementById("cityname").value.trim();
    console.log(cityName);

    if (cityName === "") {
        resultBox.classList.remove("hidden");
        resultBox.innerHTML = `
            <h3 class="text-red-800 font-semibold text-center text-lg">
                Please Enter a City Name
            </h3>
        `;
        return;
    }

    try {
        resultBox.classList.remove("hidden");

        let response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apikey}&units=metric`
        );

        console.log(response);

        let data = await response.json();
        console.log(data);

        // Fixed: cod instead of cd
        if (data.cod != 200) {
            resultBox.innerHTML = `
                <h3 class="text-red-800 font-semibold text-center text-lg">
                    ${data.message}
                </h3>
            `;
            return;
        }

        let icon = data.weather[0].icon;

        resultBox.innerHTML = `
            <h2 class="text-3xl font-bold text-gray-800">
                ${data.name}, ${data.sys.country}
            </h2>

            <p class="text-gray-600 mt-1">
                ${data.weather[0].description}
            </p>

            <img
                src="https://openweathermap.org/img/wn/${icon}@2x.png"
                alt="weather-icon"
                class="mx-auto"
            />

            <h1 class="text-5xl font-bold text-blue-700">
                ${data.main.temp}°C
            </h1>

            <div class="grid grid-cols-2 gap-4 mt-6">

                <div class="bg-white/60 p-4 rounded-xl shadow">
                    <p class="text-gray-600 font-semibold">Humidity</p>
                    <h3 class="text-2xl font-bold text-gray-800">
                        ${data.main.humidity}%
                    </h3>
                </div>

                <div class="bg-white/60 p-4 rounded-xl shadow">
                    <p class="text-gray-600 font-semibold">Feels Like</p>
                    <h3 class="text-2xl font-bold text-gray-800">
                        ${data.main.feels_like}°C
                    </h3>
                </div>

            </div>
        `;
    } catch (error) {
        console.log(error);

        resultBox.classList.remove("hidden");
        resultBox.innerHTML = `
            <h3 class="text-red-800 font-semibold text-center text-lg">
                Something went wrong. Please try again.
            </h3>
        `;
    }
});