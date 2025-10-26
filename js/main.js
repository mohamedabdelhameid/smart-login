let nameUser = document.getElementById("nameInput");
let emailUser = document.getElementById("emailInput");
let passwordUser = document.getElementById("passwordInput");
let signNewAccount = document.getElementById("signNewAccount");
let loginBtn = document.getElementById("loginBtn");
let emailValid = document.getElementById("emailValid");
let passwordValid = document.getElementById("passwordValid");

let users = localStorage.Users ? JSON.parse(localStorage.Users) : [];

let addUser = () => {
  if (nameUser.value != "" && emailUser.value != "" && passwordUser.value != "") {
    let UserData = {
      name: nameUser.value,
      email: emailUser.value,
      password: passwordUser.value,
    };

    users.push(UserData);
    localStorage.setItem("Users", JSON.stringify(users));
    clearData();

    let paragraph = document.createElement("p");
    paragraph.textContent = "Success";
    paragraph.setAttribute("class", "text-center text-success");
    document.getElementById("signUpForm").append(paragraph);
  }
};

let clearData = () => {
  nameUser.value = "";
  emailUser.value = "";
  passwordUser.value = "";
};


let checkUser = () =>{
  for(let i = 0 ; i < users.length ; i++){
    if(emailValid != "" && passwordUser != "" && emailValid.value == users[i].email && passwordValid.value == users[i].password){
      localStorage.setItem("loginName" , `${users[i].name}`)
      location = "./pages/home/home.html";
    }
  }
  let par = document.createElement("p");
  par.textContent = "email or password not correct!please sign new account and return to log in";
  par.setAttribute("class", "text-center text-danger");
  document.getElementById("loginForm").append(par);
}

