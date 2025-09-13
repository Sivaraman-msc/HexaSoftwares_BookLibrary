const books = [
    { id: 1, title: "The Great Gatsby", category: "fiction", image: "images/TheGreatGatsby.jfif" },
    { id: 2, title: "A Brief History of Time", category: "science", image: "images/HistoryBrief.jfif" },
    { id: 3, title: "Sapiens", category: "history", image: "images/Sapiens.png" },
    { id: 4, title: "1984", category: "fiction", image: "images/1984.png" },
    { id: 5, title: "Educated", category: "non-fiction", image: "images/Educated.jfif" },
    { id: 6, title: "The Selfish Gene", category: "science", image: "images/Selfish.jfif" },
    { id: 7, title: "Becoming", category: "non-fiction", image: "images/Becoming.png" },
    { id: 8, title: "Guns, Germs, and Steel", category: "history", image: "images/GunGerm.jfif" },
    { id: 9, title: "Atomic Habits", category: "non-fiction", image: "images/Atomic.jfif" },
    { id: 10, title: "The Alchemist", category: "fiction", image: "images/TheAlche.jfif" }
];

const carouselBooks = [
    { id: 1, title: "The Great Gatsby", image: "images/banner1.avif" },
    { id: 2, title: "A Brief History of Time", image: "images/banner2.jpg" },
    { id: 3, title: "Sapiens", image: "images/banner3.webp" }
];

const bookList = document.getElementById('bookList');
const searchInput = document.getElementById('searchInput');
const categoryButtons = document.querySelectorAll('.categories-menu button');
const carouselImage = document.getElementById('carouselImage');
const carouselTitle = document.getElementById('carouselTitle');
const bookNowBtn = document.getElementById('bookNowBtn');
const messageBox = document.getElementById('messageBox');

let currentCategory = 'all';
let carouselIndex = 0;

let borrowHistory = JSON.parse(localStorage.getItem('borrowHistory')) || [];

function saveHistory(entry) {
    borrowHistory.push(entry);
    localStorage.setItem('borrowHistory', JSON.stringify(borrowHistory));
}

function showMessage(text) {
    messageBox.textContent = text;
    messageBox.classList.add('show');
    setTimeout(() => {
        messageBox.classList.remove('show');
    }, 3000);
}

function renderBooks() {
    const searchTerm = searchInput.value.toLowerCase();
    bookList.innerHTML = '';
    books
        .filter(book => (currentCategory === 'all' || book.category === currentCategory))
        .filter(book => book.title.toLowerCase().includes(searchTerm))
        .forEach(book => {
            const card = document.createElement('div');
            card.classList.add('book-card');
            card.innerHTML = `
                <img src="${book.image}" alt="${book.title}" />
                <div class="content">
                    <h3>${book.title}</h3>
                    <p>Category: ${book.category}</p>
                    <button onclick="borrowBook(${book.id})">Book Now</button>
                </div>
            `;
            bookList.appendChild(card);
        });
}

function borrowBook(bookId) {
    const book = books.find(b => b.id === bookId);
    if (book) {
        const time = new Date().toLocaleString();
        const entry = `${book.title} booked on ${time}`;
        saveHistory(entry);
        showMessage(`"${book.title}" booked successfully!`);
    }
}

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        currentCategory = button.getAttribute('data-category');
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        renderBooks();
    });
});

searchInput.addEventListener('input', renderBooks);

function updateCarousel() {
    carouselIndex = (carouselIndex + 1) % carouselBooks.length;
    const book = carouselBooks[carouselIndex];
    carouselImage.src = book.image;
    carouselTitle.textContent = book.title;
}

setInterval(updateCarousel, 3000);

bookNowBtn.addEventListener('click', () => {
    const book = carouselBooks[carouselIndex];
    const time = new Date().toLocaleString();
    const entry = `${book.title} booked on ${time}`;
    saveHistory(entry);
    showMessage(`"${book.title}" booked successfully!`);
});

renderBooks();
