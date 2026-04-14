"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function DataPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/data');
        if (response.ok) {
          const result = await response.json();
          setData(result);
        }
      } catch (error) {
        console.error("Failed to fetch data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Collected Data</h1>
          <Link href="/" className="text-blue-600 hover:text-blue-800 font-medium">
            Back to Form
          </Link>
        </div>

        {loading ? (
          <p>Loading data...</p>
        ) : data.length === 0 ? (
          <p className="text-gray-500 bg-white p-6 rounded shadow">No data collected yet.</p>
        ) : (
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <ul className="divide-y divide-gray-200">
              {data.map((record) => (
                <li key={record.id} className="p-4 hover:bg-gray-50">
                  <div className="flex justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-600">Outlet: {record.outletId}</p>
                      <p className="text-sm text-gray-500">Interviewer: {record.interviewerCode}</p>
                      <p className="text-sm text-gray-500">Location: {record.district} - {record.county} - {record.subCounty}</p>
                      <p className="text-sm text-gray-500">Scenario: {record.scenario}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">{record.date} {record.time}</p>
                      <p className="text-xs text-gray-400 mt-1">Submitted: {new Date(record.createdAt).toLocaleString()}</p>
                    </div>
                  </div>
                  <details className="mt-2 text-sm text-gray-700">
                    <summary className="cursor-pointer text-blue-500 hover:underline">View full details</summary>
                    <pre className="mt-2 bg-gray-100 p-2 rounded overflow-x-auto text-xs">
                      {JSON.stringify(record, null, 2)}
                    </pre>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </main>
  );
}
