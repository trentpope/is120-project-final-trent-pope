const copyButton = document.querySelector("#copy-email");

const colors = [
  "#2596be",
  "#115279",
  "#cea1b8",
  "#dad293",
  "#dda713",
  "#9db964",
  "#8d662b",
  "#cf878a",
  "#c4bd6c",
  "#edbfd9",
  "#a81f27",
  "#e3831d",
  "#90bdc0",
];

const skillPills = document.querySelectorAll(".skills-grid h3");

copyButton.addEventListener("click", function (event) {
  event.preventDefault();
  navigator.clipboard.writeText("trent@fakeemail.com");
  copyButton.textContent = "Email copied successfully.";
});

skillPills.forEach(function (pill) {
  const randomIndex = Math.floor(Math.random() * colors.length);
  const randomColor = colors[randomIndex];

  pill.style.backgroundColor = randomColor;
});
