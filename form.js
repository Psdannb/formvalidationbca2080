let form = document.querySelector("#signupform");
let res = document.querySelector("#res");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  res.innerText = "";
  let username = document.querySelector("#username").value;
  let email = document.querySelector("#email").value;
  let pssword = document.querySelector("#password").value;
  let cpassword = document.querySelector("#cpassword").value;
  let faculty = document.querySelector("#faculty").value;
  let gender = document.querySelectorAll(".gender");
  let genderval = "";
  gender.forEach((item) => {
    if (item.checked) {
      genderval = item.value;
    }
  });
  // console.log(typeof username);
  username = username.trim();
  let ulen = username.length;
  if (ulen < 3 || ulen > 8) {
    res.innerText = "Username length should be in between 3 to 8 characters";
    return;
  }
  //abc@gmail.com
  //abc@example.com
  else if (!email.includes("@gmail.com")) {
    res.innerText = "please enter valid gmail address";
    return;
  } else if (pssword !== cpassword) {
    res.innerText = "Password and confirm password doesnt match";
    return;
  } else if (genderval == "") {
    res.innerText = "please choose a gender";
    return;
  }
  form.submit();
  // ajax -> another file
});
