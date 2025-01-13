import { Retreat } from "../models/retreats.js";

export async function findAllRetreat_Repo() {
  return await Retreat.find();
}

export async function findByIdRetreat_Repo(id) {
  return await Retreat.findById(id);
}

export async function createRetreat_Repo(retreatData) {
  const retreat = new Retreat(retreatData);
  return await retreat.save();
}

export async function findByMonthAndYear_Repo(month, year) {
  return await Retreat.find({
    createdForMonth: month,
    createdForYear: year,
  });
}

export async function findPreviousRetreats_Repo() {
  return await Retreat.find().sort({ createdAt: -1 }).limit(10);
}

export async function updateRetreat_Repo(id, retreatData) {
  return await Retreat.findByIdAndUpdate(id, retreatData, { new: true });
}

export async function deleteRetreat_Repo(id) {
  return await Retreat.findByIdAndDelete(id);
}
