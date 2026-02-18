document.addEventListener("DOMContentLoaded", function () {
    console.log("📖 Loading bookshelf...");

    let bookshelfCategories = {
        featured: document.getElementById("featured-shelf"),
        horror: document.getElementById("horror-shelf"),
        "sad-endings": document.getElementById("sad-endings-shelf"),
        romance: document.getElementById("romance-shelf")
    };

    let favoriteBooks = JSON.parse(localStorage.getItem("favoriteBooks")) || [];

    if (favoriteBooks.length === 0) {
        console.log("📂 No favorite books found.");
        return;
    }

    favoriteBooks.forEach(book => {
        let bookHTML = `
            <div class="book">
                <a href="${book.link}">
                    <img src="${book.image}" alt="${book.title}">
                </a>
            </div>
        `;

        if (bookshelfCategories[book.category]) {
            bookshelfCategories[book.category].innerHTML += bookHTML;
        }
    });

    console.log("✅ Bookshelf updated with favorite books!");
});
