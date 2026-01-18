import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { CheckCircle2, AlertCircle, TrendingUp } from 'lucide-react';

export function SystemHealthOverview() {
  const statusIndicators = [
    {
      label: 'Overall System Status',
      status: 'Stable',
      description: 'All regions operating within normal parameters',
      icon: CheckCircle2,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      label: 'Enrollment Rate',
      status: 'Rising',
      description: 'Steady increase in daily enrollments',
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      label: 'High Load Regions',
      status: 'Under Stress',
      description: '3 districts showing elevated activity',
      icon: AlertCircle,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
  ];

  const keyMetrics = [
    { label: 'Total Enrollments (24h)', value: '1,24,567', change: '+3.2%', changeType: 'positive' },
    { label: 'Active Centers', value: '2,847', change: '+12', changeType: 'positive' },
    { label: 'Avg. Processing Time', value: '4.2 min', change: '-0.3 min', changeType: 'positive' },
    { label: 'Pending Updates', value: '8,921', change: '-521', changeType: 'positive' },
    { label: 'System Uptime', value: '99.97%', change: 'Stable', changeType: 'neutral' },
    { label: 'Rejection Rate', value: '2.1%', change: '+0.2%', changeType: 'negative' },
  ];

  const regionalSummary = [
    { region: 'North Zone', centers: 782, enrollments: 34567, status: 'Stable', utilization: '68%' },
    { region: 'South Zone', centers: 891, enrollments: 41234, status: 'Stable', utilization: '72%' },
    { region: 'East Zone', centers: 623, enrollments: 22876, status: 'Rising', utilization: '81%' },
    { region: 'West Zone', centers: 551, enrollments: 25890, status: 'Under Stress', utilization: '89%' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-slate-900">System Health Overview</h2>
        <p className="text-sm text-slate-500 mt-1">Real-time monitoring of Aadhaar enrollment operations</p>
      </div>

      {/* Status Indicators */}
      <div className="grid grid-cols-3 gap-6">
        {statusIndicators.map((item) => (
          <Card key={item.label} className="border-slate-200">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${item.bgColor}`}>
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-500">{item.label}</p>
                  <p className={`text-xl mt-1 ${item.color}`}>{item.status}</p>
                  <p className="text-sm text-slate-600 mt-1">{item.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Key Metrics */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg">Key Performance Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-6">
            {keyMetrics.map((metric) => (
              <div key={metric.label} className="border-l-2 border-slate-200 pl-4">
                <p className="text-sm text-slate-500">{metric.label}</p>
                <p className="text-2xl text-slate-900 mt-1">{metric.value}</p>
                <p
                  className={`text-sm mt-1 ${
                    metric.changeType === 'positive'
                      ? 'text-green-600'
                      : metric.changeType === 'negative'
                      ? 'text-red-600'
                      : 'text-slate-500'
                  }`}
                >
                  {metric.change}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Regional Summary */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg">Regional Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 text-sm text-slate-600">Zone</th>
                  <th className="text-right py-3 px-4 text-sm text-slate-600">Active Centers</th>
                  <th className="text-right py-3 px-4 text-sm text-slate-600">Enrollments (24h)</th>
                  <th className="text-right py-3 px-4 text-sm text-slate-600">Utilization</th>
                  <th className="text-center py-3 px-4 text-sm text-slate-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {regionalSummary.map((region) => (
                  <tr key={region.region} className="border-b border-slate-100">
                    <td className="py-3 px-4 text-sm text-slate-900">{region.region}</td>
                    <td className="py-3 px-4 text-sm text-slate-900 text-right">{region.centers.toLocaleString()}</td>
                    <td className="py-3 px-4 text-sm text-slate-900 text-right">{region.enrollments.toLocaleString()}</td>
                    <td className="py-3 px-4 text-sm text-slate-900 text-right">{region.utilization}</td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`inline-block px-3 py-1 rounded text-xs ${
                          region.status === 'Stable'
                            ? 'bg-green-50 text-green-700'
                            : region.status === 'Rising'
                            ? 'bg-blue-50 text-blue-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {region.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
