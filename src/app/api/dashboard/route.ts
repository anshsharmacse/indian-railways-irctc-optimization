import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    // Get today's date
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Get latest KPIs
    const latestKPIs = await db.kPI.findFirst({
      orderBy: { date: 'desc' },
    });

    // Get KPI trends (last 7 days)
    const kpiTrends = await db.kPI.findMany({
      orderBy: { date: 'asc' },
      take: 7,
    });

    // Get routes with sales data
    const routes = await db.route.findMany({
      include: {
        trains: true,
        sales: {
          take: 30,
          orderBy: { date: 'desc' },
        },
      },
    });

    // Calculate route-wise revenue
    const routeStats = await Promise.all(
      routes.map(async (route) => {
        const totalRevenue = route.sales.reduce((sum, sale) => sum + sale.revenue, 0);
        const totalMeals = route.sales.reduce((sum, sale) => sum + sale.quantity, 0);
        return {
          id: route.id,
          name: route.name,
          code: route.code,
          origin: route.origin,
          destination: route.destination,
          revenue: totalRevenue,
          mealsServed: totalMeals,
          trainCount: route.trains.length,
        };
      })
    );

    // Get vendor performance
    const vendorPerformance = await db.vendorPerformance.findMany({
      include: { vendor: true },
      orderBy: { date: 'desc' },
      take: 20,
    });

    // Get active A/B tests
    const abTests = await db.aBTest.findMany({
      where: { status: 'Running' },
    });

    // Get inventory alerts
    const inventoryAlerts = await db.inventory.findMany({
      where: {
        OR: [
          { status: 'Low' },
          { status: 'Critical' },
        ],
      },
      include: {
        station: true,
        vendor: true,
      },
    });

    // Get recent forecasts
    const forecasts = await db.forecast.findMany({
      where: {
        date: {
          gte: today,
        },
      },
      include: { route: true },
      orderBy: { date: 'asc' },
      take: 20,
    });

    // Calculate summary stats
    const totalRevenue = kpiTrends.reduce((sum, kpi) => sum + kpi.revenue, 0);
    const totalMealsServed = kpiTrends.reduce((sum, kpi) => sum + kpi.mealsServed, 0);
    const avgFillRate = kpiTrends.reduce((sum, kpi) => sum + kpi.fillRate, 0) / kpiTrends.length;
    const avgWastage = kpiTrends.reduce((sum, kpi) => sum + kpi.wastageRate, 0) / kpiTrends.length;
    const avgSLA = kpiTrends.reduce((sum, kpi) => sum + kpi.slaAdherence, 0) / kpiTrends.length;

    return NextResponse.json({
      success: true,
      data: {
        summary: {
          totalRevenue,
          totalMealsServed,
          avgFillRate,
          avgWastage,
          avgSLA,
          customerSatisfaction: latestKPIs?.customerSatisfaction || 4.0,
          costPerMeal: latestKPIs?.costPerMeal || 50,
        },
        kpiTrends,
        routes: routeStats,
        vendorPerformance,
        abTests,
        inventoryAlerts,
        forecasts,
      },
    });
  } catch (error) {
    console.error('Dashboard API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch dashboard data' },
      { status: 500 }
    );
  }
}
