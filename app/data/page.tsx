"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Download, ArrowUpDown, Search, ChevronDown, ChevronUp } from "lucide-react";

export default function DataPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: 'createdAt', direction: 'desc' });
  const [expandedRecord, setExpandedRecord] = useState<string | null>(null);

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

  const downloadCSV = () => {
    if (data.length === 0) return;
    
    const allKeys = new Set<string>();
    data.forEach(item => Object.keys(item).forEach(key => allKeys.add(key)));
    const headers = Array.from(allKeys);
    
    const csvRows = [];
    csvRows.push(headers.join(','));
    
    data.forEach(row => {
      const values = headers.map(header => {
        const val = row[header];
        let strVal = '';
        if (Array.isArray(val)) {
          strVal = val.join('; ');
        } else {
          strVal = '' + (val ?? '');
        }
        const escaped = strVal.replace(/"/g, '""');
        return `"${escaped}"`;
      });
      csvRows.push(values.join(','));
    });
    
    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `malaria_data_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const requestSort = (key: string) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = [...data].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (a[sortConfig.key] > b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  const filteredData = sortedData.filter(item => {
    const searchString = `${item.outletId} ${item.interviewerCode} ${item.district} ${item.county} ${item.subCounty}`.toLowerCase();
    return searchString.includes(searchTerm.toLowerCase());
  });

  const formatKeyName = (key: string) => {
    return key
      .replace(/_/g, ' ')
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase());
  };

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Collected Data Reports</h1>
            <p className="text-gray-500 mt-1">View, filter, and export your malaria observation data.</p>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-blue-600 hover:text-blue-800 font-medium bg-blue-50 px-4 py-2 rounded-md transition-colors">
              Back to Form
            </Link>
            <button
              onClick={downloadCSV}
              disabled={data.length === 0}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : data.length === 0 ? (
          <div className="bg-white p-12 rounded-lg shadow text-center">
            <p className="text-gray-500 text-lg">No data collected yet.</p>
            <Link href="/" className="text-blue-600 hover:underline mt-4 inline-block">Go collect some data</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Filters */}
            <div className="bg-white p-4 rounded-lg shadow flex items-center gap-4">
              <div className="relative flex-1 max-w-md">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search by Outlet ID, Interviewer, or Location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
              <div className="text-sm text-gray-500">
                Showing {filteredData.length} of {data.length} records
              </div>
            </div>

            {/* Data Table */}
            <div className="bg-white shadow rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th onClick={() => requestSort('outletId')} className="cursor-pointer px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hover:bg-gray-100">
                        <div className="flex items-center gap-1">Outlet ID <ArrowUpDown className="w-4 h-4" /></div>
                      </th>
                      <th onClick={() => requestSort('interviewerCode')} className="cursor-pointer px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hover:bg-gray-100">
                        <div className="flex items-center gap-1">Interviewer <ArrowUpDown className="w-4 h-4" /></div>
                      </th>
                      <th onClick={() => requestSort('district')} className="cursor-pointer px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hover:bg-gray-100">
                        <div className="flex items-center gap-1">Location <ArrowUpDown className="w-4 h-4" /></div>
                      </th>
                      <th onClick={() => requestSort('scenario')} className="cursor-pointer px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hover:bg-gray-100">
                        <div className="flex items-center gap-1">Scenario <ArrowUpDown className="w-4 h-4" /></div>
                      </th>
                      <th onClick={() => requestSort('date')} className="cursor-pointer px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hover:bg-gray-100">
                        <div className="flex items-center gap-1">Date <ArrowUpDown className="w-4 h-4" /></div>
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredData.map((record) => (
                      <React.Fragment key={record.id}>
                        <tr className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{record.outletId}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.interviewerCode}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.district}, {record.county}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              Scenario {record.scenario}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.date} {record.time}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button 
                              onClick={() => setExpandedRecord(record.id === expandedRecord ? null : record.id)}
                              className="text-blue-600 hover:text-blue-900 flex items-center justify-end gap-1 w-full"
                            >
                              {expandedRecord === record.id ? (
                                <>Hide Details <ChevronUp className="w-4 h-4" /></>
                              ) : (
                                <>View Details <ChevronDown className="w-4 h-4" /></>
                              )}
                            </button>
                          </td>
                        </tr>
                        {expandedRecord === record.id && (
                          <tr>
                            <td colSpan={6} className="px-6 py-6 bg-gray-50 border-b border-gray-200">
                              <h4 className="text-lg font-medium text-gray-900 mb-4">Full Submission Details</h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {Object.entries(record)
                                  .filter(([k]) => !['id', 'outletId', 'interviewerCode', 'district', 'county', 'scenario', 'date', 'time', 'createdAt'].includes(k))
                                  .map(([key, value]) => (
                                  <div key={key} className="bg-white p-3 rounded-md border border-gray-200 shadow-sm">
                                    <span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                                      {formatKeyName(key)}
                                    </span>
                                    <span className="block text-sm text-gray-900 break-words">
                                      {value === null || value === undefined || value === '' ? (
                                        <span className="text-gray-400 italic">Not provided</span>
                                      ) : typeof value === 'boolean' ? (
                                        value ? 'Yes' : 'No'
                                      ) : Array.isArray(value) ? (
                                        value.join(', ')
                                      ) : (
                                        String(value)
                                      )}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
                {filteredData.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    No records found matching your search.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
