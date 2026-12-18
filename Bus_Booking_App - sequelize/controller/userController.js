const User = require('../models/userModels');

const getUser = async (req, res) => {
    try{
        const user = await User.findAll();
        res.status(200).send(user);
    }
    catch(err){
        res.status(500).send(err.message);
    }
}

const addUser = async (req, res) =>{
    try {
        const {name, email} =  req.body;

        const users = await User.create({
            name: name,
            email: email
        })

        res.status(201).send(`Create User: ${users} successfully`);
    } catch (error) {
        res.status(500).send(error.message);
    }
}

module.exports = {
    getUser,
    addUser
}