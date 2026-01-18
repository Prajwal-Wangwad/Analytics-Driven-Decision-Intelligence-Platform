import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { AlertCircle, AlertTriangle, TrendingDown, TrendingUp } from 'lucide-react';

export function OperationalStress() {
  const anomalies = [
    {
      district: 'Mumbai Suburban',
      region: 'West',
      severity: 'High',
      issue: 'Enrollment volume 45% above normal',
      metric: '12,890 / day',
      baseline: '8,890 / day',
      trend: 'rising',
    },
    {
      district: 'Bangalore Urban',
      region: 'South',
      severity: 'High',
      issue: 'Processing time increased by 38%',
      metric: '6.8 min',
      baseline: '4.9 min',
      trend: 'rising',
    },
    {
      district: 'Kolkata',
      region: 'East',
      severity: 'Medium',
      issue: 'Center utilization at 91%',
      metric: '91%',
      baseline: '75%',
      trend: 'rising',
    },
    {
      district: 'Pune',
      region: 'West',
      severity: 'Medium',
      issue: 'Rejection rate elevated',
      metric: '4.2%',
      baseline: '2.1%',
      trend: 'rising',
    },
    {
      district: 'Hyderabad',
      region: 'South',
      severity: 'Low',
      issue: 'Minor queue buildup detected',
      metric: '89 pending',
      baseline: '45 pending',
      trend: 'rising',
    },
  ];

  const stressedRegions = [
    { region: 'West Zone', districts: 8, avgUtilization: '87%', status: 'High Stress' },
    { region: 'South Zone', districts: 5, avgUtilization: '82%', status: 'Moderate Stress' },
    { region: 'East Zone', districts: 3, avgUtilization: '76%', status: 'Elevated' },
    { region: 'North Zone', districts: 1, avgUtilization: '71%', status: 'Normal' },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Medium':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Low':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-slate-900">Operational Stress & Anomalies</h2>
        <p className="text-sm text-slate-500 mt-1">Real-time detection of abnormal patterns and high-load areas</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-6">
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-600">High Severity</p>
                <p className="text-3xl text-red-700 mt-1">2</p>
              </div>
              <AlertCircle className="w-10 h-10 text-red-600 opacity-20" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-amber-600">Medium Severity</p>
                <p className="text-3xl text-amber-700 mt-1">2</p>
              </div>
              <AlertTriangle className="w-10 h-10 text-amber-600 opacity-20" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-yellow-600">Low Severity</p>
                <p className="text-3xl text-yellow-700 mt-1">1</p>
              </div>
              <AlertTriangle className="w-10 h-10 text-yellow-600 opacity-20" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardContent className="pt-6">
            <div>
              <p className="text-sm text-slate-500">Districts Affected</p>
              <p className="text-3xl text-slate-900 mt-1">17</p>
              <p className="text-xs text-slate-500 mt-1">across 4 zones</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Anomaly Details */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg">Detected Anomalies</CardTitle>
          <p className="text-sm text-slate-500">Districts showing abnormal operational patterns</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {anomalies.map((anomaly, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 border border-slate-200 rounded-lg bg-white"
              >
                <div className="flex-shrink-0">
                  <Badge className={getSeverityColor(anomaly.severity)}>{anomaly.severity}</Badge>
                </div>
                <div className="flex-1 grid grid-cols-5 gap-4">
                  <div>
                    <p className="text-sm text-slate-900">{anomaly.district}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{anomaly.region} Zone</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-slate-900">{anomaly.issue}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Current / Baseline</p>
                    <p className="text-sm text-slate-900 mt-0.5">
                      {anomaly.metric} / {anomaly.baseline}
                    </p>
                  </div>
                  <div className="flex items-center justify-end">
                    {anomaly.trend === 'rising' ? (
                      <div className="flex items-center gap-1 text-red-600">
                        <TrendingUp className="w-4 h-4" />
                        <span className="text-xs">Rising</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-green-600">
                        <TrendingDown className="w-4 h-4" />
                        <span className="text-xs">Declining</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Stressed Regions */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg">Regional Stress Levels</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 text-sm text-slate-600">Region</th>
                  <th className="text-right py-3 px-4 text-sm text-slate-600">Affected Districts</th>
                  <th className="text-right py-3 px-4 text-sm text-slate-600">Avg. Utilization</th>
                  <th className="text-center py-3 px-4 text-sm text-slate-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {stressedRegions.map((region) => (
                  <tr key={region.region} className="border-b border-slate-100">
                    <td className="py-3 px-4 text-sm text-slate-900">{region.region}</td>
                    <td className="py-3 px-4 text-sm text-slate-900 text-right">{region.districts}</td>
                    <td className="py-3 px-4 text-sm text-slate-900 text-right">{region.avgUtilization}</td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`inline-block px-3 py-1 rounded text-xs ${
                          region.status === 'High Stress'
                            ? 'bg-red-50 text-red-700'
                            : region.status === 'Moderate Stress'
                            ? 'bg-amber-50 text-amber-700'
                            : region.status === 'Elevated'
                            ? 'bg-yellow-50 text-yellow-700'
                            : 'bg-green-50 text-green-700'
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
