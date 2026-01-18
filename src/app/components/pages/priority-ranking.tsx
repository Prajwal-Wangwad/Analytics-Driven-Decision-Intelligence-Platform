import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { TrendingUp, TrendingDown, Minus, ArrowUp, ArrowDown } from 'lucide-react';

export function PriorityRanking() {
  const rankedDistricts = [
    {
      rank: 1,
      district: 'Mumbai Suburban',
      region: 'West',
      riskScore: 87,
      severity: 'Critical',
      trend: 'worsening',
      factors: ['Volume spike', 'Resource shortage', 'High rejection rate'],
      enrollments: 12890,
      utilization: '94%',
    },
    {
      rank: 2,
      district: 'Bangalore Urban',
      region: 'South',
      riskScore: 82,
      severity: 'Critical',
      trend: 'worsening',
      factors: ['Processing delays', 'Staff shortage', 'Equipment issues'],
      enrollments: 11234,
      utilization: '91%',
    },
    {
      rank: 3,
      district: 'Kolkata',
      region: 'East',
      riskScore: 76,
      severity: 'High',
      trend: 'stable',
      factors: ['High utilization', 'Queue buildup'],
      enrollments: 9876,
      utilization: '91%',
    },
    {
      rank: 4,
      district: 'Pune',
      region: 'West',
      riskScore: 71,
      severity: 'High',
      trend: 'improving',
      factors: ['Data quality issues', 'Minor delays'],
      enrollments: 8654,
      utilization: '86%',
    },
    {
      rank: 5,
      district: 'Hyderabad',
      region: 'South',
      riskScore: 68,
      severity: 'High',
      trend: 'stable',
      factors: ['Volume increase', 'Minor bottlenecks'],
      enrollments: 8234,
      utilization: '84%',
    },
    {
      rank: 6,
      district: 'Chennai',
      region: 'South',
      riskScore: 64,
      severity: 'Medium',
      trend: 'improving',
      factors: ['Elevated activity'],
      enrollments: 7890,
      utilization: '81%',
    },
    {
      rank: 7,
      district: 'Ahmedabad',
      region: 'West',
      riskScore: 59,
      severity: 'Medium',
      trend: 'stable',
      factors: ['Moderate load'],
      enrollments: 7123,
      utilization: '78%',
    },
    {
      rank: 8,
      district: 'Jaipur',
      region: 'North',
      riskScore: 54,
      severity: 'Medium',
      trend: 'improving',
      factors: ['Normal operations'],
      enrollments: 6543,
      utilization: '75%',
    },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'High':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'Medium':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'worsening':
        return <ArrowUp className="w-4 h-4 text-red-600" />;
      case 'improving':
        return <ArrowDown className="w-4 h-4 text-green-600" />;
      default:
        return <Minus className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-slate-900">Priority & Risk Ranking</h2>
        <p className="text-sm text-slate-500 mt-1">Districts ordered by intervention priority and risk level</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-6">
        <Card className="border-slate-200">
          <CardContent className="pt-6">
            <p className="text-sm text-slate-500">Critical Priority</p>
            <p className="text-3xl text-red-600 mt-1">2</p>
            <p className="text-xs text-slate-500 mt-1">Immediate action needed</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardContent className="pt-6">
            <p className="text-sm text-slate-500">High Priority</p>
            <p className="text-3xl text-orange-600 mt-1">3</p>
            <p className="text-xs text-slate-500 mt-1">Monitor closely</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardContent className="pt-6">
            <p className="text-sm text-slate-500">Worsening Trend</p>
            <p className="text-3xl text-slate-900 mt-1">2</p>
            <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              Deteriorating
            </p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardContent className="pt-6">
            <p className="text-sm text-slate-500">Improving Trend</p>
            <p className="text-3xl text-slate-900 mt-1">3</p>
            <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
              <TrendingDown className="w-3 h-3" />
              Getting better
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Priority Ranking Table */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg">District Priority Rankings</CardTitle>
          <p className="text-sm text-slate-500">Ordered by composite risk score</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {rankedDistricts.map((district) => (
              <div
                key={district.rank}
                className="flex items-center gap-4 p-4 border border-slate-200 rounded-lg bg-white hover:border-slate-300 transition-colors"
              >
                {/* Rank */}
                <div className="flex-shrink-0 w-12 text-center">
                  <div className="text-2xl text-slate-400">#{district.rank}</div>
                </div>

                {/* District Info */}
                <div className="flex-1 grid grid-cols-6 gap-4 items-center">
                  <div className="col-span-2">
                    <p className="text-sm text-slate-900">{district.district}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{district.region} Zone</p>
                  </div>

                  {/* Risk Score */}
                  <div>
                    <p className="text-xs text-slate-500">Risk Score</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            district.riskScore >= 80
                              ? 'bg-red-600'
                              : district.riskScore >= 70
                              ? 'bg-orange-600'
                              : 'bg-amber-600'
                          }`}
                          style={{ width: `${district.riskScore}%` }}
                        />
                      </div>
                      <span className="text-sm text-slate-900 w-8">{district.riskScore}</span>
                    </div>
                  </div>

                  {/* Severity */}
                  <div>
                    <Badge className={getSeverityColor(district.severity)}>{district.severity}</Badge>
                  </div>

                  {/* Metrics */}
                  <div>
                    <p className="text-xs text-slate-500">Enrollments</p>
                    <p className="text-sm text-slate-900 mt-0.5">{district.enrollments.toLocaleString()}</p>
                  </div>

                  {/* Trend */}
                  <div className="flex items-center justify-end gap-2">
                    {getTrendIcon(district.trend)}
                    <span className="text-xs text-slate-600 capitalize">{district.trend}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Key Risk Factors */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg">Top Risk Factors</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-6">
            <div className="border-l-2 border-red-500 pl-4">
              <p className="text-sm text-slate-500">Volume Spikes</p>
              <p className="text-2xl text-slate-900 mt-1">3 districts</p>
              <p className="text-xs text-slate-600 mt-1">Above baseline capacity</p>
            </div>
            <div className="border-l-2 border-orange-500 pl-4">
              <p className="text-sm text-slate-500">Resource Constraints</p>
              <p className="text-2xl text-slate-900 mt-1">5 districts</p>
              <p className="text-xs text-slate-600 mt-1">Staff or equipment shortages</p>
            </div>
            <div className="border-l-2 border-amber-500 pl-4">
              <p className="text-sm text-slate-500">Processing Delays</p>
              <p className="text-2xl text-slate-900 mt-1">4 districts</p>
              <p className="text-xs text-slate-600 mt-1">Above normal processing time</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
