let bookName = prompt("Mời nhập tên sách").trim().toUpperCase();
console.log("Tên sách là:", bookName);

let bookAuthor = prompt("Mời nhập tên tác giả").trim().toUpperCase();

let year = Number(prompt("Mời nhập năm xuất bản"));

let bookId =
    bookAuthor.slice(0, 3) +
    year +
    "-" +
    (Math.floor(Math.random() * 1000) + 1);

console.log("Book ID:", bookId);

let price = Number(prompt("Mời nhập giá tiền 1 cuốn sách"));
let quantity = Number(prompt("Số lượng nhập kho"));

let bookAge = new Date().getFullYear() - year;
console.log("Sách đã xuất bản được số năm là:", bookAge);

let total = quantity * price;
console.log(`Tổng giá trị nhập kho là: ${total}`);


let shelf = Math.floor(Math.random() * 10) + 1;

console.log(`
--- PHIẾU NHẬP KHO ---
Mã sách: ${bookId}
Tên sách: ${bookName}
Tác giả: ${bookAuthor}
Năm xuất bản: ${year}
Tuổi sách: ${bookAge} năm
Tổng giá trị: ${total} VNĐ
Ngăn kệ gợi ý: Kệ số ${shelf}`);
