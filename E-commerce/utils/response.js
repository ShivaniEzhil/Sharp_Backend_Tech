const sendErrorResponse = (res, err)=>{
    const statusCode = err.statusCode;
    const message = err.message;

    res.status(statusCode).json({
        success: false,
        message: message
    })
}

module.exports = {
    sendErrorResponse
}