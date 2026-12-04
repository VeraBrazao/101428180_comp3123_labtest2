import React from "react";

export default function weatherCard({ weather }) {
    return (
        <div className="max-w-md mx-auto bg-slate-900 rounded-2xl shadow-lg p-6 text-center">
            <h2 className="text-2xl font-bold">
                {weather.name},
                {weather.sys.country}
            </h2>

            <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt={weather.weather[0].description}
                className="mx-auto"/>

            <h3 className="text-4xl font-bold">
                {weather.main.temp} °C
            </h3>

            <p>{weather.weather[0].description}</p>
            <p>Feels like: {weather.main.feels_like} °C</p>
            <p>Min: {weather.main.temp_min} °C</p>
            <p>Max: {weather.main.temp_max} °C</p>
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Pressure: {weather.main.pressure} hPa</p>
            <p>Wind Speed: {weather.wind.speed} m/s</p>

        </div>
    );
}