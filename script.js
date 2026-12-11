const list = document.querySelector("#starred");

fetch("events.json")
  .then((response) => {
    // 404 などのエラーでも fetch は失敗扱いにならないため、ここで確認する
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
  })
  .then((events) => {
    if (events.length === 0) {
      showMessage("No starred repositories yet.");
      return;
    }
    events.forEach((event) => {
      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    });
  })
  .catch((error) => {
    console.error("Failed to load events.json:", error);
    showMessage("Could not load the list of starred repositories.");
  });

// 一覧の代わりにメッセージを表示する
function showMessage(text) {
  const message = document.createElement("p");
  message.textContent = text;
  message.setAttribute("role", "status");
  list.replaceWith(message);
}
