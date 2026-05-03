import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET all stations
export async function GET() {
  try {
    const stations = await db.station.findMany({
      include: {
        _count: {
          select: { inventory: true },
        },
      },
      orderBy: { name: 'asc' },
    });

    return NextResponse.json({ success: true, data: stations });
  } catch (error) {
    console.error('Error fetching stations:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch stations' },
      { status: 500 }
    );
  }
}

// POST create new station
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, code, city, state, zone, platformCount, footfall } = body;

    if (!name || !code || !city || !state) {
      return NextResponse.json(
        { success: false, error: 'Name, code, city, and state are required' },
        { status: 400 }
      );
    }

    const station = await db.station.create({
      data: {
        name,
        code: code.toUpperCase(),
        city,
        state,
        zone: zone || 'NR',
        platformCount: parseInt(platformCount) || 1,
        footfall: parseInt(footfall) || 0,
      },
    });

    return NextResponse.json({ success: true, data: station });
  } catch (error) {
    console.error('Error creating station:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create station' },
      { status: 500 }
    );
  }
}

// PUT update station
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, name, code, city, state, zone, platformCount, footfall } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Station ID is required' },
        { status: 400 }
      );
    }

    const station = await db.station.update({
      where: { id },
      data: {
        name,
        code: code?.toUpperCase(),
        city,
        state,
        zone,
        platformCount: platformCount !== undefined ? parseInt(platformCount) : undefined,
        footfall: footfall !== undefined ? parseInt(footfall) : undefined,
      },
    });

    return NextResponse.json({ success: true, data: station });
  } catch (error) {
    console.error('Error updating station:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update station' },
      { status: 500 }
    );
  }
}
