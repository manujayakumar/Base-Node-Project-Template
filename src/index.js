const express = require('express');

const {ServerConfig, Logger} = require('./config')
const apiRouter = require('./routes');

const app = express();

app.use('/api', apiRouter);

app.listen(ServerConfig.PORT,()=>{
    console.log(`The server is successfully running on PORT: ${ServerConfig.PORT}`);
    Logger.info("Successfully started the server",{});
});
