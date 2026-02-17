// các loại function trong js
// 1. function declaration
function getFullName(firstName, lastName = "Nam"){
    console.log(firstName, lastName);

    return `${firstName} ${lastName}`;
}

// gọi hàm 
const fullName = getFullName("Nguyễn Văn", "Tâm");

console.log("fullName: ", fullName);

// 2. function expression
const getEmail = function(email){
    return email;
}

console.log("Email cảu tôi là: ", getEmail("nva@gmail.com"));

// 3. arrow function
const getFullAddress = (addressDetail, province, ward, country) => {
    return `${addressDetail}, ${province}, ${ward}, ${country}`;
}

console.log("Địa chỉ: ", getFullAddress("123 đường Cầu Giấy", "Phường Dịch Vọng", "TP.Hà Nội", "Việt Nam"));

const sum = (firsNumber, secondNumber) => firsNumber + secondNumber;

console.log("Sum: ", sum(10, 20));

// tính tổng các phần tử trong mảng
const firstArray = [10 , 43 , 98 , 34, 19, 40];
// yêu cầu: xây dựng hàm, có tham số là mảng cần tính, trả về tổng các phần tử
const sumNumberInArray = (firstArray) => {
    let sum = 0;
    for(let i = 0; i < firstArray.length; i++){
        sum += firstArray[i];
    }
    return sum;
}
console.log("Sum: ", sumNumberInArray(firstArray, sum));
