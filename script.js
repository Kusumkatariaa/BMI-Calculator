const age = document.querySelector("#age");
const height = document.querySelector("#height");
const weight = document.querySelector("#weight");

const calculateButton = document.querySelector("#calculateBtn");
const resetButton = document.querySelector("#resetBtn");

const bmiValue = document.querySelector("#bmiValue");
const bmiCategory = document.querySelector("#bmiCategory");

const cmBtn = document.querySelector(".cm");
const feetBtn = document.querySelector(".feet");
const kgBtn = document.querySelector(".kg");
const lbsBtn = document.querySelector(".lbs");

let heightUnit = "cm";
let weightUnit = "kg";


cmBtn.addEventListener("click", () => {
    heightUnit = "cm";

    height.placeholder = "Enter height in cm";

    cmBtn.classList.add("active");
    feetBtn.classList.remove("active");
});

feetBtn.addEventListener("click", () => {
    heightUnit = "feet";

    height.placeholder = "Enter height in feet";

    feetBtn.classList.add("active");
    cmBtn.classList.remove("active");
});


kgBtn.addEventListener("click", () => {
    weightUnit = "kg";

    weight.placeholder = "Enter weight in kg";

    kgBtn.classList.add("active");
    lbsBtn.classList.remove("active");
});

lbsBtn.addEventListener("click", () => {
    weightUnit = "lbs";

    weight.placeholder = "Enter weight in lbs";

    lbsBtn.classList.add("active");
    kgBtn.classList.remove("active");
});


calculateButton.addEventListener("click", () => {

    let heightVal = Number(height.value);
    let weightVal = Number(weight.value);

    if (!heightVal || !weightVal || heightVal <= 0 || weightVal <= 0) {
        alert("Please enter valid height and weight");
        return;
    }

    let heightMeters;
    let weightKg;


    if (heightUnit === "cm") {
        heightMeters = heightVal / 100;
    } else {
        heightMeters = heightVal * 0.3048;
    }


    if (weightUnit === "kg") {
        weightKg = weightVal;
    } else {
        weightKg = weightVal * 0.453592;
    }


    let bmi = weightKg / (heightMeters * heightMeters);

    let finalBMI = bmi.toFixed(2);

    bmiValue.textContent = `BMI: ${finalBMI}`;


    if (bmi < 18.5) {
        bmiCategory.textContent = "Underweight";
        bmiCategory.style.color = "blue";
    }
    else if (bmi < 25) {
        bmiCategory.textContent = "Normal Weight";
        bmiCategory.style.color = "green";
    }
    else if (bmi < 30) {
        bmiCategory.textContent = "Overweight";
        bmiCategory.style.color = "orange";
    }
    else {
        bmiCategory.textContent = "Obese";
        bmiCategory.style.color = "red";
    }

});

resetButton.addEventListener("click", () => {

    age.value = "";
    height.value = "";
    weight.value = "";

    bmiValue.textContent = "";
    bmiCategory.textContent = "";

});