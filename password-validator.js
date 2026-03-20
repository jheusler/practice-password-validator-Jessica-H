const readlineSync = require("readline-sync");

let password = "";
let isValid = false;

while (!isValid) {
  password = readlineSync.question("Enter a password: ");

  let hasUppercase = false;
  let hasNumber = false;

  if (password.length >= 8) {
    for (let i = 0; i < password.length; i++) {
      let char = password[i];

      if (char >= "A" && char <= "Z") {
        hasUppercase = true;
      }

      if (char >= "0" && char <= "9") {
        hasNumber = true;
      }
    }
  }

  if (password.length >= 8 && hasUppercase && hasNumber) {
    console.log("Success! Your password meets all requirements.");
    isValid = true;
  } else {
    console.log("Invalid password. Try again.");
  }
}