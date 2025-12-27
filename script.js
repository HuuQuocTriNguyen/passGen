let characters = [
    "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
    "a", "b", "c", "d", "e", "f", "G", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "-", "+", "{", "}", "[", "]",
    "<", ">", "?", "|", ".", ",",
]

const generateBtn = document.getElementById("generate")
const passwordOne = document.getElementById("password-one")
const passwordTwo = document.getElementById("password-two")
const noNumber = document.getElementById("no-number");
const noSymbol = document.getElementById("no-symbol");

generateBtn.addEventListener("click", () => {
    passwordOne.textContent = selectPassword();
    passwordTwo.textContent = selectPassword();
})

passwordOne.addEventListener("click", copyText);
passwordTwo.addEventListener("click", copyText);

function copyText() {
    const passOne = passwordOne.innerText;
    const passTwo = passwordTwo.innerText;
    navigator.clipboard.writeText(passOne, passTwo)
}

function selectPassword() {
    const passwordLength = document.getElementById("length").value;
    let pass = "";

    if (!passwordLength || passwordLength < 6) passwordLength = 6;
    if (passwordLength > 32) passwordLength = 32;

    if (noNumber.checked) {
        characters = characters.filter(ch => !/[0-9]/.test(ch))
    }

    if (noSymbol.checked) {
        characters = characters.filter(ch => /^[a-zA-Z0-9]$/.test(ch))
    }

    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        pass += characters[randomIndex];
    }
    return pass;
}

