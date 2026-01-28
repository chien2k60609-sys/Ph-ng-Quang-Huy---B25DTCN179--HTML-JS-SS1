let bookname = prompt("Tên sách:");
let newBooks = prompt("Số thứ tự của sách trong thư viện:");

let Book = bookname;
let formattedName  = bookname.trim().toUpperCase();

let bookId = `LIB- ${formattedName } - ${newBooks}`;

console.log("Tên sách gốc:", Book);
console.log("Mã sách sau chuẩn hóa:", bookId);