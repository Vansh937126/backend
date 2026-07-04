
import DBconnect from "./db/index.js";   
import dotenv from "dotenv"
dotenv.config({path:'./env'})
DBconnect()
.then(process.env.PORT||8000,(port)=>{
    app.listen(process.env.PORT,()=>{console.log(`app listening on port ${process.env.PORT}`);
})
})
.catch((error)=>{
    console.error("error",error)
    throw error
})
/*(async()=>{
    try{await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
    app.on("error",(error)=>{
        console.log("error:",error);
        throw error
    })
    app.listen((process.env.PORT),()=>{console.log(`app listening on port${process.env.PORT}`);
})
   }   catch(error){
        console.error("error",error)
        throw err
    }
})() */