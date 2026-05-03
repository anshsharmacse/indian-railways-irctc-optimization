"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  MapPin, Train, TrendingUp, TrendingDown, Clock, DollarSign,
  ChefHat, Users, AlertTriangle, CheckCircle, Activity, Navigation
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

interface RouteData {
  id: string;
  name: string;
  code: string;
  origin: string;
  destination: string;
  distance: number;
  duration: number;
  trains: Array<{ number: string; name: string; type: string; capacity: number }>;
  stats: {
    totalRevenue: number;
    totalQuantity: number;
    wastageRate: number;
    complaintRate: number;
    avgOccupancy: number;
  };
}

// India Map SVG Path (simplified outline)
const IndiaMapSVG = () => (
  <svg viewBox="0 0 800 900" className="w-full h-full opacity-[0.08]" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#10b981" />
        <stop offset="50%" stopColor="#6366f1" />
        <stop offset="100%" stopColor="#f59e0b" />
      </linearGradient>
    </defs>
    <path
      fill="url(#mapGradient)"
      d="M400,50 L520,80 L580,120 L620,180 L650,250 L680,320 L700,400 L680,480 L650,550 L600,620 L550,680 L500,720 L450,750 L400,780 L350,760 L300,720 L250,680 L200,620 L160,550 L130,480 L110,400 L120,320 L140,250 L180,180 L220,120 L280,80 L340,50 L400,50 Z
      M200,620 L180,650 L160,700 L180,750 L220,780 L280,800 L340,820 L400,850 L460,820 L520,800 L580,780 L620,750 L640,700 L620,650 L600,620
      M350,720 L320,750 L300,790 L320,830 L360,860 L400,870 L440,860 L480,830 L500,790 L480,750 L450,720"
    />
  </svg>
);

const COLORS = ['#10b981', '#f59e0b', '#6366f1', '#ec4899', '#8b5cf6'];

export function RouteMap() {
  const [routes, setRoutes] = useState<RouteData[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<RouteData | null>(null);
  const [loading, setLoading] = useState(true);
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);

  useEffect(() => {
    fetchRoutes();
  }, []);

  const fetchRoutes = async () => {
    try {
      const res = await fetch('/api/routes');
      const json = await res.json();
      if (json.success) {
        setRoutes(json.data);
      }
    } catch (error) {
      console.error('Failed to fetch routes:', error);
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

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const routePerformanceData = routes.map(route => ({
    name: route.code,
    revenue: route.stats.totalRevenue / 10000,
    meals: route.stats.totalQuantity / 100,
    wastage: route.stats.wastageRate,
    occupancy: route.stats.avgOccupancy,
  }));

  // Cities with positions for the map
  const cities = [
    { name: "New Delhi", x: 400, y: 220, code: "NDLS", revenue: 4500000, meals: 45000, gradient: "from-emerald-500 to-teal-600", state: "Delhi" },
    { name: "Mumbai", x: 260, y: 500, code: "MMCT", revenue: 3200000, meals: 32000, gradient: "from-amber-500 to-orange-600", state: "Maharashtra" },
    { name: "Kolkata", x: 620, y: 380, code: "HWH", revenue: 2800000, meals: 28000, gradient: "from-blue-500 to-indigo-600", state: "West Bengal" },
    { name: "Chennai", x: 420, y: 680, code: "MAS", revenue: 2100000, meals: 21000, gradient: "from-purple-500 to-pink-600", state: "Tamil Nadu" },
    { name: "Bangalore", x: 340, y: 620, code: "SBC", revenue: 1800000, meals: 18000, gradient: "from-rose-500 to-red-600", state: "Karnataka" },
    { name: "Hyderabad", x: 380, y: 520, code: "SC", revenue: 1600000, meals: 16000, gradient: "from-teal-500 to-cyan-600", state: "Telangana" },
    { name: "Ahmedabad", x: 200, y: 360, code: "ADI", revenue: 1500000, meals: 15000, gradient: "from-indigo-500 to-violet-600", state: "Gujarat" },
    { name: "Jaipur", x: 340, y: 280, code: "JP", revenue: 1200000, meals: 12000, gradient: "from-pink-500 to-rose-600", state: "Rajasthan" },
    { name: "Lucknow", x: 460, y: 260, code: "LKO", revenue: 1000000, meals: 10000, gradient: "from-orange-500 to-amber-600", state: "Uttar Pradesh" },
    { name: "Patna", x: 540, y: 300, code: "PNBE", revenue: 900000, meals: 9000, gradient: "from-cyan-500 to-teal-600", state: "Bihar" },
  ];

  // Routes between cities
  const routeLines = [
    { from: "New Delhi", to: "Mumbai", color: "#10b981", revenue: 8500000 },
    { from: "New Delhi", to: "Kolkata", color: "#f59e0b", revenue: 7200000 },
    { from: "New Delhi", to: "Chennai", color: "#6366f1", revenue: 5800000 },
    { from: "Mumbai", to: "Bangalore", color: "#ec4899", revenue: 4200000 },
    { from: "Mumbai", to: "Ahmedabad", color: "#8b5cf6", revenue: 3600000 },
    { from: "Kolkata", to: "Chennai", color: "#14b8a6", revenue: 3200000 },
    { from: "Chennai", to: "Bangalore", color: "#f43f5e", revenue: 2800000 },
    { from: "Hyderabad", to: "Bangalore", color: "#0ea5e9", revenue: 2400000 },
    { from: "New Delhi", to: "Jaipur", color: "#a855f7", revenue: 2200000 },
    { from: "New Delhi", to: "Lucknow", color: "#eab308", revenue: 2000000 },
  ];

  const getCityPosition = (cityName: string) => {
    const city = cities.find(c => c.name === cityName);
    return city ? { x: city.x, y: city.y } : { x: 0, y: 0 };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-white border-slate-200 shadow-lg overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
          <CardTitle className="text-slate-800 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-emerald-500" />
            Route Performance Map
          </CardTitle>
          <CardDescription className="text-slate-500">
            Interactive route-wise analytics and train performance across India
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Interactive Map */}
      <Card className="bg-white border-slate-200 shadow-lg overflow-hidden">
        <CardContent className="p-0">
          <div className="relative min-h-[600px] bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 overflow-hidden">
            {/* Background India Map */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <IndiaMapSVG />
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full border border-slate-200 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-slate-600 text-xs font-medium">Live Tracking</span>
            </div>

            {/* Route Lines SVG */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 900" preserveAspectRatio="xMidYMid meet">
              <defs>
                {routeLines.map((line, i) => (
                  <linearGradient key={i} id={`gradient-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={line.color} stopOpacity="0.8" />
                    <stop offset="100%" stopColor={line.color} stopOpacity="0.3" />
                  </linearGradient>
                ))}
              </defs>
              
              {/* Route Lines */}
              {routeLines.map((line, i) => {
                const from = getCityPosition(line.from);
                const to = getCityPosition(line.to);
                return (
                  <motion.line
                    key={i}
                    x1={from.x} y1={from.y}
                    x2={to.x} y2={to.y}
                    stroke={line.color}
                    strokeWidth="3"
                    strokeDasharray="8 4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.6 }}
                    transition={{ duration: 1.5, delay: i * 0.1 }}
                  />
                );
              })}
            </svg>

            {/* City Nodes */}
            {cities.map((city, i) => (
              <motion.div
                key={city.code}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.1, type: "spring" }}
                className="absolute cursor-pointer group"
                style={{ 
                  left: `${(city.x / 800) * 100}%`, 
                  top: `${(city.y / 900) * 100}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                onMouseEnter={() => setHoveredCity(city.code)}
                onMouseLeave={() => setHoveredCity(null)}
              >
                {/* Pulse Effect */}
                <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${city.gradient} animate-ping opacity-20`} 
                  style={{ transform: 'scale(2)' }} 
                />
                
                {/* City Marker */}
                <motion.div
                  whileHover={{ scale: 1.3 }}
                  className={`relative w-6 h-6 rounded-full bg-gradient-to-br ${city.gradient} shadow-lg ring-2 ring-white flex items-center justify-center z-10`}
                >
                  <MapPin className="w-3 h-3 text-white" />
                </motion.div>

                {/* Tooltip */}
                <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 transition-all duration-200 ${
                  hoveredCity === city.code ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}>
                  <div className="bg-white px-4 py-3 rounded-xl border border-slate-200 shadow-xl whitespace-nowrap">
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${city.gradient}`} />
                      <span className="text-slate-800 font-semibold text-sm">{city.name}</span>
                      <span className="text-slate-400 text-xs">({city.code})</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <div>
                        <span className="text-slate-500">Revenue</span>
                        <p className="text-emerald-600 font-bold">{formatCurrency(city.revenue)}</p>
                      </div>
                      <div>
                        <span className="text-slate-500">Meals</span>
                        <p className="text-amber-600 font-bold">{city.meals.toLocaleString()}</p>
                      </div>
                    </div>
                    <p className="text-slate-400 text-xs mt-1">{city.state}</p>
                    {/* Arrow */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1">
                      <div className="w-2 h-2 bg-white border-r border-b border-slate-200 rotate-45 transform -translate-y-1/2" />
                    </div>
                  </div>
                </div>

                {/* City Name Label */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1">
                  <span className="text-slate-600 text-xs font-medium whitespace-nowrap">{city.name}</span>
                </div>
              </motion.div>
            ))}

            {/* Animated Trains on Routes */}
            <motion.div
              className="absolute"
              animate={{
                left: ["50%", "32.5%", "32.5%", "77.5%", "52.5%", "26.5%", "50%"],
                top: ["24.4%", "55.5%", "55.5%", "42.2%", "75.5%", "73.3%", "24.4%"],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{ transform: 'translate(-50%, -50%)' }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center shadow-lg ring-2 ring-white z-20"
              >
                <Train className="w-4 h-4 text-white" />
              </motion.div>
            </motion.div>

            {/* Legend */}
            <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl border border-slate-200 shadow-lg p-4">
              <h4 className="text-slate-800 font-semibold text-xs mb-3">Route Performance</h4>
              <div className="space-y-2">
                {[
                  { label: "High (> ₹50L)", color: "bg-emerald-500" },
                  { label: "Medium (₹20-50L)", color: "bg-amber-500" },
                  { label: "Low (< ₹20L)", color: "bg-blue-500" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${item.color}`} />
                    <span className="text-slate-600 text-xs">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Overlay */}
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl border border-slate-200 shadow-lg p-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-slate-500 text-xs">Total Routes</p>
                  <p className="text-slate-800 font-bold text-xl">{routes.length}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-xs">Total Revenue</p>
                  <p className="text-emerald-600 font-bold text-xl">{formatCurrency(routes.reduce((sum, r) => sum + r.stats.totalRevenue, 0))}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Route Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Route List */}
        <Card className="lg:col-span-1 bg-white border-slate-200 shadow-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
            <CardTitle className="text-slate-800 text-sm flex items-center gap-2">
              <Navigation className="w-4 h-4 text-emerald-500" />
              Routes
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <ScrollArea className="h-[400px]">
              <div className="space-y-2">
                {routes.map((route, i) => (
                  <motion.div
                    key={route.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ x: 4 }}
                    onClick={() => setSelectedRoute(route)}
                    className={`p-4 rounded-xl cursor-pointer transition-all ${
                      selectedRoute?.id === route.id
                        ? 'bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-300'
                        : 'bg-slate-50 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="text-slate-800 font-semibold text-sm">{route.name}</p>
                        <p className="text-slate-500 text-xs">{route.origin} → {route.destination}</p>
                      </div>
                      <Badge variant="outline" className="border-slate-200 text-slate-600 text-xs">
                        {route.code}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="text-emerald-600 font-semibold">{formatCurrency(route.stats.totalRevenue)}</span>
                      <span className="text-slate-500">{route.stats.totalQuantity.toLocaleString()} meals</span>
                    </div>
                    <div className="mt-2">
                      <Progress value={route.stats.avgOccupancy} className="h-1" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Route Details */}
        <Card className="lg:col-span-2 bg-white border-slate-200 shadow-lg overflow-hidden">
          {selectedRoute ? (
            <>
              <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-slate-800 flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                        <MapPin className="w-4 h-4 text-white" />
                      </div>
                      {selectedRoute.name}
                    </CardTitle>
                    <CardDescription className="text-slate-500 mt-1">
                      {selectedRoute.origin} → {selectedRoute.destination} • {selectedRoute.distance} km • {selectedRoute.duration}h journey
                    </CardDescription>
                  </div>
                  <Badge className="bg-emerald-100 text-emerald-700 border border-emerald-200">
                    Active
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {[
                    { label: "Revenue", value: formatCurrency(selectedRoute.stats.totalRevenue), icon: DollarSign, gradient: "from-emerald-500 to-teal-600", lightGradient: "from-emerald-50 to-teal-50", border: "border-emerald-200", textColor: "text-emerald-600" },
                    { label: "Meals Served", value: selectedRoute.stats.totalQuantity.toLocaleString(), icon: ChefHat, gradient: "from-amber-500 to-orange-600", lightGradient: "from-amber-50 to-orange-50", border: "border-amber-200", textColor: "text-amber-600" },
                    { label: "Wastage Rate", value: `${selectedRoute.stats.wastageRate.toFixed(1)}%`, icon: TrendingDown, gradient: "from-rose-500 to-pink-600", lightGradient: "from-rose-50 to-pink-50", border: "border-rose-200", textColor: "text-rose-600" },
                    { label: "Occupancy", value: `${selectedRoute.stats.avgOccupancy.toFixed(0)}%`, icon: Users, gradient: "from-blue-500 to-indigo-600", lightGradient: "from-blue-50 to-indigo-50", border: "border-blue-200", textColor: "text-blue-600" },
                  ].map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ y: -2 }}
                      className={`p-4 rounded-xl bg-gradient-to-br ${stat.lightGradient} ${stat.border} border shadow-sm`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-sm`}>
                          <stat.icon className="w-3.5 h-3.5 text-white" />
                        </div>
                        <span className="text-slate-500 text-xs">{stat.label}</span>
                      </div>
                      <p className={`${stat.textColor} font-bold text-xl`}>{stat.value}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Trains on Route */}
                <h4 className="text-slate-800 font-semibold mb-3 flex items-center gap-2">
                  <Train className="w-4 h-4 text-emerald-500" />
                  Trains on Route
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedRoute.trains.map((train, i) => (
                    <motion.div
                      key={train.number}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="p-4 rounded-xl bg-gradient-to-r from-slate-50 to-white border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md">
                            <Train className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <span className="text-slate-800 font-semibold">{train.name}</span>
                            <p className="text-slate-500 text-xs">#{train.number}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <Badge variant="outline" className="border-slate-200 text-slate-600">
                          {train.type}
                        </Badge>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-500">{train.capacity} seats</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </>
          ) : (
            <CardContent className="flex items-center justify-center h-[400px]">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-slate-400" />
                </div>
                <p className="text-slate-500 font-medium">Select a route to view details</p>
                <p className="text-slate-400 text-sm mt-1">Click on any route from the list</p>
              </div>
            </CardContent>
          )}
        </Card>
      </div>

      {/* Route Performance Chart */}
      <Card className="bg-white border-slate-200 shadow-lg overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
          <CardTitle className="text-slate-800 text-sm flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-500" />
            Route Performance Comparison
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={routePerformanceData} barGap={12}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#ffffff', 
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px -10px rgba(0, 0, 0, 0.15)'
                }}
              />
              <Bar dataKey="revenue" fill="#10b981" name="Revenue (Lakhs)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="meals" fill="#f59e0b" name="Meals (100s)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
