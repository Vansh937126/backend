//use any one of these methods to handle async errors in express routes
const asynchandler = (fn) => async(req,res,next)=>{
    try {
        await fn(req,res,next)
    } catch (error) {
        res.status(error.code || 500).json({success:false,message:error.message})
    }
}
const asynchandler2=(requesthandler)=>{
    return (req,res,next)=>{
        Promise.resolve(requesthandler(req,res,next)).catch((err)=>next(err))
    }
}
export {asynchandler,asynchandler2}