const images = [
    {
        src: "images/nature1.jpg",
        title: "Beautiful Nature"
    },
    {
        src: "images/travel1.jpg",
        title: "Travel Adventure"
    },
    {
        src: "images/animal1.jpg",
        title: "Wildlife"
    },
    {
        src: "images/nature2.jpg",
        title: "Mountain View"
    },
    {
        src: "images/travel2.jpg",
        title: "Beautiful Destination"
    },
    {
        src: "images/animal2.jpg",
        title: "Wild Animal"
    }
];

let currentIndex = 0;

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const imageTitle = document.getElementById("imageTitle");

function openLightbox(index) {
    currentIndex = index;

    lightboxImage.src = images[currentIndex].src;
    imageTitle.textContent = images[currentIndex].title;

    lightbox.style.display = "flex";
}

function closeLightbox() {
    lightbox.style.display = "none";
}

function nextImage() {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    lightboxImage.src = images[currentIndex].src;
    imageTitle.textContent = images[currentIndex].title;
}

function previousImage() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    lightboxImage.src = images[currentIndex].src;
    imageTitle.textContent = images[currentIndex].title;
}


/* Category Filtering */

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.getAttribute("data-category");

        galleryItems.forEach(item => {

            if (
                category === "all" ||
                item.getAttribute("data-category") === category
            ) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }

        });

    });

});


/* Keyboard Controls */

document.addEventListener("keydown", (event) => {

    if (lightbox.style.display === "flex") {

        if (event.key === "ArrowRight") {
            nextImage();
        }

        if (event.key === "ArrowLeft") {
            previousImage();
        }

        if (event.key === "Escape") {
            closeLightbox();
        }

    }

});


/* Close Lightbox by clicking outside image */

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});