const squad = [
    ["Nguyen Van A", 10, "FW"],
    ["Tran Van B", 5, "MF"],
    ["Le Van C", 2, "DF"],
    ["Pham Van D", 12, "FW"],
    ["Hoang Van E", 0, "GK"],
    ["Dang Van F", 7, "MF"]
];

function xemDanhSach() {
    let output = "=> DANH SÁCH CẦU THỦ:\n";
    squad.forEach(function (player) {
        output += "- " + player[0] + " (" + player[2] + "): " + player[1] + " bàn thắng\n";
    });
    alert(output);
}

function timKiem() {
    var name = prompt("Nhập tên cầu thủ cần tìm:");
    if (name === null || name === "") return;
    var player = squad.find(function (p) {
        return p[0].toLowerCase() === name.toLowerCase();
    });
    if (player) {
        alert("Tìm thấy: " + player[0] + " - Vị trí: " + player[2] + " - Số bàn: " + player[1]);
    } else {
        alert("Không tìm thấy cầu thủ nào với tên đó.");
    }
}

function locViTri() {
    var position = prompt("Nhập vị trí muốn lọc (FW/MF/DF/GK):");
    if (position === null) return;
    position = position.toUpperCase();
    var filtered = squad.filter(function (p) {
        return p[2] === position;
    });
    if (filtered.length === 0) {
        alert("Không có cầu thủ nào ở vị trí " + position);
    } else {
        let output = "=> KẾT QUẢ LỌC VỊ TRÍ " + position + ":\n";
        filtered.forEach(function (p) {
            output += "- " + p[0] + " (" + p[1] + " bàn)\n";
        });
        alert(output);
    }
}

function tongBanThang() {
    var total = squad.reduce(function (sum, p) {
        return sum + p[1];
    }, 0);
    alert("=> Tổng số bàn thắng toàn đội: " + total + " bàn");
}

function kiemTraHieuSuat() {
    let msg = "";
    if (squad.some(function (p) { return p[1] === 0; })) {
        msg += "Có cầu thủ chưa ghi bàn.\n";
    }
    if (squad.every(function (p) { return p[1] > 0; })) {
        msg += "Tất cả cầu thủ đều đã ghi bàn.\n";
    }
    if (msg === "") msg = "Không có thông tin.";
    alert(msg);
}

function main() {
    var choice;
    do {
        let menuLines = [
            "=== FOOTBALL ANALYTICS MENU ===",
            "1. Xem danh sách",
            "2. Tìm kiếm",
            "3. Lọc theo vị trí",
            "4. Tổng bàn thắng",
            "5. Kiểm tra hiệu suất",
            "0. Thoát",
            "",
            "Bạn chọn: "
        ];
        let menu = menuLines.join("\n");
        choice = prompt(menu);
        if (choice === null) choice = "0";
        switch (choice) {
            case "1":
                xemDanhSach();
                break;
            case "2":
                timKiem();
                break;
            case "3":
                locViTri();
                break;
            case "4":
                tongBanThang();
                break;
            case "5":
                kiemTraHieuSuat();
                break;
            case "0":
                alert("=> Hẹn gặp lại!");
                break;
            default:
                alert("Lựa chọn không hợp lệ!");
        }
    } while (choice !== "0");
}

main();