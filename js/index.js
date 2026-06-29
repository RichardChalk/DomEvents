const button = document.querySelector("#myButton");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
  message.textContent = "Du klickade på knappen!";
});

const nameInput = document.querySelector("#nameInput");
const output = document.querySelector("#output");

nameInput.addEventListener("input", () => {
  output.textContent = `Du skrev: ${nameInput.value}`;
});
