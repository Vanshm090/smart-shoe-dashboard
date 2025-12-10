// src/app/page.js
"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch the data from our "Backend"
  useEffect(() => {
    fetch("/api/sensors")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-white bg-slate-900">Connecting to Shoe Sensors...</div>;

  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 p-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-10 text-center">
        <h1 className="text-4xl font-bold text-blue-400 mb-2">Smart Foot Monitoring System</h1>
        <p className="text-slate-400">Diabetic Ulcer Detection & Prevention Interface</p>
      </div>

      <div className="max-w-6xl mx-auto grid gap-8">
        
        {/* Section 1: Healthy Control Group */}
        <section>
          <h2 className="text-2xl font-semibold mb-4 text-emerald-400 border-b border-emerald-900 pb-2">
            Live Stream: Normal Subject
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {data.filter(d => d.type === "Normal").map((reading) => (
              <div key={reading.id} className="bg-slate-800 border border-emerald-500/30 p-4 rounded-xl shadow-lg hover:shadow-emerald-500/20 transition">
                <div className="text-xs text-slate-400 mb-2">Reading ID: #{reading.id}</div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Temp:</span>
                    <span className="font-mono text-emerald-300">{reading.temp}°C</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Press:</span>
                    <span className="font-mono text-emerald-300">{reading.pressure} kPa</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Humid:</span>
                    <span className="font-mono text-emerald-300">{reading.humidity}%</span>
                  </div>
                </div>
                <div className="mt-4 text-center text-xs font-bold text-emerald-400 bg-emerald-900/30 py-1 rounded">
                  {reading.status}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: At-Risk Group */}
        <section>
          <h2 className="text-2xl font-semibold mb-4 text-red-400 border-b border-red-900 pb-2">
             Live Stream: High-Risk Subject (Diabetic)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {data.filter(d => d.type === "Risk").map((reading) => (
              <div key={reading.id} className="bg-slate-800 border border-red-500/30 p-4 rounded-xl shadow-lg hover:shadow-red-500/20 transition">
                <div className="text-xs text-slate-400 mb-2">Reading ID: #{reading.id}</div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Temp:</span>
                    {/* Highlight High Temp */}
                    <span className="font-mono text-red-300">{reading.temp}°C</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Press:</span>
                    {/* Highlight High Pressure */}
                    <span className="font-mono text-red-300 font-bold">{reading.pressure} kPa</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Humid:</span>
                    <span className="font-mono text-yellow-300">{reading.humidity}%</span>
                  </div>
                </div>
                <div className="mt-4 text-center text-xs font-bold text-red-400 bg-red-900/30 py-1 rounded animate-pulse">
                  {reading.status}
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}