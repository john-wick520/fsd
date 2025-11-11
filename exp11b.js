const {MongoClient} = require('mongodb');

const url = "mongodb://127.0.0.1:27017/";
const client = new MongoClient(url);

async function run(){
	try{
		await client.connect();
		console.log('Database Connected');

		const db = client.db("college");
		const collection = db.collection("students");

		await collection.insertMany([
			{name:'Adi',age:22,course:'CSE'},
			{name:'Dev',age:20,course:'IT'},
			{name:'Reddy',age:23,course:'CSE'},
			{name:'Vijju',age:18,course:'IT'},
			{name:'Charanu',age:24,course:'CST'}
		]);
		console.log('Sample Documents Inserted');

		const allStudents = await collection.find().toArray();
		console.log("All Students : ",allStudents);
		
		const limitStudents = await collection.find().limit(3).toArray();	
		console.log("First 3 Students : ",limitStudents);

		const sortedStudents = await collection.find().sort({age:-1}).toArray();
		console.log("Ascending Order : ", sortedStudents);

		await collection.createIndex({name : 1});
		console.log("Index created on name");

		const aggregatedData = await collection.aggregate([
			{
				$group:{
					_id : "$course",
					 count : {$sum:1}
				      }
			}
		]).toArray();
		
		console.log("Aggregated Data : ",aggregatedData);		
	
	}catch(err){
		console.log(err);
	}finally{
		await client.close();
	}
	
}

run();