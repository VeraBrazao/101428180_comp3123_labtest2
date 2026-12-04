import axios from "axios";

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export const getWeatherByCity = async(city) => {
    const response = await axios.get(BASE_URL, {
        params: {
            q: city,
            appid: process.env.OPENWEATHER_API_KEY, 
            units: "metric"
        }
    });
    return response.data;
};