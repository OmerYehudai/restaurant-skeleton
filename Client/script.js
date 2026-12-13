

menuCategory = null;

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

function returnToBinding(){

    const returnButton = document.getElementById("menuReturnButton");
    returnButton.classList.remove("active");

    const bindingMenuList = document.getElementById("bindingMenuList");
    bindingMenuList.classList.remove("unactive");

    this.menuCategory.classList.remove("active");
}


function showMenu(category){

    const returnButton = document.getElementById("menuReturnButton");
    returnButton.classList.add("active");

    const bindingMenuList = document.getElementById("bindingMenuList");
    bindingMenuList.classList.add("unactive");

    const menuCategory = document.getElementById(category);
    menuCategory.classList.add("active");

    this.menuCategory = menuCategory;
}


function openGallery(imageIndex) {

    this.imageIndex = imageIndex;

    const galleryBoard = document.getElementById("galleryModal");
    galleryBoard.classList.add("active");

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
    else{
        const galleryImage = document.getElementById("galleryImage1");
        galleryImage.classList.add("active");

        const pervImage = document.getElementById("prevImage")
        pervImage.classList.add("unactive")

        this.imageIndex = 1;
    }
}

function closeGallery() {

    const galleryBoard = document.getElementById("galleryModal");
    galleryBoard.classList.remove("active");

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