const getUser = (req, res)=>{
    res.send("Fetching all users");
}

const postUser = (req, res) =>{
    res.send("Adding a new user")
}

const getUserbyId = (req, res) =>{
    const id = parseInt(req.params.id)
    res.send(`Fetching user with ID: ${id}`)
}

module.exports = {
    getUser,
    postUser,
    getUserbyId
}