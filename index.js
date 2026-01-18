const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
app.use(express.static("public"));

/*
MongoDB connection
*/
mongoose
  .connect("mongodb+srv://Mansi_16:Poiuytrewq@cluster0.bx59sle.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB connected "))
  .catch((err) => console.log("MongoDB error ", err));

/*
Subscription Schema
*/
const subscriptionSchema = new mongoose.Schema({
  name: String,
  amount: Number,
});

/*
Subscription Model
*/
const Subscription = mongoose.model("Subscription", subscriptionSchema);

/*
GET /subscriptions
*/
app.get("/subscriptions", async (req, res) => {
  try {
    const data = await Subscription.find();
    res.json(data);
  } catch {
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

/*
POST /subscriptions
*/
app.post("/subscriptions", async (req, res) => {
  try {
    const newSubscription = new Subscription(req.body);
    await newSubscription.save();

    res.status(201).json({
      message: "Saved successfully",
      data: newSubscription,
    });
  } catch {
    res.status(500).json({ error: "Failed to save data" });
  }
});

app.delete("/subscriptions/:id", async(req, res)=>{
  try {
    await Subscription.findByIdAndDelete(req.params.id);
    res.send("Deleted");
  } catch (error){
    res.status(500).send("Error deleting");

  }
});

app.put("/subscription/:id", async (req,res)=>{
  try{
    const updated = await Subscription.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true}
    );
    res.json(updated);
  } catch (error) {
    res.status(500).send("Update failed");
  }
});

/*
Start server
*/
app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});
