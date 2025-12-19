import Grooming from "../models/Grooming.js";

export const bookGrooming = async (req, res) => {
  const grooming = await Grooming.create(req.body);
  res.status(201).json(grooming);
};

export const getGroomings = async (req, res) => {
  const groomings = await Grooming.find();
  res.json(groomings);
};

export const updateGrooming = async (req, res) => {
  const grooming = await Grooming.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(grooming);
};

export const deleteGrooming = async (req, res) => {
  await Grooming.findByIdAndDelete(req.params.id);
  res.json({ message: "Grooming cancelled" });
};
