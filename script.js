const characters = [
  "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
  "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z",
  "0","1","2","3","4","5","6","7","8","9",
  "~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"
];

const charactersUpper = [
  "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
];

let passLength = 12;
let passLength7 = 7;


function generatePassword(length, charactersArray) {
  let passWord = "";
  for (let i = 0; i < length; i++) {
    let random = Math.floor(Math.random() * charactersArray.length);
    passWord += charactersArray[random];
  }
  return passWord;
}


function genPass() {
  let length7 = document.getElementById("length7");
  let allcaps = document.getElementById("allCaps");

  if (length7.checked && allcaps.checked) {
    return generatePassword(passLength7, charactersUpper);
  } else if (length7.checked) {
    return generatePassword(passLength7, characters);
  } else if (allcaps.checked) {
    return generatePassword(passLength, charactersUpper);
  } else {
    return generatePassword(passLength, characters);
  }
}

function showPass() {
  document.getElementById("passOne").textContent = genPass();
  document.getElementById("passTwo").textContent = genPass();
}
