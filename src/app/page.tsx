"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Train, TrendingUp, TrendingDown, Package, Users, AlertTriangle, 
  BarChart3, Activity, MapPin, Clock, DollarSign,
  ChevronRight, Zap, Target, ChefHat, ArrowUpRight, ArrowDownRight, 
  Play, Pause, RefreshCw, TrainFront, Gauge, LineChart, Calendar, 
  Bell, Menu, X, Shield
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar
} from "recharts";
import { TrainAnimation } from "@/components/animations/train-animation";
import { ValueChainFlow } from "@/components/dashboard/value-chain-flow";
import { ConsultingFrameworks } from "@/components/dashboard/consulting-frameworks";
import { ForecastChart } from "@/components/dashboard/forecast-chart";
import { VendorScorecard } from "@/components/dashboard/vendor-scorecard";
import { ABTestPanel } from "@/components/dashboard/ab-test-panel";
import { RouteMap } from "@/components/dashboard/route-map";
import { AdminPanel } from "@/components/admin/admin-panel";

// Types
interface DashboardData {
  summary: {
    totalRevenue: number;
    totalMealsServed: number;
    avgFillRate: number;
    avgWastage: number;
    avgSLA: number;
    customerSatisfaction: number;
    costPerMeal: number;
  };
  kpiTrends: Array<{
    date: Date;
    fillRate: number;
    wastageRate: number;
    complaintRate: number;
    slaAdherence: number;
    revenue: number;
    mealsServed: number;
  }>;
  routes: Array<{
    id: string;
    name: string;
    code: string;
    origin: string;
    destination: string;
    revenue: number;
    mealsServed: number;
    trainCount: number;
  }>;
  vendorPerformance: Array<{
    vendorId: string;
    vendor: { name: string; rating: number };
    onTimeDelivery: number;
    qualityScore: number;
    fillRate: number;
  }>;
  abTests: Array<{
    id: string;
    name: string;
    status: string;
    route: string;
  }>;
  inventoryAlerts: Array<{
    id: string;
    status: string;
    station: { name: string };
    vendor: { name: string };
  }>;
  forecasts: Array<{
    date: string;
    totalDemand: number;
    routes: Record<string, number>;
  }>;
}

export default function IRCTCDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await fetch('/api/dashboard');
      const json = await res.json();
      if (json.success) {
        setDashboardData(json.data);
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('en-IN').format(value);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-slate-600 text-lg font-medium">Loading IRCTC Dashboard...</p>
        </div>
      </div>
    );
  }

  const { summary, kpiTrends, routes, inventoryAlerts, abTests } = dashboardData || { summary: {}, kpiTrends: [], routes: [], inventoryAlerts: [], abTests: [] };

  // Prepare chart data
  const revenueChartData = kpiTrends.map((kpi, i) => ({
    name: `Day ${i + 1}`,
    revenue: kpi.revenue / 100000,
    meals: kpi.mealsServed / 100,
  }));

  const performanceData = kpiTrends.map((kpi, i) => ({
    name: `Day ${i + 1}`,
    fillRate: kpi.fillRate,
    wastage: kpi.wastageRate,
    sla: kpi.slaAdherence,
  }));

  const routeRevenueData = routes.slice(0, 5).map(route => ({
    name: route.code,
    revenue: route.revenue / 10000,
    meals: route.mealsServed / 100,
  }));

  const navItems = [
    { id: 'overview', icon: BarChart3, label: 'Overview', section: 'Analytics' },
    { id: 'valuechain', icon: Activity, label: 'Value Chain', section: 'Analytics' },
    { id: 'forecast', icon: LineChart, label: 'Forecasting', section: 'Analytics' },
    { id: 'frameworks', icon: Target, label: 'Frameworks', section: 'Analytics' },
    { id: 'vendors', icon: Users, label: 'Vendors', section: 'Analytics' },
    { id: 'abtests', icon: Zap, label: 'A/B Tests', section: 'Analytics' },
    { id: 'routes', icon: MapPin, label: 'Routes', section: 'Analytics' },
    { id: 'admin', icon: Shield, label: 'Admin Panel', section: 'Administration' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30">
      {/* Main Layout */}
      <div className="flex">
        {/* Sidebar */}
        <motion.aside
          initial={false}
          animate={{ width: sidebarOpen ? 280 : 80 }}
          className="fixed left-0 top-0 h-screen bg-white border-r border-slate-200 shadow-sm z-50"
        >
          <div className="p-4">
            <div className="flex items-center gap-3 mb-8">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/30"
              >
                <Train className="w-6 h-6 text-white" />
              </motion.div>
              {sidebarOpen && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h1 className="text-xl font-bold text-slate-800">IRCTC</h1>
                  <p className="text-xs text-slate-500">Catering Analytics</p>
                </motion.div>
              )}
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="absolute right-2 top-4 text-slate-400 hover:text-slate-600 hover:bg-slate-100 h-8 w-8"
            >
              {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </Button>

            <nav className="space-y-1">
              {navItems.map((item) => (
                <motion.button
                  key={item.id}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                    activeTab === item.id
                      ? item.id === 'admin' 
                        ? 'bg-gradient-to-r from-amber-50 to-orange-50 text-amber-700 border border-amber-200 shadow-sm'
                        : 'bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-700 border border-emerald-200 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <item.icon className={`w-5 h-5 flex-shrink-0 ${activeTab === item.id ? (item.id === 'admin' ? 'text-amber-600' : 'text-emerald-600') : ''}`} />
                  {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
                </motion.button>
              ))}
            </nav>
          </div>
        </motion.aside>

        {/* Main Content */}
        <main className={`flex-1 ${sidebarOpen ? 'ml-[280px]' : 'ml-[80px]'} transition-all duration-300 min-h-screen flex flex-col`}>
          {/* Header */}
          <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-200 px-6 py-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-800 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text">
                  Process Optimization & Sales Forecasting
                </h2>
                <p className="text-slate-500 text-sm mt-0.5">IRCTC Catering Service Analytics Dashboard</p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm">
                  <Bell className="w-4 h-4 mr-2" />
                  Alerts
                  {inventoryAlerts.length > 0 && (
                    <Badge variant="destructive" className="ml-2 px-1.5 text-xs">{inventoryAlerts.length}</Badge>
                  )}
                </Button>
                <Button size="sm" onClick={fetchDashboardData} className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-md shadow-emerald-500/20">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </div>
          </header>

          {/* Train Animation Banner */}
          <TrainAnimation />

          {/* Content */}
          <div className="flex-1 p-6 space-y-6">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  {/* KPI Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                    {[
                      { 
                        title: 'Total Revenue', 
                        value: formatCurrency(summary.totalRevenue || 0), 
                        change: '+12.5%', 
                        trend: 'up',
                        icon: DollarSign,
                        gradient: 'from-emerald-500 to-teal-600',
                        bgGradient: 'from-emerald-50 to-teal-50',
                        shadowColor: 'shadow-emerald-500/20'
                      },
                      { 
                        title: 'Meals Served', 
                        value: formatNumber(summary.totalMealsServed || 0), 
                        change: '+8.2%', 
                        trend: 'up',
                        icon: ChefHat,
                        gradient: 'from-amber-500 to-orange-600',
                        bgGradient: 'from-amber-50 to-orange-50',
                        shadowColor: 'shadow-amber-500/20'
                      },
                      { 
                        title: 'Fill Rate', 
                        value: `${(summary.avgFillRate || 0).toFixed(1)}%`, 
                        change: '+2.1%', 
                        trend: 'up',
                        icon: Package,
                        gradient: 'from-blue-500 to-indigo-600',
                        bgGradient: 'from-blue-50 to-indigo-50',
                        shadowColor: 'shadow-blue-500/20'
                      },
                      { 
                        title: 'Wastage Rate', 
                        value: `${(summary.avgWastage || 0).toFixed(1)}%`, 
                        change: '-1.3%', 
                        trend: 'down',
                        icon: TrendingDown,
                        gradient: 'from-rose-500 to-pink-600',
                        bgGradient: 'from-rose-50 to-pink-50',
                        shadowColor: 'shadow-rose-500/20'
                      },
                    ].map((kpi, i) => (
                      <motion.div
                        key={kpi.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ y: -4, transition: { duration: 0.2 } }}
                      >
                        <Card className={`bg-gradient-to-br ${kpi.bgGradient} border-slate-200/50 shadow-lg ${kpi.shadowColor} overflow-hidden`}>
                          <CardContent className="p-5">
                            <div className="flex items-start justify-between">
                              <div className="space-y-2">
                                <p className="text-slate-500 text-sm font-medium">{kpi.title}</p>
                                <p className="text-2xl font-bold text-slate-800">{kpi.value}</p>
                                <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${
                                  kpi.trend === 'up' 
                                    ? 'bg-emerald-100 text-emerald-700' 
                                    : 'bg-rose-100 text-rose-700'
                                }`}>
                                  {kpi.trend === 'up' ? (
                                    <ArrowUpRight className="w-3 h-3" />
                                  ) : (
                                    <ArrowDownRight className="w-3 h-3" />
                                  )}
                                  {kpi.change}
                                </div>
                              </div>
                              <motion.div
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${kpi.gradient} flex items-center justify-center shadow-lg`}
                              >
                                <kpi.icon className="w-6 h-6 text-white" />
                              </motion.div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>

                  {/* Charts Row */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Revenue Trend */}
                    <Card className="bg-white border-slate-200 shadow-lg overflow-hidden">
                      <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
                        <CardTitle className="text-slate-800 flex items-center gap-2">
                          <TrendingUp className="w-5 h-5 text-emerald-500" />
                          Revenue & Meals Trend
                        </CardTitle>
                        <CardDescription className="text-slate-500">Last 7 days performance</CardDescription>
                      </CardHeader>
                      <CardContent className="p-6">
                        <ResponsiveContainer width="100%" height={280}>
                          <AreaChart data={revenueChartData}>
                            <defs>
                              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                              </linearGradient>
                              <linearGradient id="colorMeals" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                            <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} />
                            <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
                            <Tooltip 
                              contentStyle={{ 
                                backgroundColor: '#ffffff', 
                                border: 'none',
                                borderRadius: '12px',
                                boxShadow: '0 10px 40px -10px rgba(0, 0, 0, 0.15)'
                              }}
                              labelStyle={{ color: '#475569', fontWeight: 600 }}
                            />
                            <Area type="monotone" dataKey="revenue" stroke="#10b981" fillOpacity={1} fill="url(#colorRevenue)" name="Revenue (Lakhs)" strokeWidth={2} />
                            <Area type="monotone" dataKey="meals" stroke="#f59e0b" fillOpacity={1} fill="url(#colorMeals)" name="Meals (100s)" strokeWidth={2} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>

                    {/* Performance Metrics */}
                    <Card className="bg-white border-slate-200 shadow-lg overflow-hidden">
                      <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
                        <CardTitle className="text-slate-800 flex items-center gap-2">
                          <Gauge className="w-5 h-5 text-blue-500" />
                          Performance Metrics
                        </CardTitle>
                        <CardDescription className="text-slate-500">Fill Rate, Wastage & SLA Adherence</CardDescription>
                      </CardHeader>
                      <CardContent className="p-6">
                        <ResponsiveContainer width="100%" height={280}>
                          <BarChart data={performanceData} barGap={8}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                            <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} />
                            <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} domain={[0, 100]} />
                            <Tooltip 
                              contentStyle={{ 
                                backgroundColor: '#ffffff', 
                                border: 'none',
                                borderRadius: '12px',
                                boxShadow: '0 10px 40px -10px rgba(0, 0, 0, 0.15)'
                              }}
                            />
                            <Bar dataKey="fillRate" fill="#10b981" radius={[6, 6, 0, 0]} name="Fill Rate %" />
                            <Bar dataKey="sla" fill="#6366f1" radius={[6, 6, 0, 0]} name="SLA %" />
                            <Bar dataKey="wastage" fill="#f43f5e" radius={[6, 6, 0, 0]} name="Wastage %" />
                          </BarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Route Performance & Alerts */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Route Revenue */}
                    <Card className="lg:col-span-2 bg-white border-slate-200 shadow-lg overflow-hidden">
                      <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
                        <CardTitle className="text-slate-800 flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-pink-500" />
                          Route-wise Performance
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-6">
                        <ResponsiveContainer width="100%" height={220}>
                          <RechartsLineChart data={routeRevenueData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                            <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} />
                            <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
                            <Tooltip 
                              contentStyle={{ 
                                backgroundColor: '#ffffff', 
                                border: 'none',
                                borderRadius: '12px',
                                boxShadow: '0 10px 40px -10px rgba(0, 0, 0, 0.15)'
                              }}
                            />
                            <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 5, strokeWidth: 2, stroke: '#fff' }} name="Revenue (Lakhs)" />
                            <Line type="monotone" dataKey="meals" stroke="#f59e0b" strokeWidth={3} dot={{ fill: '#f59e0b', r: 5, strokeWidth: 2, stroke: '#fff' }} name="Meals (100s)" />
                          </RechartsLineChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>

                    {/* Alerts */}
                    <Card className="bg-white border-slate-200 shadow-lg overflow-hidden">
                      <CardHeader className="bg-gradient-to-r from-amber-50 to-white border-b border-slate-100">
                        <CardTitle className="text-slate-800 flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5 text-amber-500" />
                          Inventory Alerts
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-4">
                        <ScrollArea className="h-[200px]">
                          <div className="space-y-3">
                            {inventoryAlerts.length > 0 ? inventoryAlerts.map((alert, i) => (
                              <motion.div
                                key={alert.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-slate-50 to-slate-100/50 border border-slate-200"
                              >
                                <div className={`w-3 h-3 rounded-full ${alert.status === 'Critical' ? 'bg-red-500 animate-pulse' : 'bg-amber-500'}`} />
                                <div className="flex-1 min-w-0">
                                  <p className="text-slate-800 text-sm font-medium truncate">{alert.station?.name}</p>
                                  <p className="text-slate-500 text-xs truncate">{alert.vendor?.name}</p>
                                </div>
                                <Badge 
                                  variant={alert.status === 'Critical' ? 'destructive' : 'secondary'} 
                                  className={`text-xs ${alert.status === 'Critical' ? 'bg-red-100 text-red-700 hover:bg-red-100' : 'bg-amber-100 text-amber-700 hover:bg-amber-100'}`}
                                >
                                  {alert.status}
                                </Badge>
                              </motion.div>
                            )) : (
                              <div className="text-center py-8">
                                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-3">
                                  <Package className="w-6 h-6 text-emerald-600" />
                                </div>
                                <p className="text-slate-500 font-medium">All inventory normal</p>
                              </div>
                            )}
                          </div>
                        </ScrollArea>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              )}

              {activeTab === 'valuechain' && (
                <motion.div
                  key="valuechain"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <ValueChainFlow />
                </motion.div>
              )}

              {activeTab === 'forecast' && (
                <motion.div
                  key="forecast"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <ForecastChart />
                </motion.div>
              )}

              {activeTab === 'frameworks' && (
                <motion.div
                  key="frameworks"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <ConsultingFrameworks />
                </motion.div>
              )}

              {activeTab === 'vendors' && (
                <motion.div
                  key="vendors"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <VendorScorecard />
                </motion.div>
              )}

              {activeTab === 'abtests' && (
                <motion.div
                  key="abtests"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <ABTestPanel />
                </motion.div>
              )}

              {activeTab === 'routes' && (
                <motion.div
                  key="routes"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <RouteMap />
                </motion.div>
              )}

              {activeTab === 'admin' && (
                <motion.div
                  key="admin"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <AdminPanel />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <footer className="mt-auto border-t border-slate-200 bg-gradient-to-r from-slate-50 to-white px-6 py-4">
            <div className="flex items-center justify-between text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-emerald-500 flex items-center justify-center">
                  <Train className="w-3 h-3 text-white" />
                </div>
                <span className="font-medium">IRCTC Catering Process Optimization Dashboard</span>
              </div>
              <div className="flex items-center gap-4">
                <span>© 2024 Indian Railways Catering Corporation</span>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
