
const $ = (id) => document.getElementById(id);

const form = $("chat-form");
const prompt = $("prompt");
const messages = $("messages");
const listenBtn = $("listen");
const speakToggle = $("speak-toggle");

let speechEnabled = true;

function addMessage(sender, text) {
  const item = document.createElement("div");
  item.className = "message";
  item.textContent = `${sender}: ${text}`;
  messages.appendChild(item);
  messages.scrollTop = messages.scrollHeight;
}

function reply(command) {
  const q = command.toLowerCase().trim();

  if (q.includes("time")) {
    return "The current time is " +
      new Date().toLocaleTimeString();
  }

  if (q.includes("date")) {
    return "Today is " +
      new Date().toLocaleDateString();
  }

  if (q.includes("hello") || q.includes("hi")) {
    return "Hello. JARVIS systems are online.";
  }

  if (q.includes("focus")) {
    return "Focus protocol: choose one task, silence distractions, and work for 25 minutes.";
  }

  if (q.includes("help")) {
    return "Try asking for the time, date, a focus tip, or say hello.";
  }

  return "I can handle basic offline commands right now. AI connection is not configured yet.";
}

function speak(text) {
  if (!speechEnabled || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 1;
  window.speechSynthesis.speak(utterance);
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const command = prompt.value.trim();
  if (!command) return;

  addMessage("YOU", command);
  const answer = reply(command);
  addMessage("JARVIS", answer);
  speak(answer);
  prompt.value = "";
});

document.querySelectorAll("[data-command]").forEach((button) => {
  button.addEventListener("click", () => {
    prompt.value = button.dataset.command;
    form?.requestSubmit();
  });
});

speakToggle?.addEventListener("click", () => {
  speechEnabled = !speechEnabled;
  speakToggle.textContent = speechEnabled ? "Voice ON" : "Voice OFF";
  if (!speechEnabled) window.speechSynthesis?.cancel();
});

listenBtn?.addEventListener("click", () => {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    addMessage("JARVIS", "Voice recognition is not supported by this browser.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  recognition.onresult = (event) => {
    prompt.value = event.results[0][0].transcript;
    form?.requestSubmit();
  };
  recognition.onerror = () => {
    addMessage("JARVIS", "Voice recognition could not start. Check microphone permission.");
  };
  recognition.start();
});

$("new-note")?.addEventListener("click", () => {
  const note = window.prompt("Enter your note:");
  if (!note?.trim()) return;

  const notes = JSON.parse(localStorage.getItem("jarvis-notes") || "[]");
  notes.push(note.trim());
  localStorage.setItem("jarvis-notes", JSON.stringify(notes));
  renderNotes();
});

function renderNotes() {
  const list = $("notes-list");
  if (!list) return;

  const notes = JSON.parse(localStorage.getItem("jarvis-notes") || "[]");
  list.replaceChildren();

  if (!notes.length) {
    list.textContent = "No notes saved yet.";
    return;
  }

  notes.forEach((note) => {
    const item = document.createElement("p");
    item.textContent = note;
    list.appendChild(item);
  });
}

$("show-notes")?.addEventListener("click", renderNotes);

renderNotes();
