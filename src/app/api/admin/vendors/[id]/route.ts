import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// DELETE vendor
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Check if vendor has associated inventory
    const inventory = await db.inventory.findMany({
      where: { vendorId: id },
    });

    if (inventory.length > 0) {
      return NextResponse.json(
        { success: false, error: 'Cannot delete vendor with associated inventory. Remove inventory first.' },
        { status: 400 }
      );
    }

    // Delete vendor performances first
    await db.vendorPerformance.deleteMany({
      where: { vendorId: id },
    });

    await db.vendor.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting vendor:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete vendor' },
      { status: 500 }
    );
  }
}
