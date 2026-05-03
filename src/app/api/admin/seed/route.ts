import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// Production seed endpoint - SECURE with secret key
// Call this ONCE after deployment to populate the database
// Usage: POST /api/admin/seed with { "secret": "your-seed-secret" }

export async function POST(request: NextRequest) {
  try {
    // Security check - must provide the correct secret
    const body = await request.json();
    const { secret } = body;

    // Use SEED_SECRET environment variable for security
    // Set this in Vercel Dashboard > Settings > Environment Variables
    if (secret !== process.env.SEED_SECRET) {
      return NextResponse.json(
        { error: 'Unauthorized - Invalid seed secret' },
        { status: 401 }
      );
    }

    console.log('🌱 Starting production seed...');

    // Clear existing data (in correct order due to foreign keys)
    console.log('Cleaning existing data...');
    await db.sale.deleteMany();
    await db.vendorPerformance.deleteMany();
    await db.inventory.deleteMany();
    await db.forecast.deleteMany();
    await db.kPI.deleteMany();
    await db.aBTest.deleteMany();
    await db.processStep.deleteMany();
    await db.train.deleteMany();
    await db.menuItem.deleteMany();
    await db.vendor.deleteMany();
    await db.station.deleteMany();
    await db.route.deleteMany();

    console.log('Creating stations...');
    const stations = await Promise.all([
      db.station.create({
        data: { name: 'New Delhi', code: 'NDLS', city: 'New Delhi', state: 'Delhi', zone: 'NR', platformCount: 16, footfall: 500000 },
      }),
      db.station.create({
        data: { name: 'Mumbai Central', code: 'MMCT', city: 'Mumbai', state: 'Maharashtra', zone: 'WR', platformCount: 10, footfall: 350000 },
      }),
      db.station.create({
        data: { name: 'Howrah Junction', code: 'HWH', city: 'Kolkata', state: 'West Bengal', zone: 'ER', platformCount: 23, footfall: 450000 },
      }),
      db.station.create({
        data: { name: 'Chennai Central', code: 'MAS', city: 'Chennai', state: 'Tamil Nadu', zone: 'SR', platformCount: 17, footfall: 300000 },
      }),
      db.station.create({
        data: { name: 'Bangalore City Junction', code: 'SBC', city: 'Bangalore', state: 'Karnataka', zone: 'SWR', platformCount: 10, footfall: 250000 },
      }),
      db.station.create({
        data: { name: 'Secunderabad Junction', code: 'SC', city: 'Hyderabad', state: 'Telangana', zone: 'SCR', platformCount: 10, footfall: 200000 },
      }),
      db.station.create({
        data: { name: 'Ahmedabad Junction', code: 'ADI', city: 'Ahmedabad', state: 'Gujarat', zone: 'WR', platformCount: 12, footfall: 180000 },
      }),
      db.station.create({
        data: { name: 'Jaipur Junction', code: 'JP', city: 'Jaipur', state: 'Rajasthan', zone: 'NWR', platformCount: 8, footfall: 150000 },
      }),
      db.station.create({
        data: { name: 'Lucknow Junction', code: 'LKO', city: 'Lucknow', state: 'Uttar Pradesh', zone: 'NR', platformCount: 10, footfall: 160000 },
      }),
      db.station.create({
        data: { name: 'Patna Junction', code: 'PNBE', city: 'Patna', state: 'Bihar', zone: 'ECR', platformCount: 10, footfall: 180000 },
      }),
    ]);

    console.log('Creating routes...');
    const routes = await Promise.all([
      db.route.create({
        data: { name: 'Rajdhani Express - Delhi to Mumbai', code: 'NDLS-MMCT', origin: 'New Delhi', destination: 'Mumbai Central', distance: 1384, duration: 15.5 },
      }),
      db.route.create({
        data: { name: 'Rajdhani Express - Delhi to Kolkata', code: 'NDLS-HWH', origin: 'New Delhi', destination: 'Howrah Junction', distance: 1451, duration: 17 },
      }),
      db.route.create({
        data: { name: 'Shatabdi Express - Delhi to Jaipur', code: 'NDLS-JP', origin: 'New Delhi', destination: 'Jaipur Junction', distance: 303, duration: 4 },
      }),
      db.route.create({
        data: { name: 'Duronto Express - Mumbai to Ahmedabad', code: 'MMCT-ADI', origin: 'Mumbai Central', destination: 'Ahmedabad Junction', distance: 492, duration: 6 },
      }),
      db.route.create({
        data: { name: 'Rajdhani Express - Delhi to Chennai', code: 'NDLS-MAS', origin: 'New Delhi', destination: 'Chennai Central', distance: 2182, duration: 28 },
      }),
      db.route.create({
        data: { name: 'Shatabdi Express - Chennai to Bangalore', code: 'MAS-SBC', origin: 'Chennai Central', destination: 'Bangalore City Junction', distance: 350, duration: 5 },
      }),
      db.route.create({
        data: { name: 'Duronto Express - Howrah to Chennai', code: 'HWH-MAS', origin: 'Howrah Junction', destination: 'Chennai Central', distance: 1663, duration: 23 },
      }),
      db.route.create({
        data: { name: 'Express - Delhi to Lucknow', code: 'NDLS-LKO', origin: 'New Delhi', destination: 'Lucknow Junction', distance: 498, duration: 6.5 },
      }),
    ]);

    console.log('Creating trains...');
    const trains = await Promise.all([
      db.train.create({
        data: { number: '12952', name: 'Mumbai Rajdhani', type: 'Rajdhani', routeId: routes[0].id, capacity: 632, frequency: 'Daily', departureTime: '16:55', arrivalTime: '08:35' },
      }),
      db.train.create({
        data: { number: '12302', name: 'Kolkata Rajdhani', type: 'Rajdhani', routeId: routes[1].id, capacity: 632, frequency: 'Daily', departureTime: '16:55', arrivalTime: '09:55' },
      }),
      db.train.create({
        data: { number: '12015', name: 'Jaipur Shatabdi', type: 'Shatabdi', routeId: routes[2].id, capacity: 458, frequency: 'Daily', departureTime: '06:05', arrivalTime: '10:25' },
      }),
      db.train.create({
        data: { number: '12290', name: 'Mumbai Duronto', type: 'Duronto', routeId: routes[3].id, capacity: 512, frequency: 'Daily', departureTime: '23:00', arrivalTime: '05:00' },
      }),
      db.train.create({
        data: { number: '12434', name: 'Chennai Rajdhani', type: 'Rajdhani', routeId: routes[4].id, capacity: 632, frequency: 'Daily', departureTime: '16:10', arrivalTime: '20:10' },
      }),
      db.train.create({
        data: { number: '12207', name: 'Bangalore Shatabdi', type: 'Shatabdi', routeId: routes[5].id, capacity: 458, frequency: 'Daily', departureTime: '06:00', arrivalTime: '11:00' },
      }),
      db.train.create({
        data: { number: '12245', name: 'Chennai Duronto', type: 'Duronto', routeId: routes[6].id, capacity: 512, frequency: 'Tue, Sat', departureTime: '15:10', arrivalTime: '14:10' },
      }),
      db.train.create({
        data: { number: '12562', name: 'Lucknow Swaran Shatabdi', type: 'Shatabdi', routeId: routes[7].id, capacity: 458, frequency: 'Daily', departureTime: '06:10', arrivalTime: '12:40' },
      }),
      db.train.create({
        data: { number: '12309', name: 'Rajendra Nagar Express', type: 'Express', routeId: routes[7].id, capacity: 750, frequency: 'Daily', departureTime: '20:40', arrivalTime: '05:10' },
      }),
      db.train.create({
        data: { number: '12381', name: 'Poorva Express', type: 'Superfast', routeId: routes[1].id, capacity: 680, frequency: 'Daily', departureTime: '17:40', arrivalTime: '17:10' },
      }),
    ]);

    console.log('Creating menu items...');
    const menuItems = await Promise.all([
      db.menuItem.create({
        data: { name: 'Veg Thali', category: 'Main Course', price: 120, cuisine: 'North Indian', isVeg: true, isAvailable: true, preparationTime: 15, shelfLife: 4 },
      }),
      db.menuItem.create({
        data: { name: 'Non-Veg Thali', category: 'Main Course', price: 150, cuisine: 'North Indian', isVeg: false, isAvailable: true, preparationTime: 20, shelfLife: 4 },
      }),
      db.menuItem.create({
        data: { name: 'Masala Dosa', category: 'Breakfast', price: 80, cuisine: 'South Indian', isVeg: true, isAvailable: true, preparationTime: 10, shelfLife: 2 },
      }),
      db.menuItem.create({
        data: { name: 'Idli Sambar', category: 'Breakfast', price: 60, cuisine: 'South Indian', isVeg: true, isAvailable: true, preparationTime: 8, shelfLife: 2 },
      }),
      db.menuItem.create({
        data: { name: 'Poha', category: 'Breakfast', price: 50, cuisine: 'North Indian', isVeg: true, isAvailable: true, preparationTime: 10, shelfLife: 3 },
      }),
      db.menuItem.create({
        data: { name: 'Paneer Butter Masala with Rice', category: 'Main Course', price: 180, cuisine: 'North Indian', isVeg: true, isAvailable: true, preparationTime: 20, shelfLife: 4 },
      }),
      db.menuItem.create({
        data: { name: 'Chicken Curry with Rice', category: 'Main Course', price: 200, cuisine: 'North Indian', isVeg: false, isAvailable: true, preparationTime: 25, shelfLife: 4 },
      }),
      db.menuItem.create({
        data: { name: 'Veg Biryani', category: 'Main Course', price: 150, cuisine: 'Hyderabadi', isVeg: true, isAvailable: true, preparationTime: 25, shelfLife: 5 },
      }),
      db.menuItem.create({
        data: { name: 'Chicken Biryani', category: 'Main Course', price: 200, cuisine: 'Hyderabadi', isVeg: false, isAvailable: true, preparationTime: 30, shelfLife: 5 },
      }),
      db.menuItem.create({
        data: { name: 'Samosa', category: 'Snacks', price: 30, cuisine: 'North Indian', isVeg: true, isAvailable: true, preparationTime: 5, shelfLife: 3 },
      }),
      db.menuItem.create({
        data: { name: 'Vada Pav', category: 'Snacks', price: 35, cuisine: 'Maharashtrian', isVeg: true, isAvailable: true, preparationTime: 5, shelfLife: 2 },
      }),
      db.menuItem.create({
        data: { name: 'Bread Omelette', category: 'Breakfast', price: 60, cuisine: 'Continental', isVeg: false, isAvailable: true, preparationTime: 8, shelfLife: 2 },
      }),
      db.menuItem.create({
        data: { name: 'Chole Bhature', category: 'Main Course', price: 100, cuisine: 'Punjabi', isVeg: true, isAvailable: true, preparationTime: 15, shelfLife: 4 },
      }),
      db.menuItem.create({
        data: { name: 'Rajma Rice', category: 'Main Course', price: 90, cuisine: 'North Indian', isVeg: true, isAvailable: true, preparationTime: 15, shelfLife: 4 },
      }),
      db.menuItem.create({
        data: { name: 'Tea', category: 'Beverages', price: 20, cuisine: 'General', isVeg: true, isAvailable: true, preparationTime: 3, shelfLife: 1 },
      }),
      db.menuItem.create({
        data: { name: 'Coffee', category: 'Beverages', price: 25, cuisine: 'General', isVeg: true, isAvailable: true, preparationTime: 3, shelfLife: 1 },
      }),
      db.menuItem.create({
        data: { name: 'Lassi', category: 'Beverages', price: 40, cuisine: 'Punjabi', isVeg: true, isAvailable: true, preparationTime: 5, shelfLife: 2 },
      }),
      db.menuItem.create({
        data: { name: 'Gulab Jamun', category: 'Dessert', price: 40, cuisine: 'North Indian', isVeg: true, isAvailable: true, preparationTime: 5, shelfLife: 6 },
      }),
      db.menuItem.create({
        data: { name: 'Ice Cream', category: 'Dessert', price: 50, cuisine: 'General', isVeg: true, isAvailable: true, preparationTime: 2, shelfLife: 8 },
      }),
      db.menuItem.create({
        data: { name: 'Premium Thali (Rajdhani Special)', category: 'Combo', price: 250, cuisine: 'North Indian', isVeg: true, isAvailable: true, preparationTime: 20, shelfLife: 4 },
      }),
    ]);

    console.log('Creating vendors...');
    const vendors = await Promise.all([
      db.vendor.create({
        data: { name: 'Delhi Railway Kitchen', code: 'DRK', type: 'Kitchen', region: 'North', rating: 4.2, active: true, contactEmail: 'drk@irctc.co.in', contactPhone: '011-23456789', address: 'Near New Delhi Station, Delhi' },
      }),
      db.vendor.create({
        data: { name: 'Mumbai Catering Services', code: 'MCS', type: 'Kitchen', region: 'West', rating: 4.0, active: true, contactEmail: 'mcs@irctc.co.in', contactPhone: '022-23456789', address: 'Mumbai Central, Mumbai' },
      }),
      db.vendor.create({
        data: { name: 'Kolkata Food Junction', code: 'KFJ', type: 'Kitchen', region: 'East', rating: 3.8, active: true, contactEmail: 'kfj@irctc.co.in', contactPhone: '033-23456789', address: 'Howrah Station, Kolkata' },
      }),
      db.vendor.create({
        data: { name: 'Chennai Catering Co.', code: 'CCC', type: 'Kitchen', region: 'South', rating: 4.1, active: true, contactEmail: 'ccc@irctc.co.in', contactPhone: '044-23456789', address: 'Chennai Central, Chennai' },
      }),
      db.vendor.create({
        data: { name: 'Bangalore Meals Express', code: 'BME', type: 'Base Kitchen', region: 'South', rating: 4.3, active: true, contactEmail: 'bme@irctc.co.in', contactPhone: '080-23456789', address: 'Bangalore Junction' },
      }),
      db.vendor.create({
        data: { name: 'Jaipur Catering Hub', code: 'JCH', type: 'Kitchen', region: 'North', rating: 3.9, active: true, contactEmail: 'jch@irctc.co.in', contactPhone: '0141-2345678', address: 'Jaipur Junction' },
      }),
      db.vendor.create({
        data: { name: 'Ahmedabad Food Services', code: 'AFS', type: 'Kitchen', region: 'West', rating: 4.0, active: true, contactEmail: 'afs@irctc.co.in', contactPhone: '079-23456789', address: 'Ahmedabad Junction' },
      }),
      db.vendor.create({
        data: { name: 'Hyderabad Kitchen Central', code: 'HKC', type: 'Base Kitchen', region: 'South', rating: 4.4, active: true, contactEmail: 'hkc@irctc.co.in', contactPhone: '040-23456789', address: 'Secunderabad Junction' },
      }),
      db.vendor.create({
        data: { name: 'Lucknow Catering Pvt Ltd', code: 'LCPL', type: 'Kitchen', region: 'North', rating: 3.7, active: true, contactEmail: 'lcpl@irctc.co.in', contactPhone: '0522-2345678', address: 'Lucknow Junction' },
      }),
      db.vendor.create({
        data: { name: 'Patna Railway Catering', code: 'PRC', type: 'Kitchen', region: 'East', rating: 3.5, active: true, contactEmail: 'prc@irctc.co.in', contactPhone: '0612-2345678', address: 'Patna Junction' },
      }),
    ]);

    console.log('Creating vendor performances...');
    for (const vendor of vendors) {
      await db.vendorPerformance.create({
        data: {
          vendorId: vendor.id,
          date: new Date(),
          onTimeDelivery: 75 + Math.random() * 20,
          qualityScore: 70 + Math.random() * 25,
          fillRate: 80 + Math.random() * 15,
          complaintRate: Math.random() * 5,
          costEfficiency: 70 + Math.random() * 20,
          overallScore: 70 + Math.random() * 25,
        },
      });
    }

    console.log('Creating inventory...');
    await Promise.all([
      db.inventory.create({ data: { stationId: stations[0].id, vendorId: vendors[0].id, itemCategory: 'Meals', currentStock: 500, minStock: 100, maxStock: 1000, status: 'Adequate' } }),
      db.inventory.create({ data: { stationId: stations[1].id, vendorId: vendors[1].id, itemCategory: 'Meals', currentStock: 400, minStock: 100, maxStock: 800, status: 'Adequate' } }),
      db.inventory.create({ data: { stationId: stations[2].id, vendorId: vendors[2].id, itemCategory: 'Meals', currentStock: 80, minStock: 100, maxStock: 800, status: 'Low' } }),
      db.inventory.create({ data: { stationId: stations[3].id, vendorId: vendors[3].id, itemCategory: 'Meals', currentStock: 450, minStock: 100, maxStock: 900, status: 'Adequate' } }),
      db.inventory.create({ data: { stationId: stations[4].id, vendorId: vendors[4].id, itemCategory: 'Meals', currentStock: 50, minStock: 100, maxStock: 600, status: 'Critical' } }),
      db.inventory.create({ data: { stationId: stations[0].id, vendorId: vendors[0].id, itemCategory: 'Beverages', currentStock: 300, minStock: 50, maxStock: 500, status: 'Adequate' } }),
      db.inventory.create({ data: { stationId: stations[1].id, vendorId: vendors[1].id, itemCategory: 'Snacks', currentStock: 200, minStock: 50, maxStock: 400, status: 'Adequate' } }),
      db.inventory.create({ data: { stationId: stations[2].id, vendorId: vendors[2].id, itemCategory: 'Beverages', currentStock: 40, minStock: 50, maxStock: 300, status: 'Low' } }),
    ]);

    console.log('Creating sales data...');
    const salesData = [];
    const today = new Date();
    
    for (let day = 0; day < 30; day++) {
      const date = new Date(today);
      date.setDate(date.getDate() - day);
      
      for (const train of trains) {
        for (const menuItem of menuItems.slice(0, 10)) {
          const quantity = Math.floor(Math.random() * 50) + 10;
          salesData.push({
            date,
            routeId: train.routeId,
            trainId: train.id,
            menuItemId: menuItem.id,
            quantity,
            revenue: quantity * menuItem.price,
            wastage: Math.floor(quantity * (Math.random() * 0.1)),
            complaints: Math.floor(quantity * (Math.random() * 0.02)),
            occupancy: 60 + Math.random() * 35,
          });
        }
      }
    }

    await db.sale.createMany({ data: salesData });

    console.log('Creating KPIs...');
    for (let day = 0; day < 30; day++) {
      const date = new Date(today);
      date.setDate(date.getDate() - day);
      
      await db.kPI.create({
        data: {
          date,
          fillRate: 85 + Math.random() * 10,
          wastageRate: 3 + Math.random() * 5,
          complaintRate: 1 + Math.random() * 3,
          slaAdherence: 88 + Math.random() * 10,
          costPerMeal: 45 + Math.random() * 15,
          revenue: 1500000 + Math.random() * 500000,
          mealsServed: Math.floor(25000 + Math.random() * 10000),
          customerSatisfaction: 3.8 + Math.random() * 0.8,
        },
      });
    }

    console.log('Creating forecasts...');
    for (let day = 0; day < 14; day++) {
      const date = new Date(today);
      date.setDate(date.getDate() + day);
      
      for (const route of routes) {
        const baseDemand = 3000 + Math.floor(Math.random() * 2000);
        await db.forecast.create({
          data: {
            date,
            routeId: route.id,
            predictedDemand: baseDemand,
            confidenceLevel: 0.85 + Math.random() * 0.1,
            seasonalityFactor: 0.9 + Math.random() * 0.2,
            adjustedDemand: Math.floor(baseDemand * (0.9 + Math.random() * 0.2)),
            factors: JSON.stringify({ weekday: date.getDay(), season: 'normal', events: [] }),
          },
        });
      }
    }

    console.log('Creating A/B Tests...');
    await Promise.all([
      db.aBTest.create({
        data: {
          name: 'Premium Thali Pricing Test',
          description: 'Testing price points for premium thali on Rajdhani routes',
          route: 'NDLS-MMCT',
          testType: 'Pricing',
          variantA: JSON.stringify({ price: 250, description: 'Standard Premium Thali' }),
          variantB: JSON.stringify({ price: 280, description: 'Premium Thali with Dessert' }),
          startDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
          endDate: null,
          status: 'Running',
          winner: null,
          metricsA: JSON.stringify({ revenue: 125000, orders: 500, avgRating: 4.2 }),
          metricsB: JSON.stringify({ revenue: 140000, orders: 520, avgRating: 4.5 }),
          significance: 0.92,
        },
      }),
      db.aBTest.create({
        data: {
          name: 'Breakfast Menu Expansion',
          description: 'Testing new South Indian breakfast options on Chennai route',
          route: 'MAS-SBC',
          testType: 'Menu',
          variantA: JSON.stringify({ items: ['Idli', 'Dosa'], description: 'Standard Breakfast' }),
          variantB: JSON.stringify({ items: ['Idli', 'Dosa', 'Pongal', 'Vada'], description: 'Extended Breakfast' }),
          startDate: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000),
          endDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          status: 'Completed',
          winner: 'B',
          metricsA: JSON.stringify({ revenue: 85000, orders: 1200, avgRating: 4.0 }),
          metricsB: JSON.stringify({ revenue: 110000, orders: 1550, avgRating: 4.6 }),
          significance: 0.95,
        },
      }),
      db.aBTest.create({
        data: {
          name: 'Monsoon Seasonal Menu',
          description: 'Testing monsoon special menu items',
          route: 'NDLS-HWH',
          testType: 'Promotion',
          variantA: JSON.stringify({ promotion: 'None', description: 'Regular menu' }),
          variantB: JSON.stringify({ promotion: 'Monsoon Special', items: ['Pakora', 'Masala Chai', 'Khichdi'] }),
          startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
          endDate: null,
          status: 'Running',
          winner: null,
          metricsA: JSON.stringify({ revenue: 95000, orders: 850, avgRating: 4.1 }),
          metricsB: JSON.stringify({ revenue: 105000, orders: 920, avgRating: 4.4 }),
          significance: 0.78,
        },
      }),
      db.aBTest.create({
        data: {
          name: 'Weekend Special Combo',
          description: 'Testing weekend combo meal pricing',
          route: 'MMCT-ADI',
          testType: 'Pricing',
          variantA: JSON.stringify({ combo: 'Standard', price: 200 }),
          variantB: JSON.stringify({ combo: 'Family Pack', price: 350, servings: 2 }),
          startDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
          endDate: null,
          status: 'Running',
          winner: null,
          metricsA: JSON.stringify({ revenue: 70000, orders: 350, avgRating: 4.0 }),
          metricsB: JSON.stringify({ revenue: 95000, orders: 270, avgRating: 4.3 }),
          significance: 0.85,
        },
      }),
      db.aBTest.create({
        data: {
          name: 'Health Menu Options',
          description: 'Testing health-conscious menu items',
          route: 'NDLS-JP',
          testType: 'Menu',
          variantA: JSON.stringify({ options: 'Regular Menu' }),
          variantB: JSON.stringify({ options: 'Health Menu', items: ['Oats', 'Fruit Bowl', 'Green Tea'] }),
          startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          endDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          status: 'Completed',
          winner: 'B',
          metricsA: JSON.stringify({ revenue: 45000, orders: 600, avgRating: 3.9 }),
          metricsB: JSON.stringify({ revenue: 52000, orders: 680, avgRating: 4.5 }),
          significance: 0.88,
        },
      }),
    ]);

    console.log('Creating process steps...');
    const processSteps = [
      { name: 'Vendor Selection & Ordering', stage: 'Vendor Sourcing', description: 'Select vendors and place orders based on forecasted demand', avgTime: 45, efficiency: 92, bottlenecks: ['Vendor response time variability', 'Manual order processing'], improvements: ['Automated ordering system', 'Vendor performance dashboard'], order: 1 },
      { name: 'Raw Material Procurement', stage: 'Vendor Sourcing', description: 'Source fresh ingredients from certified suppliers', avgTime: 120, efficiency: 88, bottlenecks: ['Supply chain delays', 'Quality verification time'], improvements: ['Pre-approved supplier network', 'Quality checkpoints'], order: 2 },
      { name: 'Food Preparation', stage: 'Kitchen Prep', description: 'Prepare meals in base kitchens following FSSAI guidelines', avgTime: 180, efficiency: 85, bottlenecks: ['Kitchen capacity constraints', 'Staff scheduling'], improvements: ['Kitchen automation', 'Shift optimization'], order: 3 },
      { name: 'Quality Check & Packaging', stage: 'Packaging', description: 'Quality inspection and eco-friendly packaging', avgTime: 30, efficiency: 94, bottlenecks: ['Packaging material availability'], improvements: ['Automated packaging line', 'Just-in-time inventory'], order: 4 },
      { name: 'Station Transfer', stage: 'Station Handover', description: 'Transport food from kitchen to station platforms', avgTime: 60, efficiency: 78, bottlenecks: ['Traffic delays', 'Cold chain maintenance'], improvements: ['Dedicated transport vehicles', 'GPS tracking'], order: 5 },
      { name: 'Platform Delivery', stage: 'Station Handover', description: 'Load meals onto trains at designated stops', avgTime: 15, efficiency: 82, bottlenecks: ['Platform congestion', 'Train delays'], improvements: ['Priority loading zones', 'Real-time train tracking'], order: 6 },
      { name: 'Passenger Service', stage: 'Onboard Delivery', description: 'Serve meals to passengers with order tracking', avgTime: 20, efficiency: 90, bottlenecks: ['Peak hour rush', 'Special meal requests'], improvements: ['Pre-order system', 'Staff training'], order: 7 },
      { name: 'Feedback Collection', stage: 'Feedback Loop', description: 'Collect and analyze passenger feedback', avgTime: 10, efficiency: 75, bottlenecks: ['Low feedback response rate', 'Manual data entry'], improvements: ['Digital feedback kiosks', 'Incentivized surveys'], order: 8 },
    ];

    for (const step of processSteps) {
      await db.processStep.create({
        data: {
          ...step,
          bottlenecks: JSON.stringify(step.bottlenecks),
          improvements: JSON.stringify(step.improvements),
        },
      });
    }

    console.log('✅ Seed completed successfully!');

    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully!',
      data: {
        stations: stations.length,
        routes: routes.length,
        trains: trains.length,
        menuItems: menuItems.length,
        vendors: vendors.length,
        salesData: salesData.length,
        abTests: 5,
        processSteps: processSteps.length,
      },
    });

  } catch (error) {
    console.error('❌ Seed failed:', error);
    return NextResponse.json(
      { error: 'Seed failed', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
