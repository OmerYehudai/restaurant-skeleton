

// =========================================
// SHARED VARIABLES
// Remember what is currently open, so different functions can use it.
// Inside the functions below, "this.menuCategory" and "this.imageIndex"
// refer to these same two variables.
// =========================================

// The dish list that is open right now (null = none opened yet)
menuCategory = null;

// The number (1 to 8) of the gallery image being shown (null = none opened yet)
imageIndex = null;

// =========================================
// PAGE INITIALIZATION
// Code that runs when the website finishes loading
// =========================================

document.addEventListener("DOMContentLoaded", function() {

    // Check the restaurant's opening status immediately
    checkOpeningHours();

    // Repeat the check every 60,000 milliseconds (1 minute)
    setInterval(checkOpeningHours, 60000);

    // Set up the features defined at the bottom of this file
    highlightToday();
    closeMenuOnOutsideClick();
    enableGallerySwipe();

});


// =========================================
// OPENING HOURS CHECK
// Determines whether the restaurant is currently open
// =========================================

function checkOpeningHours() {

    // Find the HTML element that displays OPEN NOW / CLOSED NOW
    const openText = document.getElementById("openText");

    // Get the visitor's current local time
    const now = new Date();

    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    // Define the restaurant's opening and closing hours
    const openingHour = 10;
    const closingHour = 22;

    // Convert the current time into minutes
    // Example: 10:30 becomes 630 minutes
    const currentTime = currentHour * 60 + currentMinute;

    // Convert opening and closing times into minutes too
    const openingTime = openingHour * 60;
    const closingTime = closingHour * 60;


    // Check whether the current time is within opening hours
    if (currentTime >= openingTime && currentTime < closingTime) {

        // Display the open status
        openText.textContent = "OPEN NOW";

        // Add the green styling and remove the red styling
        openText.classList.add("is-open");
        openText.classList.remove("is-closed");

    } else {

        // Display the closed status
        openText.textContent = "CLOSED NOW";

        // Add the red styling and remove the green styling
        openText.classList.add("is-closed");
        openText.classList.remove("is-open");

    }
}


// =========================================
// NAVIGATION MENU
// Opens or closes the dropdown menu
// =========================================

function toggleMenu() {

    // Find the navigation menu using its HTML ID
    const menu = document.getElementById("menuContent");

    // Toggle the "active" class:
    // If it exists, remove it; otherwise, add it
    menu.classList.toggle("active");

}


// =========================================
// WAZE NAVIGATION
// Opens Waze with the restaurant's address
// =========================================

function openWaze() {

    // Replace this with the restaurant's actual address
    const address = "RESTAURANT ADDRESS";

    // Encode the address so spaces and special characters work in the URL
    const encodedAddress = encodeURIComponent(address);

    // Open Waze in a new browser tab
    window.open(
        "https://waze.com/ul?q=" + encodedAddress,
        "_blank"
    );

}


// =========================================
// RESTAURANT PHONE CALL
// Starts a phone call using the visitor's device
// =========================================

function callRestaurant() {

    // Replace this with the restaurant's actual phone number
    const phoneNumber = "RESTAURANT PHONE NUMBER";

    // The tel: protocol tells the device to start a phone call
    window.location.href = "tel:" + phoneNumber;

}

// =========================================
// MENU: BACK TO CATEGORIES
// Runs when the return arrow is clicked
// Hides the open dish list and shows the categories again
// =========================================

function returnToBinding(){

    // Hide the return arrow, it is not needed on the category screen
    const returnButton = document.getElementById("menuReturnButton");
    returnButton.classList.remove("active");

    // Show the category list again
    const bindingMenuList = document.getElementById("bindingMenuList");
    bindingMenuList.classList.remove("unactive");

    // Hide the dish list that showMenu() saved when it was opened
    this.menuCategory.classList.remove("active");
}


// =========================================
// MENU: SHOW DISHES
// Runs when a category is clicked
// "category" is the HTML ID of the dish list to open, for example "startersList"
// =========================================

function showMenu(category){

    // Show the return arrow
    const returnButton = document.getElementById("menuReturnButton");
    returnButton.classList.add("active");

    // Hide the category list
    const bindingMenuList = document.getElementById("bindingMenuList");
    bindingMenuList.classList.add("unactive");

    // Show the dishes of the chosen category
    const menuCategory = document.getElementById(category);
    menuCategory.classList.add("active");

    // Remember which list is open, so returnToBinding() can hide it later
    this.menuCategory = menuCategory;
}


// =========================================
// GALLERY: OPEN
// Opens the full-screen gallery on the image that was clicked
// "imageIndex" is the number of that image
// =========================================

function openGallery(imageIndex) {

    // Remember which image is being shown
    this.imageIndex = imageIndex;

    // Show the full-screen window
    const galleryBoard = document.getElementById("galleryModal");
    galleryBoard.classList.add("active");

    // Show the matching image by giving it the "active" class.
    // Image 1 is the first one, so the "previous" arrow is hidden too.
    if (imageIndex == 1) {
        const galleryImage = document.getElementById("galleryImage1");
        galleryImage.classList.add("active");

        const pervImage = document.getElementById("prevImage")
        pervImage.classList.add("unactive")
    }

    else if(imageIndex == 2){
        const galleryImage = document.getElementById("galleryImage2");
        galleryImage.classList.add("active");
    }

    else if(imageIndex == 3){
        const galleryImage = document.getElementById("galleryImage3");
        galleryImage.classList.add("active");
    }

    else if(imageIndex == 4){
        const galleryImage = document.getElementById("galleryImage4");
        galleryImage.classList.add("active");
    }

    // Any other number: fall back to the first image
    else{
        const galleryImage = document.getElementById("galleryImage1");
        galleryImage.classList.add("active");

        const pervImage = document.getElementById("prevImage")
        pervImage.classList.add("unactive")

        this.imageIndex = 1;
    }
}

// =========================================
// GALLERY: CLOSE
// Hides the full-screen gallery and resets it for the next time
// =========================================

function closeGallery() {

    // Hide the full-screen window
    const galleryBoard = document.getElementById("galleryModal");
    galleryBoard.classList.remove("active");

    // Hide the image that was open.
    // Images 1 and 8 also bring back the arrow that was hidden for them.
    if (this.imageIndex == 1) {
        const galleryImage = document.getElementById("galleryImage1");
        galleryImage.classList.remove("active");

        const pervImage = document.getElementById("prevImage")
        pervImage.classList.remove("unactive")
    }

    else if(this.imageIndex == 2){
        const galleryImage = document.getElementById("galleryImage2");
        galleryImage.classList.remove("active");
    }

    else if(this.imageIndex == 3){
        const galleryImage = document.getElementById("galleryImage3");
        galleryImage.classList.remove("active");
    }

    else if(this.imageIndex == 4){
        const galleryImage = document.getElementById("galleryImage4");
        galleryImage.classList.remove("active");
    }

    else if(this.imageIndex == 5){
        const galleryImage = document.getElementById("galleryImage5");
        galleryImage.classList.remove("active");
    }

    else if(this.imageIndex == 6){
        const galleryImage = document.getElementById("galleryImage6");
        galleryImage.classList.remove("active");
    }

    else if(this.imageIndex == 7){
        const galleryImage = document.getElementById("galleryImage7");
        galleryImage.classList.remove("active");
    }
    else{
        const galleryImage = document.getElementById("galleryImage8");
        galleryImage.classList.remove("active");

        const pervImage = document.getElementById("nextImage")
        pervImage.classList.remove("unactive")
    }
}


// =========================================
// GALLERY: NEXT IMAGE
// Hides the current image, shows the one after it,
// and saves the new image number
// =========================================

// Leaving image 1 brings back the "previous" arrow.
// Reaching image 8 (the last one) hides the "next" arrow.
function nextImage(){
    if (this.imageIndex == 1) {
        const galleryImage = document.getElementById("galleryImage1");
        galleryImage.classList.remove("active");

        const pervImage = document.getElementById("prevImage")
        pervImage.classList.remove("unactive")

        const nextGalleryImage = document.getElementById("galleryImage2");
        nextGalleryImage.classList.add("active");

        this.imageIndex = 2;
    }

    else if(this.imageIndex == 2){
        const galleryImage = document.getElementById("galleryImage2");
        galleryImage.classList.remove("active");

        const nextGalleryImage = document.getElementById("galleryImage3");
        nextGalleryImage.classList.add("active");

        this.imageIndex = 3;
    }

    else if(this.imageIndex == 3){
        const galleryImage = document.getElementById("galleryImage3");
        galleryImage.classList.remove("active");

        const nextGalleryImage = document.getElementById("galleryImage4");
        nextGalleryImage.classList.add("active");

        this.imageIndex = 4;
    }

    else if(this.imageIndex == 4){
        const galleryImage = document.getElementById("galleryImage4");
        galleryImage.classList.remove("active");

        const nextGalleryImage = document.getElementById("galleryImage5");
        nextGalleryImage.classList.add("active");

        this.imageIndex = 5;
    }

    else if(this.imageIndex == 5){
        const galleryImage = document.getElementById("galleryImage5");
        galleryImage.classList.remove("active");

        const nextGalleryImage = document.getElementById("galleryImage6");
        nextGalleryImage.classList.add("active");

        this.imageIndex = 6;
    }

    else if(this.imageIndex == 6){
        const galleryImage = document.getElementById("galleryImage6");
        galleryImage.classList.remove("active");

        const nextGalleryImage = document.getElementById("galleryImage7");
        nextGalleryImage.classList.add("active");

        this.imageIndex = 7;
    }

    else{
        const galleryImage = document.getElementById("galleryImage7");
        galleryImage.classList.remove("active");

        const pervImage = document.getElementById("nextImage")
        pervImage.classList.add("unactive")

        const nextGalleryImage = document.getElementById("galleryImage8");
        nextGalleryImage.classList.add("active");

        this.imageIndex = 8;
    }
}


// =========================================
// GALLERY: PREVIOUS IMAGE
// Hides the current image, shows the one before it,
// and saves the new image number
// =========================================

// Leaving image 8 brings back the "next" arrow.
// Reaching image 1 (the first one) hides the "previous" arrow.
function prevImage(){
    if (this.imageIndex == 8) {
        const galleryImage = document.getElementById("galleryImage8");
        galleryImage.classList.remove("active");

        const pervImage = document.getElementById("nextImage")
        pervImage.classList.remove("unactive")

        const prevGalleryImage = document.getElementById("galleryImage7");
        prevGalleryImage.classList.add("active");

        this.imageIndex = 7;
    }

    else if(this.imageIndex == 2){
        const galleryImage = document.getElementById("galleryImage2");
        galleryImage.classList.remove("active");

        const pervImage = document.getElementById("prevImage")
        pervImage.classList.add("unactive")

        const prevGalleryImage = document.getElementById("galleryImage1");
        prevGalleryImage.classList.add("active");

        this.imageIndex = 1;

    }

    else if(this.imageIndex == 3){
        const galleryImage = document.getElementById("galleryImage3");
        galleryImage.classList.remove("active");

        const prevGalleryImage = document.getElementById("galleryImage2");
        prevGalleryImage.classList.add("active");

        this.imageIndex = 2;
    }

    else if(this.imageIndex == 4){
        const galleryImage = document.getElementById("galleryImage4");
        galleryImage.classList.remove("active");

        const prevGalleryImage = document.getElementById("galleryImage3");
        prevGalleryImage.classList.add("active");

        this.imageIndex = 3;
    }

    else if(this.imageIndex == 5){
        const galleryImage = document.getElementById("galleryImage5");
        galleryImage.classList.remove("active");

        const prevGalleryImage = document.getElementById("galleryImage4");
        prevGalleryImage.classList.add("active");

        this.imageIndex = 4;
    }

    else if(this.imageIndex == 6){
        const galleryImage = document.getElementById("galleryImage6");
        galleryImage.classList.remove("active");

        const prevGalleryImage = document.getElementById("galleryImage5");
        prevGalleryImage.classList.add("active");

        this.imageIndex = 5;
    }

    else{
        const galleryImage = document.getElementById("galleryImage7");
        galleryImage.classList.remove("active");

        const prevGalleryImage = document.getElementById("galleryImage6");
        prevGalleryImage.classList.add("active");

        this.imageIndex = 6;
    }
}


// =========================================
// HIGHLIGHT TODAY
// Marks the current day in the opening-hours list
// =========================================

function highlightToday() {

    // The rows are ordered Sunday to Saturday, the same as getDay() (0 to 6)
    // Find all seven rows, then mark the one matching today
    const days = document.querySelectorAll(".work-hours-description");
    days[new Date().getDay()].classList.add("is-today");

}


// =========================================
// CLOSE NAVIGATION MENU
// Closes the dropdown when tapping anywhere else on the page
// =========================================

function closeMenuOnOutsideClick() {

    const menu = document.getElementById("menuContent");

    document.addEventListener("click", function(event) {

        // closest() checks whether the click was on the button or inside the menu.
        // If it was on neither of them, close the menu.
        if (!event.target.closest(".menu-button, .menu-content")) {
            menu.classList.remove("active");
        }

    });

}


// =========================================
// GALLERY SWIPE
// Lets phone visitors swipe between the gallery images
// =========================================

function enableGallerySwipe() {

    const galleryWindow = document.querySelector(".gallery-window");
    // Where the finger first touched the screen (null = no swipe in progress)
    let startX = null;

    galleryWindow.addEventListener("touchstart", function(event) {

        // Ignore pinch-to-zoom, which uses two fingers
        startX = event.touches.length === 1 ? event.touches[0].clientX : null;

    }, { passive: true });

    galleryWindow.addEventListener("touchend", function(event) {

        // No valid swipe was started, so there is nothing to do
        if (startX === null) {
            return;
        }

        // How far the finger moved: negative = left, positive = right
        const distance = event.changedTouches[0].clientX - startX;
        startX = null;

        // Moves under 50 pixels are ignored, so a normal tap does not change the image.
        // Swipe left for the next image, right for the previous one
        if (distance < -50 && window.imageIndex < 8) {
            nextImage();
        } else if (distance > 50 && window.imageIndex > 1) {
            prevImage();
        }

    });

}
