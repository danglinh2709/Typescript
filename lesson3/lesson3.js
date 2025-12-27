var message = "hello world";
console.log(message);

//perfect
const sum = (x, y) => {
  return x + y;
};

console.log(">>> check sum1 = ", sum(1, 2)); //3

// need to validate
const sum2 = (x, y) => {
  return x + y;
};
console.log(">>> check sum2 = ", sum2("name", 2));
