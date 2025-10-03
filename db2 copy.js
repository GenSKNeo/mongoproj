// Connection to the MongoDB database for the project.
const connectDB = async() => {
    const conn = await mongoose.connect('mongodb://localhost:27017/')
    .then( () =>{ console.log('Mongodb Connected!'); } );

    await createUsers('Jill Anne', 'JillAnne@gmail.com', 'password@1234');
    await createUsers('Bruno', 'B123@gmail.com', 'password@1234');
    await listUsers();
    await updateUsers('Bruno', "Prian Brown");
    await listUsers();
}