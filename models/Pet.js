import mongoose from "mongoose";

const petSchema = new mongoose.Schema(
  {
    name: String,
    type: {
      type: String,
      enum: ["Dog", "Cat", "Fish", "Bird", "Fancy"],
    },
    description: String,
    lifetime: String,
    price: String,
    image: String,
    available: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Pet", petSchema);
