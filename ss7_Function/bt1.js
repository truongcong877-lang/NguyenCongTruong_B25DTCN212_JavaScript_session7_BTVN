let playerIDs = [];
let playerPositions = [];
const printTeamRoster = () => {
    console.log(`Đội bóng hiện tại (${playerIDs.length} cầu thủ):`);
    playerIDs.forEach((id, index) => {
        console.log(`${index + 1}. ${id} - ${playerPositions[index]}`);
    })
}

const findPlayersByPosition = (position) => {
    let indexes = [];
    playerPositions.forEach((pos, index) => {
        if (pos === position) indexes.push(index);
    })
    return indexes;
  }

let n = parseInt(prompt("Nhập số cầu thủ trong đội bóng: "));
for ( let i = 0; i < n; i++){

let id;
while (true){
    id = prompt("Mã cầu thủ: ");
    if (!playerIDs.includes(id))
        break;
    console.log("Mã đã tồn tại! Mời bạn chọn ID khác");
}
playerIDs.push(id);

let posNum = parseInt(prompt("Vị trí (1. Thủ môn, 2. Hậu vệ, 3. Tiền vệ, 4. Tiền đạo): "));
const getPositionName = (num) => 
    num === 1 ? "Thủ môn" :
    num === 2 ? "Hậu vệ" :
    num === 3 ? "Tiền vệ" :
    num === 4 ? "Tiền đạo" : "Khác";

playerPositions.push( getPositionName(posNum) );
}

let seachPositionNum = parseInt(prompt("Nhập vị trí muốn đếm số lượng (1. Thủ môn, 2. Hậu vệ, 3. Tiền vệ, 4. Tiền đạo): "));

const getPositionName = (num) => 
    num === 1 ? "Thủ môn" :
    num === 2 ? "Hậu vệ" :
    num === 3 ? "Tiền vệ" :
    num === 4 ? "Tiền đạo" : "";

let seachPos = getPositionName(seachPositionNum);

printTeamRoster();

let resultIndexes = findPlayersByPosition(seachPos);
console.log(`Số cầu thủ ở vị trí ${seachPos}: ${resultIndexes.length}`);
console.log(`Các chỉ số cầu thủ ở vị trí ${seachPos}: ${resultIndexes.join(", ")}`);

