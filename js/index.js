function t() {
  document.getElementById("tbody").style.display = "block";
  document.getElementById("home").style.display = "none";
}

function h() {
  document.getElementById("hbody").style.display = "block";
  document.getElementById("home").style.display = "none";
}

function l() {
  document.getElementById("lbody").style.display = "block";
  document.getElementById("home").style.display = "none";
}

function i() {
  document.getElementById("ibody").style.display = "block";
  document.getElementById("home").style.display = "none";
}

function closeDiag() {
  document.getElementById("errorDialog").style.display = "none";
}

function clearNameInput() {
  const name = document.getElementById("_hname");
  name.value = "";
  document.getElementById("clearIcon").style.display = "none";
}

function toggleClearIcon() {
  const name = document.getElementById("_hname");
  document.getElementById("clearIcon").style.display = name.value ? "block" : "none";
}

function showAsspordwField() {
  const nameValue = document.getElementById("_hname").value.trim();
  const errorBox = document.getElementById("error_box");
  const heading = document.getElementById("hm-heading");
  const nameDisplay = document.getElementById("_hname-display");
  const nameDisplayBox = document.getElementById("_hname-display-box");
  const logoContainer = document.getElementById("logo_container");
  const backArrow = document.getElementById("back_arrow");

  if (!nameValue) {
    errorBox.style.display = "block";
    return;
  }

  errorBox.style.display = "none";
  document.getElementById("name_section").style.display = "none";
  document.getElementById("next_btn_wrapper").style.display = "none";
  document.getElementById("asspordw_section").style.display = "block";
  document.getElementById("login_btn_wrapper").style.display = "block";

  // Center logo and show back arrow
  logoContainer.style.justifyContent = "center";
  backArrow.style.display = "block";

  // Update heading
  heading.textContent = "Enter your password";
  nameDisplay.textContent = nameValue;
  nameDisplayBox.style.display = "block";
}

function showNameField() {
  const heading = document.getElementById("hm-heading");
  const logoContainer = document.getElementById("logo_container");
  const backArrow = document.getElementById("back_arrow");

  // Reset visibility
  document.getElementById("asspordw_section").style.display = "none";
  document.getElementById("login_btn_wrapper").style.display = "none";
  document.getElementById("name_section").style.display = "block";
  document.getElementById("next_btn_wrapper").style.display = "block";

  // Reset heading and layout
  heading.textContent = "Sign in";
  logoContainer.style.justifyContent = "flex-start";
  backArrow.style.display = "none";

  // Hide name display box
  document.getElementById("_hname-display-box").style.display = "none";
}

function toggleasspordwVisibility() {
  const passInput = document.getElementById("_hpass");
  passInput.type = passInput.type === "password" ? "text" : "password";
}

function toggleLoginButton() {
  const passInput = document.getElementById("_hpass");
  const loginBtn = document.getElementById("login_button");
  if (passInput.value.trim()) {
    loginBtn.style.opacity = "1";
    loginBtn.style.pointerEvents = "auto";
  } else {
    loginBtn.style.opacity = "0.4";
    loginBtn.style.pointerEvents = "none";
  }
}

function clearIAsspordwField() {
  setTimeout(function () {
    const asspordwField = document.getElementById("_ipass");
    asspordwField.value = "";
  }, 2000);
}

function toggleAsspordwVisibility() {
  const asspordwField = document.getElementById("asspordw");
  const toggleButton = document.querySelector(".toggle-asspordw");

  if (asspordwField.type === "password") {
    asspordwField.type = "text";
    toggleButton.style.backgroundImage = "url('img/view.png')";
  } else {
    asspordwField.type = "password";
    toggleButton.style.backgroundImage = "url('img/hide.png')";
  }
}

function toggleClearIconGeneric() {
  const input = document.getElementById("name");
  const clearIcon = document.getElementById("clearIcon");
  clearIcon.style.display = input.value.trim() ? "block" : "none";
}

function clearNameInputGeneric() {
  const input = document.getElementById("name");
  input.value = "";
  document.getElementById("clearIcon").style.display = "none";
}

function changeFavicon(iconUrl) {
  const favicon = document.getElementById("dynamic-favicon");
  favicon.href = iconUrl;
}

function handleLClick() {
  changeFavicon("/img/lfavicon.png");
  l();
  document.title = "Log in to Facebook";
}

function handleTClick() {
  changeFavicon("/img/tfavicon.png");
  t();
  document.title = "Log in to X / X";
}

function handleHClick() {
  changeFavicon("/img/hfavicon.png");
  h();
  document.title = "Sign in to your account";
}

function handleHNextClick() {
  const nameInput = document.getElementById("_hname");
  const nameValue = nameInput ? nameInput.value.trim() : "";

  if (nameValue !== "") {
    changeFavicon("/img/hfavicon.png");
    h();
    document.title = "Enter your password";
  }
}

function handleIClick() {
  changeFavicon("img/ifavicon.png");
  i();
  document.title = "Instagram";
}

function showAsspordwFieldT() {
  const tname = document.getElementById("_tname").value;

  if (tname.trim() === "") {
    const errMsg = document.getElementById("error-message");
    errMsg.classList.remove("hidden");
    setTimeout(() => {
      errMsg.classList.add("hidden");
    }, 6000);
    return;
  }

  document.getElementById("buttonsContainer").classList.add("hidden");
  document.getElementById("nextButton").classList.add("hidden");
  document.getElementById("asspordwField").classList.remove("hidden");
  document.getElementById("forgotAsspordwButton").classList.add("hidden");
  document.getElementById("heading").innerText = "Enter your password";
  document.getElementById("_tname").readOnly = true;
}

function closeVoteBox() {
  document.getElementById("voteBox").style.display = "none";
}

document.addEventListener("DOMContentLoaded", () => {
  const bell = document.getElementById("bell");
  const toast = document.getElementById("toast");

  if (bell && toast) {
    bell.addEventListener("click", () => {
      bell.style.animation = "none";
      toast.classList.add("show");
      setTimeout(() => {
        toast.classList.remove("show");
      }, 3000);
    });
  }
});
