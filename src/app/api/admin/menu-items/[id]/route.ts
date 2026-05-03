import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// DELETE menu item
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Check if menu item has associated sales
    const sales = await db.sale.findMany({
      where: { menuItemId: id },
    });

    if (sales.length > 0) {
      return NextResponse.json(
        { success: false, error: 'Cannot delete menu item with associated sales records.' },
        { status: 400 }
      );
    }

    await db.menuItem.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting menu item:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete menu item' },
      { status: 500 }
    );
  }
}
