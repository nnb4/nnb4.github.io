// --- DỮ LIỆU ÂM NHẠC ---
const playlist = [
    { title: "Đón Xuân", artist: "Trayde X Mien Mien", url: "https://files.catbox.moe/nr2lx6.mp3" },
    { title: "Tết Đong Đầy", artist: "Khoa Nguyễn", url: "https://files.catbox.moe/nr2lx6.mp3" },
    { title: "Tết Bình An", artist: "Hana Cẩm Tiên", url: "https://files.catbox.moe/68h45e.mp3" },
    { title: "Ngày Xuân Long Phụng Sum Vầy", artist: "Quang Huy × Boy phố Remix", url: "https://files.catbox.moe/zh6i9o.mp3" },
    { title: "Một Năm Mới Bình An", artist: "Sơn Tùng M-TP", url: "https://files.catbox.moe/wggacd.mp3" }
];

// --- DỮ LIỆU BẦU CUA ---
const bauCuaItems = ['🍐', '🦀', '🦐', '🐟', '🐔', '🦌'];

// --- DỮ LIỆU ĐỐ VUI TẾT (60 CÂU HỎI - HỆ THỐNG 40 CÂU / 1000 ĐIỂM) ---
const questionBank = {
    easy: [
        {q: "Mùng Một Tết cha, Mùng Hai Tết mẹ, Mùng Ba Tết ai?", opts: ["A. Bà", "B. Thầy", "C. Chú", "D. Bác"], ans: 1, explain: "Tục lệ tôn sư trọng đạo."},
        {q: "Tháng Giêng là tháng mấy theo âm lịch?", opts: ["A. Tháng 1", "B. Tháng 2", "C. Tháng 12", "D. Tháng 3"], ans: 0, explain: "Tháng Giêng là tháng khởi đầu năm mới."},
        {q: "Trái gì xanh vỏ đỏ lòng?", opts: ["A. Ổi", "B. Dưa hấu", "C. Thanh long", "D. Táo"], ans: 1, explain: "Dưa hấu tượng trưng cho sự may mắn."},
        {q: "Hoa tượng trưng cho mùa xuân ở miền Bắc?", opts: ["A. Hoa Mai", "B. Hoa Đào", "C. Hoa Lan", "D. Hoa Cúc"], ans: 1, explain: "Hoa Đào hồng thắm là đặc trưng miền Bắc."},
        {q: "Năm 2027 là năm con gì?", opts: ["A. Ất Tỵ", "B. Bính Ngọ", "C. Đinh Mùi", "D. Giáp Thìn"], ans: 2, explain: "Năm 2027 là năm con Dê (Đinh Mùi)."},
        {q: "Cái gì mọi người thường xem vào đêm giao thừa?", opts: ["A. Pháo hoa", "B. Tivi", "C. Đồng hồ", "D. Điện thoại"], ans: 0, explain: "Pháo hoa rực rỡ chào đón năm mới."},
        {q: "Bánh chưng hình gì?", opts: ["A. Tròn", "B. Vuông", "C. Tam giác", "D. Chữ nhật"], ans: 1, explain: "Bánh chưng hình vuông tượng trưng cho Đất."},
        {q: "Màu sắc chủ đạo của ngày Tết là gì?", opts: ["A. Đen", "B. Trắng", "C. Đỏ", "D. Xanh"], ans: 2, explain: "Màu đỏ tượng trưng cho may mắn, tài lộc."},
        {q: "Loại bánh nào hình trụ dài, đặc trưng của ngày Tết miền Nam và miền Trung?", opts: ["A. Bánh chưng", "B. Bánh tét", "C. Bánh giò", "D. Bánh ít"], ans: 1, explain: "Bánh tét được gói hình trụ dài bằng lá chuối."},
        {q: "Vật phẩm màu đỏ dùng để đựng tiền mừng tuổi đầu năm gọi là gì?", opts: ["A. Bao lì xì", "B. Phong thư", "C. Túi gấm", "D. Hộp quà"], ans: 0, explain: "Bao lì xì đỏ mang lại may mắn đầu năm."},
        {q: "Cây gì thường trưng vào dịp Tết có nhiều quả tròn màu vàng cam?", opts: ["A. Cây bưởi", "B. Cây quất (tắc)", "C. Cây xoài", "D. Cây ổi"], ans: 1, explain: "Cây quất sai quả tượng trưng cho sung túc, tài lộc."},
        {q: "Lễ cúng tiễn ông Công ông Táo diễn ra vào ngày nào âm lịch?", opts: ["A. 15 tháng Chạp", "B. 23 tháng Chạp", "C. 30 tháng Chạp", "D. Mùng 1 Tết"], ans: 1, explain: "Ngày 23 tháng Chạp hằng năm là Tết ông Công ông Táo."},
        {q: "Đêm cuối cùng của năm cũ chuyển sang năm mới gọi là đêm gì?", opts: ["A. Đêm rằm", "B. Đêm Giao thừa", "C. Đêm hội", "D. Đêm tất niên"], ans: 1, explain: "Giao thừa là khoảnh khắc thiêng liêng chuyển giao năm mới."},
        {q: "Ngày đầu tiên của năm mới âm lịch gọi là gì?", opts: ["A. Mùng Một Tết", "B. Lễ Vu Lan", "C. Tết Đoan Ngọ", "D. Tết Trung Thu"], ans: 0, explain: "Mùng 1 tháng Giêng là ngày đầu năm mới âm lịch."}
    ],
    medium: [
        {q: "Tháng 12 âm lịch còn gọi là tháng gì?", opts: ["A. Tháng Giêng", "B. Tháng Chạp", "C. Tháng Thìn", "D. Tháng Tý"], ans: 1, explain: "Tháng Chạp là tháng cuối cùng của năm âm lịch."},
        {q: "Tục lệ “thăm mộ tổ” trước Tết gọi là gì?", opts: ["A. Xông đất", "B. Hóa vàng", "C. Tảo mộ", "D. Cúng tất niên"], ans: 2, explain: "Tảo mộ thể hiện lòng hiếu thảo, tưởng nhớ tổ tiên."},
        {q: "Món “thịt kho hột vịt” đặc trưng vùng nào?", opts: ["A. Bắc Bộ", "B. Trung Bộ", "C. Nam Bộ", "D. Tây Nguyên"], ans: 2, explain: "Món ăn không thể thiếu trong mâm cơm Tết miền Nam."},
        {q: "Ngày Tết, người lớn thường tặng gì cho trẻ nhỏ?", opts: ["A. Bánh kẹo", "B. Quần áo", "C. Lì xì", "D. Đồ chơi"], ans: 2, explain: "Mừng tuổi bằng phong bao lì xì đỏ lấy hên."},
        {q: "Tết Nguyên Đán còn được gọi thân thuộc là gì?", opts: ["A. Tết Tây", "B. Tết Đoan Ngọ", "C. Tết Ta", "D. Tết Trung Thu"], ans: 2, explain: "Tết Ta để phân biệt với Tết Tây (Dương lịch)."},
        {q: "Đồ ăn ngọt làm từ dừa, bí, hạt sen thường để đãi khách ngày Tết là gì?", opts: ["A. Kẹo", "B. Bánh quy", "C. Mứt Tết", "D. Chè"], ans: 2, explain: "Khay mứt Tết dùng đãi khách đến chúc Tết đầu năm."},
        {q: "Mâm ngũ quả miền Nam 'Cầu sung vừa đủ xài' kiêng đặt quả gì?", opts: ["A. Mãng cầu", "B. Sung", "C. Dừa", "D. Cam"], ans: 3, explain: "Người miền Nam thường kỵ 'Cam' vì sợ 'cam chịu'."},
        {q: "Cây nêu ngày Tết dựng trước sân dùng để làm gì?", opts: ["A. Trang trí cho đẹp", "B. Xua đuổi tà ma, quỷ dữ", "C. Treo đèn lồng", "D. Phơi quần áo"], ans: 1, explain: "Cây nêu trồng trước nhà để xua đuổi tà ma, cầu bình an."},
        {q: "Tục lệ người đầu tiên bước vào nhà chúc Tết gia chủ trong năm mới gọi là gì?", opts: ["A. Hái lộc", "B. Xông đất (đạp đất)", "C. Khai bút", "D. Chúc thọ"], ans: 1, explain: "Người xông đất hợp tuổi mang lại vận may cho cả năm."},
        {q: "Loại dưa nào thường muối chua ăn kèm bánh chưng chống ngán ở miền Bắc?", opts: ["A. Dưa hấu", "B. Dưa hành", "C. Dưa gang", "D. Dưa lưới"], ans: 1, explain: "Thịt mỡ, dưa hành là cặp đôi quen thuộc ngày Tết Bắc."},
        {q: "Ở miền Nam, món canh nào mang ý nghĩa mọi khó khăn năm cũ sẽ qua đi?", opts: ["A. Canh măng", "B. Canh khổ qua nhồi thịt", "C. Canh chua cá", "D. Canh bóng bì"], ans: 1, explain: "Khổ qua mang ý nghĩa 'mọi nỗi khổ sẽ qua đi'."},
        {q: "Câu đối đỏ ngày Tết truyền thống thường được viết bằng nghệ thuật gì?", opts: ["A. In lụa", "B. Thư pháp", "C. Sơn dầu", "D. Khắc gỗ"], ans: 1, explain: "Ông đồ viết thư pháp trên giấy đỏ câu đối Tết."},
        {q: "Sau 3 ngày Tết, lễ cúng tiễn ông bà tổ tiên trở về gọi là lễ gì?", opts: ["A. Lễ Tảo mộ", "B. Lễ Hóa vàng", "C. Lễ Rước ông bà", "D. Lễ Cúng rằm"], ans: 1, explain: "Lễ Hóa vàng thường làm vào mùng 3 hoặc mùng 4 Tết."},
        {q: "Trong 12 con giáp, con vật nào đứng ở vị trí đầu tiên?", opts: ["A. Sửu (Trâu)", "B. Dần (Hổ)", "C. Tý (Chuột)", "D. Thìn (Rồng)"], ans: 2, explain: "Thứ tự 12 con giáp bắt đầu bằng Tý (Chuột)."}
    ],
    hard: [
        {q: "Cá chép trong lễ cúng ông Công ông Táo ngày 23 tháng Chạp có ý nghĩa chính là gì?", opts: ["A. Món ăn dâng lên Ngọc Hoàng", "B. Phương tiện để Táo quân cưỡi về trời", "C. Vật trang trí", "D. Quà tặng"], ans: 1, explain: "Cá chép hóa rồng đưa ông Táo cưỡi về chầu trời."},
        {q: "Theo truyền thuyết dân gian, “Nhà Táo” gồm mấy vị thần?", opts: ["A. 1 ông 1 bà", "B. 2 ông 1 bà", "C. 2 bà 1 ông", "D. 3 ông"], ans: 1, explain: "Gồm 2 ông 1 bà: Thổ Công, Thổ Địa, Thổ Kỳ."},
        {q: "Câu đố: “Quang quác trên sân / Đẻ tròn lại gọi người đến lấy” là con gì?", opts: ["A. Vịt", "B. Ngỗng", "C. Gà mái", "D. Chim"], ans: 2, explain: "Con gà mái cục tác báo hiệu sau khi đẻ trứng."},
        {q: "Món bánh truyền thống ngày Tết gói bằng lá dong là bánh gì?", opts: ["A. Bánh Dày", "B. Bánh Tét", "C. Bánh Chưng", "D. Bánh Gai"], ans: 2, explain: "Bánh chưng xanh được gói bằng lá dong."},
        {q: "Trong 3 ngày Tết, tại sao dân gian thường kiêng quét nhà?", opts: ["A. Sợ bụi bay", "B. Sợ làm ồn", "C. Sợ quét mất tài lộc", "D. Sợ hư chổi"], ans: 2, explain: "Quét nhà đầu năm bị coi là quét hết tài lộc ra khỏi cửa."},
        {q: "Tại sao mọi người thường dọn dẹp nhà cửa sạch sẽ trước Tết?", opts: ["A. Dọn xui xẻo năm cũ, đón may mắn mới", "B. Tìm đồ bị mất", "C. Khoe nhà", "D. Tập thể dục"], ans: 0, explain: "Ý nghĩa 'Tống cựu nghênh tân', tiễn cũ đón mới."},
        {q: "Bữa cơm gia đình quây quần tiễn năm cũ vào chiều cuối năm gọi là gì?", opts: ["A. Tân Niên", "B. Tất Niên", "C. Thượng Thọ", "D. Khai Xuân"], ans: 1, explain: "Bữa cơm Tất niên chiều 30 Tết sum vầy."},
        {q: "Tên hai con vật trong 12 con giáp bắt đầu bằng chữ M?", opts: ["A. Mèo (Mão)", "B. Mùi (Dê)", "C. Cả A và B", "D. Không có"], ans: 2, explain: "Gồm Mão (Mèo) và Mùi (Dê)."},
        {q: "Tục lệ cúng ông Táo ngày 23 tháng Chạp có ý nghĩa gì?", opts: ["A. Cầu tài lộc", "B. Tiễn Táo về trời báo cáo việc nhà", "C. Xua đuổi tà ma", "D. Mời hàng xóm"], ans: 1, explain: "Táo quân lên chầu Ngọc Hoàng báo cáo việc dưới trần gian."},
        {q: "Việc chọn người xông đất đầu năm dựa trên yếu tố nào là chính?", opts: ["A. Hợp tuổi và tính tình vui vẻ, xởi lởi", "B. Phải là người nổi tiếng", "C. Phải đi xe sang", "D. Bắt buộc là hàng xóm"], ans: 0, explain: "Người xông đất hợp tuổi, tốt vía mang lại bình an cho gia chủ."},
        {q: "Truyền thuyết 'Bánh chưng bánh dày' gắn liền với đời vua Hùng thứ mấy?", opts: ["A. Hùng Vương thứ 1", "B. Hùng Vương thứ 6", "C. Hùng Vương thứ 18", "D. Hùng Vương thứ 3"], ans: 1, explain: "Hoàng tử Lang Liêu dâng bánh vào đời Hùng Vương thứ 6."},
        {q: "Trong câu đối nổi tiếng: 'Thịt mỡ, dưa hành, câu đối đỏ / ...', vế sau là gì?", opts: ["A. Cây nêu, tràng pháo, bánh chưng xanh", "B. Hoa mai, hoa đào, mứt tết ngon", "C. Đèn lồng, câu chúc, rượu nồng say", "D. Pháo hoa, lì xì, áo mới sang"], ans: 0, explain: "Câu đối Tết kinh điển: Cây nêu, tràng pháo, bánh chưng xanh."},
        {q: "Ngày Mùng 7 tháng Giêng trong phong tục cổ truyền thường làm lễ gì?", opts: ["A. Dựng cây nêu", "B. Lễ Khai hạ (hạ cây nêu)", "C. Cúng ông Táo", "D. Tết Nguyên Tiêu"], ans: 1, explain: "Mùng 7 tháng Giêng làm lễ Khai hạ, hạ cây nêu kết thúc kỳ nghỉ Tết."},
        {q: "Phong tục 'Hái lộc' đầu xuân thường diễn ra vào thời điểm nào?", opts: ["A. Chiều 29 Tết", "B. Đêm Giao thừa hoặc sáng Mùng 1", "C. Chiều Mùng 3", "D. Rằm tháng Chạp"], ans: 1, explain: "Hái lộc đêm Giao thừa hoặc sáng Mùng 1 cầu may mắn."},
        {q: "Bánh dày trong truyền thuyết Lang Liêu có hình tròn tượng trưng cho điều gì?", opts: ["A. Trời", "B. Đất", "C. Mặt trăng", "D. Biển cả"], ans: 0, explain: "Bánh dày tròn tượng trưng cho Trời, bánh chưng vuông tượng trưng cho Đất."}
    ],
    super: [
        {q: "Gặp nhau ngày Tết thường làm gì? (Đố chữ: Không ăn, không chơi, chỉ chào)", opts: ["A. Ăn cỗ", "B. Chúc Tết", "C. Ngủ", "D. Đánh bài"], ans: 1, explain: "Chúc Tết là phong tục văn hóa tốt đẹp."},
        {q: "Con gì tên dài nhất Việt Nam?", opts: ["A. Rồng", "B. Rắn", "C. Con đường Trường Sơn", "D. Sông Cửu Long"], ans: 2, explain: "Đố mẹo chữ 'Con đường'."},
        {q: "Cái gì chặt không đứt, bứt không rời, ngâm không tan?", opts: ["A. Bánh Tét", "B. Tình cảm gia đình", "C. Thịt kho", "D. Tiền lì xì"], ans: 1, explain: "Tình cảm gia đình luôn thiêng liêng bền chặt."},
        {q: "Đàn vịt đi ngang ao mùng 1 Tết. Hỏi có mấy con bơi qua ao?", opts: ["A. Cả đàn", "B. 5 con", "C. 0 con", "D. 1 con"], ans: 2, explain: "Đàn vịt chỉ đi 'ngang qua' bờ ao chứ không bơi."},
        {q: "Cái gì mua vào màu đen, dùng thì màu đỏ, vứt đi lại màu trắng?", opts: ["A. Dưa hấu", "B. Hạt dưa", "C. Than củi / Than đá", "D. Pháo giấy"], ans: 2, explain: "Than khi chưa đốt màu đen, lúc cháy màu đỏ, tàn tro màu trắng."},
        {q: "Con gì kêu 'tò te tí te' báo hiệu sáng mùng 1?", opts: ["A. Vịt", "B. Gà Trống", "C. Chó", "D. Lợn"], ans: 1, explain: "Tiếng gáy vang đón bình minh của chú gà trống."},
        {q: "Bán 5 con gà và 3 con vịt vào chợ Tết thì lãi bao nhiêu?", opts: ["A. 2 triệu", "B. 500k", "C. Không biết được", "D. 8 con"], ans: 2, explain: "Không biết giá vốn và giá bán nên không thể tính tiền lãi."},
        {q: "Theo lịch Can Chi, năm 2027 (Đinh Mùi) liền trước và liền sau là năm gì?", opts: ["A. Bính Ngọ - Mậu Thân", "B. Giáp Thìn - Ất Tỵ", "C. Ất Tỵ - Kỷ Dậu", "D. Mậu Ngọ - Canh Thân"], ans: 0, explain: "2026 là Bính Ngọ, 2027 là Đinh Mùi, 2028 là Mậu Thân."},
        {q: "Vào ngày Tết, người Việt thường kiêng làm vỡ đồ sành sứ vì lý do gì?", opts: ["A. Sợ đắt tiền", "B. Tượng trưng cho sự chia lìa, đổ vỡ", "C. Sợ không có chỗ mua mới", "D. Sợ thần bếp giận"], ans: 1, explain: "Đổ vỡ bị xem là điềm báo rạn nứt, xui rủi trong năm mới."}
    ],
    extreme: [
        {q: "Trên đồng cỏ có 10 con bò, 2 con bay đi. Hỏi còn mấy con?", opts: ["A. 8 con", "B. 10 con", "C. 0 con", "D. 12 con"], ans: 1, explain: "Bò không biết bay, nên vẫn còn nguyên 10 con."},
        {q: "Đố mẹo: Đêm Giao thừa Tết Nguyên đán 2027 rơi vào thứ Sáu, hỏi tháng Chạp đón Tết năm đó có bao nhiêu ngày?", opts: ["A. 31 ngày", "B. 30 ngày", "C. 29 ngày", "D. Không xác định"], ans: 2, explain: "Tết Nguyên đán Đinh Mùi 2027 không có ngày 30 Tết. Tháng Chạp năm Bính Ngọ là tháng thiếu nên chỉ có 29 ngày, đêm Giao thừa rơi vào thứ Sáu ngày 29 tháng Chạp (05/02/2027 Dương lịch)."},
        {q: "Trong ca dao: 'Tháng Giêng là tháng ăn chơi', câu tiếp theo 'Tháng Hai...' là gì?", opts: ["A. Tháng trồng khoai", "B. Tháng cấy lúa", "C. Tháng trồng đậu, tháng Ba trồng cà", "D. Tháng đi hội"], ans: 2, explain: "Tháng Giêng là tháng ăn chơi / Tháng Hai trồng đậu, tháng Ba trồng cà."},
        {q: "Thành ngữ 'Tống cựu nghênh tân' dùng dịp Tết có nghĩa là gì?", opts: ["A. Chúc sức khỏe dồi dào", "B. Tiễn cái cũ đi, đón cái mới về", "C. Cầu tài lộc đầy nhà", "D. Chúc gia đình sum họp"], ans: 1, explain: "Tống cựu (tiễn cũ), nghênh tân (đón mới)."},
        {q: "Lễ 'Khai ấn' nổi tiếng đầu xuân (đêm 14 rạng 15 tháng Giêng) diễn ra ở đâu?", opts: ["A. Chùa Hương", "B. Đền Trần (Nam Định)", "C. Yên Tử", "D. Đền Hùng"], ans: 1, explain: "Lễ Khai ấn Đền Trần cầu thăng tiến, bình an đầu năm."},
        {q: "Theo ngũ hành nạp âm, năm Đinh Mùi (2027) thuộc mệnh gì?", opts: ["A. Thiên Hà Thủy (Nước trên trời)", "B. Lư Trung Hỏa", "C. Đại Lâm Mộc", "D. Sa Trung Kim"], ans: 0, explain: "Bính Ngọ (2026) và Đinh Mùi (2027) đều mang mệnh Thiên Hà Thủy."},
        {q: "Lễ hội Gò Đống Đa kỷ niệm chiến thắng của vua Quang Trung diễn ra mùng mấy Tết?", opts: ["A. Mùng 1 Tết", "B. Mùng 3 Tết", "C. Mùng 5 Tết", "D. Mùng 10 Tết"], ans: 2, explain: "Sáng mùng 5 Tết Kỷ Dậu (1789), quân Tây Sơn đại phá quân Thanh."},
        {q: "Mứt hạt sen ngày Tết mang ý nghĩa cầu chúc điều gì cho gia đình?", opts: ["A. Cuộc sống thanh khiết, sum vầy con cháu", "B. Tiền bạc rủng rỉnh", "C. Thi cử đỗ đạt", "D. Mua may bán đắt"], ans: 0, explain: "Hạt sen tượng trưng cho sự thanh cao và sum vầy, con đàn cháu đống."}
    ]
};

// --- DỮ LIỆU TỪ VỰNG NỐI CHỮ ---
const wordTopics = {
    tet: [
        "An khang", "An lành", "An nhiên", "An vui", "Áo dài", "Ấm áp", "Ấm cúng", "Âm lịch",
        "Ba mươi", "Bánh chưng", "Bánh dày", "Bánh mứt", "Bánh tét", "Bao lì xì", "Bát phố", "Bày biện", "Bình an", "Bình hoa", "Bóng bay", "Bồi hồi", "Bận rộn",
        "Cành đào", "Cành mai", "Cây nêu", "Cây quất", "Cha mẹ", "Chậu hoa", "Chơi xuân", "Chúc mừng", "Chúc phúc", "Chúc tết", "Chùa chiền", "Chung vui", "Chưng diện", "Cổ truyền", "Cúng bái", "Cúng giỗ", "Cung hỉ", "Cung chúc",
        "Dâng hương", "Dọn dẹp", "Du xuân", "Dưa hành", "Dưa hấu", "Dư giả", "Duyên dáng", "Đầm ấm", "Đào phai", "Đào thắm", "Đêm xuân", "Đi lễ", "Đình làng", "Đoàn tụ", "Đoàn viên", "Đón xuân", "Đốt pháo", "Đường mứt",
        "Giao thừa", "Gia tiên", "Giàu sang", "Giêng hai", "Gió xuân", "Giò lụa", "Giò thủ",
        "Hạnh phúc", "Hân hoan", "Hái lộc", "Hàng tết", "Hạt dưa", "Hạt bí", "Hiếu thảo", "Hoa cúc", "Hoa đào", "Hoa giấy", "Hoa hồng", "Hoa huệ", "Hoa lan", "Hoa ly", "Hoa mai", "Hoa tươi", "Hoa xuân", "Hoan hỉ", "Họ hàng", "Hối hả", "Hội chợ", "Hội làng", "Hương khói", "Hương trầm", "Hương xuân",
        "Khách khứa", "Khai bút", "Khai xuân", "Khang trang", "Khánh tiết", "Kẹo mứt", "Kết hoa", "Kỷ niệm",
        "Lân sư rồng", "Lễ chùa", "Lễ hội", "Lễ tết", "Lịch ta", "Lì xì", "Linh thiêng", "Lộc biếc", "Lộc non", "Lộc xuân", "Lung linh",
        "Mai vàng", "Mâm cỗ", "Mâm ngũ quả", "May mắn", "Măng miến", "Múa lân", "Múa quạt", "Mùa xuân", "Mùng một", "Mùng hai", "Mùng ba", "Mứt bí", "Mứt dừa", "Mứt gừng", "Mứt quất", "Mứt sen", "Mứt tết",
        "Năm mới", "Năm rồng", "Nấu bánh", "Náo nức", "Nắng xuân", "Nhang đèn", "Nhộn nhịp", "Như ý", "Nô nức", "Nụ tầm xuân",
        "Ông bà", "Ông Công", "Ông Táo", "Ông đồ", "Ồn ào",
        "Pháo hoa", "Pháo nổ", "Phát lộc", "Phát tài", "Phong bao", "Phú quý", "Phúc đức", "Phúc lộc", "Phấn khởi",
        "Quà cáp", "Quà tết", "Quần áo", "Quất hồng", "Quây quần", "Quyết thắng",
        "Rộn ràng", "Rộn rã", "Rượu mừng", "Rượu nếp", "Rượu vang", "Rực rỡ",
        "Sắm sửa", "Sắm tết", "Sang năm", "Sang trọng", "Sân đình", "Sinh sôi", "Song hỷ", "Sum họp", "Sum vầy", "Sung túc", "Sửa soạn", "Sức khỏe",
        "Tạ ơn", "Tài lộc", "Tân niên", "Táo quân", "Tất niên", "Tấp nập", "Thành công", "Thành đạt", "Thành tâm", "Thăm hỏi", "Thăm viếng", "Thắp hương", "Thân thiện", "Thắng lợi", "Thịnh soạn", "Thịnh vượng", "Thọ tỷ", "Thờ cúng", "Thưởng thức", "Thức canh", "Tiền lì xì", "Tiền mừng", "Tiệc tùng", "Tiếng cười", "Tình thân", "Tổ tiên", "Tôn giáo", "Tống cựu", "Nghinh tân", "Trà nước", "Tràng pháo", "Tranh tết", "Trẻ con", "Trống hội", "Trồng cây", "Trừ tịch", "Tươi tắn", "Tươi vui", "Tưng bừng", "Tự hào",
        "Uống rượu", "Ước mơ", "Ước nguyện",
        "Vạn sự", "Vàng bạc", "Vàng mã", "Văn khấn", "Vắng vẻ", "Về quê", "Viếng mộ", "Vui cười", "Vui sướng", "Vui tươi", "Vui vẻ", "Vui xuân", "Vườn đào", "Vườn hoa",
        "Xa nhà", "Xông đất", "Xông nhà", "Xuất hành", "Xuân sang", "Xum xuê", "Xưa cũ",
        "Yên bình", "Yên vui", "Yêu thương", "Ý nghĩa",
        "Tết ta", "Tết tây", "Tân xuân", "Năm cũ", "Năm mới", "Xuân về", "Xuân ý", "Xuân thì", "Hội xuân", "Du xuân", "Thưởng xuân", "Chơi tết", "Ăn tết", "Nghỉ tết", "Về tết", "Sắm sửa", "Dọn nhà", "Trang hoàng", "Khai trương", "Mở hàng", "Xông đất", "Hái lộc", "Chúc tết", "Mừng tuổi", "Lì xì", "Đi chùa", "Hái lộc", "Xin xăm", "Cúng sao", "Giải hạn", "Tảo mộ", "Chạp mả", "Cúng tất niên", "Cúng giao thừa", "Cúng tân niên", "Hóa vàng", "Tiễn ông Táo", "Rước ông bà", "Dựng nêu", "Hạ nêu", "Gói bánh", "Luộc bánh", "Canh bánh", "Vớt bánh", "Ép bánh", "Cắt bánh", "Ăn bánh", "Biếu bánh", "Tặng quà", "Đi tết", "Về quê", "Sum họp", "Đoàn tụ", "Quây quần", "Đầm ấm", "Hạnh phúc", "Vui vẻ", "Phấn khởi", "Hồ hởi", "Náo nức", "Tưng bừng", "Rộn ràng", "Nhộn nhịp", "Đông vui", "Tấp nập", "Hối hả", "Vội vã", "Chờ đợi", "Mong ngóng", "Hồi hộp", "Xao xuyến", "Bồi hồi", "Lưu luyến", "Nhớ nhung", "Xa cách", "Trở về", "Gặp mặt", "Hàn huyên", "Tâm sự", "Chia sẻ", "Cười nói", "Chúc tụng", "Nâng ly", "Cụng ly", "Dzô", "Say sưa", "Ngất ngây", "No say", "Thỏa thích", "Mãn nguyện", "Sung sướng", "May mắn", "Tài lộc", "Phú quý", "Vinh hoa", "An khang", "Thịnh vượng", "Trường thọ", "Sức khỏe", "Bình an", "Hòa bình", "Thành công", "Thắng lợi", "Phát đạt", "Tiến tới", "Thăng tiến", "Đỗ đạt", "Kết quả", "Thành tích", "Khen thưởng", "Vinh danh", "Tự hào", "Hãnh diện"
    ],
    family: [
        "Anh chị", "Anh em", "Anh cả", "Anh hai", "Anh rể", "Anh trai", "Ấm no",
        "Ba má", "Ba mẹ", "Bà con", "Bà ngoại", "Bà nội", "Bác gái", "Bác trai", "Bản quán", "Bảo ban", "Bảo bọc", "Bầu bạn", "Biết ơn", "Bố mẹ", "Bố nuôi", "Bố vợ",
        "Cha con", "Cha mẹ", "Cha ông", "Chăm bẵm", "Chăm lo", "Chăm sóc", "Cháu chắt", "Cháu đích tôn", "Cháu gái", "Cháu nội", "Cháu ngoại", "Cháu trai", "Chị dâu", "Chị em", "Chị gái", "Chi họ", "Chồng con", "Chú bác", "Chú rể", "Chú thím", "Con cái", "Con dâu", "Con đẻ", "Con gái", "Con một", "Con nuôi", "Con rể", "Con trai", "Con út", "Cô dì", "Cô dâu", "Cố hương", "Cốt nhục", "Cụ kỵ", "Cưới xin",
        "Dâu con", "Dâu hiền", "Dì ruột", "Dòng họ", "Dòng dõi", "Dòng tộc", "Dựng vợ", "Gả chồng", "Dưỡng dục",
        "Đẻ đau", "Đùm bọc", "Đại gia đình", "Đám cưới", "Đám giỗ", "Đạo hiếu", "Đỡ đần", "Đồng lòng", "Đứa bé", "Đức độ",
        "Gia cảnh", "Gia đạo", "Gia đình", "Gia giáo", "Gia huấn", "Gia phả", "Gia phong", "Gia sản", "Gia sư", "Gia thất", "Gia tộc", "Gia trưởng", "Già trẻ", "Giáo dục", "Giống nòi", "Giỗ chạp",
        "Hàng xóm", "Hậu phương", "Hậu duệ", "Hiếu đạo", "Hiếu khách", "Hiếu kính", "Hiếu nghĩa", "Hiếu thuận", "Hoa chúc", "Họ hàng", "Họ mạc", "Hôn nhân", "Hôn thú", "Huynh đệ", "Huyết thống",
        "Kế mẫu", "Kết hôn", "Kính trên", "Nhường dưới", "Kính yêu",
        "Láng giềng", "Lễ giáo", "Lễ nghi",
        "Má hồng", "Máu mủ", "Mẹ cha", "Mẹ con", "Mẹ kế", "Mẹ nuôi", "Mối lái", "Mồ mả", "Máu thịt",
        "Nam nữ", "Nội ngoại", "Nề nếp", "Người nhà", "Người thân", "Nhà chồng", "Nhà cửa", "Nhà gái", "Nhà nội", "Nhà ngoại", "Nhà trai", "Nhà vợ", "Nhường nhịn", "Noi gương", "Nòi giống", "Nối dõi", "Nuôi dưỡng",
        "Ông bà", "Ông cha", "Ông vải",
        "Phụ huynh", "Phụ mẫu", "Phụ nữ", "Phụ tử", "Phu thê", "Phụng dưỡng",
        "Quan hệ", "Quê hương", "Quê cha", "Quê mẹ", "Quyến luyến",
        "Ruột già", "Ruột thịt", "Rể hiền",
        "Sinh dưỡng", "Sinh thành", "Sơ sinh",
        "Tảo mộ", "Tần tảo", "Thân ái", "Thân bằng", "Thân mẫu", "Thân phụ", "Thân quen", "Thân thích", "Thân thương", "Thân tộc", "Thế hệ", "Thím cháu", "Thông gia", "Thờ cúng", "Thờ phụng", "Thuỷ chung", "Thương yêu", "Tình thâm", "Tổ phụ", "Tổ tiên", "Tôn trọng", "Trưởng họ", "Trưởng nam", "Trưởng nữ", "Tương trợ",
        "Uy nghiêm", "Uy tín",
        "Vợ chồng", "Vợ con", "Vợ lẽ", "Vun đắp", "Vâng lời",
        "Xây dựng", "Xóm giềng",
        "Yêu dấu", "Yêu thương", "Yên bề",
        "Tình yêu", "Tình thương", "Tình cảm", "Tình thân", "Tình nghĩa", "Nghĩa tình", "Ân tình", "Ân nghĩa", "Biết điều", "Cư xử", "Phép tắc", "Gia quy", "Gia phong", "Gia pháp", "Gia huấn", "Gia nghiệp", "Gia sản", "Gia tài", "Gia thế", "Gia phả", "Tộc phả", "Huyết thống", "Dòng máu", "Cội nguồn", "Gốc gác", "Quê quán", "Bản quán", "Đồng hương", "Làng xóm", "Láng giềng", "Tối lửa", "Tắt đèn", "Chia ngọt", "Sẻ bùi", "Đồng cam", "Cộng khổ", "Gắn bó", "Keo sơn", "Khăng khít", "Bền chặt", "Vững bền", "Hạnh phúc", "Êm ấm", "Hòa thuận", "Vui vẻ", "Sum vầy", "Đoàn tụ", "Quây quần", "Đông đủ", "Thiếu vắng", "Xa cách", "Chia ly", "Tiễn biệt", "Gặp gỡ", "Tương phùng", "Hội ngộ", "Mừng tủi", "Nghẹn ngào", "Xúc động", "Rưng rưng", "Lệ rơi", "Nước mắt", "Nụ cười", "Niềm vui", "Nỗi buồn", "Lo lắng", "Chăm nom", "Săn sóc", "Phụng dưỡng", "Báo hiếu", "Đền ơn", "Đáp nghĩa", "Uống nước", "Nhớ nguồn", "Ăn quả", "Nhớ kẻ", "Trồng cây"
    ],
    food: [
        "Ba chỉ", "Ba khía", "Bạc hà", "Bánh bao", "Bánh bèo", "Bánh canh", "Bánh cuốn", "Bánh đa", "Bánh đúc", "Bánh gai", "Bánh giò", "Bánh hỏi", "Bánh ít", "Bánh khoai", "Bánh khọt", "Bánh mì", "Bánh nướng", "Bánh phồng", "Bánh pía", "Bánh quy", "Bánh rán", "Bánh tráng", "Bánh trôi", "Bánh xèo", "Bào ngư", "Bắp cải", "Bắp chuối", "Bắp ngô", "Bầu dục", "Bia bọt", "Bì heo", "Bí đỏ", "Bí đao", "Bò bía", "Bò húc", "Bò kho", "Bò nướng", "Bò tái", "Bò viên", "Bột chiên", "Bột mì", "Bột ngọt", "Bột nêm", "Bữa ăn", "Bữa cơm", "Bữa phụ", "Bữa sáng", "Bữa tiệc", "Bữa tối", "Bữa trưa", "Bún bò", "Bún chả", "Bún mắm", "Bún mọc", "Bún riêu", "Bún thang", "Bún thịt nướng", "Bơ sáp",
        "Cá basa", "Cá chép", "Cá cơm", "Cá diêu hồng", "Cá độn", "Cá đuối", "Cá hồi", "Cá khô", "Cá kho", "Cá lóc", "Cá mắm", "Cá nướng", "Cá quả", "Cá rô", "Cá sấu", "Cá thu", "Cá trê", "Cà chua", "Cà pháo", "Cà phê", "Cà ri", "Canh chua", "Canh khổ qua", "Cánh gà", "Cao lầu", "Chả cá", "Chả giò", "Chả lụa", "Chả mực", "Chả quế", "Chả rươi", "Cháo gà", "Cháo hoa", "Cháo lòng", "Cháo sườn", "Cháo vịt", "Chè bưởi", "Chè đậu", "Chè lam", "Chè sen", "Chè thập cẩm", "Chế biến", "Chiên giòn", "Chiên xù", "Chim quay", "Chín tới", "Chuối hột", "Chuối ngự", "Chuối tiêu", "Chua cay", "Chua ngọt", "Cơm chiên", "Cơm lam", "Cơm nếp", "Cơm nguội", "Cơm rang", "Cơm sườn", "Cơm tấm", "Cua bể", "Cua đồng", "Củ cải", "Củ kiệu",
        "Dầu ăn", "Dầu hào", "Dầu mè", "Dấm gạo", "Dồi trường", "Dưa chuột", "Dưa gang", "Dưa giá", "Dưa leo", "Dưa muối", "Dứa gai",
        "Đậu bắp", "Đậu cô ve", "Đậu đũa", "Đậu hũ", "Đậu nành", "Đậu phộng", "Đậu xanh", "Đặc sản", "Đậm đà", "Đắng ngắt", "Đồ ăn", "Đồ nhậu", "Đồ uống", "Đói bụng", "Đùi gà", "Đường phèn",
        "Gà ác", "Gà chọi", "Gà đi bộ", "Gà luộc", "Gà nòi", "Gà nướng", "Gà quay", "Gà rán", "Gà ri", "Gà ta", "Gạo nếp", "Gạo tẻ", "Gia vị", "Giò heo", "Gỏi cuốn", "Gỏi gà", "Gỏi ngó sen", "Gỏi vịt",
        "Há cảo", "Hải sản", "Hạt nêm", "Hạt sen", "Hạt tiêu", "Hành lá", "Hành phi", "Hành tây", "Hấp cách thủy", "Heo quay", "Hiếu khách", "Hoa quả", "Hột gà", "Hột vịt", "Hủ tiếu", "Húng quế", "Hương liệu", "Hương vị",
        "Kem chuối", "Kem dừa", "Kem tươi", "Khoai lang", "Khoai môn", "Khoai sọ", "Khoai tây", "Khổ qua", "Khô bò", "Khô gà", "Khô mực",
        "Lạc rang", "Lạp xưởng", "Lẩu bò", "Lẩu dê", "Lẩu gà", "Lẩu mắm", "Lẩu nấm", "Lẩu thái", "Lòng lợn", "Lươn om",
        "Mắm nêm", "Mắm ruốc", "Mắm tôm", "Măng cụt", "Măng khô", "Măng tươi", "Mật ong", "Mì chính", "Mì gói", "Mì quảng", "Mì sợi", "Mì tôm", "Mì xào", "Miến dong", "Miến gà", "Mít mật", "Mít tố nữ", "Món ăn", "Món ngon", "Món nhậu", "Món tráng miệng", "Mỡ chài", "Mỡ hành", "Mù tạt", "Muối tiêu", "Muối vừng", "Mực khô", "Mực nướng", "Mực ống", "Mực xào",
        "Nấu ăn", "Nấu nướng", "Nem chua", "Nem cuốn", "Nem lụi", "Nem nướng", "Nem rán", "Ngao hấp", "Ngêu sò", "Ngò gai", "Ngò rí", "Ngon miệng", "Ngọt lịm", "Ngũ cốc", "Ngũ vị hương", "Nhậu nhẹt", "Nho khô", "Nhúng giấm", "Ninh xương", "No nê", "Nộm bò", "Nước chấm", "Nước cốt", "Nước dừa", "Nước dùng", "Nước ép", "Nước giải khát", "Nước lèo", "Nước mắm", "Nước ngọt", "Nước sôi",
        "Ốc bươu", "Ốc hương", "Ốc len", "Ốc mít", "Ốc nhồi", "Ốc xào", "Ổi luộc",
        "Pha chế", "Phở bò", "Phở cuốn", "Phở gà", "Phô mai", "Phủ tạng", "Phục vụ",
        "Quẩy nóng", "Quy trình", "Quýt đường",
        "Rau bí", "Rau cần", "Rau câu", "Rau cỏ", "Rau dền", "Rau diếp", "Rau đay", "Rau muống", "Rau ngót", "Rau sống", "Rau thơm", "Rau xào", "Rượu bia", "Rượu đế", "Rượu gạo", "Rượu nếp", "Riêu cua", "Rong biển", "Ruốc bông",
        "Sả ớt", "Sashimi", "Sâm dứa", "Sầu riêng", "Sò điệp", "Sò huyết", "Sô cô la", "Sôi nổi", "Súp cua", "Súp lơ", "Sữa chua", "Sữa đậu nành", "Sữa tươi", "Sườn bì", "Sườn non", "Sườn xào",
        "Tôm càng", "Tôm chiên", "Tôm hùm", "Tôm khô", "Tôm nướng", "Tôm rim", "Tôm sú", "Tôm tép", "Táo tàu", "Tàu hủ", "Thăn bò", "Thắng cố", "Thịt ba chỉ", "Thịt băm", "Thịt bò", "Thịt đông", "Thịt gà", "Thịt heo", "Thịt kho", "Thịt luộc", "Thịt nạc", "Thịt nguội", "Thịt nướng", "Thịt quay", "Thịt vịt", "Thơm ngon", "Thực đơn", "Thực phẩm", "Tiêu đen", "Tiệc đứng", "Tiết canh", "Tim cật", "Tỏi đen", "Trà đá", "Trà sữa", "Trái cây", "Trứng cút", "Trứng gà", "Trứng luộc", "Trứng muối", "Trứng vịt", "Tương bần", "Tương ớt",
        "Vịt bầu", "Vịt lộn", "Vịt nướng", "Vịt quay", "Vừng đen",
        "Xà lách", "Xào lăn", "Xào nấu", "Xôi đậu", "Xôi gà", "Xôi gấc", "Xôi vò", "Xúc xích", "Xương hầm", "Xương sườn",
        "Yến mạch", "Yến sào", "Yêu cầu",
        "Gỏi xoài", "Gỏi đu đủ", "Gỏi tôm thịt", "Gỏi bò", "Gỏi khô bò", "Gỏi hải sản", "Gỏi ngó sen", "Gỏi củ hủ dừa", "Lẩu cá", "Lẩu lươn", "Lẩu ếch", "Lẩu riêu cua", "Lẩu hải sản", "Lẩu thập cẩm", "Lẩu mắm", "Lẩu thái", "Nướng mỡ chài", "Nướng lá lốt", "Nướng sa tế", "Nướng muối ớt", "Nướng mọi", "Hấp bia", "Hấp gừng", "Hấp hành", "Hấp xì dầu", "Xào tỏi", "Xào me", "Xào sả ớt", "Xào chua ngọt", "Chiên nước mắm", "Chiên bơ", "Chiên bột", "Rang muối", "Rang me", "Rang tỏi", "Cháy tỏi", "Sốt cà chua", "Sốt me", "Sốt mayonnaise", "Sốt tiêu đen", "Canh bầu", "Canh bí", "Canh rau ngót", "Canh mồng tơi", "Canh cua", "Canh ngao", "Canh hến", "Chè trôi nước", "Chè bà ba", "Chè bắp", "Chè khoai", "Sinh tố", "Nước ép", "Trà chanh", "Trà đào", "Cà phê sữa", "Bạc xỉu"
    ]
};

const badWords = ["cặc", "lồn", "đụ", "địt", "buồi", "dái", "chịch", "đĩ", "nứng", "phò", "cave", "thủ dâm", "sex", "đái", "ỉa", "cứt", "vãi", "vl", "đm", "dm", "vcl", "đéo", "đếch", "kiệu cu", "mẹ cặc", "bố cu", "lông nách", "hãm", "ngu", "điên", "khùng", "cu"];
const stopWords = ["của", "là", "thì", "mà", "bị", "được", "ở", "những", "chiếc", "này", "kia", "đó", "nọ", "với", "và", "nhưng", "tại", "vì"];
