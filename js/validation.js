export function validateInput(input) {
  if (input === "" || isNaN(input)) {
    console.log("Invalid input! Try again.");
    return false;
  }
  return true;
}