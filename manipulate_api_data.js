// TODO: Fetch all books and use filter() to keep only the Fantasy books

const BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

async function main(){
    const booksResponse = await fetch(`${BASE_URL}books`);
    const books = await booksResponse.json();

    // TODO: Use sort() to order the books by rating, highest first
    const fantasyBooks = books.filter(book => book.genre === "Fantasy");
    console.log("Fantasy Books:", fantasyBooks);

    // TODO: Use find() to get the first book published before 1950
    const booksByRating = books.sort((a, b) => b.rating - a.rating);
    console.log("Books by Rating:", booksByRating);

    // TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
   const firstBookBefore1950 = books.find(book => book.year < 1950);
   console.log("First Book Before 1950:", firstBookBefore1950);

   const averagePages = books.reduce((total, book) => total + book.pages, 0) / books.length;
   console.log("Average Pages:", averagePages.toFixed(1));

    // TODO: Fetch the authors and add an authorName property to each book using its authorId
const authorsResponse = await fetch(`${BASE_URL}authors`);
const authors = await authorsResponse.json();
const booksWithAuthorNames = books.map(book => {
    const author = authors.find(author => author.id === book.authorId);
    return {
        ...book,
        authorName: author ? author.name : "Unknown"
    };
});
console.log("Books with Author Names:", booksWithAuthorNames);

// TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titlesthey wrote
const singleAuthorResponse = await fetch(`${BASE_URL}authors/6`);
const authorSix = await singleAuthorResponse.json();
const authorSixBooks = books
    .filter(book => book.authorId === authorSix.id)
    .map(book => book.title);
console.log(`Books by ${authorSix.name}:`, authorSixBooks);

// TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed

const loansResponse = await fetch(`${BASE_URL}loans?memberId=1`);
const loans = await loansResponse.json();
console.log(`Member 1 has borrowed ${loans.length} books.`);
}

main();