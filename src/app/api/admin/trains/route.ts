import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET all trains
export async function GET() {
  try {
    const trains = await db.train.findMany({
      include: {
        route: {
          select: { name: true, code: true },
        },
      },
      orderBy: { number: 'asc' },
    });

    return NextResponse.json({ success: true, data: trains });
  } catch (error) {
    console.error('Error fetching trains:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch trains' },
      { status: 500 }
    );
  }
}

// POST create new train
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { number, name, type, routeId, capacity, frequency, departureTime, arrivalTime } = body;

    if (!number || !name || !routeId) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const train = await db.train.create({
      data: {
        number,
        name,
        type: type || 'Express',
        routeId,
        capacity: parseInt(capacity) || 500,
        frequency: frequency || 'Daily',
        departureTime: departureTime || '00:00',
        arrivalTime: arrivalTime || '00:00',
      },
      include: {
        route: { select: { name: true, code: true } },
      },
    });

    return NextResponse.json({ success: true, data: train });
  } catch (error) {
    console.error('Error creating train:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create train' },
      { status: 500 }
    );
  }
}

// PUT update train
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, number, name, type, routeId, capacity, frequency, departureTime, arrivalTime } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Train ID is required' },
        { status: 400 }
      );
    }

    const train = await db.train.update({
      where: { id },
      data: {
        number,
        name,
        type,
        routeId,
        capacity: parseInt(capacity) || undefined,
        frequency,
        departureTime,
        arrivalTime,
      },
      include: {
        route: { select: { name: true, code: true } },
      },
    });

    return NextResponse.json({ success: true, data: train });
  } catch (error) {
    console.error('Error updating train:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update train' },
      { status: 500 }
    );
  }
}
