"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Users, TrendingUp, TrendingDown, Star, Award, AlertTriangle,
  Clock, Package, DollarSign, CheckCircle
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer
} from "recharts";

interface Vendor {
  id: string;
  name: string;
  code: string;
  type: string;
  region: string;
  rating: number;
  currentScore: number;
  trend: number;
  recentPerformance: {
    onTimeDelivery: number;
    qualityScore: number;
    fillRate: number;
    complaintRate: number;
    costEfficiency: number;
  };
}

export function VendorScorecard() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    try {
      const res = await fetch('/api/vendors');
      const json = await res.json();
      if (json.success) {
        setVendors(json.data);
      }
    } catch (error) {
      console.error('Failed to fetch vendors:', error);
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

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-600";
    if (score >= 60) return "text-amber-600";
    return "text-rose-600";
  };

  const getScoreBadge = (score: number) => {
    if (score >= 80) return { label: "Excellent", gradient: "from-emerald-50 to-teal-50", border: "border-emerald-200", text: "text-emerald-700" };
    if (score >= 60) return { label: "Good", gradient: "from-amber-50 to-orange-50", border: "border-amber-200", text: "text-amber-700" };
    return { label: "Needs Improvement", gradient: "from-rose-50 to-pink-50", border: "border-rose-200", text: "text-rose-700" };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-white border-slate-200 shadow-lg overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
          <CardTitle className="text-slate-800 flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-500" />
            Vendor Performance Scorecards
          </CardTitle>
          <CardDescription className="text-slate-500">
            Real-time vendor performance tracking and evaluation
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Vendor List */}
        <Card className="lg:col-span-1 bg-white border-slate-200 shadow-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
            <CardTitle className="text-slate-800 text-sm">Vendor Rankings</CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <ScrollArea className="h-[500px]">
              <div className="space-y-2">
                {vendors.map((vendor, i) => {
                  const badge = getScoreBadge(vendor.currentScore);
                  return (
                    <motion.div
                      key={vendor.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ x: 4 }}
                      onClick={() => setSelectedVendor(vendor)}
                      className={`p-3 rounded-xl cursor-pointer transition-all ${
                        selectedVendor?.id === vendor.id
                          ? `bg-gradient-to-r ${badge.gradient} border-2 ${badge.border}`
                          : 'bg-slate-50 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm ${
                            i < 3 ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-md' : 'bg-slate-200 text-slate-600'
                          }`}>
                            #{i + 1}
                          </div>
                          <div>
                            <p className="text-slate-800 font-semibold text-sm">{vendor.name}</p>
                            <p className="text-slate-500 text-xs">{vendor.type} • {vendor.region}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-bold ${getScoreColor(vendor.currentScore)}`}>
                            {vendor.currentScore.toFixed(1)}
                          </p>
                          <div className="flex items-center justify-end gap-1">
                            {vendor.trend >= 0 ? (
                              <TrendingUp className="w-3 h-3 text-emerald-500" />
                            ) : (
                              <TrendingDown className="w-3 h-3 text-rose-500" />
                            )}
                            <span className={`text-xs font-medium ${vendor.trend >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                              {Math.abs(vendor.trend).toFixed(1)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Vendor Details */}
        <Card className="lg:col-span-2 bg-white border-slate-200 shadow-lg overflow-hidden">
          {selectedVendor ? (
            <>
              <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-slate-800 flex items-center gap-2">
                      <Award className="w-5 h-5 text-amber-500" />
                      {selectedVendor.name}
                    </CardTitle>
                    <CardDescription className="text-slate-500">
                      {selectedVendor.type} Vendor • {selectedVendor.region} Region
                    </CardDescription>
                  </div>
                  <Badge className={`bg-gradient-to-r ${getScoreBadge(selectedVendor.currentScore).gradient} ${getScoreBadge(selectedVendor.currentScore).border} ${getScoreBadge(selectedVendor.currentScore).text} border`}>
                    {getScoreBadge(selectedVendor.currentScore).label}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Performance Radar */}
                  <div className="p-4 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200">
                    <h4 className="text-slate-800 font-semibold mb-4 text-sm">Performance Metrics</h4>
                    <ResponsiveContainer width="100%" height={200}>
                      <RadarChart data={[
                        { metric: 'On-Time', value: selectedVendor.recentPerformance?.onTimeDelivery || 0, fullMark: 100 },
                        { metric: 'Quality', value: selectedVendor.recentPerformance?.qualityScore || 0, fullMark: 100 },
                        { metric: 'Fill Rate', value: selectedVendor.recentPerformance?.fillRate || 0, fullMark: 100 },
                        { metric: 'Cost Eff.', value: selectedVendor.recentPerformance?.costEfficiency || 0, fullMark: 100 },
                        { metric: 'Low Compl.', value: 100 - (selectedVendor.recentPerformance?.complaintRate || 0) * 20, fullMark: 100 },
                      ]}>
                        <PolarGrid stroke="#e2e8f0" />
                        <PolarAngleAxis dataKey="metric" tick={{ fill: '#64748b', fontSize: 10 }} />
                        <PolarRadiusAxis tick={{ fill: '#94a3b8', fontSize: 8 }} />
                        <Radar
                          name="Performance"
                          dataKey="value"
                          stroke="#10b981"
                          fill="#10b981"
                          fillOpacity={0.3}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Metric Breakdown */}
                  <div className="space-y-4">
                    <h4 className="text-slate-800 font-semibold text-sm">Metric Breakdown</h4>
                    {[
                      { label: "On-Time Delivery", value: selectedVendor.recentPerformance?.onTimeDelivery || 0, icon: Clock, gradient: "from-blue-500 to-indigo-600" },
                      { label: "Quality Score", value: selectedVendor.recentPerformance?.qualityScore || 0, icon: Star, gradient: "from-amber-500 to-orange-600" },
                      { label: "Fill Rate", value: selectedVendor.recentPerformance?.fillRate || 0, icon: Package, gradient: "from-emerald-500 to-teal-600" },
                      { label: "Cost Efficiency", value: selectedVendor.recentPerformance?.costEfficiency || 0, icon: DollarSign, gradient: "from-purple-500 to-pink-600" },
                    ].map((metric, i) => (
                      <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${metric.gradient} flex items-center justify-center`}>
                              <metric.icon className="w-3 h-3 text-white" />
                            </div>
                            <span className="text-slate-600 text-sm">{metric.label}</span>
                          </div>
                          <span className={`font-bold text-sm ${metric.value >= 90 ? 'text-emerald-600' : metric.value >= 70 ? 'text-amber-600' : 'text-rose-600'}`}>{metric.value.toFixed(1)}%</span>
                        </div>
                        <Progress 
                          value={metric.value} 
                          className={`h-2 ${metric.value >= 90 ? '[&>div]:bg-emerald-500' : metric.value >= 70 ? '[&>div]:bg-amber-500' : '[&>div]:bg-rose-500'}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* KPI Summary */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  {[
                    { label: "Complaint Rate", value: `${(selectedVendor.recentPerformance?.complaintRate || 0).toFixed(2)}%`, gradient: "from-rose-50 to-pink-50", border: "border-rose-200", text: "text-rose-600" },
                    { label: "Overall Score", value: selectedVendor.currentScore.toFixed(1), gradient: "from-emerald-50 to-teal-50", border: "border-emerald-200", text: getScoreColor(selectedVendor.currentScore) },
                    { label: "Rating", value: `★ ${selectedVendor.rating.toFixed(1)}`, gradient: "from-amber-50 to-orange-50", border: "border-amber-200", text: "text-amber-600" },
                    { label: "Trend", value: selectedVendor.trend >= 0 ? `+${selectedVendor.trend.toFixed(1)}` : selectedVendor.trend.toFixed(1), gradient: selectedVendor.trend >= 0 ? "from-emerald-50 to-teal-50" : "from-rose-50 to-pink-50", border: selectedVendor.trend >= 0 ? "border-emerald-200" : "border-rose-200", text: selectedVendor.trend >= 0 ? "text-emerald-600" : "text-rose-600" },
                  ].map((kpi, i) => (
                    <div key={i} className={`p-3 rounded-xl bg-gradient-to-br ${kpi.gradient} ${kpi.border} border text-center`}>
                      <p className="text-slate-500 text-xs mb-1">{kpi.label}</p>
                      <p className={`font-bold text-lg ${kpi.text}`}>{kpi.value}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </>
          ) : (
            <CardContent className="flex items-center justify-center h-[500px]">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-slate-400" />
                </div>
                <p className="text-slate-500">Select a vendor to view details</p>
              </div>
            </CardContent>
          )}
        </Card>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {[
          { label: "Total Vendors", value: vendors.length, icon: Users, gradient: "from-emerald-500 to-teal-600", lightGradient: "from-emerald-50 to-teal-50", border: "border-emerald-200" },
          { label: "Excellent (80+)", value: vendors.filter(v => v.currentScore >= 80).length, icon: Award, gradient: "from-amber-500 to-orange-600", lightGradient: "from-amber-50 to-orange-50", border: "border-amber-200" },
          { label: "Good (60-79)", value: vendors.filter(v => v.currentScore >= 60 && v.currentScore < 80).length, icon: CheckCircle, gradient: "from-blue-500 to-indigo-600", lightGradient: "from-blue-50 to-indigo-50", border: "border-blue-200" },
          { label: "Needs Attention", value: vendors.filter(v => v.currentScore < 60).length, icon: AlertTriangle, gradient: "from-rose-500 to-pink-600", lightGradient: "from-rose-50 to-pink-50", border: "border-rose-200" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4 }}
          >
            <Card className={`bg-gradient-to-br ${stat.lightGradient} ${stat.border} border-2 shadow-lg overflow-hidden`}>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-md`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">{stat.label}</p>
                    <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
