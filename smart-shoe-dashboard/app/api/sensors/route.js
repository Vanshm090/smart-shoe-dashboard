// src/app/api/sensors/route.js
import { NextResponse } from 'next/server';

export async function GET() {
  // Simulating "Normal" Foot Data (Healthy)
  // Normal foot: Even pressure, body temp (~30-32C surface), normal humidity
  const normalData = [
    { id: 1, type: "Normal", temp: 31.2, pressure: 120, humidity: 45, status: "Healthy" },
    { id: 2, type: "Normal", temp: 31.5, pressure: 115, humidity: 48, status: "Healthy" },
    { id: 3, type: "Normal", temp: 30.8, pressure: 125, humidity: 44, status: "Healthy" },
    { id: 4, type: "Normal", temp: 31.0, pressure: 118, humidity: 46, status: "Healthy" },
    { id: 5, type: "Normal", temp: 31.3, pressure: 122, humidity: 47, status: "Healthy" },
  ];

  // Simulating "Diabetic Ulcer Risk" Data
  // Risk indicators: Higher Temp (Inflammation), High Pressure (Peak points), Dryness (Neuropathy)
  const riskData = [
    { id: 6, type: "Risk", temp: 34.5, pressure: 380, humidity: 30, status: "Critical Warning" },
    { id: 7, type: "Risk", temp: 35.1, pressure: 410, humidity: 28, status: "Critical Warning" },
    { id: 8, type: "Risk", temp: 34.8, pressure: 395, humidity: 32, status: "High Risk" },
    { id: 9, type: "Risk", temp: 35.5, pressure: 420, humidity: 25, status: "Critical Warning" },
    { id: 10, type: "Risk", temp: 34.2, pressure: 360, humidity: 35, status: "High Risk" },
  ];

  // Combine data
  const sensorReadings = [...normalData, ...riskData];

  return NextResponse.json(sensorReadings);
}