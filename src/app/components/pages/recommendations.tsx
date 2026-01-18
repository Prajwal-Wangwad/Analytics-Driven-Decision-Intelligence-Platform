import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Lightbulb, Users, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';

export function Recommendations() {
  const recommendations = [
    {
      id: 1,
      priority: 'Critical',
      district: 'Mumbai Suburban',
      title: 'Deploy additional enrollment resources',
      reason: 'Volume exceeds capacity by 45%, causing backlogs and increased processing time',
      actions: [
        'Deploy 5 mobile enrollment units to high-demand areas',
        'Extend operational hours at 8 existing centers',
        'Transfer 12 temporary staff from low-utilization centers',
      ],
      confidence: 'High',
      impact: 'Reduce wait time by ~60%, process backlog within 3 days',
      icon: Users,
      color: 'red',
    },
    {
      id: 2,
      priority: 'Critical',
      district: 'Bangalore Urban',
      title: 'Address equipment and technical issues',
      reason: 'Processing time increased 38% due to equipment malfunctions and network delays',
      actions: [
        'Deploy technical support team for immediate equipment repair',
        'Upgrade network connectivity at 3 affected centers',
        'Provide backup devices to prevent future disruptions',
      ],
      confidence: 'High',
      impact: 'Restore normal processing time within 24-48 hours',
      icon: AlertTriangle,
      color: 'red',
    },
    {
      id: 3,
      priority: 'High',
      district: 'Kolkata',
      title: 'Optimize center capacity utilization',
      reason: 'Centers operating at 91% utilization with limited buffer for demand spikes',
      actions: [
        'Implement appointment scheduling system to distribute load',
        'Add evening shift at 4 high-traffic centers',
        'Open 2 temporary enrollment centers in underserved areas',
      ],
      confidence: 'Medium',
      impact: 'Reduce utilization to optimal 75-80% range',
      icon: Clock,
      color: 'orange',
    },
    {
      id: 4,
      priority: 'High',
      district: 'Pune',
      title: 'Improve data quality and validation',
      reason: 'Rejection rate elevated at 4.2%, double the baseline of 2.1%',
      actions: [
        'Conduct training session on data validation protocols',
        'Deploy quality assurance officers to review submissions',
        'Implement real-time validation checks at enrollment stations',
      ],
      confidence: 'Medium',
      impact: 'Reduce rejection rate to < 2.5% within 2 weeks',
      icon: CheckCircle2,
      color: 'orange',
    },
    {
      id: 5,
      priority: 'Medium',
      district: 'Hyderabad',
      title: 'Proactive queue management',
      reason: 'Minor queue buildup detected, potential for escalation during peak hours',
      actions: [
        'Deploy queue monitoring system with real-time alerts',
        'Cross-train staff for flexible deployment',
        'Prepare contingency plan for demand surges',
      ],
      confidence: 'Medium',
      impact: 'Prevent queue buildup and maintain smooth operations',
      icon: Lightbulb,
      color: 'amber',
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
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

  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case 'High':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'Medium':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getIconColor = (color: string) => {
    switch (color) {
      case 'red':
        return 'bg-red-50 text-red-600';
      case 'orange':
        return 'bg-orange-50 text-orange-600';
      case 'amber':
        return 'bg-amber-50 text-amber-600';
      default:
        return 'bg-slate-50 text-slate-600';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-slate-900">Recommendations & Explanations</h2>
        <p className="text-sm text-slate-500 mt-1">Actionable guidance based on data-driven analysis</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-6">
        <Card className="border-slate-200">
          <CardContent className="pt-6">
            <p className="text-sm text-slate-500">Total Recommendations</p>
            <p className="text-3xl text-slate-900 mt-1">5</p>
            <p className="text-xs text-slate-500 mt-1">Across 5 districts</p>
          </CardContent>
        </Card>
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <p className="text-sm text-red-600">Critical Priority</p>
            <p className="text-3xl text-red-700 mt-1">2</p>
            <p className="text-xs text-red-600 mt-1">Immediate action required</p>
          </CardContent>
        </Card>
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="pt-6">
            <p className="text-sm text-orange-600">High Priority</p>
            <p className="text-3xl text-orange-700 mt-1">2</p>
            <p className="text-xs text-orange-600 mt-1">Action within 48 hours</p>
          </CardContent>
        </Card>
        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-6">
            <p className="text-sm text-green-600">High Confidence</p>
            <p className="text-3xl text-green-700 mt-1">2</p>
            <p className="text-xs text-green-600 mt-1">Strong evidence base</p>
          </CardContent>
        </Card>
      </div>

      {/* Recommendations */}
      <div className="space-y-4">
        {recommendations.map((rec) => (
          <Card key={rec.id} className="border-slate-200">
            <CardContent className="pt-6">
              <div className="flex gap-6">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className={`p-4 rounded-lg ${getIconColor(rec.color)}`}>
                    <rec.icon className="w-6 h-6" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-4">
                  {/* Header */}
                  <div>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge className={getPriorityColor(rec.priority)}>{rec.priority}</Badge>
                          <Badge className={getConfidenceColor(rec.confidence)}>
                            {rec.confidence} Confidence
                          </Badge>
                          <span className="text-sm text-slate-500">{rec.district}</span>
                        </div>
                        <h3 className="text-lg text-slate-900">{rec.title}</h3>
                      </div>
                    </div>
                  </div>

                  {/* Reason */}
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Rationale</p>
                    <p className="text-sm text-slate-700">{rec.reason}</p>
                  </div>

                  {/* Actions */}
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wide mb-2">Recommended Actions</p>
                    <ul className="space-y-2">
                      {rec.actions.map((action, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-blue-100 text-blue-700 text-xs flex-shrink-0 mt-0.5">
                            {index + 1}
                          </span>
                          <span className="text-sm text-slate-700">{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Expected Impact */}
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <p className="text-xs text-green-600 uppercase tracking-wide mb-1">Expected Impact</p>
                    <p className="text-sm text-green-800">{rec.impact}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Explanation Note */}
      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-blue-900">
                <strong>How recommendations are generated:</strong> Our system analyzes real-time enrollment data, historical patterns, and operational metrics to identify anomalies and stress points. Recommendations are prioritized based on severity, impact, and confidence levels derived from pattern analysis and predictive modeling.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
