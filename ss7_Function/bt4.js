// khởi tạo
let players =[
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn",
]

// in danh sách
const printTeamRoster =(players) => {
    console.log("Danh sách đội bóng: ");
    players.forEach((playerStr, index) => {
        const [id, name, pos] = playerStr.split("-");
        console.log(`${index + 1}. ${id}-${name}-${pos}`);
        
    })
}

// đếm số lượng cầu thủ theo vị trí
const countPlayerByPostion = (players, position) => {
    return players.reduce((count, playerStr) => {
        const pos = playerStr.split("-")[2];
        count[pos] = (count[pos] || 0) + 1
        return count;
    }, {})
}

// kiểm tra có ít nhất 1 thủ môn
const hasGoalkeeper = (players) => 
    players.some(playerStr => playerStr.includes("Thủ môn"));
// gọi hàm
// danh sách
printTeamRoster(players);

// đếm vị trí
const positionCount = countPlayerByPostion (players);
console.log("Số lượng cầu thủ theo vị trí: ", positionCount);

// kiểm tra thủ môn
console.log("Trong đội có thủ môn không?");
console.log(hasGoalkeeper(players) ? "Có" : "Không");
