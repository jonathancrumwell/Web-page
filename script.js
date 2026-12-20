//Navbar: Highlight the link for the section currently in view
const navLinks = document.querySelectorAll(".navbar_wrap .nav a");
const sections = [...navLinks].map(link => document.querySelector(link.getAttribute("href")));
//The job of .map() is to go through every item in an array and perform an operation on that item,
//and produce a new array containing the result.//
function updateActiveLink(){
  //A section counts as current once its top passes the upper third layer of the screen
  const line = window.innerHeight / 3;
  let current = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= line) current = i;
  })

  //The footer is too short to reach that line, so check for the page bottom
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atBottom) current = sections.length - 1;

  navLinks.forEach((link, i) => link.classList.toggle("active", i === current));
}

window.addEventListener("scroll", updateActiveLink, {passive: true});
window.addEventListener("resize", updateActiveLink);
window.addEventListener("load", updateActiveLink);
updateActiveLink();

//Script for the Carousel controls
const carousel = document.querySelector(".carousel");
const prevBtn = document.querySelector('.carousel-controls button[aria-label = "Previous"]');
const nextBtn = document.querySelector('.carousel-controls button[aria-label = "Next"]');

function scrollCarousel(direction){
  const card = carousel.querySelector(".card");
  const step = card.offsetWidth + 24;
  carousel.scrollBy({
    left: direction * step,
    behavior: "smooth"
  });
}
prevBtn.addEventListener("click", () => scrollCarousel(-1));
nextBtn.addEventListener("click", () => scrollCarousel(1));

//Script for Add to cart and Wishlist
const addBtn = document.querySelector(".add-btn");
const wishBtn = document.querySelector(".add-wishlist");
const PRODUCT_ID = "maren-lounge-chair";

//localStorage is a browser feature that lets websites save small pieces of data on the users device 
//Unlike ordinary variables that are lost when you reload the page.
//The load helper
function load(key, fallback){
  try{
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback; //This is called the tenary operator. Its pattern is "condition ? valueIfTrue : valueIfFalse"
  } catch {
    return fallback;
  }
}
function save(key, value){
  try{
    localStorage.setItem(key, JSON.stringify(value));
  } catch{}
}
//Add to cart: store the quantity, flash a confirmation, then restore the label
const cart = load("cart", {});
const addLabel = addBtn.textContent.trim();
let addTimer;
addBtn.addEventListener("click", () => {
  cart[PRODUCT_ID] = (cart[PRODUCT_ID] || 0) + 1;
  save("cart", cart);
  addBtn.textContent = `ADDED TO CART (${cart[PRODUCT_ID]})`;
  clearTimeout(addTimer);
  addTimer = setTimeout(() => {addBtn.textContent = addLabel;}, 2000);
});
//Wishlist: toggle saved / not saved, remembered between visits
const wishLabel = wishBtn.textContent.trim();
let wishlist = load("wishlist", []);
function renderWishlist(){
  const saved = wishlist.includes(PRODUCT_ID);
  wishBtn.setAttribute("aria-pressed", saved);
  wishBtn.textContent = saved ? "SAVED TO WISHLIST" : wishLabel;
}
wishBtn.addEventListener("click", () => {wishlist = wishlist.includes(PRODUCT_ID) ? wishlist.filter(id => id !== PRODUCT_ID) : [...wishlist, PRODUCT_ID];
  save("wishlist", wishlist);
  renderWishlist();
})
renderWishlist();
