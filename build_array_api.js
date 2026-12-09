
const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api";
const today = "2026-12-01";

let books = [];
let authors = [];
let members = [];
let loans = [];

async function loadLibraryData() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`API request failed: ${response.status}`);
        }

        const libraryData = await response.json();
        books = libraryData.books;
        authors = libraryData.authors;
        members = libraryData.members;
        loans = libraryData.loans;

        let bookDetails = [];

        books.forEach(function(book) {
            bookDetails.push({
                title: book.title,
                genre: book.genre
            });
        });

        console.log("Book Details:", bookDetails);

        let memberNames = members.map(function(member) {
            return member.firstName + " " + member.lastName;
        });

        console.log("Member Names:", memberNames);

        let genres = [...new Set(books.map(function(book) {
            return book.genre;
        }))];

        console.log("Unique Genres:", genres);

        let outOfStock = books.filter(function(book) {
            return book.available === 0;
        });

        console.log("Out of Stock Books:", outOfStock);

        let overdueLoans = loans.filter(function(loan) {
            return loan.returned === null && loan.due < today;
        });

        console.log("Overdue Loans:", overdueLoans);

        let memberLoans = members.map(function(member) {
            let totalLoans = loans.filter(function(loan) {
                return loan.memberId === member.id;
            }).length;

            return {
                name: member.firstName + " " + member.lastName,
                totalLoans: totalLoans
            };
        });

        console.log("Member Loans:", memberLoans);
        
        let bookList = bookDetails.map(function(book) {
            return `<li>${book.title} - ${book.genre}</li>`;
        }).join("");

        if (typeof document !== "undefined") {
            document.getElementById("library-list").innerHTML = bookList;
            document.getElementById("status").textContent =
                "Books loaded successfully!";
        } else {
            console.warn("Open index.html in a browser to display the book list.");
        }


    } catch (error) {
        console.error("Error loading library data:", error);
        if (typeof document !== "undefined") {
            const status = document.getElementById("status");
            if (status) {
                status.textContent =
                "Could not load books. Check the browser console for details.";
            }
        }
    }
}

loadLibraryData();
