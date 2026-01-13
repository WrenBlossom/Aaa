(function() {
  const box = document.createElement("div");
  box.id = "birthday-popup-box";
  box.innerText = birthdayLines[Math.floor(Math.random() * birthdayLines.length)];

  document.body.appendChild(box);

  setTimeout(() => box.remove(), 7000);
})();
