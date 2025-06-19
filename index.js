// const express = require("express");
// const cors = require("cors");
// const app = express();
// const port = process.env.PORT || 3000;

// require("dotenv").config();

// app.use(cors());
// app.use(express.json());

// // mongodb Connection
// const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
// const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.rskxabk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// // Create a MongoClient with a MongoClientOptions object to set the Stable API version
// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   },
// });

// async function run() {
//   try {
//     // Connect the client to the server	(optional starting in v4.7)
//     await client.connect();

//     // plants api
//     const plantsCollection = client
//       .db("Plant-Tracker")
//       .collection("All-Plants");

//     app.get("/plants", async (req, res) => {
//       const cursor = plantsCollection.find();
//       const result = await cursor.toArray();
//       res.send(result);
//     });

//     // single plant details
//     app.get("/plant/:id", async (req, res) => {
//       const id = req.params.id;
//       const query = { _id: new ObjectId(id) };
//       const result = await plantsCollection.findOne(query);
//       res.send(result);
//     });
//     // plant post
//     app.post("/plants", async (req, res) => {
//       const plant = req.body;
//       const result = await plantsCollection.insertOne(plant);
//       res.send(result);
//     });
//     // plant delete
//     app.delete("/plants/:id", async (req, res) => {
//       const id = req.params.id;
//       const query = { _id: new ObjectId(id) };

//       try {
//         const result = await plantsCollection.deleteOne(query);
//         if (result.deletedCount === 1) {
//           res.send({ success: true, message: "Plant deleted successfully" });
//         } else {
//           res.status(404).send({ success: false, message: "Plant not found" });
//         }
//       } catch (err) {
//         console.error("Error deleting plant:", err);
//         res
//           .status(500)
//           .send({ success: false, message: "Internal server error" });
//       }
//     });

//     // Send a ping to confirm a successful connection
//     await client.db("admin").command({ ping: 1 });
//     console.log(
//       "Pinged your deployment. You successfully connected to MongoDB!"
//     );
//   } finally {
//     // Ensures that the client will close when you finish/error
//     // await client.close();
//   }
// }
// run().catch(console.dir);

// app.get("/", (req, res) => {
//   res.send("Plant Tracker server is running");
// });
// app.listen(port, () => {
//   console.log(`Server is running on port ${port}`);
// });



const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB URI
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.rskxabk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// MongoDB Client
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // await client.connect();

    const plantsCollection = client.db('Plant-Tracker').collection('All-Plants');

    // ✅ Get all plants or filter by email
    app.get('/plants', async (req, res) => {
      const email = req.query.email;
      const query = email ? { userEmail: email } : {};
      const result = await plantsCollection.find(query).toArray();
      res.send(result);
    });

    // ✅ Get single plant by ID
    app.get('/plants/:id', async (req, res) => {
      try {
        const id = req.params.id;
        const result = await plantsCollection.findOne({ _id: new ObjectId(id) });
        if (!result) {
          return res.status(404).send({ error: 'Plant not found' });
        }
        res.send(result);
      } catch (err) {
        res.status(500).send({ error: 'Invalid ID or server error' });
      }
    });

    // ✅ Add a new plant
    app.post('/plants', async (req, res) => {
      const plant = req.body;
      const result = await plantsCollection.insertOne(plant);
      res.send(result);
    });

    // ✅ Delete a plant by ID
    app.delete('/plants/:id', async (req, res) => {
      const id = req.params.id;
      const result = await plantsCollection.deleteOne({ _id: new ObjectId(id) });
      res.send(result);
    });

    // ✅ Update plant by ID
    app.put('/plants/:id', async (req, res) => {
      const id = req.params.id;
      const updateData = req.body;

      const result = await plantsCollection.updateOne(
        { _id: new ObjectId(id) },
        { $set: updateData }
      );

      res.send(result);
    });

    // Ping MongoDB
    // await client.db("admin").command({ ping: 1 });
    console.log("✅ Successfully connected to MongoDB");

  } catch (err) {
    console.error("❌ Connection error:", err);
  }
}

run().catch(console.dir);

// Default route
app.get('/', (req, res) => {
  res.send('🌿 Plant Tracker server is running!');
});

app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
