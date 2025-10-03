/**
 * Method
 */

async function createUsers (name, email, password ) {

    await user.save();
    console.log("New user:"+ name + "Email: " + email);
}

async function listUsers () {

    let users = await users.find({}, {name:1, email:1, _id:0});
    console.log(users);
}

async function updateUsers (name, newname) {

    const user = await user.updateOne({ name: name}, {$set: {name: newname}});
    console.log("Update user :"+ name + "to: " + newname);
}

async function deleteUsers () {

    const user = await UserActivation.deleteMany({});
    console.log("Delete all users");
}
