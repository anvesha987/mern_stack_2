let b1 = document.getElementsByTagName("button")[0];
//index [0] is compulsory - it shows we want the first button in html document
console.log(b1);

b1.addEventListener("click", () => {
  //   console.log("Hello");
  let otp = "";
  for (i = 0; i < 6; i++) {
    otp += Math.floor(Math.random() * 10);
  }
  document.querySelector("span").textContent = otp;
  console.log(otp);
});

// console.log(Math.PI);
// console.log(Math.max(45, 55, 37, 4, 98, 46));
// console.log(Math.random() * 100); //return a random number between 0 and 1

// console.log(Math.floor(Math.random() * 10)); //return a random integer between 0 and 99
