require('dotenv').config();
const mongoose = require('mongoose');
const Item = require('./models/Item');

const sampleItems = [
  // Recyclable items
  { name: 'plastic bottle', category: 'recyclable' },
  { name: 'glass bottle', category: 'recyclable' },
  { name: 'aluminum can', category: 'recyclable' },
  { name: 'newspaper', category: 'recyclable' },
  { name: 'cardboard box', category: 'recyclable' },
  { name: 'paper', category: 'recyclable' },
  { name: 'magazine', category: 'recyclable' },
  { name: 'metal can', category: 'recyclable' },
  { name: 'plastic container', category: 'recyclable' },
  { name: 'glass jar', category: 'recyclable' },
  
  // Wet/Organic waste
  { name: 'banana peel', category: 'wet' },
  { name: 'apple core', category: 'wet' },
  { name: 'vegetable scraps', category: 'wet' },
  { name: 'food waste', category: 'wet' },
  { name: 'tea bag', category: 'wet' },
  { name: 'coffee grounds', category: 'wet' },
  { name: 'egg shells', category: 'wet' },
  { name: 'fruit peels', category: 'wet' },
  { name: 'leaves', category: 'wet' },
  { name: 'flowers', category: 'wet' },
  
  // Dry waste
  { name: 'styrofoam', category: 'dry' },
  { name: 'plastic bag', category: 'dry' },
  { name: 'broken ceramics', category: 'dry' },
  { name: 'diapers', category: 'dry' },
  { name: 'cigarette butts', category: 'dry' },
  { name: 'wrapper', category: 'dry' },
  { name: 'tissue paper', category: 'dry' },
  { name: 'paper towel', category: 'dry' },
  { name: 'wax paper', category: 'dry' },
  { name: 'cotton swabs', category: 'dry' }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/smart_waste');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Item.deleteMany({});
    console.log('Cleared existing items');

    // Insert sample data
    await Item.insertMany(sampleItems);
    console.log(`Successfully added ${sampleItems.length} items to the database`);

    mongoose.connection.close();
    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
