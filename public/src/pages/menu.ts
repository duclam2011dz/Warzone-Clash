const nicknameInput = document.getElementById("nickname") as HTMLInputElement;
const roomIdInput = document.getElementById("roomId") as HTMLInputElement;
const playBtn = document.getElementById("playBtn") as HTMLButtonElement;
const settingsBtn = document.getElementById("settingsBtn") as HTMLButtonElement;
const quitBtn = document.getElementById("quitBtn") as HTMLButtonElement;
const menuContainer = document.getElementById("menuContainer") as HTMLDivElement;

// Validate input before play
playBtn.addEventListener("click", () => {
    const nickname = nicknameInput.value.trim();
    const roomId = roomIdInput.value.trim();

    if (!nickname || !roomId) {
        alert("Please enter both nickname and room ID before playing!");
        return;
    }

    // Save to localStorage for next page if needed
    localStorage.setItem("playerNickname", nickname);
    localStorage.setItem("roomId", roomId);

    // Apply fade-out transition before redirect
    menuContainer.classList.add("fade-out");

    setTimeout(() => {
        window.location.href = "./index.html";
    }, 600); // match animation duration
});

// Settings (future)
settingsBtn.addEventListener("click", () => {
    alert("Settings feature coming soon!");
});

// Quit button
quitBtn.addEventListener("click", () => {
    try {
        window.close();
        // If browser blocks window.close()
        setTimeout(() => {
            if (!window.closed) {
                alert("Unable to close automatically. Please close the tab manually.");
            }
        }, 500);
    } catch {
        alert("Unable to close automatically. Please close the tab manually.");
    }
});
