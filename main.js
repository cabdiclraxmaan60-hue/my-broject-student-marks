const btn = document.getElementById("calcBtn");

btn.addEventListener("click", function () {
  let marks = [
    document.getElementById("m1"),
    document.getElementById("m2"),
    document.getElementById("m3"),
    document.getElementById("m4"),
    document.getElementById("m5")
  ];

  let total = 0;

  for (let i = 0; i < marks.length; i++) {
    let value = marks[i].value;

    if (value === "" || value < 0 || value > 100) {
      marks[i].style.border = "3px solid red";
      return;
    } else {
      marks[i].style.border = "3px solid green";
      total += Number(value);
    }
  }

  let percentage = total / 5;
  let grade = "";

  if (percentage >= 90) grade = "A+";
  else if (percentage >= 80) grade = "A";
  else if (percentage >= 70) grade = "B";
  else if (percentage >= 60) grade = "C";
  else grade = "F";

  document.getElementById("total").innerText = total;
  document.getElementById("percent").innerText = percentage.toFixed(2);
  document.getElementById("grade").innerText = grade;

  const status = document.getElementById("status");
  if (percentage >= 50) {
    status.innerText = "Passed ";
    status.style.color = "lime";
  } else {
    status.innerText = "Failed ";
    status.style.color = "red";
  }
});