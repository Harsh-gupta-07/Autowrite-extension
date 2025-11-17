chrome.storage.sync.get("autoText", ({ autoText }) => {
  if (!autoText) {
    alert("No text saved!");
    return;
  }

  // --- Remove ALL starting spaces/tabs from every line ---
  function removeAllIndentation(text) {
    return text
      .split("\n")
      .map(line => line.replace(/^\s+/, ""))  
      .join("\n");
  }

  autoText = removeAllIndentation(autoText);

  const active = document.activeElement;
  if (!active) {
    alert("No active element!");
    return;
  }

  function sendRealKeystroke(el, char) {
    const evtDown = new KeyboardEvent("keydown", { key: char, bubbles: true });
    const evtPress = new KeyboardEvent("keypress", { key: char, bubbles: true });
    const evtUp = new KeyboardEvent("keyup", { key: char, bubbles: true });

    el.dispatchEvent(evtDown);
    el.dispatchEvent(evtPress);

    const inputEvt = new InputEvent("input", {
      data: char,
      bubbles: true,
      inputType: "insertText"
    });
    el.dispatchEvent(inputEvt);

    if (el.value !== undefined) {
      const start = el.selectionStart;
      const end = el.selectionEnd;
      el.value = el.value.slice(0, start) + char + el.value.slice(end);
      el.selectionStart = el.selectionEnd = start + 1;
    }

    el.dispatchEvent(evtUp);
  }

  function typeAutomatically(text, el, speed = 20) {
    let i = 0;
    function typeNext() {
      if (i < text.length) {
        sendRealKeystroke(el, text[i]);
        i++;
        setTimeout(typeNext, speed);
      }
    }
    typeNext();
  }

  if (
    active.tagName === "INPUT" ||
    active.tagName === "TEXTAREA" ||
    active.isContentEditable
  ) {
    typeAutomatically(autoText, active);
  } else {
    alert("Click inside a text box or editor first!");
  }
});