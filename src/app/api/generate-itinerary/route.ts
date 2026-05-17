import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      budget,
      currency,
      currentCity,
      nights,
      terrain,
      activities,
      travelMode,
      travelTime,
      scope,
    } = body;

    const prompt = `
    You are an expert travel planner. I need 1 to 3 place suggestions for a holiday based on the following preferences:
    - User's Base City: ${currentCity}
    - Budget: ${currency} ${budget}
    - Scope: ${scope} (Local means within the same country as the base city, International means outside the country)
    - Duration: ${nights} nights
    - Preferred Terrain: ${terrain}
    - Activity Level: ${activities}
    - Preferred Travel Mode: ${travelMode}
    - Max Travel Time: ${travelTime} hours

    Return a JSON response (without markdown formatting, just raw JSON) containing an array of "places". Each place should follow this structure:
    {
      "places": [
        {
          "name": "City Name",
          "country": "Country Name",
          "description": "A short engaging 2-sentence description of why it fits the criteria.",
          "costBreakdown": {
            "travel": 200,
            "accommodation": 400,
            "food": 150,
            "activities": 100,
            "total": 850
          },
          "itinerary": [
            { "day": 1, "activity": "Morning arrival, check-in, and relaxed evening walk." },
            { "day": 2, "activity": "Full day guided tour." }
          ]
        }
      ]
    }

    Make sure the total cost matches the breakdown, and the total cost should be around or under the budget of ${currency} ${budget}.
    Ensure the number of itinerary days matches the ${nights} nights + 1 day (so if 3 nights, give 3 or 4 days of itinerary).
    Return ONLY valid JSON.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No response from AI");

    const data = JSON.parse(jsonText);
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Error generating itinerary:", error);
    return NextResponse.json(
      { error: "Failed to generate itinerary. " + error.message },
      { status: 500 }
    );
  }
}
