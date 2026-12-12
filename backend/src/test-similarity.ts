import { cosineSimilarity } from "./services/similarity.service";

const vectorA = [1, 0, 1];
const vectorB = [1, 0, 1];
const vectorC = [0, 1, 0];

console.log("Same vectors:", cosineSimilarity(vectorA, vectorB));
console.log("Different vectors:", cosineSimilarity(vectorA, vectorC));