const mongose = require('mongoose');

//Creating a user schema
const userSchema = new mongose.Schema({
    firstname: { type: String, required: true },
    email: { type: String, require: true, unique: true},
    password: { type: String, require: true},
    age: { type: Number, min: 7, max: 120 }

});

const User = mongoose.model('Users', userSchema);