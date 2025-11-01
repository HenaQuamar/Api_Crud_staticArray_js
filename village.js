
const express = require("express");
const mydatabase= require("./mydb");
const app = express();

app.use(express.json());


const villages = [
  {
    id: 6,
    name: "amnour",
    people: 100,
    area: "500km"
  }
];


app.get("/getData", (userRequest,serverResponce) => {
  serverResponce.status(200).json({"data":villages});  
});

app.post("/postData",(userRequest,serverResponce)=>{
  const {name,people,}= userRequest.body
  const nVillage={"name":name,"people":people}
  villages.push (nVillage);
  serverResponce.status(201).json({
    "massage":"postDatabase succesfully"+ villages.length, data: villages})
});

app.put("/dataUpdate",(userRequest,serverResponce)=>{
    const id= userRequest.params;
    const villageData= userRequest.body
    let index=-1;
    for(let i=0; i<villages.length;i++){
      if(id===villages[i].id){
        villages[i]=={...villages[i],...villageData};
        break;
      }
    }
    villages[index]=villageData;
     serverResponce.status(200).json({
    "massage":"updateData succesfully","data":villages[index]

  });


});

app.delete("./deleteData",(userRequest,serverResponce)=>{
    const id= userRequest.params;
    const deleteData= userRequest.body
     let index=-1;
    for(let i=0; i<villages.length;i++){
      if(id===villages[i].id){
        villages[i]=={...villages[i],...deleteData};
        break;
      }
    }
    villages[index]=deleteData;
     serverResponce.json({
      "massage":"updateData succesfully"+villages.length,"data":villages
    });

});


app.post("/insertProduct",(userRequest,serverResponce)=>{
  const {productName,price,productquantity}=userRequest.body;
  const newProduct={productName,price,productquantity};

  const  InsertData= "INSERT INTO product(productName,price,productquantity)VALUES(?,?,?)";

  const productData= [productName,price,productquantity]

 mydatabase.query(InsertData,productData,(error,result)=>{
  if(error){
    console.log("data inserted error"+error);
  }else{
    serverResponce.json(newProduct)
  }

 });  
});


app.listen(7000, () => {
  console.log("Server is running on port 7000");
});

