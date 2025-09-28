// waits for the DOM to fully load before accessing elements or attaching event listeners
// ensures that all referenced elements exist in the document 
document.addEventListener("DOMContentLoaded", function () {
  // defines an array of song objects, containing the title and spotify embed URL
  // serves as the source pool for the random song selection
  const songs = [
    { title: "Honeymoon Avenue", url: "https://open.spotify.com/embed/track/2ofOe2OaXFpZF5ETbsc7Qu?utm_source=generator" },
    { title: "The Way", url: "https://open.spotify.com/embed/track/06EL94D0TA27Ik0Ke5usbj?utm_source=generator" },
    { title: "Break Free", url: "https://open.spotify.com/embed/track/12KUFSHFgT0XCoiSlvdQi4?utm_source=generator" },
    { title: "One Last Time", url: "https://open.spotify.com/embed/track/7xoUc6faLbCqZO6fQEYprd?utm_source=generator" },
    { title: "Dangerous Woman", url: "https://open.spotify.com/embed/track/1OhstguCoBQ4SXT8ugSmOl?utm_source=generator" },
    { title: "Be Alright", url: "https://open.spotify.com/embed/track/1MkFj1ThZZxjYMNkczx9mk?utm_source=generator" },
    { title: "God is a woman", url: "https://open.spotify.com/embed/track/5OCJzvD7sykQEKHH7qAC3C?utm_source=generator" },
    { title: "No Tears Left to Cry", url: "https://open.spotify.com/embed/track/2qT1uLXPVPzGgFOx4jtEuo?utm_source=generator" },
    { title: "Positions", url: "https://open.spotify.com/embed/track/35mvY5S1H3J2QZyna3TFe0?utm_source=generator" },
    { title: "34+35", url: "https://open.spotify.com/embed/track/6Im9k8u9iIzKMrmV7BWtlF?utm_source=generator" },
    { title: "7 rings", url: "https://open.spotify.com/embed/track/6ocbgoVGwYJhOv1GgI9NsF?utm_source=generator" },
    { title: "Bad Idea", url: "https://open.spotify.com/embed/track/5Il6Oe7lr5XM7A0cWbVQtr?utm_source=generator" },
    { title: "bye", url: "https://open.spotify.com/embed/track/7aOgyKhHxAhrzTKkLGF3Ha?utm_source=generator" },
    { title: "Yes, And?", url: "https://open.spotify.com/embed/track/5D34wRmbFS29AjtTOP2QJe?utm_source=generator" },
    { title: "past life", url: "https://open.spotify.com/embed/track/2MIpkAQVJqQIDf9k4YWoHR?utm_source=generator" }
  ];

  // retrieves the generate button, the iframe for the song, and user input field
  const generateBtn = document.getElementById("generateBtn");
  const songIframe = document.getElementById("songIframe");
  const userInput = document.getElementById("songInput");

  // attaches a click event listener to generate button 
  // when clicked, fuction reads user input, validates it, and selects a random song
  generateBtn.addEventListener("click", function () {
    // converts input to an integer and checks if it's a valid number
    // if input is invalid, alert is shown and function exits
    const max = parseInt(userInput.value);
    if (isNaN(max) || max < 1 || max > songs.length) {
      alert("Please enter a number between 1 and " + songs.length);
      return;
    }
    // generates random index from 0 to user's input value 
    // allows the user to limit the pool of songs considered for selection
    const randomIndex = Math.floor(Math.random() * max);
    // updates iframe's src to embed the selected song
    songIframe.src = songs[randomIndex].url;
  });
});
