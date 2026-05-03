import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// DELETE train
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Check if train has associated sales
    const sales = await db.sale.findMany({
      where: { trainId: id },
    });

    if (sales.length > 0) {
      return NextResponse.json(
        { success: false, error: 'Cannot delete train with associated sales records.' },
        { status: 400 }
      );
    }

    await db.train.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting train:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete train' },
      { status: 500 }
    );
  }
}
