const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const user = {};

rl.question("What is your name? ", (name) => {
  user.name = name;

  rl.question("What is your age? ", (age) => {
    user.age = age;

    rl.question("What is your city? ", (city) => {
      user.city = city;

      console.log("\nUser Profile Summary");
      console.log(`Name: ${user.name}`);
      console.log(`Age: ${user.age}`);
      console.log(`City: ${user.city}`);

      rl.close();
    });
  });
});
