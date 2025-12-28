const { connectDB, mongoose } = require('./db');
const User = require('./user');
const Task = require('./task'); // ✅ must match exact filename

async function main () {
    await connectDB();

await User.deleteMany({}); // ⚠️ deletes all users

   await  User.insertMany([
  { name: 'john doe', email: 'john@example.com' },
  { name: 'abdi faraha', email: 'abdikeshadi32@gmail.com' }
   ]);
 
  await Task.insertMany([
  {
    title: 'task 1',
    description: 'first task',
    status: 'todo',
    owner: 'john doe'
  },
  {
    title: 'landcane task',
    description: 'second task',
    status: 'todo',
    owner: 'abdi faraha'
  }
]);
 
    console.log('data seeded successfully')
    mongoose.disconnect();
} 
main();
 