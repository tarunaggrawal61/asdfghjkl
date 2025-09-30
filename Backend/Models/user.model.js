// name , email, password , mobile number , profile photos 
const Sequelize = require('../Config/db.config');
const {DataTypes} = require('sequelize')
const User = Sequelize.define("User",
    
    {
      name:{
         type:DataTypes.STRING,
        
          allowNull:false

      },
      email:{
          type:DataTypes.STRING,
          allowNull:true
      },
      password:{
        type:DataTypes.STRING,
        allowNull:false


      },
      profilephoto:{
        type:DataTypes.STRING,
        allowNull:true
      }

});

User.sync({force:false})
try{
  console.log('databse syn succfull')}
catch{console.log('error')}
module.exports = User