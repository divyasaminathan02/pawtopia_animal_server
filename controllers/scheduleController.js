import Schedule from "../models/Schedule.js";

export const createSchedule = async (req, res) => {
  const schedule = await Schedule.create(req.body);
  res.status(201).json(schedule);
};

export const getSchedules = async (req, res) => {
  const schedules = await Schedule.find();
  res.json(schedules);
};

export const updateSchedule = async (req, res) => {
  const schedule = await Schedule.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(schedule);
};


export const deleteSchedule = async (req, res) => {
  await Schedule.findByIdAndDelete(req.params.id);
  res.json({ message: "Reminder removed" });
};
