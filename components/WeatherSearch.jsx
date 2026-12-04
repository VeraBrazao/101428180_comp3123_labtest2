"use client";

import React, { useState } from "react";

export default function WeatherSearch({ onSearch }) {
    const [city, setCity] = useState("");

    const onSubmitForm = (e) => {
        e.preventDefault();
        onSearch(city);
    };

    return (
        <form onSubmit={onSubmitForm} className="text-center p-4">
            <input
                type="text"
                name="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city name"
                className="border rounded-md p-2 bg-white text-black"
                required
            />

            <button
                type="submit"
                className="bg-blue-500 text-white p-2 rounded-md ml-2"
            >
                Search
            </button>
        </form>
    );
}