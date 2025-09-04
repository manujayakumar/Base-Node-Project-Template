const {StatusCodes} = require('http-status-codes');

const info = (req, res)=>{
    res.status(StatusCodes.OK).json({
        status: "Success",
        message: "API is live",
        error: {},
        data: {}
    });
}

module.exports=info;