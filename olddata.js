let username = "dan";
let email = "abc@gmail.com";
let password = "123456abc";
let faculty = "csit";
let gender = "Male";
let userinput = document.querySelector("#username");
let emailinput = document.querySelector("#email");
let passwordinput = document.querySelector("#password");
let facultyinput = document.querySelector("#faculty");
let genderinput = document.querySelectorAll(".gender");
let options = document.querySelectorAll(".option");
userinput.value = username;
emailinput.value = email;
passwordinput.value = password;
// facultyinput.value = faculty;
// genderinput.value = gender;
// console.log(genderinput);
genderinput.forEach((element) => {
  //   console.log(element);
  if (element.value == gender) {
    element.checked = true;
  }
});
options.forEach((elem) => {
  //   console.log(elem);
  if (elem.value == faculty) {
    elem.selected = true;
  }
});
