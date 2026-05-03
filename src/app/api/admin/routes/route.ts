import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET all routes
export async function GET() {
  try {
    const routes = await db.route.findMany({
      include: {
        trains: true,
        _count: {
          select: { trains: true, sales: true, forecasts: true },
        },
      },
      orderBy: { name: 'asc' },
    });

    return NextResponse.json({ success: true, data: routes });
  } catch (error) {
    console.error('Error fetching routes:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch routes' },
      { status: 500 }
    );
  }
}

// POST create new route
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, code, origin, destination, distance, duration } = body;

    if (!name || !code || !origin || !destination) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const route = await db.route.create({
      data: {
        name,
        code: code.toUpperCase(),
        origin,
        destination,
        distance: parseFloat(distance) || 0,
        duration: parseFloat(duration) || 0,
      },
    });

    return NextResponse.json({ success: true, data: route });
  } catch (error) {
    console.error('Error creating route:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create route' },
      { status: 500 }
    );
  }
}

// PUT update route
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, name, code, origin, destination, distance, duration } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Route ID is required' },
        { status: 400 }
      );
    }

    const route = await db.route.update({
      where: { id },
      data: {
        name,
        code: code?.toUpperCase(),
        origin,
        destination,
        distance: parseFloat(distance) || 0,
        duration: parseFloat(duration) || 0,
      },
    });

    return NextResponse.json({ success: true, data: route });
  } catch (error) {
    console.error('Error updating route:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update route' },
      { status: 500 }
    );
  }
}
