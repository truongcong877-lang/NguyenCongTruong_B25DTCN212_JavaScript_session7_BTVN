// khai báo cứng
let playerIds = ["P001", "P002", "P003", "P004", "P005"];
let playerNames = ["Nguyễn văn A", "Trần Thị B", "Lê Văn C", "Phạm Văn D", "Hoàng Thị E"];
let playerJerseyNumbers = [10, 7, 8, 9, 11];

// mảng in danh sách
const printTeamRoster = () => {
    console.log("Danh sách cầu thủ trong đội bóng:");
    playerIds.forEach((id, index) => {
        console.log(`${index + 1}. [${id}] - ${playerNames[index]} - Số áo: ${playerJerseyNumbers[index]}`);
    })
}

// cập nhập thông tin cầu thủ
const updatePlayerNameAndJersey = (playerId, newName, newJerseyNumber) => {
    const index = playerIds.indexOf(playerId);
    if (index !== -1){
        playerNames[index] = newName;
        playerJerseyNumbers[index] = newJerseyNumber;
        return true;
    }
    return false;
}

// main
printTeamRoster();
    const targetId = prompt("Nhập ID cầu thủ muốn cập nhật:");

// nếu tìm thây cầu thủ thì cập nhật thông tin
    if (playerIds.includes(targetId)){
        const newName = prompt("Nhập tên mới cho cầu thủ:");
        const newJerseyStr = parseInt(prompt("Nhập số áo mới cho cầu thủ (1 - 99):"));
        const newJersey = parseInt(newJerseyStr);
        const isUpdated = updatePlayerNameAndJersey(targetId, newName, newJersey);

        if (isUpdated){
            console.log(`Cập nhập thành công ID ${targetId}`);
            printTeamRoster();
        }
    }else {
        console.log(`Không tìn được ID ${targetId}`);
        
    }