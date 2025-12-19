import mongoose from "mongoose";

const scheduleSchema = new mongoose.Schema(
  {
    petName: String,
    petType: String,

    vaccinationDate: Date,
    groomingDate: Date,

    careNotes: String,

    reminderEnabled: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Schedule", scheduleSchema);
