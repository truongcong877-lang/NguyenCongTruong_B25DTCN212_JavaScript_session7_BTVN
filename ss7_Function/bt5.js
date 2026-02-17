let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn",
]

// trả về mảng chứa tất cả vị trí duy nhất trong đội (khong trùng lặp)
const getAllPossitions = (players) => {
    let positions = [];
    for(let i = 0; i < players.length; i++){
        let player = players[i];
        let position = player.split("-");
        if(!positions.includes(position[2])){
            positions.push(position[2]);
        }
    }
    return positions;
}
console.log("Các vị trí trong đội bóng: ",getAllPossitions(players));

// Trả về chuỗi chứa tên cầu thủ có tên dài nhất (nếu có nhiều thì trả về tên đầu tiên tìm thấy)
const findPlayersWithLongestName = (players) => {
    let longestName = "";
    for(let i = 0; i < players.length; i++){
        let player = players[i];
        let name = player.split("-");
        if(name[1].length > longestName.length){
            longestName = name[1];
        }
    }
    return longestName;
}
console.log("Cầu thủ có tên dài nhất là: ",findPlayersWithLongestName(players));

// Trả về số lượng cầu thủ có tên bắt đầu bằng chữ cái được truyền vào (không phân biệt hoa thường)

const countPlayersStartingWithLetter = (players, letterInput) => {
    let letter = letterInput.toLowerCase();
    let count = 0;

    for (let i = 0; i < players.length; i++) {
        let player = players[i].split("-");
        let name = player[1].toLowerCase();

        if (name.startsWith(letter)) {
            count++;
        }
    }

    return count;
};

const letter = prompt("Nhập chữ cái đầu mà bạn muốn tìm: ");

const result = countPlayersStartingWithLetter(players, letter);

console.log(`Tổng số cầu thủ có chữ cái đầu là ${letter}: ${result}`);
