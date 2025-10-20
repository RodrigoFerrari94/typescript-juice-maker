"use strict";
// define the possible juice ingredients
export type Ingredient =
  | "orange"
  | "apple"
  | "banana"
  | "strawberry"
  | "pineapple";

// create the class Juice with the properties and methods described in the README
export class Juice {
  readonly createdOn: object;

  constructor(
    public name: string,
    public ingredients: Ingredient[],
    public withSugar: boolean = false
  ) {
    this.createdOn = new Date();
  }

  describe() {
    return `Juice "${this.name}" with${this.ingredients.map(
      (ingredient) => ` ${ingredient}`
    )} — ${this.withSugar ? "with sugar" : "no sugar"}`;
  }
}
