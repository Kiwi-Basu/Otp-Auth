const express = require("express");
require("dotenv").config();
const sendEmail = require("./sendEmail");
const cors = require("cors");


const verifyOTP = []

const app = express();



app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(cors(
  {
    origin : "http://localhost:5173",
     methods: ["GET", "POST", "PUT", "DELETE"],
    credentials : true
  }
))



app.get("/register" ,async (req,res) => {
  res.render("email.ejs");
})



app.get("/",async (req,res) => {
  res.status(200).json({message : "This is test route"});
})

app.post("/sendEmail",async (req,res) => {

  const {email} = req.body; 
  console.log("email",email);
  const Otp = Math.floor(100000 + Math.random() * 900000);

  verifyOTP.push(Otp);

  const subject = "Email Verification ";

  const message = `Your OTP is ${Otp}`;
 
  await sendEmail(email,subject,message);
  console.log(`email sent to the user and the otp is ${Otp}`);
  res.status(200).json({message : "Email sent successfully",success : true});
})

app.post("/verifyOtp", async (req, res) => {
  const {Otp} = req.body;

  if (!Otp) {
    return res.status(400).json({message : "Otp is required"});
  }
  
  if(Otp != verifyOTP[verifyOTP.length -1]) {
    return res.status(400).json({message : "Invalid Otp"});
  } 
  res.status(200).json({message : "Otp is verified",success : true});
  
})

app.post("/resendOtp",async(req,res) => {
  const {email} = req.body;
  if(!email) {
    return res.status(400).json({message : "Email is required"});
  }

  const Otp = Math.floor(100000 + Math.random() * 900000);
  verifyOTP.push(Otp);

  const subject = "Email Verification";
  const message = `Your OTP is ${Otp}`;

  await sendEmail(email,subject,message);
  console.log(`email sent to the user and the otp is ${Otp}`);
  res.status(200).json({message : "Email sent successfully",success : true});
})


PORT = process.env.PORT || 4000
app.listen(PORT ,()=> {
  console.log("server is running on",PORT )
})