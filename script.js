// Store elements
var unlockBtn = document.getElementById("unlockBtn");
var aboutSection = document.getElementById("about-section");
var pledgeBtn = document.getElementById("pledgeBtn");
var pledgeOutput = document.getElementById("pledgeOutput");

// Reset to top 
window.onbeforeunload = function () {
  window.scrollTo(0, 0);
};

// Unlock scrolling 
if (unlockBtn) {
  unlockBtn.addEventListener("click", unlockPage);
} else {
  document.documentElement.classList.add("unlocked");
  document.body.classList.add("unlocked");
}

function unlockPage(event) {
  event.preventDefault();
  document.documentElement.classList.add("unlocked");
  document.body.classList.add("unlocked");
  aboutSection.scrollIntoView({ behavior: "smooth" });
}

// Listen for clicks on the pledge button 
if (pledgeBtn) {
  pledgeBtn.addEventListener("click", displayPledge);
}

//  display pledge
function displayPledge() {
  var userName = document.getElementById("nameInput").value;
  var userCity = document.getElementById("cityInput").value;
  pledgeOutput.innerHTML =
    "I, " +
    userName +
    " from " +
    userCity +
    ", pledge to plant native milkweed, avoid harmful pesticides, and protect the 3,000-mile Monarch butterfly migration!";
}
