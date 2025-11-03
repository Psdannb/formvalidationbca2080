let form = document.querySelector("#signupform");
let res = document.querySelector("#res");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let username = document.querySelector("#username").value;
  let email = document.querySelector("#email").value;

  let faculty = document.querySelector("#faculty").value;
  let gender = document.querySelectorAll(".gender");
  let genderval = "";
  // console.log(gender);
  gender.forEach((element) => {
    if (element.checked) {
      genderval = element.value;
    }
  });
  console.log(genderval);
  // res.innerText = gender;
});
