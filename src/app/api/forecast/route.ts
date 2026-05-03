import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Get forecasts for next 14 days
    const forecasts = await db.forecast.findMany({
      where: { date: { gte: today } },
      include: { route: true },
      orderBy: [{ date: 'asc' }, { routeId: 'asc' }],
    });

    // Get historical sales for comparison
    const thirtyDaysAgo = new Date(today);
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const historicalSales = await db.sale.findMany({
      where: { date: { gte: thirtyDaysAgo, lt: today } },
      orderBy: { date: 'asc' },
    });

    // Aggregate historical by date
    const historicalData = new Map<string, number>();
    historicalSales.forEach((sale) => {
      const dateStr = sale.date.toISOString().split('T')[0];
      const existing = historicalData.get(dateStr) || 0;
      historicalData.set(dateStr, existing + sale.quantity);
    });

    // Aggregate forecast by date
    const forecastByDate = new Map<string, { date: string; totalDemand: number; routes: Map<string, number> }>();
    forecasts.forEach((f) => {
      const dateStr = f.date.toISOString().split('T')[0];
      const existing = forecastByDate.get(dateStr) || {
        date: dateStr,
        totalDemand: 0,
        routes: new Map(),
      };
      existing.totalDemand += f.adjustedDemand;
      existing.routes.set(f.route.name, f.adjustedDemand);
      forecastByDate.set(dateStr, existing);
    });

    // Calculate seasonality factors
    const dayOfWeekFactors = new Map<number, number[]>();
    historicalSales.forEach((sale) => {
      const dayOfWeek = sale.date.getDay();
      const factors = dayOfWeekFactors.get(dayOfWeek) || [];
      factors.push(sale.quantity);
      dayOfWeekFactors.set(dayOfWeek, factors);
    });

    const getAverageByDay = (dayNum: number): number => {
      const values = dayOfWeekFactors.get(dayNum);
      if (!values || values.length === 0) return 0;
      return values.reduce((a, b) => a + b, 0) / values.length;
    };

    const seasonality = {
      weekday: {
        monday: getAverageByDay(1),
        tuesday: getAverageByDay(2),
        wednesday: getAverageByDay(3),
        thursday: getAverageByDay(4),
        friday: getAverageByDay(5),
        saturday: getAverageByDay(6),
        sunday: getAverageByDay(0),
      },
    };

    return NextResponse.json({
      success: true,
      data: {
        forecasts: Array.from(forecastByDate.values()).map((f) => ({
          ...f,
          routes: Object.fromEntries(f.routes),
        })),
        historical: Array.from(historicalData.entries()).map(([date, demand]) => ({
          date,
          demand,
        })),
        seasonality,
        rawForecasts: forecasts,
      },
    });
  } catch (error) {
    console.error('Forecast API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch forecasts' },
      { status: 500 }
    );
  }
}
