const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

function registerUser(req,res){
    const{username,email,password}=req.body;

    if(!username || !email || !password){
        return res.status(400).json({
            message:"All fields are required"
        });
    }

    if(!username.trim() || !email.trim() || !password.trim()){
        return res.status(400).json({
            message:"Fields cannot contain only spaces"
        });
    }

    userModel.getUserByEmail(email.trim().toLowerCase(),async(err,result)=>{
        if(err){
            return res.status(500).json({
                message:"Error checking user"
            });

        }
        
        if(result.length > 0){
            return res.status(409).json({
                message:"Email already registered"
            });

        }

        try{
            const hashedPassword = await bcrypt.hash(password,10);

            userModel.createUser(
                username.trim(),
                    email.trim().toLowerCase(),
                    hashedPassword,
                    (err,result)=>{

                        if(err){
                            return res.status(500).json({
                                message:"Error registering user"
                            });
                        }
                        return res.status(201).json({
                            message:"User registered successfully",
                            userId:result.insertId
                        });
                    }
    );
            }
            catch(error){
                return res.status(500).json({
                    message:"Password hashing failed"
                });
            }
        });
    }

    function loginUser(req,res){
        const {email,password}=req.body;

        if(!email || !password){
            return res.status(400).json({
                message:"Email and password are required"
            });
        }

        userModel.getUserByEmail(email.trim().toLowerCase(),async(err,result)=>{
            if(err){
                return res.status(500).json({
                    message:"Error fetching user"
                });
            }
            if(result.length===0){
                return res.status(401).json({
                    message:"Invalid email or password"
                });
            }
            try{
                const user = result[0];
                const isPasswordValid = await bcrypt.compare(
                    password,
                    user.password
                );
                if(!isPasswordValid){
                    return res.status(401).json({
                        message:"Invalid email or password"
                    });
                }
                const token = jwt.sign(
                    {
                        id:user.id,
                        email:user.email
                    },
                    process.env.JWT_SECRET,
                    {
                        expiresIn:"1h"

                    }
                );
                return res.status(200).json({
                    message:"Login Successful",
                    token:token
                });

            }catch(error){
                
                return res.status(500).json({
                    message:"Login failed"
                });
            }

        });
    }

    module.exports = {
        registerUser,
        loginUser
    };
            
                            
