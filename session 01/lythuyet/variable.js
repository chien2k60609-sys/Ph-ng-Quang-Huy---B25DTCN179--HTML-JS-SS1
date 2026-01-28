/* 
Biến là gì? dùng để lưu trữ dữ liệu 

    3 cách khai báo biến
     js 1995

    1. var
        + có thể khai báo lại
        + có thể gán lại giá trị
        + phạm vi trong funtion
        + có hoisting truy cập được
        ĐƯA PHẦN KHAI BÁO LÊN ĐẦU
    2. let sinh ra ở bản ES6 (2015)
        + không thể khai báo lại
        + có theer gán lại giá trị
        + phạm vi trong block scope {}
        + có hoisting nhưng không truy cập được
    3. const sinh ra ở bản ES6 (2015)
        + không thể khai báo lại
        + không thể gắn lại gía trị
        + phạm vi trong block scope {}
        + có hoisting nhưng không truy cập được
    Quy tắc đặt tên biến:
    + không bắt đầu bằng số, kí tự đặc biệt trừ (_,$)
    + tránh dùng các từ khóa đặc biệt ( let, const, var, class, funtion...)
    + theo quy tắc con lạc đà (camel_case)
    + phân biệt hoa thường
    */

var b;
var fullname = "Lê Minh Thu";
var fullname = "Vũ Hồng Vân";
fullname = "Lê Minh Huyền";

{
    let a = 5;
}
console.log("giá trị a", a);
console.log("duy hoàng");