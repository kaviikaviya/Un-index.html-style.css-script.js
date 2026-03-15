const inputText = document.getElementById("inputText");
const generateBtn = document.getElementById("generateBtn");
const qrImage = document.getElementById("qrImage");
const hint = document.querySelector(".hint");

const apiEndpoint = "https://api.qrserver.com/v1/create-qr-code/";

function setStatus(message, isError = false) {
  if (!hint) return;
  hint.textContent = message;
  hint.style.color = isError ? "#ff6b6b" : "";
}

function generateQRCode() {
  const text = inputText.value.trim();
  if (!text) {
    setStatus("Please enter text or a URL to generate a QR code.", true);
    qrImage.removeAttribute("src");
    return;
  }

  setStatus("Generating QR code…");
  const encoded = encodeURIComponent(text);

  // Build the API URL (size=250x250, margin=10)
  const url = `${apiEndpoint}?data=${encoded}&size=250x250&margin=10`;

  qrImage.src = url;
  qrImage.alt = `QR code for ${text}`;

  qrImage.onload = () => {
    setStatus("QR code generated! Right-click to save.");
  };

  qrImage.onerror = () => {
    setStatus("Failed to generate QR code. Please try again.", true);
    qrImage.removeAttribute("src");
  };
}

generateBtn.addEventListener("click", generateQRCode);

// Allow pressing Enter to generate
inputText.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    generateQRCode();
  }
});
