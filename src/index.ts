"use strict";

// import JuiceMaker from the corresponding file
import { JuiceMaker, JuiceOrder } from "./JuiceMaker.js";
import { Juice } from "./Juice.js";

// create a JuiceOrder object and use JuiceMaker.create(order)
// Then, print the results using console.log()

const order: JuiceOrder = {
  name: "Energy Boost",
  ingredients: ["banana", "strawberry", "pineapple"],
  withSugar: false,
};
const energyBoost: Juice = JuiceMaker.create(order);

const descriptionEnergyBoost = energyBoost.describe();
console.log(descriptionEnergyBoost);
