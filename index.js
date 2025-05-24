const express = require('express');
const cors = require('cors');
require('dotenv').config();
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

console.log(process.env.DB_USER);
// console.log(process.env.DB_PASSWORD);

// MongoDB connection
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.oo7xwoh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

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
    // Connect the client to the server (optional starting in v4.7)
    await client.connect();

    const plantsCollection = client.db("plantDB").collection("plants");

    app.post("/plants", async (req, res) => {
      try {
        const newPlant = req.body;
        console.log(newPlant);

        const result = await plantsCollection.insertOne(newPlant);

        res.send(result);
      } catch (error) {
        console.error("Error inserting plant:", error);
        res.status(500).send({ error: "Failed to insert plant" });
      }
    });

    app.get("/plants", async (req, res) => {
      try {
        const result = await plantsCollection.find().toArray();
        res.send(result);
      } catch (error) {
        console.error("Error fetching plants:", error);
        res.status(500).send({ error: "Failed to fetch plants" });
      }
    });

    // view details get
    app.get("/plant/:id", async (req, res) => {
      try {
        const id = req.params.id;
        const query = { _id: new ObjectId(id) };
        const result = await plantsCollection.findOne(query);
        res.send(result);
      } catch (error) {
        console.error("Error fetching plant by id:", error);
        res.status(500).send({ error: "Failed to fetch plant" });
      }
    });

    // my-plants get by user email
    app.get("/plants/user/:email", async (req, res) => {
      try {
        const email = req.params.email;
        console.log(email);
        const result = await plantsCollection.find({ email }).toArray();
        res.send(result);
      } catch (error) {
        console.error("Error fetching plants by email:", error);
        res.status(500).send({ error: "Failed to fetch plants" });
      }
    });

    app.get("/new_plants", async (req, res) => {
      try {
        const result = await plantsCollection
          .find()
          .sort({ _id: -1 }) // Latest data first
          .limit(6) // Last 6 only
          .toArray();

        res.send(result);
      } catch (error) {
        console.error("Error fetching plants:", error);
        res.status(500).send({ error: "Internal Server Error" });
      }
    });

    // delete plant
    app.delete("/del_plant/:id", async (req, res) => {
      try {
        const id = req.params.id;
        const query = { _id: new ObjectId(id) };
        const result = await plantsCollection.deleteOne(query);
        res.send(result);
      } catch (error) {
        console.error("Error deleting plant:", error);
        res.status(500).send({ error: "Failed to delete plant" });
      }
    });

    // update plant - get existing data
    app.get("/updatePlant/:id", async (req, res) => {
      try {
        const id = req.params.id;
        const query = { _id: new ObjectId(id) };
        const result = await plantsCollection.findOne(query);
        res.send(result);
      } catch (error) {
        console.error("Error fetching plant for update:", error);
        res.status(500).send({ error: "Failed to fetch plant" });
      }
    });

    // update plant - put updated data
    app.put("/plant/:id", async (req, res) => {
      try {
        const id = req.params.id;
        const {
          photo,
          plant_name,
          category,
          frequency,
          last_watered_data,
          next_watering_data,
          care_level,
          health_status,
        } = req.body;

        const query = { _id: new ObjectId(id) };
        const updateData = {
          $set: {
            photo,
            plant_name,
            category,
            frequency,
            last_watered_data,
            next_watering_data,
            care_level,
            health_status,
          },
        };

        const result = await plantsCollection.updateOne(query, updateData);
        res.send(result);
      } catch (error) {
        console.error("Error updating plant:", error);
        res.status(500).send({ error: "Failed to update plant" });
      }
    });

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
}
run().catch(console.dir);

app.get('/', (req, res) => {
  res.send('Plant Tracker Server is running');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
