// Typing Effect
const text = "Hi, I'm Manasa 👋";
let i = 0;

function typing() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 100);
    }
}
typing();


// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let msg = document.getElementById("msg");

    if (name === "" || email === "") {
        msg.innerHTML = "Please fill all fields ❌";
        msg.style.color = "red";
    } else {
        msg.innerHTML = "Message Sent Successfully ✅";
        msg.style.color = "lightgreen";
    }
});


// Dark Mode Toggle
document.getElementById("toggleMode").onclick = function() {
    document.body.classList.toggle("light");
};