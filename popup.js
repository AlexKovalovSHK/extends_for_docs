document.addEventListener("DOMContentLoaded", () => {
  const btnTxt = document.getElementById("btn-txt");
  const btnMd = document.getElementById("btn-md");
  const btnPdf = document.getElementById("btn-pdf");
  const btnXls = document.getElementById("btn-xls");
  const statusDiv = document.getElementById("status");

  function setStatus(msg, type = "info") {
    statusDiv.innerHTML = msg;
    statusDiv.style.color = type === "error" ? "#e74c3c" : "#7f8c8d";
  }

  function sendMessage(format) {
    setStatus('<div class="spinner"></div> Processing...');

    // Получаем активную вкладку
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs.length === 0) {
        setStatus("Error: no active tab", "error");
        return;
      }

      const activeTab = tabs[0];

      // Проверяем, что это не chrome:// URL
      if (
        activeTab.url.startsWith("chrome://") ||
        activeTab.url.startsWith("edge://")
      ) {
        setStatus("Cannot save this page", "error");
        return;
      }

      chrome.tabs.sendMessage(
        activeTab.id,
        { action: "download", format: format },
        (response) => {
          if (chrome.runtime.lastError) {
            //console.error(chrome.runtime.lastError);
            // Возможно, скрипт еще не загрузился или страница обновлена.
            // В Manifest V3 content script должен быть инжектирован автоматически,
            // но иногда полезно инжектировать его программно, если он не сработал.
            // Для простоты пока просто выводим ошибку.
            setStatus("Refresh the page and try again", "error");
          } else {
            if (response && response.status === "success") {
              setStatus("Done!", "success");
              setTimeout(() => setStatus(""), 3000);
            } else if (response && response.status === "error") {
              setStatus("Error: " + response.message, "error");
            } else if (response && response.status === "warning") {
              setStatus(response.message, "info");
            }
          }
        }
      );
    });
  }

  btnTxt.addEventListener("click", () => sendMessage("txt"));
  btnMd.addEventListener("click", () => sendMessage("md"));
  btnPdf.addEventListener("click", () => sendMessage("pdf"));
  btnXls.addEventListener("click", () => sendMessage("xls"));
});

document.addEventListener("DOMContentLoaded", function () {
  // --- Toggle visibility ---
  const toggle = document.getElementById("donate-toggle");
  const content = document.getElementById("donate-content");

  toggle.addEventListener("click", () => {
    if (content.style.display === "none" || content.style.display === "") {
      content.style.display = "flex";
    } else {
      content.style.display = "none";
    }
  });

  // --- Copy buttons ---
  const buttons = document.querySelectorAll(".copy-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const text = document.getElementById(targetId).innerText;
      navigator.clipboard.writeText(text).then(() => {
        alert("Address copied to clipboard!");
      });
    });
  });
});
