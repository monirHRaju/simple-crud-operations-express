const express = require('express')
const cors = require('cors')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

const app = express()
const port =  process.env.PORT || 3000

// middlewares
//use cors for connect with backend to frontend  api
app.use(cors())
// parse JSON bodies
app.use(express.json())


//monir-admin-user
//EOLi9EjtAjjTzF2X
const uri = "mongodb+srv://monir-admin-user:EOLi9EjtAjjTzF2X@cluster0.w1zimwj.mongodb.net/?appName=Cluster0";




// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

app.get('/', (req, res) => {
    res.send('Welcome to our website')
})


async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const db = client.db("product_db");
    const productsCollection = db.collection("products");

    //add product
    app.post('/product', async(req, res) => {
      const newProduct = req.body;
      console.log('product info', newProduct)

      const result = await productsCollection.insertOne(newProduct)
      res.send(result)

    })

    //get single product by id : findOne
    app.get('/product/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id)}

      const result = await productsCollection.findOne(query)

      res.send(result)
    })

    //get all products
    app.get('/products', async (req, res)=> {
      const cursor =  productsCollection.find()
      const result = await cursor.toArray()

      res.send(result)
    })
    //patch / update a product
    app.patch('/product/:id', async(req, res) => {
      const id = req.params.id;
      const updatedProduct = req.body;
      const query = { _id: new ObjectId(id) }
      const update = {
        $set : {
          name: updatedProduct.name,
          price: updatedProduct.price
        }
      }

      const result = productsCollection.updateOne(query, update)

      res.send(result)

    })

    // delete product
    app.delete('/product/:id', async(req, res) => {
      const id = req.params.id;
      const query = { _id : new ObjectId(id)}
      const result = await productsCollection.deleteOne(query)

      res.send(result)
    })
    
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    
  }
}

// first connect to mongo then run the port process
// client.connect()
// .then(()=> {
//   app.listen(port, () => {
//       console.log(`app is running ${port}`);
      
//   })
// })
// .catch(console.dir)

run().catch(console.dir);







// app.get('/users', (req, res) => {
//     res.send('Welcome to users')
// })

// run the configuration to connect


app.listen(port, () => {
    console.log(`app is running ${port}`);
    
})