import mongoose from "mongoose";

const streetDogSchema = new mongoose.Schema(
  {
    name: String,
    condition: String,
    location: String,

    image: String,
    story: String,

    rescued: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model("StreetDog", streetDogSchema);
