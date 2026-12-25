const mongoose=require("mongoose");
const initdata=require("./data.js");
const Listing=require("../models/listing.js");

main()
.then((res)=>{
    console.log(res);
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlast');
  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

const initDB=async()=>
{
    await Listing.deleteMany();
    initdata.data=initdata.data.map((obj)=>
    ({
        ...obj,
        owner:"6b2bba2eef5bd36b1367738b",
    }));
    await Listing.insertMany(initdata.data);
    console.log("data was intialized");
};

initDB();
