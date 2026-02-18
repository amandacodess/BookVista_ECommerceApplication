document.addEventListener("DOMContentLoaded", function () {
    console.log("📖 recommended.js loaded");

    let favoriteButtons = document.querySelectorAll(".btn.fas.fa-heart");

    favoriteButtons.forEach(button => {
        button.addEventListener("click", function (event) {
            event.preventDefault();

            let bookElement = button.closest(".book");
            if (!bookElement) return;

            let bookTitle = bookElement.getAttribute("data-title");
            let bookImage = bookElement.getAttribute("data-image");
            let bookLink = bookElement.getAttribute("data-link");
            let bookCategory = bookElement.getAttribute("data-category");

            if (!bookTitle || !bookImage || !bookLink || !bookCategory) return;

            let favoriteBooks = JSON.parse(localStorage.getItem("favoriteBooks")) || [];

            // Avoid duplicate entries
            let exists = favoriteBooks.some(book => book.title === bookTitle);
            if (exists) {
                alert("This book is already in your favorites!");
                return;
            }

            favoriteBooks.push({
                title: bookTitle,
                image: bookImage,
                link: bookLink,
                category: bookCategory
            });

            localStorage.setItem("favoriteBooks", JSON.stringify(favoriteBooks));

            alert(`✅ "${bookTitle}" added to Favorites!`);
        });
    });
});
