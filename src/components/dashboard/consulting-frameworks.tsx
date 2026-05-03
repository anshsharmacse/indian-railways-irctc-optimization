"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Target, TrendingUp, TrendingDown, Minus,
  Shield, Users, Building2, Globe, DollarSign, Scale,
  Zap, AlertTriangle, CheckCircle, XCircle, Star
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

// SWOT Analysis Data
const swotData = {
  strengths: [
    { title: "Extensive Network", desc: "Pan-India coverage with 7,000+ stations", impact: "high" },
    { title: "Established Brand", desc: "Strong IRCTC brand recognition", impact: "high" },
    { title: "Scale Advantages", desc: "1.5M+ meals served daily", impact: "medium" },
    { title: "Vertical Integration", desc: "End-to-end catering control", impact: "medium" },
  ],
  weaknesses: [
    { title: "Quality Variability", desc: "Inconsistent meal quality across routes", impact: "high" },
    { title: "Legacy Systems", desc: "Outdated technology infrastructure", impact: "high" },
    { title: "Staff Training Gaps", desc: "Limited service training programs", impact: "medium" },
    { title: "Cold Chain Gaps", desc: "Incomplete temperature control", impact: "medium" },
  ],
  opportunities: [
    { title: "Digital Ordering", desc: "Mobile app pre-ordering expansion", impact: "high" },
    { title: "Premium Segment", desc: "Growing demand for quality meals", impact: "high" },
    { title: "Data Analytics", desc: "Demand forecasting optimization", impact: "medium" },
    { title: "Sustainability", desc: "Eco-friendly packaging trend", impact: "medium" },
  ],
  threats: [
    { title: "Private Competition", desc: "Food delivery apps at stations", impact: "high" },
    { title: "Regulatory Changes", desc: "FSSAI compliance requirements", impact: "high" },
    { title: "Cost Pressures", desc: "Rising food and labor costs", impact: "medium" },
    { title: "Customer Expectations", desc: "Rising quality expectations", impact: "medium" },
  ],
};

// PESTEL Analysis Data
const pestelData = {
  political: {
    icon: Building2,
    gradient: "from-blue-500 to-blue-600",
    lightGradient: "from-blue-50 to-blue-100",
    border: "border-blue-200",
    factors: [
      { factor: "Railway Ministry Policies", impact: "positive", desc: "Pro-catering development policies" },
      { factor: "Make in India Initiative", impact: "positive", desc: "Local sourcing incentives" },
      { factor: "Labor Regulations", impact: "neutral", desc: "Minimum wage compliance required" },
    ],
  },
  economic: {
    icon: DollarSign,
    gradient: "from-emerald-500 to-emerald-600",
    lightGradient: "from-emerald-50 to-emerald-100",
    border: "border-emerald-200",
    factors: [
      { factor: "GDP Growth", impact: "positive", desc: "Rising disposable incomes" },
      { factor: "Food Inflation", impact: "negative", desc: "Rising input costs" },
      { factor: "Tourism Growth", impact: "positive", desc: "Increased passenger volumes" },
    ],
  },
  social: {
    icon: Users,
    gradient: "from-pink-500 to-pink-600",
    lightGradient: "from-pink-50 to-pink-100",
    border: "border-pink-200",
    factors: [
      { factor: "Health Consciousness", impact: "positive", desc: "Demand for healthy options" },
      { factor: "Dietary Diversity", impact: "neutral", desc: "Regional cuisine preferences" },
      { factor: "Digital Adoption", impact: "positive", desc: "Mobile ordering acceptance" },
    ],
  },
  technological: {
    icon: Zap,
    gradient: "from-amber-500 to-orange-600",
    lightGradient: "from-amber-50 to-orange-100",
    border: "border-amber-200",
    factors: [
      { factor: "IoT Cold Chain", impact: "positive", desc: "Real-time temperature monitoring" },
      { factor: "AI Forecasting", impact: "positive", desc: "Demand prediction accuracy" },
      { factor: "Legacy Systems", impact: "negative", desc: "Integration challenges" },
    ],
  },
  environmental: {
    icon: Globe,
    gradient: "from-teal-500 to-cyan-600",
    lightGradient: "from-teal-50 to-cyan-100",
    border: "border-teal-200",
    factors: [
      { factor: "Sustainability Push", impact: "positive", desc: "Eco-friendly packaging demand" },
      { factor: "Waste Regulations", impact: "neutral", desc: "Stricter disposal rules" },
      { factor: "Climate Impact", impact: "negative", desc: "Supply chain disruptions" },
    ],
  },
  legal: {
    icon: Scale,
    gradient: "from-purple-500 to-violet-600",
    lightGradient: "from-purple-50 to-violet-100",
    border: "border-purple-200",
    factors: [
      { factor: "FSSAI Standards", impact: "neutral", desc: "Food safety compliance" },
      { factor: "Consumer Protection", impact: "positive", desc: "Quality accountability" },
      { factor: "Vendor Contracts", impact: "neutral", desc: "Contract renewal cycles" },
    ],
  },
};

// BCG Matrix Data
const bcgData = [
  { name: "Rajdhani Premium", revenue: 45, growth: 15, share: 28, category: "star", desc: "High growth, high market share" },
  { name: "Shatabdi Express", revenue: 38, growth: 18, share: 24, category: "star", desc: "Premium catering growth" },
  { name: "Standard Thali", revenue: 65, growth: 5, share: 35, category: "cash-cow", desc: "Stable revenue generator" },
  { name: "Tea & Snacks", revenue: 42, growth: 3, share: 22, category: "cash-cow", desc: "Consistent demand" },
  { name: "Continental Menu", revenue: 12, growth: 22, share: 8, category: "question", desc: "New market testing" },
  { name: "Health Meals", revenue: 8, growth: 25, share: 6, category: "question", desc: "Emerging opportunity" },
  { name: "Legacy Items", revenue: 15, growth: -5, share: 12, category: "dog", desc: "Declining demand" },
];

const bcgColors = {
  "star": { gradient: "from-amber-400 to-yellow-500", light: "from-amber-50 to-yellow-100", border: "border-amber-300", text: "text-amber-700" },
  "cash-cow": { gradient: "from-emerald-400 to-green-500", light: "from-emerald-50 to-green-100", border: "border-emerald-300", text: "text-emerald-700" },
  "question": { gradient: "from-blue-400 to-cyan-500", light: "from-blue-50 to-cyan-100", border: "border-blue-300", text: "text-blue-700" },
  "dog": { gradient: "from-slate-400 to-gray-500", light: "from-slate-50 to-gray-100", border: "border-slate-300", text: "text-slate-700" },
};

export function ConsultingFrameworks() {
  const [activeFramework, setActiveFramework] = useState("swot");

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-white border-slate-200 shadow-lg overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
          <CardTitle className="text-slate-800 flex items-center gap-2">
            <Target className="w-5 h-5 text-emerald-500" />
            Strategic Consulting Frameworks
          </CardTitle>
          <CardDescription className="text-slate-500">
            Comprehensive analysis using industry-standard frameworks
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs value={activeFramework} onValueChange={setActiveFramework} className="space-y-4">
        <TabsList className="bg-white border border-slate-200 shadow-sm p-1">
          <TabsTrigger value="swot" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-50 data-[state=active]:to-teal-50 data-[state=active]:text-emerald-700 data-[state=active]:border data-[state=active]:border-emerald-200">
            SWOT Analysis
          </TabsTrigger>
          <TabsTrigger value="pestel" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-50 data-[state=active]:to-indigo-50 data-[state=active]:text-blue-700 data-[state=active]:border data-[state=active]:border-blue-200">
            PESTEL Framework
          </TabsTrigger>
          <TabsTrigger value="bcg" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-50 data-[state=active]:to-orange-50 data-[state=active]:text-amber-700 data-[state=active]:border data-[state=active]:border-amber-200">
            BCG Matrix
          </TabsTrigger>
        </TabsList>

        {/* SWOT Analysis */}
        <TabsContent value="swot">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {Object.entries(swotData).map(([key, items], idx) => {
              const configs = {
                strengths: { gradient: "from-emerald-500 to-teal-600", lightGradient: "from-emerald-50 to-teal-50", border: "border-emerald-200", icon: CheckCircle, iconColor: "text-emerald-500", titleColor: "text-emerald-700" },
                weaknesses: { gradient: "from-rose-500 to-pink-600", lightGradient: "from-rose-50 to-pink-50", border: "border-rose-200", icon: XCircle, iconColor: "text-rose-500", titleColor: "text-rose-700" },
                opportunities: { gradient: "from-blue-500 to-indigo-600", lightGradient: "from-blue-50 to-indigo-50", border: "border-blue-200", icon: TrendingUp, iconColor: "text-blue-500", titleColor: "text-blue-700" },
                threats: { gradient: "from-amber-500 to-orange-600", lightGradient: "from-amber-50 to-orange-50", border: "border-amber-200", icon: AlertTriangle, iconColor: "text-amber-500", titleColor: "text-amber-700" },
              };
              const config = configs[key as keyof typeof configs];
              
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className={`bg-gradient-to-br ${config.lightGradient} ${config.border} border-2 shadow-lg h-full overflow-hidden`}>
                    <CardHeader className="pb-3">
                      <CardTitle className={`${config.titleColor} capitalize flex items-center gap-2 text-lg`}>
                        <config.icon className={`w-5 h-5 ${config.iconColor}`} />
                        {key}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {items.map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="p-3 rounded-xl bg-white/70 border border-slate-200/50 shadow-sm"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="text-slate-800 font-semibold text-sm">{item.title}</h4>
                            <Badge 
                              className={`text-xs ${
                                item.impact === "high" 
                                  ? "bg-emerald-100 text-emerald-700 border border-emerald-200" 
                                  : "bg-slate-100 text-slate-600 border border-slate-200"
                              }`}
                            >
                              {item.impact}
                            </Badge>
                          </div>
                          <p className="text-slate-500 text-xs">{item.desc}</p>
                        </motion.div>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </TabsContent>

        {/* PESTEL Framework */}
        <TabsContent value="pestel">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Object.entries(pestelData).map(([key, data], idx) => {
              const Icon = data.icon;
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className={`bg-gradient-to-br ${data.lightGradient} ${data.border} border-2 shadow-lg h-full overflow-hidden`}>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-slate-800 capitalize flex items-center gap-2">
                        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${data.gradient} flex items-center justify-center shadow-md`}>
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                        {key}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {data.factors.map((factor, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-3 p-3 rounded-xl bg-white/70 border border-slate-200/50"
                        >
                          <div className={`mt-0.5 p-1 rounded-full ${
                            factor.impact === "positive" 
                              ? "bg-emerald-100" 
                              : factor.impact === "negative" 
                                ? "bg-rose-100" 
                                : "bg-slate-100"
                          }`}>
                            {factor.impact === "positive" ? (
                              <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                            ) : factor.impact === "negative" ? (
                              <TrendingDown className="w-3.5 h-3.5 text-rose-600" />
                            ) : (
                              <Minus className="w-3.5 h-3.5 text-slate-500" />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="text-slate-800 text-sm font-medium">{factor.factor}</p>
                            <p className="text-slate-500 text-xs">{factor.desc}</p>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </TabsContent>

        {/* BCG Matrix */}
        <TabsContent value="bcg">
          <Card className="bg-white border-slate-200 shadow-lg overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
              <CardTitle className="text-slate-800 flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500" />
                Product Portfolio Matrix
              </CardTitle>
              <CardDescription className="text-slate-500">
                Strategic positioning based on market growth and relative market share
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Matrix Visualization */}
                <div className="relative bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-8 aspect-square border border-slate-200 shadow-inner">
                  {/* Quadrant Labels */}
                  <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-amber-100 border border-amber-200 text-xs font-bold text-amber-700 shadow-sm">STARS</div>
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-blue-100 border border-blue-200 text-xs font-bold text-blue-700 shadow-sm">QUESTION MARKS</div>
                  <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-lg bg-emerald-100 border border-emerald-200 text-xs font-bold text-emerald-700 shadow-sm">CASH COWS</div>
                  <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-slate-200 border border-slate-300 text-xs font-bold text-slate-600 shadow-sm">DOGS</div>
                  
                  {/* Axes */}
                  <div className="absolute left-1/2 top-8 bottom-8 w-px bg-gradient-to-b from-slate-300 to-slate-400" />
                  <div className="absolute top-1/2 left-8 right-8 h-px bg-gradient-to-r from-slate-300 to-slate-400" />
                  
                  {/* Axis Labels */}
                  <div className="absolute -left-1 top-1/2 -translate-y-1/2 -rotate-90 text-xs text-slate-500 font-medium whitespace-nowrap">
                    Market Growth Rate →
                  </div>
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-xs text-slate-500 font-medium whitespace-nowrap">
                    Relative Market Share →
                  </div>
                  
                  {/* Bubbles */}
                  {bcgData.map((item, i) => {
                    const color = bcgColors[item.category as keyof typeof bcgColors];
                    const x = (100 - item.share) / 100 * 80 + 10;
                    const y = 90 - (item.growth / 25 * 80);
                    const size = Math.max(40, item.revenue * 1.2);
                    
                    return (
                      <motion.div
                        key={item.name}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ scale: 1.1 }}
                        className={`absolute rounded-full bg-gradient-to-br ${color.gradient} border-2 ${color.border} flex items-center justify-center shadow-lg cursor-pointer`}
                        style={{
                          left: `${x}%`,
                          top: `${y}%`,
                          width: `${size}px`,
                          height: `${size}px`,
                          transform: "translate(-50%, -50%)",
                        }}
                      >
                        <span className="text-white text-xs font-bold text-center px-1 leading-tight drop-shadow-sm">
                          {item.name.split(" ")[0]}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
                
                {/* Legend & Details */}
                <div className="space-y-5">
                  <h4 className="text-slate-800 font-semibold text-lg">Product Categories</h4>
                  
                  {["star", "cash-cow", "question", "dog"].map((category, idx) => {
                    const color = bcgColors[category as keyof typeof bcgColors];
                    const items = bcgData.filter(d => d.category === category);
                    const titles = {
                      "star": "Stars - Invest & Grow",
                      "cash-cow": "Cash Cows - Harvest",
                      "question": "Question Marks - Evaluate",
                      "dog": "Dogs - Divest/Reposition",
                    };
                    
                    return (
                      <motion.div
                        key={category}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="space-y-2"
                      >
                        <div className="flex items-center gap-2">
                          <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${color.gradient} shadow-sm`} />
                          <span className={`font-semibold text-sm ${color.text}`}>{titles[category as keyof typeof titles]}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 ml-6">
                          {items.map(item => (
                            <div key={item.name} className={`p-2.5 rounded-xl bg-gradient-to-br ${color.light} border ${color.border}`}>
                              <p className="text-slate-800 text-sm font-medium">{item.name}</p>
                              <p className="text-slate-500 text-xs">{item.desc}</p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
