import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const vendors = await db.vendor.findMany({
      include: {
        performances: {
          orderBy: { date: 'desc' },
          take: 7,
        },
        inventory: {
          include: { station: true },
        },
      },
    });

    // Calculate vendor scores
    const vendorsWithScores = vendors.map((vendor) => {
      const recentPerf = vendor.performances[0];
      
      // Calculate weighted overall score
      const overallScore = recentPerf
        ? (recentPerf.onTimeDelivery * 0.25 +
            recentPerf.qualityScore * 0.25 +
            recentPerf.fillRate * 0.25 +
            recentPerf.costEfficiency * 0.25 -
            recentPerf.complaintRate * 2)
        : 0;

      return {
        ...vendor,
        currentScore: Math.min(100, Math.max(0, overallScore)),
        recentPerformance: recentPerf,
        trend: vendor.performances.length >= 2
          ? vendor.performances[0].overallScore - vendor.performances[1].overallScore
          : 0,
      };
    });

    // Sort by score
    vendorsWithScores.sort((a, b) => b.currentScore - a.currentScore);

    return NextResponse.json({
      success: true,
      data: vendorsWithScores,
    });
  } catch (error) {
    console.error('Vendors API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch vendors' },
      { status: 500 }
    );
  }
}
