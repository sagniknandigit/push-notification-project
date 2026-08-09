import jwt from 'jsonwebtoken'

const verify_jwt = async (req,res,next)=>{
   try {
    const token = req.headers.authorization?.split(" ")[1];
        
     if(!token){
         return res.status(400).json({
             success:false,
             message:'Token not found'
         })
     }
 
     const decoded = jwt.verify(token, process.env.JWT_TOKEN);
     console.log(decoded);
     
    console.log("JWT middleware called");

     req.user = decoded ;
     next();
   } catch (error) {
    res.status(400).json({
        success:false,
        message:'Invalid token'
    })
   }
}

export default verify_jwt;