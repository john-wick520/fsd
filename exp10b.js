const {MongoClient} = require('mongodb');

const url = "mongodb://127.0.0.1:27017/";
const client = new MongoClient(url);

const dbName = "College";

async function run(){
	try{
		await client.connect();
		
		const db = client.db(dbName);
		const collection = db.collection("students");

		await collection.insertOne({name:'Adi',age:22,course:'CSE'});
	
		await collection.insertMany([
			{name:'Dev',age:20,course:'IT'},
			{name:'Reddy',age:23,course:'CSE'},
			{name:'Vijju',age:18,course:'IT'},
			{name:'Charanu',age:24,course:'CST'}
		]);
		console.log('Documents Inserted');

		
		const allStudents = await collection.find().toArray();
		console.log('All Students : ', allStudents);

		const cseStudents = await collection.find({course:'CSE'}).toArray();
		console.log('CSE Students : ', cseStudents);

		
		await collection.updateOne(
			{name : 'Adi'},
			{$set : {course : 'CSM'}}
		);

		await collection.updateMany(
			{},
			{$inc : {age:1}}
		);
		console.log('Updated Successfully');
	

		await collection.deleteOne({name:'Charanu'});

		await collection.deleteMany({course:'IT'});
		console.log('Deleted Successfully');
		
	}catch(err){
		console.log('MongoDB Error : ',err);
	}finally{
		await client.close();
	}
}

run();