const roles = ["Frontend Developer", "Cybersecurity Learner", "Web Security Enthusiast"];
let i = 0, j = 0, deleting = false;

function type() {
  let word = roles[i];
  document.getElementById("typing").textContent = word.slice(0, j);

  if (!deleting && j < word.length) {
    j++;
  } else if (deleting && j > 0) {
    j--;
  } else {
    deleting = !deleting;
    if (!deleting) i = (i + 1) % roles.length;
  }
  setTimeout(type, deleting ? 50 : 100);
}
type();