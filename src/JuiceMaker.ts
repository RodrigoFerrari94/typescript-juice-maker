"use strict";

import { Ingredient, Juice } from "./Juice.js";

// interface that describes the shape of an order
export interface JuiceOrder {
  name: string;
  ingredients: Ingredient[];
  withSugar: boolean;
}

export class JuiceMaker {
  static create(order: JuiceOrder): Juice {
    return new Juice(order.name, order.ingredients, order.withSugar);
  }
}
