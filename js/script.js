let fstScreen = document.getElementById('fstScreen');
let nameInput = document.getElementById('nameInput');
let startBtn = document.getElementById('startBtn');
let errorMsg = document.getElementById('errorMsg');
let sndScreen = document.getElementById('sndScreen');
let playerOneScreen = document.getElementById('playerOneScreen');

let letsPlayBtn = document.getElementById('letsPlayBtn');
let playerOneScreenErrorMsg = document.getElementById('playerOneScreenErrorMsg');
let playerName = document.getElementById('playerName');
 
let thirdScreen = document.getElementById('thirdScreen');
let playerTwoScreen = document.getElementById('playerTwoScreen');
let letsPlayBtnTwo = document.getElementById('letsPlayBtnTwo');
let playerTwoScreenErrorMsg = document.getElementById('playerTwoScreenErrorMsg');


let playerOneName = document.getElementById('playerOneName');
let fourthScreen = document.getElementById('fourthScreen')
let playerThreeScreen = document.getElementById('playerThreeScreen')
let letsPlayBtnThree = document.getElementById('letsPlayBtnThree')
let playerthreeScreenErrorMsg = document.getElementById('playerthreeScreenErrorMsg')

let fifthScreen = document.getElementById('fifthScreen');
let sixthScreen = document.getElementById('sixthScreen');

// 1st screen starts here

startBtn.addEventListener("click", () => {
    if (nameInput.value == "") {
        errorMsg.style.display = "block"
    } 
    else { 
        fstScreen.style.display = "none";
        sndScreen.style.display = "block";
        playerName.innerText = nameInput.value;
    }
})

// 1st screen ends here

// 2nd screen starts here

letsPlayBtn.addEventListener("click", () => {
    if (playerOneScreen.value == "") {
        playerOneScreenErrorMsg.style.display = "block"
    } 
    else { 
        sndScreen.style.display = "none";
        thirdScreen.style.display = "block";
        playerName.innerText = playerOneScreen.value;
    }
})

// 2nd screen ends here

// 3rd screen starts here

letsPlayBtnTwo.addEventListener("click", () => {
    if (playerTwoScreen.value == "") {
        playerTwoScreenErrorMsg.style.display = "block"
    } 
    else { 
        thirdScreen.style.display = "none";
        fourthScreen.style.display = "block";
        playerOneName.innerText = playerTwoScreen.value;
    }
})

// 3rd screen ends here

// 4th screen start here
letsPlayBtnThree.addEventListener("click", () => {
    if (playerThreeScreen.value == "") {
        playerthreeScreenErrorMsg.style.display = "block";
    } else {
        playerthreeScreenErrorMsg.style.display = "none";
        fourthScreen.style.display = "none";

        if (playerOneScreen.value === playerThreeScreen.value) {
            fifthScreen.style.display = "block";
            sixthScreen.style.display = "none";
        } else {
            sixthScreen.style.display = "block";
            fifthScreen.style.display = "none";
        }
    }
});

// 4th screen start here



