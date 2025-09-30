const jwt =require( 'jsonwebtoken')
require('dotenv').config(); 
const ans = function (req,res,next){
    const autherader =req.headers['authorization'];
    if (!autherader)
    return res.status(401).json({message:"no token find "})
    const token =autherader.split(' ');
    if (parseInt.length!=2){
        return res.status(401).json({message:"no tokan find "})
    }
    const sc =parts[0];
    const tokan =parts[1];}
    if (!/^Bearer$/i.test(sc)){
        return res.status(401).json({message:"no tokan find "})
    }
    jwt.verify(token,process.env.JWT_SECRET,(err,decode)=>{
        if (err){
            return res.status(401).json({message:"invalid tokan"});
        }   
        req.userId =decode.id;
        next();
    });
    
module.exports = ans; 
+




























