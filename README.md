# Rock-Paper-Scissor
Overview

This is a simple Rock-Paper-Scissors game built with HTML, CSS, and JavaScript. Users can play against the computer by clicking on one of the three choices: Rock, Paper, or Scissors. The game keeps track of the player's score and the computer's score, and displays the outcome of each round.

Features

Interactive gameplay: Click on Rock, Paper, or Scissors to make your move.

Random computer moves: The computer selects a choice randomly each round.

Real-time scoring: Player and computer scores update after each round.

Result display: Shows the result of each round (Win, Lose, or Tie).

Simple and clean design: Easy-to-use interface with images representing Rock, Paper, and Scissors.

Technologies Used

HTML: Structure of the webpage and images.

CSS: Styling for layout, colors, and design.

JavaScript: Game logic, event handling, random computer choice, and score updates.

How to Play

Open index.html in your browser.

Click on one of the images: Rock, Paper, or Scissors.

The computer will make its choice automatically.

The result of the round will appear under “Make your move!”.

The Player Score and Computer Score will update accordingly.

Repeat to play multiple rounds.

File Structure
Rock-Paper-Scissors/
│
├── index.html      # Main HTML file
├── style.css       # CSS for styling the game
├── app.js          # JavaScript for game logic
└── README.md       # This file

How It Works

Each image has an id corresponding to the choice (Rock, Paper, Scissor).

Clicking an image triggers a JavaScript function that:

Generates a random choice for the computer.

Compares user choice with computer choice.

Updates the message and scores accordingly.

The game continues indefinitely, allowing multiple rounds.


Future Improvements

Add animations when a choice is selected.

Add a reset button to restart the scores.

Add a timer or rounds limit for a complete game session.

Improve mobile responsiveness for smaller screens.