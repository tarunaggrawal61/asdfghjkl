const Sequelize = require('../Config/db.config');
const {DataTypes}= require('sequelize');
const Product=Sequelize.define("Product",{
    name:{
        type:DataTypes.STRING,
        allowNull:false
        },
        title:{
            type:DataTypes.STRING,
            allowNull:false,
            unique:true
        },
        description:{
            type:DataTypes.STRING,
            allowNull:false
        },
        price:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        discount:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        images:{
            type:DataTypes.STRING,
            allowNull:true
        },
        category:{
            type:DataTypes.STRING,
            allowNull:true
        }
});
Product.sync({force:false})
try{
    console.log('table data syn succfull')
}
catch(error){
    console.log('error')
}
module.exports = Product