// toggles the stylesheet between light and dark mode
// if the default styleshee is active, it is swapped to dark mode by updating herf
//if the dark mode is active, it is swapped back to the default stylesheet
function switchStyle() {
  const styleLink = document.getElementById("pageStyle");
  
  if (styleLink.getAttribute("href") === "styles/style.css") {
    styleLink.setAttribute("href", "styles/dark.css");
  } 
  else {
    styleLink.setAttribute("href", "styles/style.css");
  }
}

// waits until the DOM is fully to ensure elements are available
// attaches a click event listener to style switch button
// when clicked, the switchStyle function is called to toggle the stylesheet
document.addEventListener("DOMContentLoaded", function () {
  document
    .getElementById("switchStyleButton")
    .addEventListener("click", switchStyle);
});
