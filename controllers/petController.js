import Pet from "../models/Pet.js";

export const createPet = async (req, res) => {
  const pet = await Pet.create(req.body);
  res.status(201).json(pet);
};

export const getPets = async (req, res) => {
  const pets = await Pet.find();
  res.json(pets);
};

export const getPetById = async (req, res) => {
  const pet = await Pet.findById(req.params.id);
  res.json(pet);
};

export const updatePet = async (req, res) => {
  const pet = await Pet.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(pet);
};

export const deletePet = async (req, res) => {
  await Pet.findByIdAndDelete(req.params.id);
  res.json({ message: "Pet deleted" });
};
