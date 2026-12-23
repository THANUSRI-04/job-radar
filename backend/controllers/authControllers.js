const db = require("../config/db");
const bcrypt = require("bcrypt");

const register = async (req,res)=>{

    try{
        const {fullName,password,email} = req.body;

        if(!fullName || !email || !password){
            return res.status(400).json({message:"All fields are required"});
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const sql = "INSERT INTO users (full_name,email,password) VALUES (?,?,?)";

        db.query(sql,[fullName,email,hashedPassword],(err,result)=>{
            
            console.log("Database Error:", err);

            if(err){
                if(err.code === "ER_DUP_ENTRY"){
                    return res.status(409).json({
                        message:"Email already registered"
                    });
                }
            }
            return res.status(201).json({
                message:"Registration successful",
                userId:result.insertId
            })
        })
    }catch(error){
        console.log("Database Error:", error);
        res.status(500).json({
            message:"server error"
        });
    }

};

const jwt = require("jsonwebtoken");

const login = async (req,res)=>{
    try{
        const {email,password} = req.body;

        if(!email || !password){
            return res.status(400).json({
                message:"Email and password required"
            });
        }

        const sql = "SELECT * FROM users WHERE email = ?";

        db.query(sql,[email],async (err,result)=>{
            if(err){
                return res.status(500).json({
                    message:"Database error"
                });
            }

            if(result.length==0){
                return res.status(404).json({
                    message:"User not found"
                });
            }
            console.log(result);
            const user = result[0];

            const isMatch = await bcrypt.compare(password,user.password);

            if(!isMatch){
                return res.status(401).json({
                    message:"Invalid email or password"
                });
            }

            const userPayload = {
                id:user.id,
                email:user.email
            }
            const token = jwt.sign(userPayload,process.env.JWT_SECRET,{expiresIn:'1d'});

            return res.status(200).json({
                message:"Login successful",
                token:token
            });
        })
    }catch(error){
        return res.status(500).json({
            message:"Server error"
        });
    }
}

const getProfile = async (req,res) => {
    try{
        const sql = "SELECT id,full_name,email FROM users WHERE id = ?";

        db.query(sql,[req.user.id],(err,result)=>{
            if(err){
                return res.status(500).json({
                    message:"Database error"
                });
            }
            if(result.length===0){
                return res.status(404).json({
                    message:"User not found"
                });
            }

            return res.status(200).json({
                user:result[0]
            });
        })
    }catch(error){
        return res.status(500).json({
            message: "Server error"
        });
    }
}
module.exports = {register,login,getProfile};