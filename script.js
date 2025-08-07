document.addEventListener("DOMContentLoaded", () => {
  const sidenav = document.querySelector(".side-navbar");
  const menu = document.querySelector(".navbar-menu-toggle");
  const cancel = document.getElementById("cancel");

  menu.addEventListener("click", () => {
    sidenav.style.left = "0";
  });

  cancel.addEventListener("click", () => {
    sidenav.style.left = "-60%";
  });

  const form = document.getElementById("bookingForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Booking submitted successfully!");
      form.reset();
    });
  }
});
const bar = document.getElementById("bar");
const sidebar = document.querySelector(".side-navbar");
const cancel = document.getElementById("cancel");

bar.addEventListener("click", () => {
  sidebar.style.right = "0";
});

cancel.addEventListener("click", () => {
  sidebar.style.left = "-2500px";
});
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('bar');
    const cancelButton = document.getElementById('cancel');
    const sideNavbar = document.querySelector('.side-navbar');

    // Toggle side navbar when menu icon is clicked
    menuToggle.addEventListener('click', function() {
        sideNavbar.style.display = 'block';
    });

    // Close side navbar when cancel button is clicked
    cancelButton.addEventListener('click', function() {
        sideNavbar.style.display = 'none';
    });

    // Close side navbar when clicking outside of it
    document.addEventListener('click', function(event) {
        if (!sideNavbar.contains(event.target) && event.target !== menuToggle) {
            sideNavbar.style.display = 'none';
        }
    });
});
 document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('bar');
    const cancelButton = document.getElementById('cancel');
    const sideNavbar = document.querySelector('.side-navbar');

    // Toggle side navbar when menu icon is clicked
    menuToggle.addEventListener('click', function() {
        sideNavbar.classList.add('active');
    });

    // Close side navbar when cancel button is clicked
    cancelButton.addEventListener('click', function() {
        sideNavbar.classList.remove('active');
    });

    // Close side navbar when clicking outside of it
    document.addEventListener('click', function(event) {
        if (!sideNavbar.contains(event.target) && 
            event.target !== menuToggle && 
            !menuToggle.contains(event.target)) {
            sideNavbar.classList.remove('active');
        }
    });
});