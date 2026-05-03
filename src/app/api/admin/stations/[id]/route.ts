import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// DELETE station
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Check if station has associated inventory
    const inventory = await db.inventory.findMany({
      where: { stationId: id },
    });

    if (inventory.length > 0) {
      return NextResponse.json(
        { success: false, error: 'Cannot delete station with associated inventory.' },
        { status: 400 }
      );
    }

    await db.station.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting station:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete station' },
      { status: 500 }
    );
  }
}
