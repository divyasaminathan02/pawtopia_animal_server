import mongoose from "mongoose";

const adoptionSchema = new mongoose.Schema(
  {
    petName: String,
    petType: String,

    adopter: {
      name: String,
      phone: String,
      email: String,
    },

    seller: {
      name: String,
      phone: String,
      location: String,
    },

    adoptionType: {
      type: String,
      enum: ["Private", "StreetDog"],
      required: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Adoption", adoptionSchema);
