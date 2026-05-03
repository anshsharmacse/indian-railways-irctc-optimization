import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const routes = await db.route.findMany({
      include: {
        trains: true,
        _count: {
          select: { sales: true, forecasts: true },
        },
      },
    });

    // Get sales data for each route
    const routesWithStats = await Promise.all(
      routes.map(async (route) => {
        const sales = await db.sale.findMany({
          where: { routeId: route.id },
          orderBy: { date: 'desc' },
          take: 30,
        });

        const totalRevenue = sales.reduce((sum, s) => sum + s.revenue, 0);
        const totalQuantity = sales.reduce((sum, s) => sum + s.quantity, 0);
        const totalWastage = sales.reduce((sum, s) => sum + s.wastage, 0);
        const totalComplaints = sales.reduce((sum, s) => sum + s.complaints, 0);
        const avgOccupancy = sales.reduce((sum, s) => sum + s.occupancy, 0) / (sales.length || 1);

        return {
          ...route,
          stats: {
            totalRevenue,
            totalQuantity,
            wastageRate: totalQuantity > 0 ? (totalWastage / totalQuantity) * 100 : 0,
            complaintRate: totalQuantity > 0 ? (totalComplaints / totalQuantity) * 100 : 0,
            avgOccupancy: avgOccupancy * 100,
          },
        };
      })
    );

    return NextResponse.json({
      success: true,
      data: routesWithStats,
    });
  } catch (error) {
    console.error('Routes API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch routes' },
      { status: 500 }
    );
  }
}
