window.LESSON_DATA_FILE = {
  "schemaVersion": "2.1",
  "assets": {
    "videoDir": "./data/video",
    "videos": {
      "bai-1": {
        "provider": "youtube",
        "url": "https://www.youtube.com/watch?v=M4o1CExHRGc",
        "youtubeId": "M4o1CExHRGc",
        "format": "youtube",
        "file": "lesson_1.mp4",
        "fallbackMp4": "lesson_1.mp4"
      }
    }
  },
  "lessons": [
    {
      "id": "bai-1",
      "code": "LESSON_1",
      "videoId": "bai-1",
      "title": "Công tác gia công và lắp dựng cốt thép cột",
      "description": "Gia công, lắp dựng, buộc nối cốt thép cột và kê con kê lớp bảo vệ đúng bản vẽ thiết kế.",
      "chapters": {
        "P1": 193,
        "P2": 396
      },
      "checkpoints": [
        {
          "id": "bai-1-q1",
          "pauseAt": 193,
          "rewindTo": 0,
          "question": "Trong công tác chuẩn bị thi công cốt thép cột, công việc bắt buộc nào cần thực hiện trước khi vận hành?",
          "options": [
            "Buộc ngay cốt thép đai vào cốt thép chờ",
            "Kiểm tra điều kiện an toàn hiện trường và tình trạng vận hành của thiết bị",
            "Cắt đồng loạt toàn bộ cốt thép dọc",
            "Xếp thép cuộn vào kho"
          ],
          "correctIndex": 1,
          "feedback": {
            "correct": "Chính xác!",
            "wrong": "Chưa đúng! Hãy xem lại phần chuẩn bị và an toàn."
          }
        },
        {
          "id": "bai-1-q2",
          "pauseAt": 396,
          "rewindTo": 393,
          "question": "Khi gia công uốn cốt thép dọc cột, yêu cầu nào sau đây đúng với quy chuẩn?",
          "options": [
            "Uốn nguội đột ngột tại chỗ nối chồng",
            "Đảm bảo bán kính uốn và chiều dài neo theo bản vẽ",
            "Không cần kiểm tra sai số kích thước",
            "Dùng nhiệt khò trực tiếp lên thép dự ứng lực"
          ],
          "correctIndex": 1,
          "feedback": {
            "correct": "Chính xác!",
            "wrong": "Chưa đúng! Xem lại đoạn gia công cốt thép."
          }
        }
      ]
    }
  ]
};
