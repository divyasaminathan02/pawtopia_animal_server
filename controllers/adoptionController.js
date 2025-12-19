import Adoption from "../models/Adoption.js";

export const createAdoption = async (req, res) => {
  const adoption = await Adoption.create(req.body);
  res.status(201).json(adoption);
};

export const getAdoptions = async (req, res) => {
  const adoptions = await Adoption.find();
  res.json(adoptions);
};

export const updateAdoption = async (req, res) => {
  const adoption = await Adoption.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(adoption);
};

export const deleteAdoption = async (req, res) => {
  await Adoption.findByIdAndDelete(req.params.id);
  res.json({ message: "Adoption request deleted" });
};
