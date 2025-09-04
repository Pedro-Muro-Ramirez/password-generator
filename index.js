const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let passwordOne = document.getElementById("password1");
let passwordTwo = document.getElementById("password2");
function generate() {
  passwordOne.textContent = "";
  passwordTwo.textContent = "";
  for (let i = 0; i < 15; i++) {
    let randomNumOne = Math.floor(Math.random() * characters.length);
    let randomNumTwo = Math.floor(Math.random() * characters.length);
    passwordOne.textContent += characters[randomNumOne];
    passwordTwo.textContent += characters[randomNumTwo];
  }
}
document.getElementById("password1").addEventListener("click", () => {
  navigator.clipboard.writeText(passwordOne.textContent).then(() => {
    document.getElementById("password1").textContent = "Copied!";
    setTimeout(() => {
      document.getElementById("password1").textContent = "Copy Text";
    }, 1500);
  });
});

document.getElementById("password2").addEventListener("click", () => {
  navigator.clipboard.writeText(passwordTwo.textContent).then(() => {
    document.getElementById("password2").textContent = "Copied!";
    setTimeout(() => {
      document.getElementById("password2").textContent = "Copy Text";
    }, 1500);
  });
});
