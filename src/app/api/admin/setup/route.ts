import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const secret = request.nextUrl.searchParams.get('secret');
    if (process.env.SEED_SECRET && secret !== process.env.SEED_SECRET) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.log('Starting database setup...');

    const existingStations = await db.station.count();
    if (existingStations > 0) {
      return NextResponse.json({
        success: true,
        message: 'Database already set up with data',
        stats: { stations: existingStations }
      });
    }

    // Create Stations (with platformCount and footfall)
    await db.station.createMany({
      data: [
        { name: 'New Delhi', code: 'NDLS', city: 'New Delhi', state: 'Delhi', zone: 'Northern', platformCount: 16, footfall: 500000 },
        { name: 'Mumbai Central', code: 'BCT', city: 'Mumbai', state: 'Maharashtra', zone: 'Western', platformCount: 12, footfall: 450000 },
        { name: 'Chennai Central', code: 'MAS', city: 'Chennai', state: 'Tamil Nadu', zone: 'Southern', platformCount: 14, footfall: 350000 },
        { name: 'Howrah Junction', code: 'HWH', city: 'Kolkata', state: 'West Bengal', zone: 'Eastern', platformCount: 23, footfall: 600000 },
        { name: 'Bangalore City', code: 'SBC', city: 'Bangalore', state: 'Karnataka', zone: 'South Western', platformCount: 10, footfall: 300000 },
        { name: 'Hyderabad Deccan', code: 'HYD', city: 'Hyderabad', state: 'Telangana', zone: 'South Central', platformCount: 8, footfall: 250000 },
        { name: 'Ahmedabad Junction', code: 'ADI', city: 'Ahmedabad', state: 'Gujarat', zone: 'Western', platformCount: 9, footfall: 200000 },
        { name: 'Patna Junction', code: 'PNBE', city: 'Patna', state: 'Bihar', zone: 'East Central', platformCount: 10, footfall: 280000 },
        { name: 'Jaipur Junction', code: 'JP', city: 'Jaipur', state: 'Rajasthan', zone: 'North Western', platformCount: 7, footfall: 180000 },
        { name: 'Lucknow', code: 'LKO', city: 'Lucknow', state: 'Uttar Pradesh', zone: 'Northern', platformCount: 8, footfall: 220000 },
        { name: 'Pune Junction', code: 'PUNE', city: 'Pune', state: 'Maharashtra', zone: 'Central', platformCount: 6, footfall: 150000 },
        { name: 'Guwahati', code: 'GHY', city: 'Guwahati', state: 'Assam', zone: 'Northeast Frontier', platformCount: 7, footfall: 120000 },
      ]
    });

    const allStations = await db.station.findMany();

    // Create Routes
    await db.route.createMany({
      data: [
        { name: 'Delhi-Kolkata Rajdhani', code: 'NDLS-HWH-RAJ', origin: 'New Delhi', destination: 'Kolkata', distance: 1450, duration: 17 },
        { name: 'Delhi-Mumbai Rajdhani', code: 'NDLS-BCT-RAJ', origin: 'New Delhi', destination: 'Mumbai', distance: 1384, duration: 15.5 },
        { name: 'Delhi-Chennai Express', code: 'NDLS-MAS-EXP', origin: 'New Delhi', destination: 'Chennai', distance: 2180, duration: 28 },
        { name: 'Delhi-Bangalore Express', code: 'NDLS-SBC-EXP', origin: 'New Delhi', destination: 'Bangalore', distance: 2360, duration: 33 },
        { name: 'Mumbai-Bangalore Express', code: 'BCT-SBC-EXP', origin: 'Mumbai', destination: 'Bangalore', distance: 1150, duration: 23 },
        { name: 'Kolkata-Chennai Express', code: 'HWH-MAS-EXP', origin: 'Kolkata', destination: 'Chennai', distance: 1660, duration: 27 },
        { name: 'Delhi-Patna Express', code: 'NDLS-PNBE-EXP', origin: 'New Delhi', destination: 'Patna', distance: 998, duration: 12 },
        { name: 'Delhi-Jaipur Express', code: 'NDLS-JP-EXP', origin: 'New Delhi', destination: 'Jaipur', distance: 308, duration: 5.5 },
      ]
    });

    const allRoutes = await db.route.findMany();

    // Create Trains
    await db.train.createMany({
      data: [
        { number: '12301', name: 'Rajdhani Express', type: 'Rajdhani', routeId: allRoutes[0].id, capacity: 700, frequency: 'Daily', departureTime: '16:55', arrivalTime: '09:55' },
        { number: '12302', name: 'Rajdhani Express', type: 'Rajdhani', routeId: allRoutes[0].id, capacity: 700, frequency: 'Daily', departureTime: '14:05', arrivalTime: '10:10' },
        { number: '12951', name: 'Mumbai Rajdhani', type: 'Rajdhani', routeId: allRoutes[1].id, capacity: 650, frequency: 'Daily', departureTime: '17:00', arrivalTime: '08:35' },
        { number: '12259', name: 'Sealdah Duronto', type: 'Duronto', routeId: allRoutes[0].id, capacity: 550, frequency: 'Daily', departureTime: '20:05', arrivalTime: '16:25' },
        { number: '12627', name: 'Karnataka Express', type: 'Superfast', routeId: allRoutes[3].id, capacity: 1800, frequency: 'Daily', departureTime: '19:20', arrivalTime: '13:28' },
        { number: '12425', name: 'Rajdhani Express', type: 'Rajdhani', routeId: allRoutes[3].id, capacity: 600, frequency: 'Daily', departureTime: '20:50', arrivalTime: '06:40' },
        { number: '12309', name: 'Rajdhani Express', type: 'Rajdhani', routeId: allRoutes[6].id, capacity: 550, frequency: 'Daily', departureTime: '17:10', arrivalTime: '05:00' },
        { number: '12435', name: 'Rajdhani Express', type: 'Rajdhani', routeId: allRoutes[7].id, capacity: 500, frequency: 'Daily', departureTime: '16:55', arrivalTime: '22:25' },
      ]
    });

    const allTrains = await db.train.findMany();

    // Create Vendors
    await db.vendor.createMany({
      data: [
        { name: 'IRCTC Base Kitchen Delhi', code: 'IRCTC-BK-DEL', type: 'Kitchen', region: 'Northern', rating: 4.5, active: true, contactEmail: 'delhi@irctc.com', contactPhone: '9876543210' },
        { name: 'IRCTC Base Kitchen Howrah', code: 'IRCTC-BK-HWH', type: 'Kitchen', region: 'Eastern', rating: 4.3, active: true, contactEmail: 'howrah@irctc.com', contactPhone: '9876543211' },
        { name: 'IRCTC Base Kitchen Mumbai', code: 'IRCTC-BK-BCT', type: 'Kitchen', region: 'Western', rating: 4.6, active: true, contactEmail: 'mumbai@irctc.com', contactPhone: '9876543212' },
        { name: 'IRCTC Base Kitchen Chennai', code: 'IRCTC-BK-MAS', type: 'Kitchen', region: 'Southern', rating: 4.2, active: true, contactEmail: 'chennai@irctc.com', contactPhone: '9876543213' },
        { name: 'IRCTC Base Kitchen Bangalore', code: 'IRCTC-BK-SBC', type: 'Kitchen', region: 'South Western', rating: 4.4, active: true, contactEmail: 'bangalore@irctc.com', contactPhone: '9876543214' },
        { name: 'Travel Khana Pvt Ltd', code: 'TK-DEL', type: 'Delivery', region: 'Northern', rating: 4.1, active: true, contactEmail: 'support@travelkhana.com', contactPhone: '9876543215' },
        { name: 'RailRestro Services', code: 'RR-PAT', type: 'Delivery', region: 'East Central', rating: 3.9, active: true, contactEmail: 'support@railrestro.com', contactPhone: '9876543216' },
      ]
    });

    const allVendors = await db.vendor.findMany();

    // Create Menu Items
    await db.menuItem.createMany({
      data: [
        { name: 'Veg Breakfast Thali', category: 'Breakfast', price: 120, cuisine: 'North Indian', isVeg: true, isAvailable: true, preparationTime: 15, shelfLife: 4 },
        { name: 'Non-Veg Breakfast Thali', category: 'Breakfast', price: 150, cuisine: 'North Indian', isVeg: false, isAvailable: true, preparationTime: 18, shelfLife: 4 },
        { name: 'Idli Sambar', category: 'Breakfast', price: 80, cuisine: 'South Indian', isVeg: true, isAvailable: true, preparationTime: 10, shelfLife: 3 },
        { name: 'Masala Dosa', category: 'Breakfast', price: 90, cuisine: 'South Indian', isVeg: true, isAvailable: true, preparationTime: 12, shelfLife: 3 },
        { name: 'Veg Thali', category: 'Lunch', price: 180, cuisine: 'North Indian', isVeg: true, isAvailable: true, preparationTime: 20, shelfLife: 6 },
        { name: 'Non-Veg Thali', category: 'Lunch', price: 250, cuisine: 'North Indian', isVeg: false, isAvailable: true, preparationTime: 25, shelfLife: 6 },
        { name: 'Chicken Biryani', category: 'Lunch', price: 280, cuisine: 'Hyderabadi', isVeg: false, isAvailable: true, preparationTime: 30, shelfLife: 8 },
        { name: 'Veg Biryani', category: 'Lunch', price: 180, cuisine: 'Hyderabadi', isVeg: true, isAvailable: true, preparationTime: 25, shelfLife: 8 },
        { name: 'Samosa', category: 'Snacks', price: 25, cuisine: 'North Indian', isVeg: true, isAvailable: true, preparationTime: 5, shelfLife: 4 },
        { name: 'Vada Pav', category: 'Snacks', price: 35, cuisine: 'Maharashtrian', isVeg: true, isAvailable: true, preparationTime: 6, shelfLife: 4 },
        { name: 'Chai', category: 'Beverages', price: 20, cuisine: 'Indian', isVeg: true, isAvailable: true, preparationTime: 3, shelfLife: 2 },
        { name: 'Coffee', category: 'Beverages', price: 25, cuisine: 'South Indian', isVeg: true, isAvailable: true, preparationTime: 4, shelfLife: 2 },
        { name: 'Mineral Water', category: 'Beverages', price: 20, cuisine: 'General', isVeg: true, isAvailable: true, preparationTime: 0, shelfLife: 720 },
      ]
    });

    const allMenuItems = await db.menuItem.findMany();

    // Create Sales
    const sales = [];
    for (let i = 0; i < 200; i++) {
      const date = new Date();
      date.setDate(date.getDate() - Math.floor(Math.random() * 180));
      const quantity = Math.floor(Math.random() * 50) + 10;
      const menuItem = allMenuItems[Math.floor(Math.random() * allMenuItems.length)];
      sales.push({
        date,
        routeId: allRoutes[Math.floor(Math.random() * allRoutes.length)].id,
        trainId: allTrains[Math.floor(Math.random() * allTrains.length)].id,
        menuItemId: menuItem.id,
        quantity,
        revenue: menuItem.price * quantity,
        wastage: Math.floor(Math.random() * 5),
        complaints: Math.floor(Math.random() * 3),
        occupancy: 60 + Math.random() * 40,
      });
    }
    await db.sale.createMany({ data: sales });

    // Create Inventory
    const inventory = [];
    for (const station of allStations) {
      for (const vendor of allVendors.slice(0, 3)) {
        const stock = Math.floor(Math.random() * 500) + 100;
        inventory.push({
          stationId: station.id,
          vendorId: vendor.id,
          itemCategory: ['Meals', 'Snacks', 'Beverages'][Math.floor(Math.random() * 3)],
          currentStock: stock,
          minStock: 50,
          maxStock: 1000,
          lastRestock: new Date(),
          status: stock < 100 ? 'Critical' : stock < 200 ? 'Low' : 'Adequate',
        });
      }
    }
    await db.inventory.createMany({ data: inventory });

    // Create KPIs
    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      await db.kPI.create({
        data: {
          date,
          fillRate: 75 + Math.random() * 20,
          wastageRate: 2 + Math.random() * 5,
          complaintRate: Math.random() * 3,
          slaAdherence: 85 + Math.random() * 15,
          costPerMeal: 80 + Math.random() * 40,
          revenue: 500000 + Math.random() * 500000,
          mealsServed: 5000 + Math.floor(Math.random() * 5000),
          customerSatisfaction: 3.5 + Math.random() * 1.5,
        }
      });
    }

    // Create A/B Tests
    await db.aBTest.createMany({
      data: [
        { name: 'Menu Optimization Test', description: 'Testing new menu items', route: 'NDLS-BCT-RAJ', testType: 'Menu', variantA: '{"items": ["Veg Thali"]}', variantB: '{"items": ["Chicken Biryani"]}', startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), status: 'Running' },
        { name: 'Pricing Test', description: 'Testing discounted pricing', route: 'NDLS-SBC-EXP', testType: 'Pricing', variantA: '{"discount": 0}', variantB: '{"discount": 10}', startDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), endDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), status: 'Completed', winner: 'B', significance: 95.5 },
      ]
    });

    // Create Process Steps
    await db.processStep.createMany({
      data: [
        { name: 'Vendor Selection', stage: 'Vendor Sourcing', avgTime: 120, efficiency: 85, order: 1 },
        { name: 'Meal Preparation', stage: 'Kitchen Prep', avgTime: 90, efficiency: 90, order: 2 },
        { name: 'Packaging', stage: 'Packaging', avgTime: 20, efficiency: 92, order: 3 },
        { name: 'Station Transfer', stage: 'Station Handover', avgTime: 45, efficiency: 85, order: 4 },
        { name: 'Passenger Service', stage: 'Onboard Delivery', avgTime: 60, efficiency: 88, order: 5 },
      ]
    });

    // Create Forecasts
    for (let i = 0; i < 14; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      for (const route of allRoutes.slice(0, 4)) {
        const predicted = 500 + Math.floor(Math.random() * 300);
        await db.forecast.create({
          data: {
            date,
            routeId: route.id,
            predictedDemand: predicted,
            confidenceLevel: 75 + Math.random() * 20,
            seasonalityFactor: 0.8 + Math.random() * 0.4,
            adjustedDemand: Math.floor(predicted * (0.8 + Math.random() * 0.4)),
            factors: JSON.stringify(['day_of_week', 'season']),
          }
        });
      }
    }

    // Create Vendor Performance
    for (const vendor of allVendors) {
      const date = new Date();
      const onTime = 85 + Math.random() * 15;
      const quality = 80 + Math.random() * 20;
      const fillRate = 75 + Math.random() * 25;
      await db.vendorPerformance.create({
        data: {
          vendorId: vendor.id,
          date,
          onTimeDelivery: onTime,
          qualityScore: quality,
          fillRate,
          complaintRate: Math.random() * 5,
          costEfficiency: 70 + Math.random() * 30,
          overallScore: (onTime * 0.3 + quality * 0.25 + fillRate * 0.25 + 80 * 0.2),
        }
      });
    }

    const stats = {
      stations: await db.station.count(),
      routes: await db.route.count(),
      trains: await db.train.count(),
      vendors: await db.vendor.count(),
      menuItems: await db.menuItem.count(),
      sales: await db.sale.count(),
    };

    return NextResponse.json({ success: true, message: 'Database setup completed', stats });

  } catch (error) {
    console.error('Setup error:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
