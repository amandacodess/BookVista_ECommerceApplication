const pageToRecommendations = {
    "indian-product1.html": [
      {
        title: "Love in Pink City",
        author: "Gautami Shankar",
        price: "₹250",
        image: "images/indian/2.jpeg",
        link: "indian-product2.html"
      },
      {
        title: "The Design of Us",
        author: "Sajni Patel",
        price: "₹440",
        image: "images/indian/3.jpeg",
        link: "indian-product3.html"
      }
    ],
    "indian-product2.html": [
      {
        title: "Kismat Connection",
        author: "Ananya Devarajan",
        price: "₹234",
        image: "images/indian/1.jpeg",
        link: "indian-product1.html"
      },
      {
        title: "Partners in Crime",
        author: "Alisha Rai",
        price: "₹428",
        image: "images/indian/4.jpeg",
        link: "indian-product4.html"
      }
    ],
    "indian-product3.html": [
      {
        title: "Love in Pink City",
        author: "Gautami Shankar",
        price: "₹250",
        image: "images/indian/2.jpeg",
        link: "indian-product2.html"
      },
      {
        title: "Half Girlfriend",
        author: "Chetan Bhagat",
        price: "₹250",
        image: "images/indian/5.jpeg",
        link: "indian-product5.html"
      }
    ],
    "indian-product4.html": [
      {
        title: "Kismat Connection",
        author: "Ananya Devarajan",
        price: "₹234",
        image: "images/indian/1.jpeg",
        link: "indian-product1.html"
      },
      {
        title: "2 States",
        author: "Chetan Bhagat",
        price: "₹250",
        image: "images/indian/12.jpeg",
        link: "indian-product12.html"
      }
    ],
    "indian-product5.html": [
      {
        title: "A Half-baked Love Story",
        author: "Anurag Garg & Gunjan Narang",
        price: "₹350",
        image: "images/indian/6.jpeg",
        link: "indian-product6.html"
      },
      {
        title: "The Reason is You",
        author: "Nikita Singh",
        price: "₹350",
        image: "images/indian/10.jpeg",
        link: "indian-product10.html"
      }
    ],
    "indian-product6.html": [
      {
        title: "A Holly Jolly Diwali",
        author: "Sonya Lalli",
        price: "₹290",
        image: "images/indian/7.jpeg",
        link: "indian-product7.html"
      },
      {
        title: "A Kiss in Kashmir",
        author: "Monica Saigal",
        price: "₹450",
        image: "images/indian/8.jpeg",
        link: "indian-product8.html"
      }
    ],
    "indian-product7.html": [
      {
        title: "A Half-baked Love Story",
        author: "Anurag Garg & Gunjan Narang",
        price: "₹350",
        image: "images/indian/6.jpeg",
        link: "indian-product6.html"
      },
      {
        title: "A Kiss in Kashmir",
        author: "Monica Saigal",
        price: "₹450",
        image: "images/indian/8.jpeg",
        link: "indian-product8.html"
      }
    ],
    "indian-product8.html": [
      {
        title: "A Holly Jolly Diwali",
        author: "Sonya Lalli",
        price: "₹290",
        image: "images/indian/7.jpeg",
        link: "indian-product7.html"
      },
      {
        title: "I Too Had a Love Story",
        author: "Ravinder Singh",
        price: "₹490",
        image: "images/indian/11.jpeg",
        link: "indian-product11.html"
      }
    ],
    "indian-product9.html": [
      {
        title: "Partners in Crime",
        author: "Alisha Rai",
        price: "₹428",
        image: "images/indian/4.jpeg",
        link: "indian-product4.html"
      },
      {
        title: "The Reason is You",
        author: "Nikita Singh",
        price: "₹350",
        image: "images/indian/10.jpeg",
        link: "indian-product10.html"
      }
    ],
    "indian-product10.html": [
      {
        title: "I Too Had a Love Story",
        author: "Ravinder Singh",
        price: "₹490",
        image: "images/indian/11.jpeg",
        link: "indian-product11.html"
      },
      {
        title: "2 States",
        author: "Chetan Bhagat",
        price: "₹250",
        image: "images/indian/12.jpeg",
        link: "indian-product12.html"
      }
    ],
    "indian-product11.html": [
      {
        title: "Of Curses and Kisses",
        author: "Sandhya Menon",
        price: "₹350",
        image: "images/indian/9.jpeg",
        link: "indian-product9.html"
      },
      {
        title: "The Reason is You",
        author: "Nikita Singh",
        price: "₹350",
        image: "images/indian/10.jpeg",
        link: "indian-product10.html"
      }
    ],
    "indian-product12.html": [
      {
        title: "I Too Had a Love Story",
        author: "Ravinder Singh",
        price: "₹490",
        image: "images/indian/11.jpeg",
        link: "indian-product11.html"
      },
      {
        title: "Partners in Crime",
        author: "Alisha Rai",
        price: "₹428",
        image: "images/indian/4.jpeg",
        link: "indian-product4.html"
      }
    ]
  };
  
  const currentPage = window.location.pathname.split("/").pop();
  const recommendedBooks = pageToRecommendations[currentPage] || [];
  
  const container = document.getElementById("recommended-books");
  
  recommendedBooks.forEach(book => {
    const bookCard = document.createElement("div");
    bookCard.classList.add("book-card");
    bookCard.innerHTML = `
      <img src="${book.image}" alt="${book.title}">
      <h3>${book.title}</h3>
      <p>by ${book.author}</p>
      <p class="price">${book.price}</p>
      <a href="${book.link}" class="buy-now-btn">Buy Now</a>
    `;
    container.appendChild(bookCard);
  });
