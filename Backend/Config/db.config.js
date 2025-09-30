// .env file configuration 
require('dotenv').config();

//import sequelize 
const Sequelize = require('sequelize');
//database configuration(setup)
const db = new Sequelize(process.env.dbname,process.env.dbusername,process.env.dbpaasword,{
    host:process.env.host,
    dialect:'mysql'
});
module.exports = db