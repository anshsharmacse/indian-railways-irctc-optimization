import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET all menu items
export async function GET() {
  try {
    const menuItems = await db.menuItem.findMany({
      include: {
        _count: {
          select: { sales: true },
        },
      },
      orderBy: { name: 'asc' },
    });

    // Transform to match admin panel expected format
    const transformedItems = menuItems.map(item => ({
      id: item.id,
      name: item.name,
      category: item.category,
      price: item.price,
      description: item.cuisine, // Using cuisine as description
      isVegetarian: item.isVeg,
      isAvailable: item.isAvailable, // Now properly returning from database
      preparationTime: item.preparationTime,
      shelfLife: item.shelfLife,
      totalSales: item._count.sales,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));

    return NextResponse.json({ success: true, data: transformedItems });
  } catch (error) {
    console.error('Error fetching menu items:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch menu items' },
      { status: 500 }
    );
  }
}

// POST create new menu item
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, category, price, description, isVegetarian, isAvailable, preparationTime, shelfLife } = body;

    // Validation
    if (!name || !name.trim()) {
      return NextResponse.json(
        { success: false, error: 'Name is required' },
        { status: 400 }
      );
    }

    if (!category || !category.trim()) {
      return NextResponse.json(
        { success: false, error: 'Category is required' },
        { status: 400 }
      );
    }

    if (price === undefined || price === null || price < 0) {
      return NextResponse.json(
        { success: false, error: 'Valid price is required' },
        { status: 400 }
      );
    }

    const menuItem = await db.menuItem.create({
      data: {
        name: name.trim(),
        category: category.trim(),
        price: parseFloat(price),
        cuisine: description?.trim() || 'General',
        isVeg: isVegetarian !== false,
        isAvailable: isAvailable !== false, // Now properly saving to database
        preparationTime: parseInt(preparationTime) || 15,
        shelfLife: parseInt(shelfLife) || 4,
      },
    });

    // Return in the same format as GET
    return NextResponse.json({ 
      success: true, 
      data: {
        id: menuItem.id,
        name: menuItem.name,
        category: menuItem.category,
        price: menuItem.price,
        description: menuItem.cuisine,
        isVegetarian: menuItem.isVeg,
        isAvailable: menuItem.isAvailable,
        preparationTime: menuItem.preparationTime,
        shelfLife: menuItem.shelfLife,
        createdAt: menuItem.createdAt,
        updatedAt: menuItem.updatedAt,
      }
    });
  } catch (error) {
    console.error('Error creating menu item:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create menu item' },
      { status: 500 }
    );
  }
}

// PUT update menu item
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, name, category, price, description, isVegetarian, isAvailable, preparationTime, shelfLife } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Menu item ID is required' },
        { status: 400 }
      );
    }

    // Check if menu item exists
    const existingItem = await db.menuItem.findUnique({
      where: { id },
    });

    if (!existingItem) {
      return NextResponse.json(
        { success: false, error: 'Menu item not found' },
        { status: 404 }
      );
    }

    // Build update data object
    const updateData: any = {};
    
    if (name !== undefined) updateData.name = name.trim();
    if (category !== undefined) updateData.category = category.trim();
    if (price !== undefined) updateData.price = parseFloat(price);
    if (description !== undefined) updateData.cuisine = description?.trim() || 'General';
    if (isVegetarian !== undefined) updateData.isVeg = isVegetarian;
    if (isAvailable !== undefined) updateData.isAvailable = isAvailable; // Now properly saving
    if (preparationTime !== undefined) updateData.preparationTime = parseInt(preparationTime);
    if (shelfLife !== undefined) updateData.shelfLife = parseInt(shelfLife);

    const menuItem = await db.menuItem.update({
      where: { id },
      data: updateData,
    });

    // Return in the same format as GET
    return NextResponse.json({ 
      success: true, 
      data: {
        id: menuItem.id,
        name: menuItem.name,
        category: menuItem.category,
        price: menuItem.price,
        description: menuItem.cuisine,
        isVegetarian: menuItem.isVeg,
        isAvailable: menuItem.isAvailable,
        preparationTime: menuItem.preparationTime,
        shelfLife: menuItem.shelfLife,
        createdAt: menuItem.createdAt,
        updatedAt: menuItem.updatedAt,
      }
    });
  } catch (error) {
    console.error('Error updating menu item:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update menu item' },
      { status: 500 }
    );
  }
}
