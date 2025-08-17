let form = document.querySelector("form");

form.addEventListener("submit", function (e){
    e.preventDefault();

    let height = parseInt(document.querySelector(".Height").value);
    let weight = parseInt(document.querySelector(".Weight").value);
    let result = document.querySelector(".result")

    if(height === "" || height <= 0 || isNaN(height)){
        result.innerHTML = `Please give a valid Height ${height}`
    } else if(weight === "" || weight <= 0 || isNaN(weight)){
        result.innerHTML = `Please give a valid Weight ${weight}`
    } else{
        let bmi = (weight / ((height * height)/1000)).toFixed(2);
        result.innerHTML = `BMI:- ${bmi}`
    }
});