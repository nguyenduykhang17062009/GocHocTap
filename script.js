
const form = document.getElementById("quizForm");
const ketqua = document.getElementById("ketqua");

// Tên các nhóm Holland
const tenNhom = {
    R: "Kỹ thuật",
    I: "Nghiên cứu",
    A: "Nghệ thuật",
    S: "Xã hội",
    E: "Quản lý",
    C: "Nghiệp vụ"
};

// Màu sắc của từng nhóm
const mauNhom = {
    R: "#d74720",
    I: "#2878bd",
    A: "#a347d1",
    S: "#19875b",
    E: "#efa900",
    C: "#607286"
};

// Nghề nghiệp gợi ý
const ngheGoiY = {
    R: "kỹ sư, thợ điện, cơ khí, nông nghiệp.",
    I: "bác sĩ, lập trình viên, nhà khoa học, dược sĩ.",
    A: "thiết kế đồ họa, kiến trúc sư, nhà văn, nghệ sĩ.",
    S: "giáo viên, điều dưỡng, tư vấn viên, công tác xã hội.",
    E: "quản lý, marketing, kinh doanh, luật sư.",
    C: "kế toán, kiểm toán, ngân hàng, hành chính."
};

if (form && ketqua) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        // Khởi tạo điểm
        const diem = {
            R: 0,
            I: 0,
            A: 0,
            S: 0,
            E: 0,
            C: 0
        };

        // Lấy đáp án đã chọn
        const dapAn = form.querySelectorAll(
            'input[type="radio"]:checked'
        );

        // Tính điểm
        dapAn.forEach(function(input) {
            if (Object.prototype.hasOwnProperty.call(diem, input.value)) {
                diem[input.value]++;
            }
        });

        const tongCauHoi = form.querySelectorAll("fieldset").length;

        // Sắp xếp điểm từ cao xuống thấp
        const xepHang = Object.entries(diem)
            .sort(function(a, b) {
                return b[1] - a[1];
            });

        // Lấy 3 nhóm cao nhất
        const top3 = xepHang.slice(0, 3);

        const maHolland = top3.map(function(nhom) {
            return nhom[0];
        }).join("");

        // Tạo thanh điểm
        const thanhDiem = xepHang.map(function(nhom) {
            const ma = nhom[0];
            const soDiem = nhom[1];
            const phanTram = tongCauHoi > 0
                ? (soDiem / tongCauHoi) * 100
                : 0;

            return `
                <div class="diem-item">
                    <div class="diem-label">
                        <span>
                            <strong>${ma} - ${tenNhom[ma]}</strong>
                            (${soDiem}/${tongCauHoi})
                        </span>
                    </div>

                    <div class="thanh-nen">
                        <div class="thanh-diem"
                            style="width: ${phanTram}%;
                            background-color: ${mauNhom[ma]};">
                        </div>
                    </div>
                </div>
            `;
        }).join("");

        // Tạo danh sách nghề gợi ý
        const nghe = top3.map(function(nhom) {
            const ma = nhom[0];

            return `
                <p class="nghe-item">
                    <strong>${ma}:</strong> ${ngheGoiY[ma]}
                </p>
            `;
        }).join("");

        // Hiển thị kết quả
        ketqua.innerHTML = `
            <section class="ketqua-card">

                <h2 class="ketqua-title">
                    Mã Holland của bạn: ${maHolland}
                </h2>

                <div class="bang-diem">
                    ${thanhDiem}
                </div>

                <h3 class="nghe-title">Nghề gợi ý</h3>

                <div class="nghe-goi-y">
                    ${nghe}
                </div>

                <a class="nut-tra-cuu" href="gioi_thieu.html">
                    Xem bảng tra cứu
                </a>

                <p class="ghi-chu-ketqua">
                    Kết quả chỉ mang tính tham khảo,
                    dựa trên câu trả lời trong bài trắc nghiệm này.
                </p>

            </section>
        `;

        // Cuộn đến kết quả
        ketqua.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}
