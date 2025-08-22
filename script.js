
// arcade settings
const askYesNo = (msg) => {
  const a = prompt(msg);
  return a && a.trim().toLowerCase().startsWith("n") ? false : true;
};

const endPlayingSession = () => {
  const btns = document.getElementById("gameButtons");
  const bye = document.getElementById("farewell");
  const msg = document.getElementById("farewellMsg");
  if (btns) btns.classList.add("hidden");
  if (msg) msg.textContent = "Thanks for visiting the Arcade. See you next time!";
  if (bye) bye.classList.remove("hidden");
};

const afterSingleGame = () => {
  const pickAnother = askYesNo("Would you like to pick another game to play?  y/n");
  if (!pickAnother) endPlayingSession();
  // If yes do nothing—buttons stay for the next selection ********
};

// Guessing Game
function guessingGame() {
  // One game per loop
  let keepPlaying = true;

  while (keepPlaying) {
    const target = Math.floor(Math.random() * 10) + 1;

    const input = prompt("Enter a number between 1 and 10");
    if (input === null) {
      alert("You canceled. Exiting this game.");
      break;
    }

    const guess = Number(input);
    if (!Number.isInteger(guess) || guess < 1 || guess > 10) {
      alert("Invalid input. Please enter an integer 1–10.");
    } else {
      const msg =
        guess === target
          ? `Correct! The number was ${target}.`
          : `Nope! You chose ${guess} and the number was ${target}.`;
      alert(msg);
    }

    keepPlaying = askYesNo("Would you like to keep playing this game? y/n") ? true : false;
  }

  afterSingleGame();
}

// Magic Eight Ball
const consultOracle = function () {
  let keepPlaying = true;

  const answers = [
    "Yes!", "No way", "Maybe", "Ask again later", "Absolutely",
    "It is possible", "Definitely not", "The signs point to yes"
  ];

  while (keepPlaying) {
    const q = prompt("The Oracle awaits your yes/no question… (Cancel to exit)");
    if (q === null || q.trim() === "") {
      alert("You didn’t ask a question. Exiting the Oracle.");
      break;
    }

    const reply = answers[Math.floor(Math.random() * answers.length)];
    // simple win system: positive replies count as a win (or not?)
    const win = /yes|absolutely|definitely|signs point/i.test(reply);

    alert(`Your question: "${q}"\n\nMagic Eight Ball says: ${reply}\n\nResult: ${
      win ? "You win this omen!" : "No win this time."
    }`);

    keepPlaying = askYesNo("Would you like to keep playing this game? y/n") ? true : false;
  }

  afterSingleGame();
};

// Bear, Ninja, Hunter
const bnh = () => {
  const CHOICES = ["Bear", "Ninja", "Hunter"];
  const BEATS = { Bear: "Hunter", Hunter: "Ninja", Ninja: "Bear" };

  let keepPlaying = true;

  while (keepPlaying) {
    let pick = prompt('Choose "Bear", "Ninja", or "Hunter"');
    if (pick === null) {
      alert("You canceled. Exiting this game.");
      break;
    }

    pick = pick.trim();
    pick = pick.charAt(0).toUpperCase() + pick.slice(1).toLowerCase();

    if (!CHOICES.includes(pick)) {
      alert('Invalid choice. Please type exactly "Bear", "Ninja", or "Hunter".');
    } else {
      const comp = CHOICES[Math.floor(Math.random() * CHOICES.length)];
      let outcome = "It's a tie!";
      if (pick !== comp) outcome = BEATS[pick] === comp ? "You win!" : "The computer wins!";
      alert(`You chose ${pick}.\nThe computer chose ${comp}.\n\n${outcome}`);
    }

    keepPlaying = askYesNo("Would you like to keep playing this game? y/n") ? true : false;
  }

  afterSingleGame();
};
