import mongoose from "mongoose";

const groomingSchema = new mongoose.Schema(
  {
    ownerName: String,
    petName: String,
    petType: String,

    clinicName: String,
    expertName: String,

    appointmentDate: Date,

    contactNumber: String,

    status: {
      type: String,
      enum: ["Booked", "Completed", "Cancelled"],
      default: "Booked",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Grooming", groomingSchema);
