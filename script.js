const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const darkToggle = document.getElementById("darkToggle");

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (!taskText) return;

  const li = document.createElement("li");

  const label = document.createElement("label");
  label.classList.add("task-label");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed", checkbox.checked);
    checkAllTasksCompleted(); 
  });

  const span = document.createElement("span");
  span.classList.add("task-text");
  span.textContent = taskText;

  label.appendChild(checkbox);
  label.appendChild(span);

  const actionDiv = document.createElement("div");
  actionDiv.classList.add("action-buttons");

  const checkIcon = document.createElement("i");
  checkIcon.className = "fas fa-check";
  checkIcon.onclick = () => {
    checkbox.checked = !checkbox.checked;
    checkbox.dispatchEvent(new Event("change"));
  };

  const deleteIcon = document.createElement("i");
  deleteIcon.className = "fas fa-trash";
  deleteIcon.onclick = () => {
    li.remove();
    checkAllTasksCompleted(); 
    showToast("Task Removed!");
  };

  actionDiv.appendChild(checkIcon);
  actionDiv.appendChild(deleteIcon);

  li.appendChild(label);
  li.appendChild(actionDiv);
  taskList.appendChild(li);

  taskInput.value = "";
  showToast("Task Added!");
}

function checkAllTasksCompleted() {
  const allTasks = taskList.querySelectorAll("li");
  const completedTasks = taskList.querySelectorAll("li.completed");

  if (allTasks.length > 0 && allTasks.length === completedTasks.length) {
    showCompletionPopup();
    launchConfetti();
  }
}

function showCompletionPopup() {
  const popup = document.getElementById("completion-popup");
  popup.style.display = "block";

  setTimeout(() => {
    popup.style.display = "none";
  }, 4000);
}

function launchConfetti() {
  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.backgroundColor = randomColor();
    confetti.style.animationDuration = 2 + Math.random() * 2 + "s";
    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 4000);
  }
}

function randomColor() {
  const colors = ["#f94144", "#f3722c", "#f9c74f", "#43aa8b", "#577590", "#ff6f61"];
  return colors[Math.floor(Math.random() * colors.length)];
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
}

darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// === Typing Game ===
const sentenceDisplay = document.getElementById("sentence");
const typingInput = document.getElementById("typing-input");
const stats = document.getElementById("typing-stats");
const restartTyping = document.getElementById("restart-typing");

const sentences = [
  "The quick brown fox jumps over the lazy dog.",
  "Practice makes perfect when coding.",
  "JavaScript is fun and powerful.",
  "Type fast and accurate to win!"
];

let currentSentence = "";
let startTime = null;

function loadSentence() {
  currentSentence = sentences[Math.floor(Math.random() * sentences.length)];
  sentenceDisplay.textContent = currentSentence;
  typingInput.value = "";
  stats.textContent = "WPM: 0 | Accuracy: 100%";
  startTime = null;
}

typingInput.addEventListener("input", () => {
  const typed = typingInput.value;

  if (typed.length === 1 && !startTime) {
    startTime = new Date();
  }

  if (!startTime) return;

  const now = new Date();
  const elapsedSeconds = (now - startTime) / 1000;
  const elapsedMinutes = elapsedSeconds / 60;

  // Word count (based on typed input)
  const typedWords = typed.trim().length > 0 ? typed.trim().split(/\s+/).length : 0;
  const wpm = elapsedMinutes > 0 ? Math.round(typedWords / elapsedMinutes) : 0;

  // Accuracy calculation: char-by-char comparison
  let correctChars = 0;
  const totalChars = typed.length;
  const target = currentSentence;

  for (let i = 0; i < totalChars; i++) {
    if (typed[i] === target[i]) correctChars++;
  }

  const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;

  stats.textContent = `WPM: ${wpm} | Accuracy: ${accuracy}%`;
});

restartTyping.addEventListener("click", loadSentence);

loadSentence();
