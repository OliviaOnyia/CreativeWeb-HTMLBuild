
// Get the gallery name from the HTML body
const galleryName = document.body.dataset.gallery;

console.log("Gallery name:", galleryName);


// Get the gallery data
const currentGallery = galleryImages[galleryName];

console.log("Current gallery:", currentGallery);


// Get HTML elements
const thumbnailGrid = document.querySelector(".thumbnail-grid");

const mainMedia = document.getElementById("main-media");



// Make sure the gallery exists
if (!currentGallery) {

    console.error("Gallery not found:", galleryName);

} else if (!thumbnailGrid || !mainMedia) {

    console.error("Gallery HTML elements not found");

} else {

    console.log("Gallery elements found successfully!");

    // Display selected media
    function showMedia(item) {

        // Clear previous media
        mainMedia.innerHTML = "";


        // Check media type
        if (item.type === "video") {

            const video = document.createElement("video");

            video.src = item.full;

            video.controls = true;

            video.playsInline = true;

            video.preload = "metadata";

            video.classList.add("gallery-video");

            mainMedia.appendChild(video);


        } else {

            // Create image
            const img = document.createElement("img");

            img.src = item.full;

            img.alt = item.title;

            img.classList.add("gallery-image");

            mainMedia.appendChild(img);

        }

    }


    // Build thumbnails
    currentGallery.forEach((item, index) => {

        // Create thumbnail container
        const thumbnail = document.createElement("div");

        thumbnail.classList.add("thumbnail");


        // Create thumbnail image
        const img = document.createElement("img");

        img.src = item.thumb;

        img.alt = item.title;

        img.classList.add("thumb");


        thumbnail.appendChild(img);


        // Add video indicator
        if (item.type === "video") {

            const playIcon = document.createElement("span");

            playIcon.classList.add("video-indicator");

            playIcon.textContent = "▶";

            thumbnail.appendChild(playIcon);

        }


        // Add thumbnail to grid
        thumbnailGrid.appendChild(thumbnail);


        // Display first item
        if (index === 0) {

            showMedia(item);

        }


        // Thumbnail click
        thumbnail.addEventListener("click", () => {

            showMedia(item);

        });

    });

}
