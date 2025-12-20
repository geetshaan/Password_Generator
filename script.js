const button = document.querySelector(".btn");

button.addEventListener("click", () => {
    const passOtp = document.querySelector(".pass");
    const length = document.querySelector(".length input");
    const upChk = document.getElementById("uppercase");
    const lowChk = document.getElementById("lowercase");
    const numChk = document.getElementById("numbers");
    const symChk = document.getElementById("symbols");
    let range = parseInt(length.value);
    let password = "";

    let includeUppercase = false;
    let includeLowercase = false;
    let includeNumbers = false;
    let includeSymbols = false;
    let noneSelect = true;

    if(upChk.checked){
        includeUppercase = true;
    }
    if(lowChk.checked){
        includeLowercase = true;
    }
    if(numChk.checked){
        includeNumbers = true;
    }
    if(symChk.checked){
        includeSymbols = true;
    }

    const Uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const Lowercase = "abcdefghijklmnopqrstuvwxyz";
    const Numbers = "0123456789";
    const Symbols = "!\"#$%&'()*+,-./:;=?@[\\]^_`{|}~";

    let allowedChar = "";

    if(includeUppercase)
    {
        allowedChar += Uppercase;
        noneSelect = false;
    }
    if(includeLowercase)
    {
        allowedChar += Lowercase;
        noneSelect = false;
    }
    if(includeNumbers)
    {
        allowedChar += Numbers;
        noneSelect = false;
    }
    if(includeSymbols)
    {
        allowedChar += Symbols;
        noneSelect = false;
    }
    if(noneSelect)
    {
        alert("Select atlest one attribute!");
        return"";
    }
    if(range<3)
        {
        alert("Length should be atleast 3!");
        return"";
    }
    if(range>20)
    {
      alert("Length should be less than 20!");
      return"";  
    }
    
    for(let i = 0; i < range; i++){
        let index = Math.floor(Math.random() * allowedChar.length);
        password += allowedChar[index];
    }

    passOtp.innerHTML = password;
});