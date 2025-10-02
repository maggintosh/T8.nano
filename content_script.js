let infoBox;

document.addEventListener('mouseup', async () => {
  const selection = window.getSelection();
  const text = selection.toString().trim();

  if (text && text.split(' ').length >= 1) {
    const rect = selection.getRangeAt(0).getBoundingClientRect();
    showInfoBox("Lade Übersetzung...", rect);

    try {
      const translation = await fetchTranslation(text);
      showInfoBox(`"${text}" → ${translation}`, rect);
    } catch (error) {
      showInfoBox("Fehler beim Laden der Übersetzung.", rect);
    }
  } else {
    removeInfoBox();
  }
});

function showInfoBox(content, rect) {
  removeInfoBox();

  infoBox = document.createElement('div');
  infoBox.className = 'info-box';
  infoBox.textContent = content;

  document.body.appendChild(infoBox);

  infoBox.style.top = `${window.scrollY + rect.bottom + 5}px`;
  infoBox.style.left = `${window.scrollX + rect.left}px`;
}

function removeInfoBox() {
  if (infoBox) {
    infoBox.remove();
    infoBox = null;
  }
}

async function fetchTranslation(word) {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=de&dt=t&q=${encodeURIComponent(word)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("Request failed");
  const data = await response.json();
  return data[0][0][0]; // Die Übersetzung
}
