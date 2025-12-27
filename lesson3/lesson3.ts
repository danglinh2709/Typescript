const message: string = "hello world";
console.log(message);

const sum3 = (x: number, y: number) => {
  return x + y;
};
// no error
console.log(">>> check sum3= : ", sum3(1, 2));
