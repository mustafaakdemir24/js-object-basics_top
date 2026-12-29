const increaseCounterObject = (objectCounter) => {
  objectCounter.count += 1;
};

const increaseCounterPrimitive = (primitiveCounter) => {
  primitiveCounter += 1;
};

const object = { count: 0 };
let primitive = 0;

increaseCounterObject(object);
increaseCounterPrimitive(primitive);

console.log(object.count);
console.log(primitive);
