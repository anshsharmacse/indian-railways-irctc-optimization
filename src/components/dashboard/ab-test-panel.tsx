"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Zap, Play, Pause, CheckCircle, XCircle, Clock,
  TrendingUp, BarChart3, Target, AlertTriangle
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface ABTest {
  id: string;
  name: string;
  description: string;
  route: string;
  testType: string;
  variantA: string;
  variantB: string;
  startDate: string;
  endDate: string | null;
  status: string;
  winner: string | null;
  metricsA: string;
  metricsB: string;
  significance: number | null;
}

export function ABTestPanel() {
  const [tests, setTests] = useState<ABTest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = async () => {
    try {
      const res = await fetch('/api/dashboard');
      const json = await res.json();
      if (json.success) {
        setTests(json.data.abTests);
      }
    } catch (error) {
      console.error('Failed to fetch A/B tests:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'Running':
        return { label: 'Running', gradient: 'from-emerald-50 to-teal-50', border: 'border-emerald-200', text: 'text-emerald-700', icon: Play };
      case 'Completed':
        return { label: 'Completed', gradient: 'from-blue-50 to-indigo-50', border: 'border-blue-200', text: 'text-blue-700', icon: CheckCircle };
      case 'Paused':
        return { label: 'Paused', gradient: 'from-amber-50 to-orange-50', border: 'border-amber-200', text: 'text-amber-700', icon: Pause };
      default:
        return { label: 'Planned', gradient: 'from-slate-50 to-gray-50', border: 'border-slate-200', text: 'text-slate-600', icon: Clock };
    }
  };

  const parseMetrics = (metricsStr: string | null) => {
    if (!metricsStr) return {};
    try {
      return JSON.parse(metricsStr);
    } catch {
      return {};
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-white border-slate-200 shadow-lg overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-slate-800 flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-500" />
                A/B Testing Framework
              </CardTitle>
              <CardDescription className="text-slate-500">
                Test menu, pricing, and promotions across routes
              </CardDescription>
            </div>
            <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-md shadow-emerald-500/20">
              <Zap className="w-4 h-4 mr-2" />
              New Test
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Test Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {tests.length > 0 ? tests.map((test, i) => {
          const status = getStatusConfig(test.status);
          const StatusIcon = status.icon;
          const metricsA = parseMetrics(test.metricsA);
          const metricsB = parseMetrics(test.metricsB);
          
          return (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Card className="bg-white border-slate-200 shadow-lg h-full overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-slate-800 text-lg">{test.name}</CardTitle>
                    <Badge className={`bg-gradient-to-r ${status.gradient} ${status.border} ${status.text} border`}>
                      <StatusIcon className="w-3 h-3 mr-1" />
                      {status.label}
                    </Badge>
                  </div>
                  <CardDescription className="text-slate-500">
                    {test.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-5">
                  <div className="space-y-4">
                    {/* Test Info */}
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100">
                        <Target className="w-4 h-4 text-slate-500" />
                        <span className="text-slate-600">{test.route}</span>
                      </div>
                      <Badge variant="outline" className="border-slate-200 text-slate-600">
                        {test.testType}
                      </Badge>
                    </div>

                    {/* Variant Comparison */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className={`p-4 rounded-xl border-2 ${test.winner === 'A' ? 'bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-300' : 'bg-slate-50 border-slate-200'}`}>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-slate-500 text-xs font-semibold uppercase tracking-wide">VARIANT A</span>
                          {test.winner === 'A' && (
                            <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                              <CheckCircle className="w-3 h-3 text-white" />
                            </div>
                          )}
                        </div>
                        <div className="space-y-2">
                          {Object.entries(metricsA).slice(0, 3).map(([key, value]) => (
                            <div key={key} className="flex items-center justify-between text-xs">
                              <span className="text-slate-500 capitalize">{key}</span>
                              <span className="text-slate-800 font-medium">{String(value)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className={`p-4 rounded-xl border-2 ${test.winner === 'B' ? 'bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-300' : 'bg-slate-50 border-slate-200'}`}>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-slate-500 text-xs font-semibold uppercase tracking-wide">VARIANT B</span>
                          {test.winner === 'B' && (
                            <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                              <CheckCircle className="w-3 h-3 text-white" />
                            </div>
                          )}
                        </div>
                        <div className="space-y-2">
                          {Object.entries(metricsB).slice(0, 3).map(([key, value]) => (
                            <div key={key} className="flex items-center justify-between text-xs">
                              <span className="text-slate-500 capitalize">{key}</span>
                              <span className="text-slate-800 font-medium">{String(value)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Significance */}
                    {test.significance && (
                      <div className="p-3 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-slate-600 text-sm">Statistical Significance</span>
                          <span className="text-blue-700 font-bold text-sm">{(test.significance * 100).toFixed(1)}%</span>
                        </div>
                        <Progress value={test.significance * 100} className="h-2 [&>div]:bg-blue-500" />
                      </div>
                    )}

                    {/* Timeline */}
                    <div className="flex items-center gap-2 text-xs text-slate-500 pt-2 border-t border-slate-100">
                      <Clock className="w-3.5 h-3.5" />
                      <span>
                        {new Date(test.startDate).toLocaleDateString()} - {test.endDate ? new Date(test.endDate).toLocaleDateString() : 'Ongoing'}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        }) : (
          <div className="col-span-2">
            <Card className="bg-white border-slate-200 shadow-lg">
              <CardContent className="flex items-center justify-center h-64">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-8 h-8 text-slate-400" />
                  </div>
                  <p className="text-slate-500">No A/B tests running</p>
                  <Button className="mt-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white">
                    Create New Test
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Test Framework Info */}
      <Card className="bg-white border-slate-200 shadow-lg overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
          <CardTitle className="text-slate-800 text-sm flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-emerald-500" />
            A/B Testing Methodology
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="text-slate-800 font-semibold text-sm">Test Types</h4>
              <div className="space-y-2">
                {[
                  { type: "Menu Testing", desc: "Test new menu items or combinations", gradient: "from-emerald-500 to-teal-600" },
                  { type: "Pricing Testing", desc: "Optimize price points and packages", gradient: "from-blue-500 to-indigo-600" },
                  { type: "Promotion Testing", desc: "Evaluate promotional strategies", gradient: "from-amber-500 to-orange-600" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${item.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                      <Target className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-slate-800 text-sm font-medium">{item.type}</p>
                      <p className="text-slate-500 text-xs">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="text-slate-800 font-semibold text-sm">Key Metrics</h4>
              <div className="space-y-2">
                {[
                  { metric: "Revenue", target: "+5-10% improvement", gradient: "from-emerald-500 to-teal-600" },
                  { metric: "Order Volume", target: "+8-15% increase", gradient: "from-blue-500 to-indigo-600" },
                  { metric: "Satisfaction", target: "4.0+ rating", gradient: "from-amber-500 to-orange-600" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${item.gradient}`} />
                      <span className="text-slate-700 text-sm">{item.metric}</span>
                    </div>
                    <span className="text-emerald-600 text-xs font-medium">{item.target}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-slate-800 font-semibold text-sm">Statistical Requirements</h4>
              <div className="space-y-3">
                {[
                  { label: "Minimum Sample Size", value: "500 orders", progress: 75 },
                  { label: "Confidence Level", value: "95%", progress: 95 },
                  { label: "Minimum Duration", value: "7 days", progress: 50 },
                ].map((item, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-500 text-xs">{item.label}</span>
                      <span className="text-slate-800 text-sm font-bold">{item.value}</span>
                    </div>
                    <Progress value={item.progress} className="h-1.5" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
