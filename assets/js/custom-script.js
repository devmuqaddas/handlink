// When the document is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Add scroll event listener
  window.addEventListener("scroll", function () {
    // Get the scroll position
    var scrollPosition = window.scrollY;

    // If scroll position is greater than 500px, show the button, otherwise hide it
    if (scrollPosition > 500) {
      document.querySelector(".scroll-to-top").classList.add("show");
    } else {
      document.querySelector(".scroll-to-top").classList.remove("show");
    }
  });

  // Add click event listener to scroll-to-top button
  document.querySelector(".scroll-to-top").addEventListener("click", function () {
    // Scroll to top smoothly
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
});

var acc = document.getElementsByClassName("accordion");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function () {
    // Close all accordions
    var allAccordions = document.getElementsByClassName("accordion");
    for (var j = 0; j < allAccordions.length; j++) {
      if (allAccordions[j] !== this) {
        // Skip the clicked accordion
        allAccordions[j].classList.remove("active");
        var panel = allAccordions[j].nextElementSibling;
        panel.style.maxHeight = null;
      }
    }

    // Toggle active class for clicked accordion
    this.classList.toggle("active");
    var panel = this.nextElementSibling;
    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
}

$(".owl-slider").owlCarousel({
  loop: false,
  margin: 10,
  nav: false,
  autoplay: false,
  responsive: {
    0: {
      items: 1,
    },
    600: {
      items: 1,
    },
    1000: {
      items: 2,
    },
    1300: {
      items: 2,
    },
  },
});

const menu = document.querySelector(".menu");
const menuMain = menu.querySelector(".menu-main");
const goBack = menu.querySelector(".go-back");
const menuTrigger = document.querySelector(".mobile-menu-trigger");
const closeMenu = menu.querySelector(".mobile-menu-close");
let subMenu;
menuMain.addEventListener("click", (e) => {
  if (!menu.classList.contains("active")) {
    return;
  }
  if (e.target.closest(".menu-item-has-children")) {
    const hasChildren = e.target.closest(".menu-item-has-children");
    showSubMenu(hasChildren);
  }
});
goBack.addEventListener("click", () => {
  hideSubMenu();
});
menuTrigger.addEventListener("click", () => {
  toggleMenu();
});
closeMenu.addEventListener("click", () => {
  toggleMenu();
});
document.querySelector(".menu-overlay").addEventListener("click", () => {
  toggleMenu();
});
function toggleMenu() {
  menu.classList.toggle("active");
  document.querySelector(".menu-overlay").classList.toggle("active");
}
function showSubMenu(hasChildren) {
  subMenu = hasChildren.querySelector(".sub-menu");
  subMenu.classList.add("active");
  subMenu.style.animation = "slideLeft 0.5s ease forwards";
  const menuTitle = hasChildren.querySelector("i").parentNode.childNodes[0].textContent;
  menu.querySelector(".current-menu-title").innerHTML = menuTitle;
  menu.querySelector(".mobile-menu-head").classList.add("active");
}

function hideSubMenu() {
  subMenu.style.animation = "slideRight 0.5s ease forwards";
  setTimeout(() => {
    subMenu.classList.remove("active");
  }, 300);
  menu.querySelector(".current-menu-title").innerHTML = "";
  menu.querySelector(".mobile-menu-head").classList.remove("active");
}

window.onresize = function () {
  if (this.innerWidth > 991) {
    if (menu.classList.contains("active")) {
      toggleMenu();
    }
  }
};

// ====== --- ==== header-sticky
//   header-js
window.addEventListener("scroll", function () {
  var header = document.getElementById("myHeader");

  if (window.scrollY > 0) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
