"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Truck, ChefHat, Package, MapPin, Users, MessageSquare,
  ArrowRight, Clock, CheckCircle, AlertTriangle, Zap, TrendingUp,
  Info
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

interface ProcessStep {
  id: string;
  name: string;
  stage: string;
  description: string;
  avgTime: number;
  efficiency: number;
  bottlenecks: string[];
  improvements: string[];
  order: number;
}

const stageIcons = {
  "Vendor Sourcing": Truck,
  "Kitchen Prep": ChefHat,
  "Packaging": Package,
  "Station Handover": MapPin,
  "Onboard Delivery": Users,
  "Feedback Loop": MessageSquare,
};

const stageColors = {
  "Vendor Sourcing": { bg: "from-blue-500 to-blue-600", light: "from-blue-50 to-blue-100", border: "border-blue-200", text: "text-blue-700" },
  "Kitchen Prep": { bg: "from-amber-500 to-orange-600", light: "from-amber-50 to-orange-100", border: "border-amber-200", text: "text-amber-700" },
  "Packaging": { bg: "from-emerald-500 to-teal-600", light: "from-emerald-50 to-teal-100", border: "border-emerald-200", text: "text-emerald-700" },
  "Station Handover": { bg: "from-purple-500 to-violet-600", light: "from-purple-50 to-violet-100", border: "border-purple-200", "text": "text-purple-700" },
  "Onboard Delivery": { bg: "from-rose-500 to-pink-600", light: "from-rose-50 to-pink-100", border: "border-rose-200", text: "text-rose-700" },
  "Feedback Loop": { bg: "from-indigo-500 to-cyan-600", light: "from-indigo-50 to-cyan-100", border: "border-indigo-200", text: "text-indigo-700" },
};

export function ValueChainFlow() {
  const [steps, setSteps] = useState<ProcessStep[]>([]);
  const [selectedStep, setSelectedStep] = useState<ProcessStep | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProcessChain();
  }, []);

  const fetchProcessChain = async () => {
    try {
      const res = await fetch('/api/process-chain');
      const json = await res.json();
      if (json.success) {
        setSteps(json.data.steps);
      }
    } catch (error) {
      console.error('Failed to fetch process chain:', error);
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-white border-slate-200 shadow-lg overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
          <CardTitle className="text-slate-800 flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-500" />
            Catering Service Value Chain
          </CardTitle>
          <CardDescription className="text-slate-500">
            End-to-end process flow from vendor sourcing to customer feedback
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Value Chain Flow */}
      <div className="relative">
        <div className="flex items-start gap-4 overflow-x-auto pb-4 px-2">
          {steps.map((step, index) => {
            const Icon = stageIcons[step.stage as keyof typeof stageIcons] || Package;
            const colorClass = stageColors[step.stage as keyof typeof stageColors] || stageColors["Packaging"];
            
            return (
              <div key={step.id} className="flex items-start flex-shrink-0">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  onClick={() => setSelectedStep(selectedStep?.id === step.id ? null : step)}
                  className={`relative cursor-pointer transition-all ${
                    selectedStep?.id === step.id ? 'ring-2 ring-emerald-400 ring-offset-2' : ''
                  }`}
                >
                  <Card className={`bg-gradient-to-br ${colorClass.light} ${colorClass.border} border-2 w-52 overflow-hidden shadow-lg`}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colorClass.bg} flex items-center justify-center shadow-md`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <Badge className="bg-white/80 text-slate-600 border border-slate-200 text-xs font-bold">
                          #{step.order}
                        </Badge>
                      </div>
                      <h3 className={`font-bold text-sm mb-1 ${colorClass.text}`}>{step.stage}</h3>
                      <p className="text-slate-600 text-xs line-clamp-2 mb-3">{step.name}</p>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1 text-slate-500 text-xs">
                          <Clock className="w-3 h-3" />
                          {step.avgTime}m
                        </div>
                        <div className="flex items-center gap-1">
                          <span className={`font-bold text-sm ${step.efficiency >= 85 ? 'text-emerald-600' : 'text-amber-600'}`}>{step.efficiency}%</span>
                          {step.efficiency >= 85 ? (
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                          )}
                        </div>
                      </div>
                      <Progress 
                        value={step.efficiency} 
                        className={`h-2 ${step.efficiency >= 85 ? '[&>div]:bg-emerald-500' : '[&>div]:bg-amber-500'}`}
                      />
                    </CardContent>
                  </Card>
                </motion.div>
                
                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.05 }}
                    className="flex items-center h-full py-8"
                  >
                    <div className="flex items-center justify-center w-8">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 flex items-center justify-center shadow-md">
                        <ArrowRight className="w-3 h-3 text-white" />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Step Details */}
      <AnimatePresence>
        {selectedStep && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Card className="bg-white border-slate-200 shadow-lg overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-slate-800 flex items-center gap-2">
                    <Info className="w-5 h-5 text-emerald-500" />
                    {selectedStep.stage} - Details
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedStep(null)}
                    className="text-slate-500 hover:text-slate-700 hover:bg-slate-100"
                  >
                    Close
                  </Button>
                </div>
                <CardDescription className="text-slate-500">
                  {selectedStep.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Metrics */}
                  <div className="space-y-4">
                    <h4 className="text-slate-800 font-semibold flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-emerald-500" />
                      Performance Metrics
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-slate-600 text-sm">Efficiency</span>
                          <span className="text-emerald-700 font-bold text-lg">{selectedStep.efficiency}%</span>
                        </div>
                        <Progress value={selectedStep.efficiency} className="h-2 [&>div]:bg-emerald-500" />
                      </div>
                      <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-600 text-sm">Avg. Processing Time</span>
                          <span className="text-blue-700 font-bold text-lg">{selectedStep.avgTime} min</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottlenecks */}
                  <div className="space-y-4">
                    <h4 className="text-slate-800 font-semibold flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-500" />
                      Identified Bottlenecks
                    </h4>
                    <div className="space-y-2">
                      {selectedStep.bottlenecks.map((bottleneck, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-start gap-3 p-3 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200"
                        >
                          <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-700 text-sm">{bottleneck}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Improvements */}
                  <div className="space-y-4">
                    <h4 className="text-slate-800 font-semibold flex items-center gap-2">
                      <Zap className="w-4 h-4 text-emerald-500" />
                      Recommended Improvements
                    </h4>
                    <div className="space-y-2">
                      {selectedStep.improvements.map((improvement, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-start gap-3 p-3 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200"
                        >
                          <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-700 text-sm">{improvement}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          { label: "Overall Chain Efficiency", value: `${(steps.reduce((sum, s) => sum + s.efficiency, 0) / steps.length).toFixed(1)}%`, icon: TrendingUp, gradient: "from-emerald-500 to-teal-600", bgGradient: "from-emerald-50 to-teal-50", border: "border-emerald-200" },
          { label: "Total Process Time", value: `${Math.floor(steps.reduce((sum, s) => sum + s.avgTime, 0) / 60)}h ${steps.reduce((sum, s) => sum + s.avgTime, 0) % 60}m`, icon: Clock, gradient: "from-blue-500 to-indigo-600", bgGradient: "from-blue-50 to-indigo-50", border: "border-blue-200" },
          { label: "Active Bottlenecks", value: steps.filter(s => s.efficiency < 85).length.toString(), icon: AlertTriangle, gradient: "from-amber-500 to-orange-600", bgGradient: "from-amber-50 to-orange-50", border: "border-amber-200" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4 }}
          >
            <Card className={`bg-gradient-to-br ${stat.bgGradient} ${stat.border} border-2 shadow-lg overflow-hidden`}>
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-md`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-600 text-sm">{stat.label}</p>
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
