import { showMenu } from "./menu.js";
import { validateInput } from "./validation.js";

let notes = [];

function startApp() {
  let running = true;

  while (running) {
    showMenu();

    let choice = prompt("Enter choice:");

    if (!validateInput(choice)) continue;

    switch (choice) {
      case "1":
        let note = prompt("Enter note:");
        notes.push(note);
        console.log("Note added successfully!");
        break;

      case "2":
        console.log("Notes:", notes);
        break;

      case "3":
        console.log("Exiting...");
        running = false;
        break;

      default:
        console.log("Invalid choice!");
    }
  }
}

startApp();