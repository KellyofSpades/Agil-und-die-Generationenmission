const groupColors = {
  character: { bg: "#ff9625", text: "#0d3f3e" },
  area: { bg: "#ff9625", text: "#0d3f3e" },
  partner: { bg: "#ff9625", text: "#0d3f3e" },
  item: { bg: "#ff9625", text: "#0d3f3e" },
};

const checkboxes = document.querySelectorAll("#chrono input[type='checkbox']");
const words = document.querySelectorAll(".word");

function updateHighlights() {
  const checked = Array.from(checkboxes)
    .filter((box) => box.checked)
    .map((box) => box.value);

  words.forEach((word) => {
    if (checked.includes(word.dataset.group)) {
      const color = groupColors[word.dataset.group];
      word.style.backgroundColor = color.bg;
      word.style.color = color.text;
    } else {
      word.style.backgroundColor = "";
      word.style.color = "";
    }
  });
}

checkboxes.forEach((box) => box.addEventListener("change", updateHighlights));
