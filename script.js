const form = document.getElementById("form");
const numberInput = document.getElementById("number");
const convertBtn = document.getElementById("convert-btn");
const output = document.getElementById("output");

const numerals = [
  {
    roman: "M",
    arabic: 1000,
  },
  {
    roman: "CM",
    arabic: 900,
  },
  {
    roman: "D",
    arabic: 500,
  },
  {
    roman: "CD",
    arabic: 400,
  },
  {
    roman: "C",
    arabic: 100,
  },
  {
    roman: "XC",
    arabic: 90,
  },
  {
    roman: "L",
    arabic: 50,
  },
  {
    roman: "XL",
    arabic: 40,
  },
  {
    roman: "X",
    arabic: 10,
  },
  {
    roman: "IX",
    arabic: 9,
  },
  {
    roman: "V",
    arabic: 5,
  },
  {
    roman: "IV",
    arabic: 4,
  },
  {
    roman: "I",
    arabic: 1,
  },
];

const romanNumeralConversion = () => {
  let number = numberInput.value;
  let result = "";

  if (number === "") {
    output.style.display = "block";
    output.innerText = "Please enter a valid number";
  } else if (number <= 0) {
    output.style.display = "block";
    output.innerText = "Please enter a number greater than or equal to 1";
  } else if (number >= 4000) {
    output.style.display = "block";
    output.innerText = "Please enter a number less than or equal to 3999";
  } else {
    for (let i = 0; i < numerals.length; i++) {
      const element = numerals[i];
      while (number >= element.arabic) {
        number -= element.arabic;
        result += element.roman;
        console.log(result);
      }
    }
    output.style.display = "block";
    output.innerText = result;
  }
};

numberInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    convertBtn.click();
  }
});
convertBtn.addEventListener("click", romanNumeralConversion);
