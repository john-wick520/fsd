const {MongoClient} = require('mongodb'); 

const url = "mongodb://127.0.0.1:27017/";
const client = new MongoClient(url);

async function run(){
	try{
		await client.connect();
		console.log('Successfully Connected');

		const db = client.db("College");
		console.log('DataBase Created');

		const collection = await db.createCollection("students");
		console.log("Collection Created");

		await collection.insertOne({name:'Adi',age:22,course:'CSE'});
		console.log("Document Inserted");

		await collection.drop();
		console.log("Collection Dropped");

		await db.dropDatabase();
		console.log("DataBase Dropped");		
	}catch(err){
		console.log(err);
	}finally{
		await client.close();
	}
}

run();