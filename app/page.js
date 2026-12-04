"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { from } from "rxjs";

import WeatherSearch from "@/components/WeatherSearch";
import WeatherCard from "@/components/WeatherCard";
import Loading from "@/components/Loading";
import ErrorMessage from "@/components/ErrorMessage";

export default function Home() {
    const [city, setCity] = useState("Toronto");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        setLoading(true);
        setError("");
        setWeather(null);

        const subscription = from(
            axios.get("/api/weather", {
                params: { city: city }
            })
        ).subscribe({
            next: (response) => {
                setWeather(response.data);
                setLoading(false);
            },
            error: () => {
                setError("Unable to fetch weather data.");
                setLoading(false);
            }
        });

        return () => subscription.unsubscribe();
    }, [city]);

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-900 to-sky-400 text-white p-6">
            <h1 className="text-3xl font-bold text-center">
                Weather App
            </h1>

            <WeatherSearch onSearch={setCity} />

            {loading && <Loading />}

            {error && <ErrorMessage message={error} />}

            {weather && <WeatherCard weather={weather} />}
        </div>
    );
}

