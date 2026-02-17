// khởi tạo
let player = []

// vị trí
const positionMap = {
    "1": "Thủ môn",
    "2": "Hậu vệ",
    "3": "Tiền vệ",
    "4": "Tiền đạo"
}

// khởi tạo hàm
// in danh sách
const printTeamRoster = () => {
    console.log("Danh sách đội bóng");
    if (player.length === 0) {
        console.log("Không có cầu thủ nào trong danh sách");
        return;
    }
    player.forEach((playerStr, index) => {
        const [id, name, pos] = playerStr.split("-");
        console.log(`${index + 1}. [Mã: ${id}] - Tên: ${name} - Vị trí: ${pos}`);
    })
}

// thêm cầu thủ
const addPlayer = (id, name, positionCode) => {
    const playerRecord = `${id} - ${name} - ${positionCode}`
    player.push(playerRecord);
}

// main
const main = () => {
    let n = parseInt(prompt("Nhập số cầu thủ cần thêm: "));
    if (isNaN(n) || n <= 0) {
        console.log("Số lượng không hợp lệ");
        return;
    }
    for (let i = 0; i < n; i ++){
        alert(`Nhập thông tin cầu thủ thứ ${i + 1}`);
    // nhập id
        let id;
        while (true) {
            id = prompt(`Mã cầu thủ thứ ${i + 1}: `).trim();
    // kiểm tra trùng
            let isDuplicate = player.some(p => p.split("-")[0] === id)
            if (id === "") {
                alert("Mã cầu thủ không được để trống");
            } else if (isDuplicate) {
                alert("Mã cầu thủ đã tồn tại");
            } else {
                break;
            }
        }
    // nhập tên
        let name;
       while (true) {
            name = prompt(`Nhập tên cầu thủ cho mã ${id}:`).trim();
            if (name !== "")
                 break;
            alert("Tên cầu thủ không được để trống!");
        }
    // nhập vị trí
        let posText;
        while (true) {
            let posCode = prompt(`Nhập vị trí cho cầu thủ mã ${id} (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo): `).trim();
            if (positionMap[posCode]) {
                posText = positionMap[posCode];
                break;
            }
            alert("Vị trí không hợp lệ. Vui lòng nhập lại.");
        }
    // thêm vào mảng
        addPlayer(id, name, posText);
        }
    printTeamRoster();
    }
    main();