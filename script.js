var heading = document.getElementById('colourValue');
function setButtonColour(button, red, green, blue) {
    button.setAttribute('style',
        'background-color: rgb(' + red + ',' + green + ',' + blue + ');'
    );

}
var buttons = document.getElementsByClassName('colourButton');


function makeColourValue() {
    return Math.round(Math.random() * 255);

}
var answerButton = Math.round(Math.random() * (buttons.length - 1));

var answerMessage = document.getElementById('answer');
//start
function startGame() {
    answerMessage.innerHTML = "";
    var answerButton = Math.round(Math.random() * (buttons.length - 1));

    for (var i = 0; i < buttons.length; i++) {
        var red = makeColourValue();
        var green = makeColourValue();
        var blue = makeColourValue();
        setButtonColour(buttons[i], red, green, blue);

        if (i == answerButton) {
            heading.innerHTML = `(${red}, ${green}, ${blue})`;
        }
        buttons[i].addEventListener('click', function () {
            if (this === buttons[answerButton]) {
                answerMessage.innerHTML = "Correct!";
            } else {
                answerMessage.innerHTML = "Wrong answer! Guess again!";
            }
        });

    }
}
startGame();

// Add functionality to the reset button so the game restarts when clicked
document.getElementById('resetButton').addEventListener('click', startGame);

// Clear any previous answer message when game starts
