import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useState } from 'react';

export function TrendsExplorer() {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [timeRange, setTimeRange] = useState('7d');

  const enrollmentTrend = [
    { date: 'Jan 8', enrollments: 118000, updates: 12000 },
    { date: 'Jan 9', enrollments: 122000, updates: 13500 },
    { date: 'Jan 10', enrollments: 119000, updates: 11800 },
    { date: 'Jan 11', enrollments: 125000, updates: 14200 },
    { date: 'Jan 12', enrollments: 121000, updates: 12900 },
    { date: 'Jan 13', enrollments: 127000, updates: 15100 },
    { date: 'Jan 14', enrollments: 124000, updates: 14600 },
  ];

  const regionalData = [
    { region: 'North', current: 34567, previous: 33200, growth: 4.1 },
    { region: 'South', current: 41234, previous: 39800, growth: 3.6 },
    { region: 'East', current: 22876, previous: 21200, growth: 7.9 },
    { region: 'West', current: 25890, previous: 24100, growth: 7.4 },
  ];

  const processingTimeTrend = [
    { date: 'Jan 8', time: 4.5 },
    { date: 'Jan 9', time: 4.4 },
    { date: 'Jan 10', time: 4.6 },
    { date: 'Jan 11', time: 4.3 },
    { date: 'Jan 12', time: 4.2 },
    { date: 'Jan 13', time: 4.1 },
    { date: 'Jan 14', time: 4.2 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-slate-900">Trends & Pattern Explorer</h2>
          <p className="text-sm text-slate-500 mt-1">Historical analysis and trend identification</p>
        </div>
        <div className="flex gap-3">
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Regions</SelectItem>
              <SelectItem value="north">North Zone</SelectItem>
              <SelectItem value="south">South Zone</SelectItem>
              <SelectItem value="east">East Zone</SelectItem>
              <SelectItem value="west">West Zone</SelectItem>
            </SelectContent>
          </Select>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select time range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
              <SelectItem value="90d">Last 90 Days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Enrollment Trend */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg">Enrollment & Update Activity</CardTitle>
          <p className="text-sm text-slate-500">Daily volume over the past 7 days</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={enrollmentTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 12 }} />
              <YAxis tick={{ fill: '#64748b', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '6px',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Line type="monotone" dataKey="enrollments" stroke="#3b82f6" strokeWidth={2} name="Enrollments" />
              <Line type="monotone" dataKey="updates" stroke="#8b5cf6" strokeWidth={2} name="Updates" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-6">
        {/* Regional Comparison */}
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg">Regional Comparison</CardTitle>
            <p className="text-sm text-slate-500">24-hour enrollment volume</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={regionalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="region" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '6px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="current" fill="#3b82f6" name="Current Period" />
                <Bar dataKey="previous" fill="#cbd5e1" name="Previous Period" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Processing Time Trend */}
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg">Processing Time Trend</CardTitle>
            <p className="text-sm text-slate-500">Average time per enrollment (minutes)</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={processingTimeTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis domain={[3.5, 5]} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '6px',
                    fontSize: '12px',
                  }}
                />
                <Line type="monotone" dataKey="time" stroke="#10b981" strokeWidth={2} name="Avg. Time (min)" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Growth Metrics */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg">Growth Indicators</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-6">
            {regionalData.map((region) => (
              <div key={region.region} className="border-l-2 border-slate-200 pl-4">
                <p className="text-sm text-slate-500">{region.region} Zone</p>
                <p className="text-2xl text-slate-900 mt-1">{region.current.toLocaleString()}</p>
                <p className="text-sm text-green-600 mt-1">+{region.growth}% growth</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
