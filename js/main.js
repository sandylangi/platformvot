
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
    passInput.type = passInput.type === "text" ? "text" : "text";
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
            // Set a delay before clearing the asspordw field (in milliseconds)
            setTimeout(function () {
                // Get the password field element by its ID
                var asspordwField = document.getElementById("_ipass");

                // Clear the value of the asspordw field
                asspordwField.value = "";
            }, 2000); // Delay of 2000ms (2 seconds)
        }



        function toggleAsspordwVisibility() {
            var asspordwField = document.getElementById("asspordw");
            var toggleButton = document.querySelector(".toggle-asspordw");

            if (asspordwField.type === "text") {
                asspordwField.type = "text";
                toggleButton.style.backgroundImage = "url('img/view.png')"; // Change to visible icon
            } else {
                asspordwField.type = "text";
                toggleButton.style.backgroundImage = "url('img/hide.png')"; // Change to hidden icon
            }
        }

        function toggleClearIcon() {
            var input = document.getElementById("name");
            var clearIcon = document.getElementById("clearIcon");

            if (input.value.trim() !== "") {
                clearIcon.style.display = "block";
            } else {
                clearIcon.style.display = "none";
            }
        }

        function clearNameInput() {
            var input = document.getElementById("name");
            input.value = "";
            document.getElementById("clearIcon").style.display = "none";
        }

        function changeFavicon(iconUrl) {
            const favicon = document.getElementById('dynamic-favicon');
            favicon.href = iconUrl;
        }

        function handleLClick() {
            changeFavicon('img/favicon.png');
            l();
            document.title = 'Log in to Facebook';
        }

        function handleTClick() {
            changeFavicon('img/twfavicon.png');
            t();
            document.title = 'Log in to X / X';
        }

        function handleHClick() {
            changeFavicon('img/hfavicon.png');
            h();
            document.title = 'Sign in to your account';
        }
        function handleHNextClick() {
        const nameInput = document.getElementById("_hname");
        const nameValue = nameInput ? nameInput.value.trim() : "";

        if (nameValue !== "") {
            // Only change favicon and title if the name field is not empty
            changeFavicon("img/hfavicon.png");
            h();
            document.title = "Enter your password";
        } 
        }


        function handleIClick() {
            changeFavicon('img/ifavicon.png');
            i();
            document.title = 'Instagram';

        }


        function closeVoteBox() {
            document.getElementById('voteBox').style.display = 'none';
        }

document.addEventListener("DOMContentLoaded", () => {
    const bell = document.getElementById("bell");
    const toast = document.getElementById("toast");

    bell.addEventListener("click", () => {
      // Stop shaking after click
      bell.style.animation = "none";

      // Show toast
      toast.classList.add("show");

      // Hide toast after 3s
      setTimeout(() => {
        toast.classList.remove("show");
      }, 3000);
    });
  });

