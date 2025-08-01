//ALL VARIABLES AND DOCS SELECTION  
const tasks = [];  
let addNote = document.querySelector("#add-note"); 
let formContainer = document.querySelector(".form-container"); 
let closeForm = document.querySelector(".closeForm");  

const form = document.querySelector("form"); 
const imageUrlInput = form.querySelector("input[placeholder='Enter image URL']"); 
const fullNameInput = form.querySelector("input[placeholder='Enter full name']"); 
const homeTownInput = form.querySelector("input[placeholder='Enter home town']"); 
const purposeInput = form.querySelector("input[placeholder='e.g., Quick appointment note']");  

const categoryRadios = form.querySelectorAll("input[name='category']"); 
const submitButton = form.querySelector(".submit-btn");

// Cards container and filters
const cardContainer = document.querySelector(".card-container");
const filterButtons = document.querySelectorAll(".filters button");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const currentCardSpan = document.querySelector("#currentCard");
const totalCardsSpan = document.querySelector("#totalCards");

// Track selected category and current card index
let selectedCategory = "";
let currentCardIndex = 0;
let currentCards = [];

//CODE STARTS HERE  

function saveToLocalStorage(arr){  
  localStorage.setItem("cards", JSON.stringify(arr));
}

// Function to get cards from localStorage
function getCardsFromLocalStorage() {
  return JSON.parse(localStorage.getItem("cards")) || [];
}

// Function to display single card (carousel style)
function displayCards(filter = "All") {
  // Get cards from localStorage
  const cards = getCardsFromLocalStorage();
  
  // Filter cards based on category
  currentCards = filter === "All" ? cards : cards.filter(card => card.category === filter);
  
  // Update card counter
  totalCardsSpan.textContent = currentCards.length;
  
  // Reset to first card if filter changes
  if (currentCardIndex >= currentCards.length) {
    currentCardIndex = 0;
  }
  
  // Clear existing cards
  cardContainer.innerHTML = "";
  
  if (currentCards.length === 0) {
    // Show no cards message
    const noCardsDiv = document.createElement("div");
    noCardsDiv.className = "no-cards";
    noCardsDiv.textContent = "No cards available";
    cardContainer.appendChild(noCardsDiv);
    
    currentCardSpan.textContent = "0";
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    return;
  }
  
  // Display current card
  const card = currentCards[currentCardIndex];
  
  // Update counter
  currentCardSpan.textContent = currentCardIndex + 1;
  
  // Create card element
  const cardDiv = document.createElement("div");
  cardDiv.className = "card";
  
  // Create delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "×";
  deleteBtn.onclick = () => deleteCard(card.id);
  
  // Create image element
  const img = document.createElement("img");
  img.src = card.imageUrl || "https://via.placeholder.com/60x60?text=Profile";
  img.alt = "Profile";
  img.onerror = function() {
    this.src = "https://via.placeholder.com/60x60?text=Profile";
  };
  
  // Create name heading
  const nameH3 = document.createElement("h3");
  nameH3.textContent = card.fullName;
  
  // Create home town paragraph
  const homeTownP = document.createElement("p");
  const homeTownStrong = document.createElement("strong");
  homeTownStrong.textContent = "Home Town: ";
  homeTownP.appendChild(homeTownStrong);
  homeTownP.appendChild(document.createTextNode(card.homeTown));
  
  // Create purpose paragraph
  const purposeP = document.createElement("p");
  const purposeStrong = document.createElement("strong");
  purposeStrong.textContent = "Purpose: ";
  purposeP.appendChild(purposeStrong);
  purposeP.appendChild(document.createTextNode(card.purpose));
  
  // Create category span
  const categorySpan = document.createElement("span");
  categorySpan.className = `category ${card.category}`;
  categorySpan.textContent = card.category;
  
  // Append all elements to card div
  cardDiv.appendChild(deleteBtn);
  cardDiv.appendChild(img);
  cardDiv.appendChild(nameH3);
  cardDiv.appendChild(homeTownP);
  cardDiv.appendChild(purposeP);
  cardDiv.appendChild(categorySpan);
  
  // Append card to container
  cardContainer.appendChild(cardDiv);
  
  // Update navigation buttons
  updateNavigationButtons();
}

// Function to update navigation buttons
function updateNavigationButtons() {
  prevBtn.disabled = currentCardIndex === 0;
  nextBtn.disabled = currentCardIndex === currentCards.length - 1;
}

// Navigation button events
prevBtn.addEventListener("click", function() {
  if (currentCardIndex > 0) {
    currentCardIndex--;
    displayCards(getActiveFilter());
  }
});

nextBtn.addEventListener("click", function() {
  if (currentCardIndex < currentCards.length - 1) {
    currentCardIndex++;
    displayCards(getActiveFilter());
  }
});

// Function to get active filter
function getActiveFilter() {
  const activeButton = document.querySelector(".filters button.active");
  return activeButton ? activeButton.getAttribute("data-filter") : "All";
}

// Function to delete card
function deleteCard(cardId) {
  // Get existing cards
  const cards = getCardsFromLocalStorage();
  
  // Filter out the card to delete
  const updatedCards = cards.filter(card => card.id !== cardId);
  
  // Save back to localStorage
  saveToLocalStorage(updatedCards);
  
  // Adjust current index if needed
  if (currentCardIndex >= updatedCards.length && currentCardIndex > 0) {
    currentCardIndex--;
  }
  
  // Refresh display
  displayCards(getActiveFilter());
}

// Track selected category when radio buttons change
categoryRadios.forEach(radio => {
  radio.addEventListener("change", function() {
    if (this.checked) {
      selectedCategory = this.value;
    }
  });
});

// Filter buttons functionality
filterButtons.forEach(button => {
  button.addEventListener("click", function() {
    // Remove active class from all buttons
    filterButtons.forEach(btn => btn.classList.remove("active"));
    
    // Add active class to clicked button
    this.classList.add("active");
    
    // Reset to first card when filter changes
    currentCardIndex = 0;
    
    // Display filtered cards
    const filter = this.getAttribute("data-filter");
    displayCards(filter);
  });
});

addNote.addEventListener("click", function() {     
  formContainer.style.display = "flex"; 
  console.log("Add Note clicked!"); // Debug line
});  

closeForm.addEventListener("click", function() {     
  formContainer.style.display = "none";
  form.reset();
  selectedCategory = "";
});  

form.addEventListener("submit", function(evt) {     
  evt.preventDefault();     
  const imageUrl = imageUrlInput.value.trim();   
  const fullName = fullNameInput.value.trim();   
  const homeTown = homeTownInput.value.trim();   
  const purpose = purposeInput.value.trim();    
  
  if (imageUrl !== "" && fullName !== "" && homeTown !== "" && purpose !== "" && selectedCategory) {     
    // Create card data     
    const card = {       
      imageUrl,       
      fullName,       
      homeTown,       
      purpose,       
      category: selectedCategory,       
      id: Date.now()     
    };      
    
    // Get existing cards from localStorage     
    const existingCards = getCardsFromLocalStorage();      
    
    // Add new card     
    existingCards.push(card);      
    
    // Save updated cards to localStorage     
    saveToLocalStorage(existingCards);      
    
    // Display updated cards
    displayCards();      
    
    // Reset form and close     
    form.reset();     
    formContainer.style.display = "none";
    selectedCategory = "";
  } else {     
    alert("Please fill in all fields and select a category.");   
  } 
});

// Call displayCards when page loads
document.addEventListener("DOMContentLoaded", function() {
  displayCards();
});