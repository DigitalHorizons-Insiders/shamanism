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


export async function retrieveRetreatsWithFallback(month, year) {
  // First it will try to find retreats for the specified month and year
  const currentRetreats = await retrieveRetreatsByPeriod(month, year);

  // if retreats are found it will return them with no fallback flag
  if (currentRetreats && currentRetreats.length > 0) {
    return {
      retreats: currentRetreats,
      isPreviousPeriod: false
    };
  }

  // If no retreats found it will fetch previous retreats
  const previousPeriodResult = await findPreviousPeriodRetreats(month, year);
  
  return {
    retreats: previousPeriodResult.retreats,
    isPreviousPeriod: true,
    fromMonth: previousPeriodResult.fromMonth,
    fromYear: previousPeriodResult.fromYear
  };
}

// Helper repository function to find retreats by month/year
export async function retrieveRetreatsByPeriod(month, year) {
  return await Retreat.find({
    createdForMonth: month,
    createdForYear: year,
  });
}

async function findPreviousPeriodRetreats(month, year) {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const currentMonthIndex = months.findIndex(m => m === month);
  
  if (currentMonthIndex === -1) {
    throw new Error(`Invalid month: ${month}`);
  }

  let prevMonthIndex = currentMonthIndex - 1;
  let prevYear = year;

  if (prevMonthIndex < 0) {
    prevMonthIndex = 11; 
    prevYear = prevYear - 1;
  }
  
  const prevMonth = months[prevMonthIndex];

  const previousRetreats = await retrieveRetreatsByPeriod(prevMonth, prevYear);
  
  // If retreats found it will return them 
  if (previousRetreats && previousRetreats.length > 0) {
    return {
      retreats: previousRetreats,
      fromMonth: prevMonth,
      fromYear: prevYear
    };
  }

  // Only search up to 12 months back to avoid endless recursion if there is no data in the database
  if (prevYear >= year - 1) {
    return await findPreviousPeriodRetreats(prevMonth, prevYear);
  }
  
  // If the search goes far enough back and found nothing it will return empty array
  return {
    retreats: [],
    fromMonth: null,
    fromYear: null
  };
}
