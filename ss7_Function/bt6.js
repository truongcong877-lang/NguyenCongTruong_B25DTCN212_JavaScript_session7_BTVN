let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn",
]

// Trả về tên của cầu thủ có tên ngắn nhất (nếu có nhiều thì trả về tên đầu tiên tìm thấy)
const getShortestname = (players) => {
    let shortestName = [];
    for(let i = 0; i < players.length; i++){
        let player = players[i];
        let name = player.split("-");
        if(name[1].length < shortestName.length || shortestName.length === 0){
            shortestName = name[1];
        }
    }
    return shortestName;
}
console.log("Cầu thủ có tên ngắn nhất là: ",getShortestname(players));

// Trả về số lượng cầu thủ có tên vị trí dài hơn độ dài được truyền vào
countPlayersWithPositionLengthGreaterThan = (players, length) => {
    let count = 0;
    for(let i = 0; i < players.length; i++){
        let player = players[i];
        let name = player.split("-");
        if(name[1].length > length){
            count++;
        }
    }
    return count;
}
const length = parseInt(prompt("Nhập độ dài tên cầu thủ: "));

const result = countPlayersWithPositionLengthGreaterThan(players, length);

console.log(`Số lượng cầu thủ có tên dài hơn ${length} là: `, result);