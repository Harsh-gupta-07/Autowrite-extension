const textarea = document.getElementById("textInput");
const saveBtn = document.getElementById("saveBtn");

// Load saved text on popup open
chrome.storage.sync.get("autoText", (data) => {
  textarea.value = data.autoText || "";
});

// Save button click
saveBtn.addEventListener("click", () => {
  chrome.storage.sync.set({ autoText: textarea.value }, () => {
    saveBtn.textContent = "Saved!";
    setTimeout(() => { saveBtn.textContent = "Save"; }, 1000);
  });
});