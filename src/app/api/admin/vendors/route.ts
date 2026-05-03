import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET all vendors with performance data
export async function GET() {
  try {
    const vendors = await db.vendor.findMany({
      include: {
        performances: {
          orderBy: { date: 'desc' },
          take: 1,
        },
        _count: {
          select: { inventory: true },
        },
      },
      orderBy: { name: 'asc' },
    });

    // Transform data to include current score
    const vendorsWithScore = vendors.map(vendor => ({
      ...vendor,
      currentScore: vendor.performances[0]?.overallScore || 0,
      trend: 0,
      recentPerformance: vendor.performances[0] ? {
        onTimeDelivery: vendor.performances[0].onTimeDelivery,
        qualityScore: vendor.performances[0].qualityScore,
        fillRate: vendor.performances[0].fillRate,
        complaintRate: vendor.performances[0].complaintRate,
        costEfficiency: vendor.performances[0].costEfficiency,
      } : null,
    }));

    return NextResponse.json({ success: true, data: vendorsWithScore });
  } catch (error) {
    console.error('Error fetching vendors:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch vendors' },
      { status: 500 }
    );
  }
}

// POST create new vendor
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, code, type, region, rating, active, contactEmail, contactPhone, address } = body;

    if (!name || !code) {
      return NextResponse.json(
        { success: false, error: 'Name and code are required' },
        { status: 400 }
      );
    }

    const vendor = await db.vendor.create({
      data: {
        name,
        code: code.toUpperCase(),
        type: type || 'Kitchen',
        region: region || 'North',
        rating: parseFloat(rating) || 3.5,
        active: active !== false,
        contactEmail,
        contactPhone,
        address,
      },
    });

    return NextResponse.json({ success: true, data: vendor });
  } catch (error) {
    console.error('Error creating vendor:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create vendor' },
      { status: 500 }
    );
  }
}

// PUT update vendor
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, name, code, type, region, rating, active, contactEmail, contactPhone, address } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Vendor ID is required' },
        { status: 400 }
      );
    }

    const vendor = await db.vendor.update({
      where: { id },
      data: {
        name,
        code: code?.toUpperCase(),
        type,
        region,
        rating: rating !== undefined ? parseFloat(rating) : undefined,
        active: active !== undefined ? active : undefined,
        contactEmail,
        contactPhone,
        address,
      },
    });

    return NextResponse.json({ success: true, data: vendor });
  } catch (error) {
    console.error('Error updating vendor:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update vendor' },
      { status: 500 }
    );
  }
}
