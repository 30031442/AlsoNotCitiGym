function filterSelection(category) {

    localStorage.setItem("savedFilter", category);

    let cards =
        document.querySelectorAll(".activity-card");

    cards.forEach(card => {

        if (category === "all") {

            card.style.display = "block";

        }

        else if (card.classList.contains(category)) {

            card.style.display = "block";

        }

        else {

            card.style.display = "none";

        }

    });

}

document.addEventListener("DOMContentLoaded", function () {

    let savedFilter =
        localStorage.getItem("savedFilter");

    if (savedFilter) {

        filterSelection(savedFilter);

    }

});


/* Contact Form Validation */

const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let message = document.getElementById("message").value;

        let output = document.getElementById("formMessage");

        if (name === "" || email === "" || message === "") {

            output.textContent = "Please complete all fields.";
            output.style.color = "red";

            return;
        }

        output.textContent = "Message submitted successfully.";
        output.style.color = "green";

    });

}

const carouselImage =
    document.getElementById("carouselImage");

if (carouselImage) {

    const images = [

        "/images/bicepcurls.jpg",
        "/images/legpress.webp",
        "/images/battleropes.avif"

    ];

    let currentImage = 0;

    function showImage() {

        carouselImage.src = images[currentImage];

    }

    document.getElementById("nextBtn")
        .addEventListener("click", function () {

            currentImage++;

            if (currentImage >= images.length) {

                currentImage = 0;

            }

            showImage();

        });

    document.getElementById("prevBtn")
        .addEventListener("click", function () {

            currentImage--;

            if (currentImage < 0) {

                currentImage = images.length - 1;

            }

            showImage();

        });
}
