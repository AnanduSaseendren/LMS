export const instructorOnly = (res,req,next)=>{

    if(req.user.role !== "instruction"){
        return res.status(403).json({message:"Instruction access only"});

    }
    next();
};