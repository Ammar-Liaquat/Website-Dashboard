///// ID Sellect /////

let menu_bar = document.querySelector(".menu-bar");
let addressbar = document.querySelector(".navbar-address")


menu_bar.addEventListener("click", ()=>{

    addressbar.classList.toggle("active");

})

// ///// Hero Image ////

// let hero = document.querySelector(".hero-caption");

////// scroll /////
let lastScrollY = 0; 

window.addEventListener("scroll", function () {
    const currentScrollY = window.scrollY; 

 
    if (currentScrollY > 50) { 
        if (currentScrollY > lastScrollY) {
            document.querySelector(".navbar").classList.remove("hidden"); 
        } 
        else if (currentScrollY < lastScrollY) {
            document.querySelector(".navbar").classList.add("hidden");
        }
    } 
    else {
        document.querySelector(".navbar").classList.remove("hidden");
    }
    lastScrollY = currentScrollY; 
});


const selected = document.querySelector('.selected');
const options = document.querySelector('.options');

selected.onclick = () => {
  const isOpen = options.style.display === "block";

  options.style.display = isOpen ? "none" : "block";

  // Toggle arrow rotation
  selected.classList.toggle("active", !isOpen);
};


// ///// date
const table_date = document.querySelector('.table-date');
const table_input = document.querySelector('#table-input');


table_date.addEventListener("click", () => {
  table_input.showPicker();
});
// ///// clock
const table_time = document.querySelector('.table-time');
const table_time_input = document.querySelector('#table-input-clock');


table_time.addEventListener("click", () => {
    console.log("hello");
    
  table_time_input.showPicker();
});


// window.addEventListener("scroll", function () {
//   console.log("Scrolling...");

//   let navbars = document.getElementsByClassName("navbar");

//   for (let navbar of navbars) {
//     if (window.scrollY > 50) {
//       navbar.classList.add("scrolled");
//     } else {
//       navbar.classList.remove("scrolled");
//     }
//   }
// });
