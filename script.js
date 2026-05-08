function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

function toggleMenu() {
    let nav = document.getElementById("navLinks");

    if (nav.style.display === "flex") {
        nav.style.display = "none";
    } else {
        nav.style.display = "flex";
    }
}

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.style.display = "none";
}, 1000);
});

const faders = document.querySelectorAll('.fade-up');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }
    });
});

faders.forEach(el => observer.observe(el));


// SKILL BAR ANIMATION
const skillBars = document.querySelectorAll(".bar div");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            const bar = entry.target;
            bar.style.width = bar.getAttribute("data-width");
        }
    });
});

skillBars.forEach(bar => observer.observe(bar));

(function(){
  emailjs.init("YOUR_PUBLIC_KEY");
})();

document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();

    emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this)
    .then(function(){
        alert("Message Sent Successfully!");
    }, function(error){
        alert("Failed to send message.");
    });
});