
const database=require("mysql2");

const myDataBase= database.createConnection({
    host:"localhost",user:"root",database:"moll",password:""
}); 

myDataBase.connect((error)=>{
    if(error){
        console.log("Database connection error"+error);
    }else{
        console.log("database connected");
    }  
});

module.exports=myDataBase;
