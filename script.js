const menus = [
  {
    day: "Sunday",
    items: [
      "Breakfast: Poori Bhaji, Upma, Banana, Tea / Coffee",
      "Lunch: Chicken Curry, Paneer Butter Masala, Dal Fry, Jeera Rice, Chapati, Salad",
      "Snacks: Samosa, Chutney, Tea",
      "Dinner: Veg Biryani, Raita, Mixed Veg Curry, Papad, Gulab Jamun"
    ],
    bgColor: "#ff5722",
  },
  {
    day: "Monday",
    items: [
      "Breakfast: Idli with Sambar, Coconut Chutney, Milk, Tea / Coffee",
      "Lunch: Rajma Masala, Aloo Gobhi, Curd, Rice, Chapati, Salad",
      "Snacks: Bread Pakora, Green Chutney, Tea",
      "Dinner: Egg Curry, Mix Dal, Fried Rice, Chapati, Kheer"
    ],
    bgColor: "#4caf50",
  },
  {
    day: "Tuesday",
    items: [
      "Breakfast: Paratha with Aloo Sabzi, Pickle, Curd, Tea / Coffee",
      "Lunch: Chole Masala, Bhindi Fry, Dal Tadka, Plain Rice, Chapati, Salad",
      "Snacks: Veg Cutlet, Tomato Ketchup, Tea",
      "Dinner: Fish Curry, Veg Pulao, Chapati, Raita, Ice Cream"
    ],
    bgColor: "#9c27b0",
  },
  {
    day: "Wednesday",
    items: [
      "Breakfast: Poha with Peanuts, Banana, Tea / Coffee",
      "Lunch: Paneer Do Pyaza, Aloo Matar, Sambar, Rice, Chapati, Salad",
      "Snacks: Onion Pakora, Green Chutney, Tea",
      "Dinner: Chicken Biryani, Boondi Raita, Chapati, Mix Veg Curry, Halwa"
    ],
    bgColor: "#673ab7",
  },
  {
    day: "Thursday",
    items: [
      "Breakfast: Masala Dosa, Sambar, Coconut Chutney, Tea / Coffee",
      "Lunch: Dal Makhani, Gobi Masala, Curd, Rice, Chapati, Salad",
      "Snacks: Bhel Puri, Tea",
      "Dinner: Egg Bhurji, Veg Kurma, Plain Rice, Chapati, Rasgulla"
    ],
    bgColor: "#3f51b5",
  },
  {
    day: "Friday",
    items: [
      "Breakfast: Aloo Paratha, Curd, Pickle, Tea / Coffee",
      "Lunch: Chicken Curry, Dal Fry, Jeera Rice, Chapati, Salad",
      "Snacks: Veg Puff, Tomato Ketchup, Tea",
      "Dinner: Veg Manchurian, Fried Rice, Chapati, Mix Dal, Payasam"
    ],
    bgColor: "#2196f3",
  },
  {
    day: "Saturday",
    items: [
      "Breakfast: Medu Vada, Sambar, Coconut Chutney, Tea / Coffee",
      "Lunch: Mutton Curry, Paneer Masala, Dal Tadka, Rice, Chapati, Salad",
      "Snacks: Pav Bhaji, Tea",
      "Dinner: Veg Hakka Noodles, Chilli Paneer, Chapati, Curd Rice, Jalebi"
    ],
    bgColor: "#e91e63",
  }
];

let currentIndex = new Date().getDay();

const carousel = document.getElementById("menu-carousel");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// Create cards dynamically
menus.forEach((menu, index) => {
  const card = document.createElement("div");
  card.classList.add("menu-day-card");
  card.style.background = `linear-gradient(135deg, ${menu.bgColor}, #000000cc)`;
  card.innerHTML = `
    <h2>${menu.day}</h2>
    <ul>
      ${menu.items.map((item) => `<li>${item}</li>`).join("")}
    </ul>
  `;
  if (index === currentIndex) card.classList.add("active");
  carousel.appendChild(card);
});

function updateCarousel() {
  const cards = document.querySelectorAll(".menu-day-card");
  cards.forEach((card, idx) => {
    if (idx === currentIndex) {
      card.classList.add("active");
    } else {
      card.classList.remove("active");
    }
  });
}

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + menus.length) % menus.length;
  updateCarousel();
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % menus.length;
  updateCarousel();
});

// Reviews code

const reviewForm = document.getElementById("review-form");
const reviewsList = document.getElementById("reviews-list");

function createReviewElement(rating, text) {
  const reviewDiv = document.createElement("div");
  reviewDiv.classList.add("review");
  reviewDiv.innerHTML = `
    <p><strong>Rating:</strong> ${"⭐".repeat(rating)} (${rating}/5)</p>
    <p>${text}</p>
  `;
  return reviewDiv;
}

function getReviews() {
  const stored = localStorage.getItem("messReviews");
  return stored ? JSON.parse(stored) : [];
}

function saveReview(rating, text) {
  const reviews = getReviews();
  reviews.unshift({ rating, text });
  localStorage.setItem("messReviews", JSON.stringify(reviews));
  return reviews;
}

function renderReviews() {
  const reviews = getReviews();
  reviewsList.innerHTML = "";
  if (reviews.length === 0) {
    reviewsList.innerHTML = "<p>No reviews yet. Be the first to review!</p>";
    return;
  }
  reviews.forEach(({ rating, text }) => {
    const reviewEl = createReviewElement(rating, text);
    reviewsList.appendChild(reviewEl);
  });
}

reviewForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const ratingInput = document.querySelector('input[name="rating"]:checked');
  if (!ratingInput) {
    alert("Please select a rating.");
    return;
  }
  const rating = parseInt(ratingInput.value);
  const text = document.getElementById("review-text").value.trim();
  if (!text) {
    alert("Please write a review.");
    return;
  }

  saveReview(rating, text);
  renderReviews();
  reviewForm.reset();
});

renderReviews();
