- Yêu cầu đề tài
Đề tài hướng đến việc xây dựng một mẫu thử ứng dụng chatbot hỗ trợ người bệnh trong giai đoạn ban đầu cho mô hình chuỗi phòng khám gia đình. Đây là mô hình chưa thật sự phổ biến tại Việt Nam, trong khi người dân hiện nay thường có thói quen tự xử lý vấn đề sức khỏe bằng cách ra nhà thuốc, hỏi dược sĩ hoặc tự mua thuốc thay vì chủ động thăm khám tại cơ sở y tế.

Vì vậy, hệ thống cần được thiết kế để giúp người dùng dễ dàng tiếp cận dịch vụ y tế chính thống hơn, thông qua một chatbot có khả năng hỗ trợ các thao tác ban đầu như: khảo sát tình trạng sức khỏe, thu thập triệu chứng, đưa ra gợi ý mức độ cần thiết của việc đi khám, cảnh báo các dấu hiệu nguy hiểm và hỗ trợ đặt lịch tại các cơ sở phòng khám phù hợp. Chatbot không được kê đơn thuốc, không thay thế bác sĩ và không đưa ra chẩn đoán cuối cùng.

Mục tiêu của hệ thống

Hệ thống cần giúp người bệnh:

Mô tả tình trạng sức khỏe hiện tại một cách đơn giản.
Nhận được phản hồi nhanh, dễ hiểu về mức độ nghiêm trọng của triệu chứng.
Biết khi nào cần tự theo dõi, khi nào nên đến phòng khám, và khi nào cần liên hệ bác sĩ hoặc cấp cứu.
Đặt lịch khám tại cơ sở gần nhất hoặc phù hợp nhất.
Hiểu rõ ranh giới giữa hỗ trợ miễn phí của chatbot và tư vấn chuyên môn trả phí từ bác sĩ.
Cảm thấy tin tưởng hơn khi lựa chọn đi khám tại chuỗi phòng khám gia đình.
Phạm vi hỗ trợ của chatbot

- Chatbot có thể thực hiện các công việc sau:

Hỏi thông tin ban đầu như tuổi, giới tính, triệu chứng chính, thời gian xuất hiện triệu chứng, mức độ đau/sốt/khó chịu.
Gợi ý phân loại tình trạng theo mức độ: nhẹ, cần theo dõi, nên đi khám, cần liên hệ bác sĩ sớm, hoặc có dấu hiệu nguy hiểm.
Đưa ra các lời khuyên chăm sóc cơ bản, an toàn, không liên quan đến kê đơn thuốc.
Cảnh báo người dùng khi có dấu hiệu nguy hiểm như khó thở, đau ngực, sốt cao kéo dài, mất ý thức, chảy máu nhiều, đau dữ dội, v.v.
Gợi ý đặt lịch khám với bác sĩ hoặc phòng khám phù hợp.
Hỗ trợ chọn cơ sở, thời gian khám, chuyên khoa/dịch vụ khám ban đầu.
Lưu lại lịch sử tư vấn để người dùng hoặc bác sĩ có thể tham khảo khi cần.

- Chatbot không được thực hiện các công việc sau:

Không kê đơn thuốc.
Không chẩn đoán bệnh chắc chắn.
Không thay thế bác sĩ.
Không xử lý các ca cấp cứu thay cho bệnh viện.
Không đưa ra tư vấn chuyên sâu khi thiếu thông tin y khoa.
Không cam kết kết quả điều trị.
Ranh giới giữa dịch vụ miễn phí và trả phí

- Hệ thống cần phân biệt rõ hai mức dịch vụ:

1. Dịch vụ miễn phí

Dịch vụ miễn phí tập trung vào hỗ trợ ban đầu, bao gồm:

Chatbot hỏi triệu chứng và khảo sát tình trạng.
Gợi ý mức độ cần đi khám.
Cảnh báo dấu hiệu nguy hiểm.
Cung cấp lời khuyên chăm sóc cơ bản.
Gợi ý chuyên khoa hoặc loại dịch vụ khám phù hợp.
Hỗ trợ đặt lịch tại phòng khám.

Mục tiêu của phần miễn phí là giúp người dùng hiểu tình trạng của mình ở mức sơ bộ và đưa ra quyết định có nên đi khám hay không.

2. Dịch vụ trả phí

Dịch vụ trả phí là phần tư vấn chuyên môn của bác sĩ, bao gồm:

Bác sĩ xem lại thông tin triệu chứng và lịch sử tư vấn.
Tư vấn cá nhân hóa theo tình trạng cụ thể của người bệnh.
Đưa ra nhận định chuyên môn.
Đề xuất hướng thăm khám, xét nghiệm hoặc điều trị phù hợp.
Theo dõi lại sau buổi tư vấn hoặc sau khi khám nếu có dịch vụ đi kèm.

Cần thiết kế giao diện để người dùng hiểu rằng bản trả phí mang lại giá trị cao hơn vì có sự tham gia của bác sĩ thật, tư vấn chuyên sâu hơn, an toàn hơn và phù hợp hơn với từng cá nhân.

- Yêu cầu về giao diện và trải nghiệm người dùng

Ứng dụng cần có giao diện đơn giản, dễ dùng, phù hợp với cả người không quen sử dụng công nghệ. Chatbot nên được đặt ở vị trí dễ nhìn, ví dụ:

Nút “Tư vấn nhanh” ở trang chủ.
Biểu tượng chatbot nổi ở góc dưới màn hình.
Mục “Kiểm tra tình trạng sức khỏe” trên màn hình chính.
Gợi ý sử dụng chatbot trước khi đặt lịch khám.

Giao diện chatbot cần tạo cảm giác đáng tin cậy, không giống một công cụ trả lời tự động thông thường. Cần có các yếu tố như:

Lời giới thiệu rõ ràng: “Tôi có thể hỗ trợ khảo sát ban đầu, nhưng không thay thế bác sĩ.”
Các câu hỏi ngắn, dễ trả lời.
Có lựa chọn nhanh thay vì bắt người dùng nhập quá nhiều.
Màu sắc nhẹ nhàng, sạch sẽ, tạo cảm giác y tế và an toàn.
Hiển thị cảnh báo rõ ràng khi phát hiện dấu hiệu nguy hiểm.
Hiển thị minh bạch khi nào người dùng cần chuyển sang tư vấn bác sĩ trả phí.
Hình thức triển khai mẫu thử

- Mẫu thử có thể được thiết kế dưới dạng:

Một website riêng cho chuỗi phòng khám.

Trong giai đoạn demo, hệ thống chỉ cần sử dụng một lượng nhỏ token hoặc dữ liệu mẫu có sẵn. Trọng tâm không phải là xây dựng chatbot y tế hoàn chỉnh, mà là thể hiện được quy trình sử dụng, luồng tương tác, ranh giới chức năng và cách dẫn dắt người dùng từ tư vấn miễn phí sang đặt lịch hoặc tư vấn trả phí.

Các màn hình/chức năng cần có ngoài chatbot

Ngoài chatbot, ứng dụng nên có thêm các thành phần sau để tăng độ tin cậy và thu hút người dùng:

Trang chủ giới thiệu chuỗi phòng khám gia đình.
Danh sách cơ sở phòng khám.
Thông tin bác sĩ.
Dịch vụ khám phổ biến.
Bảng giá minh bạch.
Chức năng đặt lịch khám.
Lịch sử tư vấn và lịch sử đặt lịch.
Câu hỏi thường gặp về sức khỏe.
Chính sách bảo mật thông tin cá nhân.
Phần giải thích rõ: chatbot miễn phí hỗ trợ gì, bác sĩ trả phí hỗ trợ gì.
Yêu cầu quan trọng về niềm tin và bảo mật

Do hệ thống liên quan đến sức khỏe, người dùng cần cảm thấy an toàn khi sử dụng. Vì vậy, mẫu thử cần thể hiện rõ các yếu tố:

Bảo mật thông tin cá nhân.
Không chia sẻ dữ liệu sức khỏe nếu chưa có sự đồng ý.
Minh bạch về chi phí.
Minh bạch về giới hạn của chatbot.
Có cảnh báo khi triệu chứng có nguy cơ nguy hiểm.
Có lựa chọn liên hệ bác sĩ hoặc đặt lịch ngay khi cần.