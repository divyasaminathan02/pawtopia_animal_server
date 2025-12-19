import StreetDog from "../models/StreetDog.js";


export const addStreetDog = async (req, res) => {
  const dog = await StreetDog.create(req.body);
  res.status(201).json(dog);
};

export const getStreetDogs = async (req, res) => {
  const dogs = await StreetDog.find();
  res.json(dogs);
};

export const updateStreetDog = async (req, res) => {
  const dog = await StreetDog.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(dog);
};

export const deleteStreetDog = async (req, res) => {
  await StreetDog.findByIdAndDelete(req.params.id);
  res.json({ message: "Street dog record deleted" });
};
