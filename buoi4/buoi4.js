// Mảng dữ liệu
const JSA51 = ["Đức", "Minh", "Đình Anh", "Tùng", "Quân", "Lâm", "Giang"]
console.log(JSA51[3]); // Tùng

console.log("Before:", JSA51);

for (let index = 0, in < JSA51.length. index++) {
    console.log("Bạn " + index + ": " + JSA51[index]);
}

// Thêm 1 phần tử vào cuối cùng
JSA51.push("Thầy Vũ")
console.log("Push:", JSA51);

// Tìm vị trí chỉ số của phần tử. Tìm thấy = số, Ko = -1
const quan = JSA51.indexOf("Quan");
console.log("Vị trí của Quân trong mảng:", quan);

// Xóa phần tử
JSA51.splice(4, 2);
console.log("Delete:", JSA51);

const thayVu = {
    fullname: "Tran Duc Vu",
    age: 99,
    gender: "male",
    IsHandsome: true,
};

console.log(thayVu.fullname);
console.log(thayVu.age);

// Duyệt các key
for (let key in thayVu) {
    console.log(key);
}

thayVu.id = "ABC123";
console.log("id:", thayVu.id);

let hocSinh = [
  {
    ten: "An",
    tuoi: 15,
    lop: "10A1",
  },
  {
    ten: "Bình",
    tuoi: 16,
    lop: "11A1",
  },
  {
    ten: "Châu",
    tuoi: 15,
    lop: "10A1",
  },
];

const dung = {
  ten: "Dung",
  tuoi: 17,
  lop: "11A3",
};

hocSinh.push(dung);
console.log(hocSinh);

hocSinh[1].tuoi = 17;
hocSinh.splice(2, 1);