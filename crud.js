const { connectDB, mongoose } = require('./db');
const User = require('./user');
const Task = require('./task');

async function main () {
    // create 
    const feisal = await User.create ({name: "feisal", email: "feisal@example.com"})
    console.log('created user:', feisal);
      

    // read
    const allUsers = await User.find.select ('name email')
    console.log('all users:', allUsers);

    // update 
    await User.updateOne({name: "abdi farah"}, {email: "abdikeshadi32@gmail.com", role: "admin"});
    console.log('updated user to admin');

    // delete
    await deleteOne ({name: "john doe"});
    console.log('deleted user john doe');

    // aggregate
    const usercount = await Task.aggregate ([
        { $group: {_id: "status", total : {$sum: 1 }}}
    ])
 await moongoose.disconnect();

}
