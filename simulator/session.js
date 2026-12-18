// Demo producer, part 3: the input state of one product, and the evaluation with the reader.
//
// The session holds what the user typed (`values`, component instances), evaluates it with the reader and
// returns the configured item. It also keeps the reader's `diffVisual` between two results, for display.
// Pure (no DOM): testable in Node.

import { evaluate, diffVisual } from '@openquoteformat/reader/browser';

export class Session {
  /**
   * @param {import('@openquoteformat/reader/browser').Tariff} tariff @param {string} productId
   * @param {{ conditions?: object|object[], date?: string }} [options] passed to the reader's `evaluate`: the restrictions of the dealer conditions (Part 1 section 13.3)
   */
  constructor(tariff, productId, options = {}) {
    this.tariff = tariff;
    this.options = options;
    this.productId = productId;
    this.input = { product: productId, values: {}, components: {} };
    this.result = null;
    this.patch = []; // reader diffVisual(previous result, current result)
  }

  /** The instance input at a path of [slot, index] pairs, or the root input for []. */
  at(path) {
    let node = this.input;
    for (const [slot, index] of path) node = node.components?.[slot]?.[index] ?? node;
    return node;
  }

  /** Sets (or clears, with null) the value of a property at a path. */
  setValue(path, id, value) {
    const node = this.at(path);
    node.values ??= {};
    if (value === null || value === '') delete node.values[id];
    else node.values[id] = value;
    return this.evaluate();
  }

  addComponent(path, slot, product) {
    const node = this.at(path);
    node.components ??= {};
    (node.components[slot] ??= []).push({ product, values: {} });
    return this.evaluate();
  }

  removeComponent(path, slot, index) {
    const node = this.at(path);
    node.components?.[slot]?.splice(index, 1);
    if (node.components?.[slot]?.length === 0) delete node.components[slot];
    return this.evaluate();
  }

  /** Evaluates the current input. Returns { result, patch }. */
  evaluate() {
    const previous = this.result;
    this.result = evaluate(this.tariff, structuredClone(this.input), this.options);
    this.patch = previous ? diffVisual(previous, this.result) : [];
    return { result: this.result, patch: this.patch };
  }
}
