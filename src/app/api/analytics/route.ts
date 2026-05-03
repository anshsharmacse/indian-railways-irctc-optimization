import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || '30';
    const routeId = searchParams.get('routeId');

    const daysAgo = new Date();
    daysAgo.setDate(daysAgo.getDate() - parseInt(period));

    // Get sales data
    const sales = await db.sale.findMany({
      where: {
        date: { gte: daysAgo },
        ...(routeId && { routeId }),
      },
      include: {
        route: true,
        menuItem: true,
        train: true,
      },
      orderBy: { date: 'asc' },
    });

    // Get KPI data
    const kpis = await db.kPI.findMany({
      where: { date: { gte: daysAgo } },
      orderBy: { date: 'asc' },
    });

    // Aggregate daily data
    const dailyData = new Map<string, {
      date: string;
      revenue: number;
      meals: number;
      wastage: number;
      complaints: number;
    }>();

    sales.forEach((sale) => {
      const dateStr = sale.date.toISOString().split('T')[0];
      const existing = dailyData.get(dateStr) || {
        date: dateStr,
        revenue: 0,
        meals: 0,
        wastage: 0,
        complaints: 0,
      };
      existing.revenue += sale.revenue;
      existing.meals += sale.quantity;
      existing.wastage += sale.wastage;
      existing.complaints += sale.complaints;
      dailyData.set(dateStr, existing);
    });

    // Category breakdown
    const categoryData = new Map<string, { category: string; revenue: number; quantity: number }>();
    sales.forEach((sale) => {
      const cat = sale.menuItem.category;
      const existing = categoryData.get(cat) || { category: cat, revenue: 0, quantity: 0 };
      existing.revenue += sale.revenue;
      existing.quantity += sale.quantity;
      categoryData.set(cat, existing);
    });

    // Route performance
    const routeData = new Map<string, { route: string; revenue: number; meals: number }>();
    sales.forEach((sale) => {
      const routeName = sale.route.name;
      const existing = routeData.get(routeName) || { route: routeName, revenue: 0, meals: 0 };
      existing.revenue += sale.revenue;
      existing.meals += sale.quantity;
      routeData.set(routeName, existing);
    });

    return NextResponse.json({
      success: true,
      data: {
        dailyTrends: Array.from(dailyData.values()),
        categoryBreakdown: Array.from(categoryData.values()),
        routePerformance: Array.from(routeData.values()),
        kpis,
      },
    });
  } catch (error) {
    console.error('Analytics API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch analytics' },
      { status: 500 }
    );
  }
}
