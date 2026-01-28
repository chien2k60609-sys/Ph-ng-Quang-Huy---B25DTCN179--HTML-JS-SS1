let newBooks = prompt("Tên sách:");
let Year = Number(prompt("Năm xuất bản:"));

let bookAge = new Date().getFullYear() - Year;

console.log(`
    Sách: ${newBooks}
    Năm xuất bản: ${Year}
    Tuổi của sách: ${bookAge} năm`)