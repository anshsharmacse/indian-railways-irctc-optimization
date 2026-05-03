import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// DELETE route
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Check if route has associated trains
    const trains = await db.train.findMany({
      where: { routeId: id },
    });

    if (trains.length > 0) {
      return NextResponse.json(
        { success: false, error: 'Cannot delete route with associated trains. Delete trains first.' },
        { status: 400 }
      );
    }

    await db.route.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting route:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete route' },
      { status: 500 }
    );
  }
}
