const express = require('express');
const app = express();
const port = 5010;
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  console.log("Hello Everyone");
  res.send("Hello Everyone");
});
const users = [];  // To store no of users

const secretKey = 'your-secret-key';


const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = "mongodb+srv://mohanbabu282002:9080804071@cluster0.hxnnhup.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const Asus = client.db("mohandb").collection("mohcl")
    const auth=client.db("mohandb").collection("users")

    //Asus collection
  

      app.post("/upload", async (req, res) => {
      const data = req.body;
      console.log(data);
      const result = await Asus.insertOne(data);
      res.send(result);
    })

    app.get("/getdata", async (req, res) => {
      const sdata = Asus.find()
      const result = await sdata.toArray();
      res.send(result);
    })
// const hashedPassword = await bcrypt.hash(password, 10); 
          // console.log(hashedPassword) 
  
    //Users collection

      app.post("/uploadauth", async (req, res) => {
           const { username, password } = req.body;
           console.log("posting data",password,username)
             
      const result = await auth.insertOne({username,password});
      res.send({result, message:"registered successfull"});
    })

    app.get("/getauth", async (req, res) => {
      const sdata = auth.find()
      const result = await sdata.toArray();
      res.send(result);
    })


    app.get("/getid/:id", async (req, res) => {
      const id = req.params.id;
      const obj = { _id: new ObjectId(id) };
      const result = await practice.findOne(obj);
      res.send(result);
    })
    app.patch("/edit/:id", async (req, res) => {
      const id = req.params.id;
      const obj = { _id: new ObjectId(id) };
      const data = req.body;
      const updatedata = { $set: { ...data } };
      const options = { upsert: true };
      const result = await practice.updateOne(obj, updatedata, options)
      res.send(result);
    })
    app.delete("/del/:id", async (req, res) => {
      const id = req.params.id;
      console.log(id);
      const obj = { _id: new ObjectId(id) };
      const result = await practice.deleteOne(obj)
      res.send(result);
    })

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.post('/register', async (req, res) => {
  const { username, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  users.push({ username, password: hashedPassword });
  res.sendStatus(201);
  console.log("User registered Successfully")
})

// Login route 
app.post('/login', async (req, res) => {



  const { username, password } = req.body;
  const user = users.find((us) => us.username === username)
  if (user) {
    const isValiduser = await bcrypt.compare(password, user.password,);
    if (isValiduser) {
      const token = await jwt.sign({ username }, secretKey, { expiresIn: '1hr' })
      res.json({ token });
      console.log("login Successfully");
    } else {
      res.status(401).json({ message: 'Invalid Credential,since Password Does not match' })
    }

  } else {
    res.status(401).json({ message: 'Invalid Credential,since User Not Found,SignUp to Login plz' })
  }
})



app.listen(port, () => {
  console.log(`Connected to port ${port}`);
});
