const pwInput = document.getElementById('myPassword');
const btn = document.getElementById('toggleBtn');

btn.onclick = function() {
    if (pwInput.type === "password") {
        pwInput.type = "text";
        btn.textContent = "Hide";
        alert("Password is now visible!");
    } else {
        pwInput.type = "password";
        btn.textContent = "Show";
        alert("Password is now hidden!");
    }
};