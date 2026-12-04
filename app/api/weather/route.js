import { NextResponse } from "next/server";
import { getWeatherByCity } from "@/services/weatherService";

export async function GET(request) {
    const city = request.nextUrl.searchParams.get("city");

    if(!city) {
        return NextResponse.json(
                { message: "Please enter a city name." },
                { status: 400 }
            );
    }

    try {
        const data = await getWeatherByCity(city);
        return NextResponse.json(data);
    }catch (error) {
        return NextResponse.json(
             { message: "Unable to fetch weather data." },
             { status: error.response?.status === 404 ? 404 : 500}
        );
    }
}