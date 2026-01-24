const textEl = document.getElementById("text-to-change")

const careers = ["Software Developer", "Web Developer", "Java Developer", "Frontend Developer"]

let careersIndex = 0;
let characterIndex = 0;

updateText()

function updateText() {
  textEl.innerText = `I am a ${careers[careersIndex].slice(0, characterIndex)}`
  characterIndex++;
  if(characterIndex > careers[careersIndex].length) {
    careersIndex++;
    characterIndex = 0;
  }

  if(careersIndex === careers.length) {
    careersIndex = 0;
  }

  setTimeout(updateText, 200)
}
