import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    // Verify secret for security
    const secret = request.nextUrl.searchParams.get('secret');
    if (process.env.SEED_SECRET && secret !== process.env.SEED_SECRET) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.log('Starting database setup...');

    // Check if data already exists
    const existingStations = await db.station.count();
    if (existingStations > 0) {
      return NextResponse.json({
        success: true,
        message: 'Database already set up with data',
        stats: {
          stations: existingStations,
        }
      });
    }

    // Create Stations
    const stations = await db.station.createMany({
      data: [
        { name: 'New Delhi', code: 'NDLS', city: 'New Delhi', state: 'Delhi', zone: 'Northern', isJunction: true },
        { name: 'Mumbai Central', code: 'BCT', city: 'Mumbai', state: 'Maharashtra', zone: 'Western', isJunction: true },
        { name: 'Chennai Central', code: 'MAS', city: 'Chennai', state: 'Tamil Nadu', zone: 'Southern', isJunction: true },
        { name: 'Howrah Junction', code: 'HWH', city: 'Kolkata', state: 'West Bengal', zone: 'Eastern', isJunction: true },
        { name: 'Bangalore City', code: 'SBC', city: 'Bangalore', state: 'Karnataka', zone: 'South Western', isJunction: true },
        { name: 'Hyderabad Deccan', code: 'HYD', city: 'Hyderabad', state: 'Telangana', zone: 'South Central', isJunction: true },
        { name: 'Ahmedabad Junction', code: 'ADI', city: 'Ahmedabad', state: 'Gujarat', zone: 'Western', isJunction: true },
        { name: 'Patna Junction', code: 'PNBE', city: 'Patna', state: 'Bihar', zone: 'East Central', isJunction: true },
        { name: 'Jaipur Junction', code: 'JP', city: 'Jaipur', state: 'Rajasthan', zone: 'North Western', isJunction: true },
        { name: 'Lucknow', code: 'LKO', city: 'Lucknow', state: 'Uttar Pradesh', zone: 'Northern', isJunction: true },
        { name: 'Pune Junction', code: 'PUNE', city: 'Pune', state: 'Maharashtra', zone: 'Central', isJunction: true },
        { name: 'Guwahati', code: 'GHY', city: 'Guwahati', state: 'Assam', zone: 'Northeast Frontier', isJunction: true },
      ]
    });

    // Get all stations for reference
    const allStations = await db.station.findMany();

    // Create Trains
    const trains = await db.train.createMany({
      data: [
        {
          number: '12301',
          name: 'Rajdhani Express',
          type: 'RAJDHANI',
          sourceStationId: allStations.find(s => s.code === 'NDLS')?.id || allStations[0].id,
          destinationStationId: allStations.find(s => s.code === 'HWH')?.id || allStations[3].id,
          departureTime: '16:55',
          arrivalTime: '09:55',
          totalSeats: 700,
          cateringType: 'BASE_KITCHEN',
          pantryAvailable: true,
          baseFare: 2455,
          cateringCharge: 550,
        },
        {
          number: '12302',
          name: 'Rajdhani Express',
          type: 'RAJDHANI',
          sourceStationId: allStations.find(s => s.code === 'HWH')?.id || allStations[3].id,
          destinationStationId: allStations.find(s => s.code === 'NDLS')?.id || allStations[0].id,
          departureTime: '14:05',
          arrivalTime: '10:10',
          totalSeats: 700,
          cateringType: 'BASE_KITCHEN',
          pantryAvailable: true,
          baseFare: 2455,
          cateringCharge: 550,
        },
        {
          number: '12951',
          name: 'Mumbai Rajdhani',
          type: 'RAJDHANI',
          sourceStationId: allStations.find(s => s.code === 'BCT')?.id || allStations[1].id,
          destinationStationId: allStations.find(s => s.code === 'NDLS')?.id || allStations[0].id,
          departureTime: '17:00',
          arrivalTime: '08:35',
          totalSeats: 650,
          cateringType: 'BASE_KITCHEN',
          pantryAvailable: true,
          baseFare: 2770,
          cateringCharge: 620,
        },
        {
          number: '12259',
          name: 'Sealdah Duronto',
          type: 'DURONTO',
          sourceStationId: allStations.find(s => s.code === 'NDLS')?.id || allStations[0].id,
          destinationStationId: allStations.find(s => s.code === 'HWH')?.id || allStations[3].id,
          departureTime: '20:05',
          arrivalTime: '16:25',
          totalSeats: 550,
          cateringType: 'BASE_KITCHEN',
          pantryAvailable: false,
          baseFare: 2790,
          cateringCharge: 680,
        },
        {
          number: '12627',
          name: 'Karnataka Express',
          type: 'SUPERFAST',
          sourceStationId: allStations.find(s => s.code === 'SBC')?.id || allStations[4].id,
          destinationStationId: allStations.find(s => s.code === 'NDLS')?.id || allStations[0].id,
          departureTime: '19:20',
          arrivalTime: '13:28',
          totalSeats: 1800,
          cateringType: 'PANTRY',
          pantryAvailable: true,
          baseFare: 1175,
          cateringCharge: 0,
        },
        {
          number: '12425',
          name: 'Rajdhani Express',
          type: 'RAJDHANI',
          sourceStationId: allStations.find(s => s.code === 'NDLS')?.id || allStations[0].id,
          destinationStationId: allStations.find(s => s.code === 'SBC')?.id || allStations[4].id,
          departureTime: '20:50',
          arrivalTime: '06:40',
          totalSeats: 600,
          cateringType: 'BASE_KITCHEN',
          pantryAvailable: true,
          baseFare: 2955,
          cateringCharge: 660,
        },
        {
          number: '12309',
          name: 'Rajdhani Express',
          type: 'RAJDHANI',
          sourceStationId: allStations.find(s => s.code === 'NDLS')?.id || allStations[0].id,
          destinationStationId: allStations.find(s => s.code === 'PNBE')?.id || allStations[7].id,
          departureTime: '17:10',
          arrivalTime: '05:00',
          totalSeats: 550,
          cateringType: 'BASE_KITCHEN',
          pantryAvailable: true,
          baseFare: 1520,
          cateringCharge: 350,
        },
        {
          number: '12435',
          name: 'Rajdhani Express',
          type: 'RAJDHANI',
          sourceStationId: allStations.find(s => s.code === 'NDLS')?.id || allStations[0].id,
          destinationStationId: allStations.find(s => s.code === 'JP')?.id || allStations[8].id,
          departureTime: '16:55',
          arrivalTime: '22:25',
          totalSeats: 500,
          cateringType: 'BASE_KITCHEN',
          pantryAvailable: true,
          baseFare: 1185,
          cateringCharge: 280,
        },
      ]
    });

    // Get all trains
    const allTrains = await db.train.findMany();

    // Create Vendors
    const vendors = await db.vendor.createMany({
      data: [
        {
          name: 'IRCTC Base Kitchen Delhi',
          code: 'IRCTC-BK-DEL',
          type: 'BASE_KITCHEN',
          location: 'New Delhi',
          stationId: allStations.find(s => s.code === 'NDLS')?.id || allStations[0].id,
          capacity: 5000,
          currentLoad: 3200,
          rating: 4.5,
          licenseExpiry: new Date('2025-12-31'),
          contactPerson: 'Rajesh Kumar',
          contactPhone: '9876543210',
          email: 'delhi.kitchen@irctc.com',
        },
        {
          name: 'IRCTC Base Kitchen Howrah',
          code: 'IRCTC-BK-HWH',
          type: 'BASE_KITCHEN',
          location: 'Kolkata',
          stationId: allStations.find(s => s.code === 'HWH')?.id || allStations[3].id,
          capacity: 4500,
          currentLoad: 2800,
          rating: 4.3,
          licenseExpiry: new Date('2025-06-30'),
          contactPerson: 'Amit Das',
          contactPhone: '9876543211',
          email: 'howrah.kitchen@irctc.com',
        },
        {
          name: 'IRCTC Base Kitchen Mumbai',
          code: 'IRCTC-BK-BCT',
          type: 'BASE_KITCHEN',
          location: 'Mumbai',
          stationId: allStations.find(s => s.code === 'BCT')?.id || allStations[1].id,
          capacity: 5500,
          currentLoad: 4100,
          rating: 4.6,
          licenseExpiry: new Date('2025-09-30'),
          contactPerson: 'Suresh Patil',
          contactPhone: '9876543212',
          email: 'mumbai.kitchen@irctc.com',
        },
        {
          name: 'IRCTC Base Kitchen Chennai',
          code: 'IRCTC-BK-MAS',
          type: 'BASE_KITCHEN',
          location: 'Chennai',
          stationId: allStations.find(s => s.code === 'MAS')?.id || allStations[2].id,
          capacity: 4000,
          currentLoad: 2500,
          rating: 4.2,
          licenseExpiry: new Date('2025-08-31'),
          contactPerson: 'Venkat Raman',
          contactPhone: '9876543213',
          email: 'chennai.kitchen@irctc.com',
        },
        {
          name: 'IRCTC Base Kitchen Bangalore',
          code: 'IRCTC-BK-SBC',
          type: 'BASE_KITCHEN',
          location: 'Bangalore',
          stationId: allStations.find(s => s.code === 'SBC')?.id || allStations[4].id,
          capacity: 4200,
          currentLoad: 3100,
          rating: 4.4,
          licenseExpiry: new Date('2025-11-30'),
          contactPerson: 'Krishna Murthy',
          contactPhone: '9876543214',
          email: 'bangalore.kitchen@irctc.com',
        },
        {
          name: 'Travel Khana Pvt Ltd',
          code: 'TK-DEL',
          type: 'ECATERING',
          location: 'New Delhi',
          stationId: allStations.find(s => s.code === 'NDLS')?.id || allStations[0].id,
          capacity: 2000,
          currentLoad: 1500,
          rating: 4.1,
          licenseExpiry: new Date('2025-03-31'),
          contactPerson: 'Piyush Kasliwal',
          contactPhone: '9876543215',
          email: 'support@travelkhana.com',
        },
        {
          name: 'RailRestro Services',
          code: 'RR-PAT',
          type: 'ECATERING',
          location: 'Patna',
          stationId: allStations.find(s => s.code === 'PNBE')?.id || allStations[7].id,
          capacity: 1500,
          currentLoad: 800,
          rating: 3.9,
          licenseExpiry: new Date('2025-05-31'),
          contactPerson: 'Manish Kumar',
          contactPhone: '9876543216',
          email: 'support@railrestro.com',
        },
      ]
    });

    // Get all vendors
    const allVendors = await db.vendor.findMany();

    // Create Menu Items
    const menuItems = await db.menuItem.createMany({
      data: [
        // Breakfast items
        { name: 'Veg Breakfast Thali', category: 'BREAKFAST', description: 'Puri, Sabzi, Curd, Pickle', price: 120, veg: true, preparationTime: 15, calories: 650 },
        { name: 'Non-Veg Breakfast Thali', category: 'BREAKFAST', description: 'Egg Curry, Puri, Sabzi, Curd', price: 150, veg: false, preparationTime: 18, calories: 750 },
        { name: 'Idli Sambar', category: 'BREAKFAST', description: 'Soft idlis with sambar and chutney', price: 80, veg: true, preparationTime: 10, calories: 350 },
        { name: 'Masala Dosa', category: 'BREAKFAST', description: 'Crispy dosa with potato filling', price: 90, veg: true, preparationTime: 12, calories: 400 },
        { name: 'Upma', category: 'BREAKFAST', description: 'Semolina preparation with vegetables', price: 60, veg: true, preparationTime: 8, calories: 300 },
        { name: 'Poha', category: 'BREAKFAST', description: 'Flattened rice with onions and peanuts', price: 55, veg: true, preparationTime: 7, calories: 280 },

        // Lunch/Dinner items
        { name: 'Veg Thali', category: 'LUNCH', description: 'Rice, Dal, 2 Sabzis, Roti, Curd, Pickle', price: 180, veg: true, preparationTime: 20, calories: 900 },
        { name: 'Non-Veg Thali', category: 'LUNCH', description: 'Rice, Dal, Chicken Curry, Roti, Curd', price: 250, veg: false, preparationTime: 25, calories: 1100 },
        { name: 'Dal Makhani with Rice', category: 'LUNCH', description: 'Creamy black lentils with steamed rice', price: 160, veg: true, preparationTime: 15, calories: 550 },
        { name: 'Paneer Butter Masala', category: 'LUNCH', description: 'Cottage cheese in tomato gravy', price: 200, veg: true, preparationTime: 18, calories: 650 },
        { name: 'Chicken Biryani', category: 'LUNCH', description: 'Aromatic basmati rice with spiced chicken', price: 280, veg: false, preparationTime: 30, calories: 850 },
        { name: 'Veg Biryani', category: 'LUNCH', description: 'Fragrant rice with mixed vegetables', price: 180, veg: true, preparationTime: 25, calories: 700 },
        { name: 'Egg Curry with Rice', category: 'LUNCH', description: 'Boiled eggs in onion-tomato gravy', price: 140, veg: false, preparationTime: 15, calories: 500 },

        // Snacks
        { name: 'Samosa', category: 'SNACKS', description: 'Crispy pastry with spiced potato filling', price: 25, veg: true, preparationTime: 5, calories: 200 },
        { name: 'Vada Pav', category: 'SNACKS', description: 'Fried potato patty in bun with chutneys', price: 35, veg: true, preparationTime: 6, calories: 280 },
        { name: 'Cutlet', category: 'SNACKS', description: 'Vegetable cutlet with mint chutney', price: 40, veg: true, preparationTime: 7, calories: 220 },
        { name: 'Pakora Plate', category: 'SNACKS', description: 'Mixed vegetable fritters', price: 50, veg: true, preparationTime: 8, calories: 350 },
        { name: 'Bread Omelette', category: 'SNACKS', description: 'Fluffy omelette with bread slices', price: 60, veg: false, preparationTime: 8, calories: 380 },

        // Beverages
        { name: 'Chai', category: 'BEVERAGES', description: 'Indian masala tea', price: 20, veg: true, preparationTime: 3, calories: 80 },
        { name: 'Coffee', category: 'BEVERAGES', description: 'South Indian filter coffee', price: 25, veg: true, preparationTime: 4, calories: 90 },
        { name: 'Lassi', category: 'BEVERAGES', description: 'Sweet yogurt drink', price: 40, veg: true, preparationTime: 3, calories: 180 },
        { name: 'Buttermilk', category: 'BEVERAGES', description: 'Spiced yogurt drink', price: 30, veg: true, preparationTime: 2, calories: 60 },
        { name: 'Mineral Water', category: 'BEVERAGES', description: 'Packaged drinking water 1L', price: 20, veg: true, preparationTime: 0, calories: 0 },

        // Premium items
        { name: 'Rajma Chawal', category: 'LUNCH', description: 'Kidney beans curry with steamed rice', price: 140, veg: true, preparationTime: 18, calories: 550 },
        { name: 'Chole Bhature', category: 'LUNCH', description: 'Spiced chickpeas with fried bread', price: 120, veg: true, preparationTime: 15, calories: 750 },
        { name: 'Fish Curry Thali', category: 'LUNCH', description: 'Fresh fish curry with rice and sides', price: 300, veg: false, preparationTime: 28, calories: 950 },
      ]
    });

    // Get all menu items
    const allMenuItems = await db.menuItem.findMany();

    // Create Routes
    const routes = await db.route.createMany({
      data: [
        {
          name: 'Delhi-Kolkata Main Line',
          code: 'NDLS-HWH-01',
          sourceStationId: allStations.find(s => s.code === 'NDLS')?.id || allStations[0].id,
          destinationStationId: allStations.find(s => s.code === 'HWH')?.id || allStations[3].id,
          distance: 1450,
          duration: 1020,
          cateringZone: 'EAST',
          active: true,
        },
        {
          name: 'Delhi-Mumbai Main Line',
          code: 'NDLS-BCT-01',
          sourceStationId: allStations.find(s => s.code === 'NDLS')?.id || allStations[0].id,
          destinationStationId: allStations.find(s => s.code === 'BCT')?.id || allStations[1].id,
          distance: 1384,
          duration: 960,
          cateringZone: 'WEST',
          active: true,
        },
        {
          name: 'Delhi-Chennai Main Line',
          code: 'NDLS-MAS-01',
          sourceStationId: allStations.find(s => s.code === 'NDLS')?.id || allStations[0].id,
          destinationStationId: allStations.find(s => s.code === 'MAS')?.id || allStations[2].id,
          distance: 2180,
          duration: 1680,
          cateringZone: 'SOUTH',
          active: true,
        },
        {
          name: 'Delhi-Bangalore Main Line',
          code: 'NDLS-SBC-01',
          sourceStationId: allStations.find(s => s.code === 'NDLS')?.id || allStations[0].id,
          destinationStationId: allStations.find(s => s.code === 'SBC')?.id || allStations[4].id,
          distance: 2360,
          duration: 1980,
          cateringZone: 'SOUTH',
          active: true,
        },
        {
          name: 'Mumbai-Bangalore Line',
          code: 'BCT-SBC-01',
          sourceStationId: allStations.find(s => s.code === 'BCT')?.id || allStations[1].id,
          destinationStationId: allStations.find(s => s.code === 'SBC')?.id || allStations[4].id,
          distance: 1150,
          duration: 1380,
          cateringZone: 'SOUTH',
          active: true,
        },
        {
          name: 'Kolkata-Chennai Main Line',
          code: 'HWH-MAS-01',
          sourceStationId: allStations.find(s => s.code === 'HWH')?.id || allStations[3].id,
          destinationStationId: allStations.find(s => s.code === 'MAS')?.id || allStations[2].id,
          distance: 1660,
          duration: 1620,
          cateringZone: 'SOUTH',
          active: true,
        },
        {
          name: 'Delhi-Patna Line',
          code: 'NDLS-PNBE-01',
          sourceStationId: allStations.find(s => s.code === 'NDLS')?.id || allStations[0].id,
          destinationStationId: allStations.find(s => s.code === 'PNBE')?.id || allStations[7].id,
          distance: 998,
          duration: 720,
          cateringZone: 'EAST',
          active: true,
        },
        {
          name: 'Delhi-Jaipur Line',
          code: 'NDLS-JP-01',
          sourceStationId: allStations.find(s => s.code === 'NDLS')?.id || allStations[0].id,
          destinationStationId: allStations.find(s => s.code === 'JP')?.id || allStations[8].id,
          distance: 308,
          duration: 330,
          cateringZone: 'NORTH',
          active: true,
        },
      ]
    });

    // Get all routes
    const allRoutes = await db.route.findMany();

    // Create Orders with various dates for analytics
    const orders = [];
    const orderStatuses = ['DELIVERED', 'DELIVERED', 'DELIVERED', 'DELIVERED', 'CANCELLED', 'PENDING'];
    const paymentMethods = ['UPI', 'CARD', 'CASH', 'WALLET'];

    for (let i = 0; i < 200; i++) {
      const train = allTrains[Math.floor(Math.random() * allTrains.length)];
      const station = allStations[Math.floor(Math.random() * allStations.length)];
      const menuItem = allMenuItems[Math.floor(Math.random() * allMenuItems.length)];
      const vendor = allVendors[Math.floor(Math.random() * allVendors.length)];

      // Generate dates from past 6 months
      const date = new Date();
      date.setDate(date.getDate() - Math.floor(Math.random() * 180));
      date.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));

      const quantity = Math.floor(Math.random() * 3) + 1;
      const status = orderStatuses[Math.floor(Math.random() * orderStatuses.length)];

      orders.push({
        orderNumber: `ORD${String(10000 + i).padStart(6, '0')}`,
        trainId: train.id,
        stationId: station.id,
        vendorId: vendor.id,
        menuItemId: menuItem.id,
        quantity,
        totalAmount: menuItem.price * quantity,
        status,
        paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
        coachNumber: `${String.fromCharCode(65 + Math.floor(Math.random() * 10))}${Math.floor(Math.random() * 10) + 1}`,
        seatNumber: Math.floor(Math.random() * 72) + 1,
        passengerName: `Passenger ${i + 1}`,
        passengerPhone: `98${String(Math.floor(Math.random() * 100000000)).padStart(8, '0')}`,
        createdAt: date,
        updatedAt: date,
      });
    }

    await db.order.createMany({ data: orders });

    // Create Vendor Menu Item mappings
    for (const vendor of allVendors) {
      // Assign random menu items to each vendor
      const vendorItems = allMenuItems
        .filter(() => Math.random() > 0.3) // 70% of items available at each vendor
        .map(item => ({
          vendorId: vendor.id,
          menuItemId: item.id,
          available: Math.random() > 0.1, // 90% available
          discount: Math.random() > 0.8 ? Math.floor(Math.random() * 20) + 5 : 0, // 20% have discount
        }));

      if (vendorItems.length > 0) {
        await db.vendorMenuItem.createMany({ data: vendorItems });
      }
    }

    // Create Route Stations (intermediate stops)
    for (const route of allRoutes) {
      // Add some intermediate stations to each route
      const intermediateStations = allStations
        .filter(s => s.id !== route.sourceStationId && s.id !== route.destinationStationId)
        .sort(() => Math.random() - 0.5)
        .slice(0, Math.floor(Math.random() * 3) + 1);

      for (let i = 0; i < intermediateStations.length; i++) {
        const station = intermediateStations[i];
        await db.routeStation.create({
          data: {
            routeId: route.id,
            stationId: station.id,
            sequence: i + 1,
            arrivalTime: `${String(10 + i * 2).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
            departureTime: `${String(10 + i * 2).padStart(2, '0')}:${String(Math.floor(Math.random() * 60) + 5).padStart(2, '0')}`,
            haltDuration: Math.floor(Math.random() * 10) + 5,
            distance: Math.floor(Math.random() * 500) + 100,
          }
        });
      }
    }

    // Get counts for response
    const stats = {
      stations: await db.station.count(),
      trains: await db.train.count(),
      vendors: await db.vendor.count(),
      menuItems: await db.menuItem.count(),
      routes: await db.route.count(),
      orders: await db.order.count(),
      vendorMenuItems: await db.vendorMenuItem.count(),
    };

    console.log('Database setup complete:', stats);

    return NextResponse.json({
      success: true,
      message: 'Database setup completed successfully',
      stats
    });

  } catch (error) {
    console.error('Setup error:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
      stack: process.env.NODE_ENV === 'development' ? (error instanceof Error ? error.stack : undefined) : undefined
    }, { status: 500 });
  }
}
