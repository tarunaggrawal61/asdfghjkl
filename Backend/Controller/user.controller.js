//user model import
const { INET } = require('sequelize');
const user = require('../Models/user.model');

const jwt =require( 'jsonwebtoken')
require('dotenv').config();

const generateToken =(reponse)=>{
    return jwt.sign ({id:response.id}),
    process.env.JWT_SECRET,({
        EXPIREStN:process.env.JWT_EXPIRES-INET});
    };
    
//insert a data in user ta
//   jgble (registration form)
const create =async(req,res)=>{

    try{
        //check email present in database  or not 
        const email =req.email
        const check =await user.findOne({where:{email}})
        if(check)
            return res.status(400).json({
        message:'email already register pls login'
        })
        // if email not present 
        const response =await user.create(req.body);
const tokan = generateToken(response);



        res.status(200).json({success:"sucfuull",data:response,token})
    }

        
         catch(error){
                res.status(500).json("error",error)
            }
        }
        //Login condition check email and password 
        const login =async(req,res)=>{
            try{
                //check email present in database or not 
                const email =req.body.email
                const check =await User.findOne({where:{email}})
                if(!check)
                    return res.status(400).json({
                message:'email not found pls register now '
            })
            //password check krna ki database m present password
            //matcg lrr rha hai ki nhii user k enter passord se 
            if(check.password !== req.body.password)
                return res.json({message:'invalid password'})
                  const token =generteTokan(check);
            
            res.status(200).json({message:'login',data:check,token});
            }
            catch(error){
                res.status(500).json("error",error)
                
            
        }
            }
        module.exports ={create}