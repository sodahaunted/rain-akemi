function updateTime() {
  const currentTime = new Date().toLocaleTimeString();
  const timeText = document.getElementById("timeElement");
  timeText.textContent = currentTime;
}

updateTime();
setInterval(updateTime, 1000);