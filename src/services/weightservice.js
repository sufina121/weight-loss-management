export const getWeights = () => {
  return JSON.parse(localStorage.getItem("weights")) || [];
};

export const saveWeights = (weights) => {
  localStorage.setItem("weights", JSON.stringify(weights));
};

export const addWeight = (weight) => {
  const weights = getWeights();
  weights.push(weight);
  saveWeights(weights);
};

export const updateWeight = (index, updatedWeight) => {
  const weights = getWeights();
  weights[index] = updatedWeight;
  saveWeights(weights);
};

export const deleteWeight = (index) => {
  const weights = getWeights();
  weights.splice(index, 1);
  saveWeights(weights);
};

export const hasAddedToday = () => {
  const weights = getWeights();
  const today = new Date().toDateString();
  return weights.some(
    (w) => new Date(w.date).toDateString() === today
  );
};