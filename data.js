// Bộ từ vựng mẫu chuyên ngành Geotechnical / Slope Stability
//
// Quy ước 2 mặt thẻ:
//  - MẶT TRƯỚC: toàn tiếng Anh — term, ipa, collocations (phrase + ipa), examples (câu tiếng Anh).
//  - MẶT SAU: toàn tiếng Việt — meaning, nghĩa của collocations, nghĩa của examples, nuance, usage.
//    (Nghĩa của collocations/examples hiển thị theo đúng thứ tự với mặt trước, không lặp lại tiếng Anh.)
//
// Phiên âm (ipa) theo chuẩn tiếng Anh Mỹ (kiểu Oxford/Merriam-Webster American).
// nuance / usage là các trường KHÔNG BẮT BUỘC ("nếu có") — để trống "" nếu không áp dụng.
const SEED_VOCAB = [
  {
    id: "slope-stability", term: "slope stability", ipa: "/sloʊp stəˈbɪləti/",
    meaning: "sự ổn định mái dốc",
    examples: [
      { en: "A slope stability analysis was performed before construction began.", vi: "Một phân tích ổn định mái dốc đã được thực hiện trước khi thi công bắt đầu." },
      { en: "Vegetation cover can improve slope stability by reducing erosion.", vi: "Lớp phủ thực vật có thể cải thiện độ ổn định mái dốc bằng cách giảm xói mòn." },
      { en: "Engineers monitor slope stability continuously in areas prone to landslides.", vi: "Các kỹ sư giám sát liên tục độ ổn định mái dốc ở những khu vực dễ xảy ra trượt lở." }
    ],
    collocations: [
      { phrase: "slope stability analysis", ipa: "/sloʊp stəˈbɪləti əˈnæləsɪs/", meaning: "phân tích ổn định mái dốc" },
      { phrase: "slope stability assessment", ipa: "/sloʊp stəˈbɪləti əˈsesmənt/", meaning: "đánh giá ổn định mái dốc" },
      { phrase: "long-term slope stability", ipa: "/ˌlɔːŋˈtɜːrm sloʊp stəˈbɪləti/", meaning: "sự ổn định mái dốc lâu dài" }
    ],
    nuance: "Là thuật ngữ trung tính, mang tính kỹ thuật — chỉ mô tả trạng thái ổn định hay không ổn định của mái dốc, không hàm ý tốt/xấu.",
    usage: "So với 'slope failure' (chỉ riêng trường hợp mất ổn định), 'slope stability' là khái niệm bao quát hơn, dùng cho cả mái dốc ổn định lẫn không ổn định."
  },
  {
    id: "shear-strength", term: "shear strength", ipa: "/ʃɪr streŋθ/",
    meaning: "sức kháng cắt",
    examples: [
      { en: "The shear strength of the soil decreased sharply after rainfall infiltration.", vi: "Sức kháng cắt của đất giảm mạnh sau khi nước mưa thấm vào." },
      { en: "Laboratory tests were used to determine the shear strength parameters.", vi: "Các thí nghiệm trong phòng được dùng để xác định các thông số sức kháng cắt." },
      { en: "Shear strength governs the maximum load a slope can withstand before failure.", vi: "Sức kháng cắt quyết định tải trọng tối đa mà mái dốc có thể chịu được trước khi bị phá hoại." }
    ],
    collocations: [
      { phrase: "shear strength parameters", ipa: "/ʃɪr streŋθ pəˈræmɪtərz/", meaning: "các thông số sức kháng cắt" },
      { phrase: "peak shear strength", ipa: "/piːk ʃɪr streŋθ/", meaning: "sức kháng cắt đỉnh" },
      { phrase: "residual shear strength", ipa: "/rɪˈzɪdʒuəl ʃɪr streŋθ/", meaning: "sức kháng cắt dư (còn lại)" }
    ],
    nuance: "",
    usage: "Là một thông số cơ học cụ thể (đơn vị kPa), luôn gắn với ngữ cảnh chịu cắt, khác với 'strength' chung chung."
  },
  {
    id: "factor-of-safety", term: "factor of safety (FS)", ipa: "/ˈfæktər əv ˈseɪfti/",
    meaning: "hệ số an toàn",
    examples: [
      { en: "A factor of safety greater than 1.5 is generally considered acceptable for permanent slopes.", vi: "Hệ số an toàn lớn hơn 1,5 thường được coi là chấp nhận được đối với mái dốc vĩnh cửu." },
      { en: "The design factor of safety accounts for uncertainties in soil parameters.", vi: "Hệ số an toàn thiết kế tính đến các yếu tố không chắc chắn trong thông số đất." },
      { en: "If the factor of safety falls below 1.0, the slope is theoretically unstable.", vi: "Nếu hệ số an toàn giảm xuống dưới 1,0, về mặt lý thuyết mái dốc sẽ không ổn định." }
    ],
    collocations: [
      { phrase: "design factor of safety", ipa: "/dɪˈzaɪn ˈfæktər əv ˈseɪfti/", meaning: "hệ số an toàn thiết kế" },
      { phrase: "minimum factor of safety", ipa: "/ˈmɪnɪməm ˈfæktər əv ˈseɪfti/", meaning: "hệ số an toàn tối thiểu" },
      { phrase: "factor of safety against sliding", ipa: "/ˈfæktər əv ˈseɪfti əˈɡenst ˈslaɪdɪŋ/", meaning: "hệ số an toàn chống trượt" }
    ],
    nuance: "",
    usage: "Thường viết tắt 'FS' trong báo cáo kỹ thuật; là tỷ số không thứ nguyên, cụ thể hơn 'safety margin' (mang nghĩa chung chung)."
  },
  {
    id: "landslide", term: "landslide", ipa: "/ˈlændslaɪd/",
    meaning: "trượt lở đất",
    examples: [
      { en: "The landslide was triggered by prolonged heavy rainfall.", vi: "Trận trượt lở đất được gây ra bởi mưa lớn kéo dài." },
      { en: "Several homes were destroyed in the landslide.", vi: "Một số ngôi nhà đã bị phá hủy trong trận trượt lở đất." },
      { en: "Landslides are common on steep, saturated slopes.", vi: "Trượt lở đất thường xảy ra trên các mái dốc đứng và bão hòa nước." }
    ],
    collocations: [
      { phrase: "trigger a landslide", ipa: "/ˈtrɪɡər ə ˈlændslaɪd/", meaning: "gây ra một trận trượt lở đất" },
      { phrase: "landslide-prone area", ipa: "/ˈlændslaɪd proʊn ˈeriə/", meaning: "khu vực dễ xảy ra trượt lở đất" },
      { phrase: "landslide risk", ipa: "/ˈlændslaɪd rɪsk/", meaning: "nguy cơ trượt lở đất" }
    ],
    nuance: "Mang sắc thái thời sự/báo chí, gợi hình ảnh một sự kiện đột ngột và thường gây thiệt hại.",
    usage: "So với 'slope failure' (thuật ngữ kỹ thuật trung tính) và 'mass movement' (khái niệm địa chất bao quát gồm cả đá lở, dòng bùn đá...), 'landslide' là từ thông dụng nhất, hay dùng trên báo chí và trong giao tiếp hằng ngày."
  },
  {
    id: "pore-water-pressure", term: "pore water pressure", ipa: "/pɔːr ˈwɔːtər ˈpreʃər/",
    meaning: "áp lực nước lỗ rỗng",
    examples: [
      { en: "An increase in pore water pressure reduces the effective stress within the slope.", vi: "Sự gia tăng áp lực nước lỗ rỗng làm giảm ứng suất hiệu quả bên trong mái dốc." },
      { en: "Pore water pressure was measured using piezometers installed at various depths.", vi: "Áp lực nước lỗ rỗng được đo bằng các đầu đo áp lực (piezometer) lắp đặt ở nhiều độ sâu khác nhau." },
      { en: "Rapid drawdown can generate excess pore water pressure in embankment dams.", vi: "Sự hạ mực nước nhanh có thể sinh ra áp lực nước lỗ rỗng dư thừa trong đập đất." }
    ],
    collocations: [
      { phrase: "excess pore water pressure", ipa: "/ˈekses pɔːr ˈwɔːtər ˈpreʃər/", meaning: "áp lực nước lỗ rỗng dư thừa" },
      { phrase: "pore water pressure dissipation", ipa: "/pɔːr ˈwɔːtər ˈpreʃər ˌdɪsəˈpeɪʃən/", meaning: "sự tiêu tán áp lực nước lỗ rỗng" },
      { phrase: "measure pore water pressure", ipa: "/ˈmeʒər pɔːr ˈwɔːtər ˈpreʃər/", meaning: "đo áp lực nước lỗ rỗng" }
    ],
    nuance: "",
    usage: ""
  },
  {
    id: "cohesion", term: "cohesion", ipa: "/koʊˈhiːʒən/",
    meaning: "lực dính (của đất)",
    examples: [
      { en: "Clay soils typically exhibit higher cohesion than sandy soils.", vi: "Đất sét thường có lực dính cao hơn đất cát." },
      { en: "The cohesion intercept was obtained from the shear strength envelope.", vi: "Giá trị lực dính được xác định từ đường bao sức kháng cắt." },
      { en: "Loss of cohesion upon saturation can lead to slope instability.", vi: "Sự mất lực dính khi đất bão hòa nước có thể dẫn đến mất ổn định mái dốc." }
    ],
    collocations: [
      { phrase: "cohesion intercept", ipa: "/koʊˈhiːʒən ˈɪntərsept/", meaning: "giá trị lực dính (hệ số chặn)" },
      { phrase: "apparent cohesion", ipa: "/əˈpærənt koʊˈhiːʒən/", meaning: "lực dính biểu kiến" },
      { phrase: "loss of cohesion", ipa: "/lɔːs əv koʊˈhiːʒən/", meaning: "sự mất lực dính" }
    ],
    nuance: "Trong địa kỹ thuật chỉ lực dính giữa các hạt đất; ngoài chuyên ngành, từ này còn dùng theo nghĩa bóng, ví dụ 'group cohesion' (sự gắn kết nhóm).",
    usage: ""
  },
  {
    id: "angle-of-internal-friction", term: "angle of internal friction", ipa: "/ˈæŋɡəl əv ɪnˈtɜːrnəl ˈfrɪkʃən/",
    meaning: "góc ma sát trong",
    examples: [
      { en: "The angle of internal friction was determined from direct shear test results.", vi: "Góc ma sát trong được xác định từ kết quả thí nghiệm cắt trực tiếp." },
      { en: "Granular soils generally have a higher angle of internal friction than clays.", vi: "Đất rời thường có góc ma sát trong cao hơn đất sét." },
      { en: "Both cohesion and the angle of internal friction contribute to shear strength.", vi: "Cả lực dính và góc ma sát trong đều đóng góp vào sức kháng cắt." }
    ],
    collocations: [
      { phrase: "friction angle (cách gọi tắt phổ biến)", ipa: "/ˈfrɪkʃən ˈæŋɡəl/", meaning: "góc ma sát (cách gọi tắt)" },
      { phrase: "effective angle of internal friction", ipa: "/ɪˈfektɪv ˈæŋɡəl əv ɪnˈtɜːrnəl ˈfrɪkʃən/", meaning: "góc ma sát trong hiệu quả" }
    ],
    nuance: "",
    usage: "Thường được gọi tắt là 'friction angle' trong văn nói và cả trong báo cáo kỹ thuật."
  },
  {
    id: "slip-surface", term: "slip surface / failure surface", ipa: "/slɪp ˈsɜːrfɪs/ hoặc /ˈfeɪljər ˈsɜːrfɪs/",
    meaning: "mặt trượt",
    examples: [
      { en: "The critical slip surface was located using slope stability software.", vi: "Mặt trượt nguy hiểm nhất được xác định bằng phần mềm phân tích ổn định mái dốc." },
      { en: "A curved slip surface is typical of rotational landslides.", vi: "Mặt trượt dạng cong là đặc trưng của trượt xoay." },
      { en: "The depth of the failure surface influences the volume of material involved.", vi: "Độ sâu của mặt trượt ảnh hưởng đến khối lượng vật liệu bị trượt." }
    ],
    collocations: [
      { phrase: "critical slip surface", ipa: "/ˈkrɪtɪkəl slɪp ˈsɜːrfɪs/", meaning: "mặt trượt nguy hiểm nhất" },
      { phrase: "circular slip surface", ipa: "/ˈsɜːrkjələr slɪp ˈsɜːrfɪs/", meaning: "mặt trượt dạng cung tròn" },
      { phrase: "locate the failure surface", ipa: "/ˈloʊkeɪt ðə ˈfeɪljər ˈsɜːrfɪs/", meaning: "xác định vị trí mặt trượt" }
    ],
    nuance: "",
    usage: "'Slip surface' và 'failure surface' dùng thay thế nhau; 'rupture surface' cũng đồng nghĩa nhưng ít phổ biến hơn."
  },
  {
    id: "bearing-capacity", term: "bearing capacity", ipa: "/ˈberɪŋ kəˈpæsəti/",
    meaning: "sức chịu tải (của nền đất)",
    examples: [
      { en: "The bearing capacity of the foundation soil governs the design of shallow footings.", vi: "Sức chịu tải của nền đất quyết định thiết kế móng nông." },
      { en: "Ultimate bearing capacity was calculated using Terzaghi's equation.", vi: "Sức chịu tải giới hạn được tính bằng phương trình Terzaghi." },
      { en: "Soft clay layers often have low bearing capacity.", vi: "Các lớp sét yếu thường có sức chịu tải thấp." }
    ],
    collocations: [
      { phrase: "ultimate bearing capacity", ipa: "/ˈʌltɪmət ˈberɪŋ kəˈpæsəti/", meaning: "sức chịu tải giới hạn" },
      { phrase: "allowable bearing capacity", ipa: "/əˈlaʊəbəl ˈberɪŋ kəˈpæsəti/", meaning: "sức chịu tải cho phép" },
      { phrase: "bearing capacity failure", ipa: "/ˈberɪŋ kəˈpæsəti ˈfeɪljər/", meaning: "phá hoại do mất sức chịu tải" }
    ],
    nuance: "",
    usage: ""
  },
  {
    id: "settlement", term: "settlement", ipa: "/ˈsetlmənt/",
    meaning: "độ lún",
    examples: [
      { en: "Excessive settlement can cause structural damage to buildings.", vi: "Độ lún quá mức có thể gây hư hỏng kết cấu công trình." },
      { en: "Differential settlement occurred due to variable soil conditions.", vi: "Lún lệch xảy ra do điều kiện đất nền không đồng nhất." },
      { en: "Settlement of the embankment was monitored over a two-year period.", vi: "Độ lún của nền đắp được quan trắc trong suốt hai năm." }
    ],
    collocations: [
      { phrase: "differential settlement", ipa: "/ˌdɪfəˈrenʃəl ˈsetlmənt/", meaning: "lún lệch (lún không đều)" },
      { phrase: "settlement monitoring", ipa: "/ˈsetlmənt ˈmɑːnɪtərɪŋ/", meaning: "quan trắc độ lún" },
      { phrase: "long-term settlement", ipa: "/ˌlɔːŋˈtɜːrm ˈsetlmənt/", meaning: "độ lún dài hạn" }
    ],
    nuance: "",
    usage: "Khác với 'subsidence' (thường chỉ sự lún trên diện rộng do khai thác nước ngầm/khoáng sản), 'settlement' dùng cho lún cục bộ dưới công trình."
  },
  {
    id: "consolidation", term: "consolidation", ipa: "/kənˌsɑːləˈdeɪʃən/",
    meaning: "sự cố kết",
    examples: [
      { en: "Consolidation settlement in soft clay may continue for several years.", vi: "Lún cố kết trong đất sét yếu có thể tiếp diễn trong nhiều năm." },
      { en: "The consolidation test provided data on the compressibility of the soil.", vi: "Thí nghiệm cố kết cung cấp số liệu về tính nén lún của đất." },
      { en: "Preloading is used to accelerate consolidation before construction.", vi: "Gia tải trước được dùng để đẩy nhanh quá trình cố kết trước khi thi công." }
    ],
    collocations: [
      { phrase: "consolidation settlement", ipa: "/kənˌsɑːləˈdeɪʃən ˈsetlmənt/", meaning: "lún cố kết" },
      { phrase: "consolidation test", ipa: "/kənˌsɑːləˈdeɪʃən test/", meaning: "thí nghiệm cố kết" },
      { phrase: "degree of consolidation", ipa: "/dɪˈɡriː əv kənˌsɑːləˈdeɪʃən/", meaning: "độ cố kết" }
    ],
    nuance: "",
    usage: "Chỉ riêng quá trình thoát nước lỗ rỗng làm đất nén chặt dần theo thời gian, khác với [[compaction]] (đầm nén cơ học tức thời)."
  },
  {
    id: "compaction", term: "compaction", ipa: "/kəmˈpækʃən/",
    meaning: "đầm chặt / đầm nén",
    examples: [
      { en: "Proper compaction increases the density and strength of the embankment fill.", vi: "Đầm nén đúng cách làm tăng độ chặt và cường độ của đất đắp." },
      { en: "Field compaction was verified using nuclear density gauges.", vi: "Độ đầm chặt hiện trường được kiểm tra bằng máy đo độ chặt phóng xạ." },
      { en: "Insufficient compaction can lead to excessive settlement later.", vi: "Đầm nén không đủ có thể dẫn đến lún quá mức về sau." }
    ],
    collocations: [
      { phrase: "compaction test", ipa: "/kəmˈpækʃən test/", meaning: "thí nghiệm đầm nén" },
      { phrase: "degree of compaction", ipa: "/dɪˈɡriː əv kəmˈpækʃən/", meaning: "độ chặt đầm nén" },
      { phrase: "field compaction", ipa: "/fiːld kəmˈpækʃən/", meaning: "đầm nén hiện trường" }
    ],
    nuance: "",
    usage: "Là tác động cơ học tức thời (đầm/lu), khác với [[consolidation]] — quá trình nén chặt tự nhiên diễn ra theo thời gian."
  },
  {
    id: "retaining-wall", term: "retaining wall", ipa: "/rɪˈteɪnɪŋ wɔːl/",
    meaning: "tường chắn",
    examples: [
      { en: "A retaining wall was constructed to prevent slope failure near the road.", vi: "Một tường chắn được xây dựng để ngăn ngừa sạt lở mái dốc gần đường." },
      { en: "The retaining wall was designed to withstand active earth pressure.", vi: "Tường chắn được thiết kế để chịu áp lực đất chủ động." },
      { en: "Drainage behind the retaining wall reduces the risk of overturning.", vi: "Hệ thống thoát nước phía sau tường chắn làm giảm nguy cơ lật đổ." }
    ],
    collocations: [
      { phrase: "design a retaining wall", ipa: "/dɪˈzaɪn ə rɪˈteɪnɪŋ wɔːl/", meaning: "thiết kế tường chắn" },
      { phrase: "gravity retaining wall", ipa: "/ˈɡrævəti rɪˈteɪnɪŋ wɔːl/", meaning: "tường chắn trọng lực" },
      { phrase: "reinforced retaining wall", ipa: "/ˌriːɪnˈfɔːrst rɪˈteɪnɪŋ wɔːl/", meaning: "tường chắn có cốt (gia cường)" }
    ],
    nuance: "",
    usage: ""
  },
  {
    id: "soil-mechanics", term: "soil mechanics", ipa: "/sɔɪl məˈkænɪks/",
    meaning: "cơ học đất",
    examples: [
      { en: "Soil mechanics principles are applied to analyze slope stability problems.", vi: "Các nguyên lý cơ học đất được áp dụng để phân tích các bài toán ổn định mái dốc." },
      { en: "Karl Terzaghi is widely regarded as the father of modern soil mechanics.", vi: "Karl Terzaghi được xem là cha đẻ của cơ học đất hiện đại." },
      { en: "Soil mechanics courses cover both theoretical and laboratory aspects.", vi: "Các khóa học cơ học đất bao gồm cả lý thuyết lẫn thí nghiệm." }
    ],
    collocations: [
      { phrase: "principles of soil mechanics", ipa: "/ˈprɪnsəpəlz əv sɔɪl məˈkænɪks/", meaning: "các nguyên lý cơ học đất" },
      { phrase: "applied soil mechanics", ipa: "/əˈplaɪd sɔɪl məˈkænɪks/", meaning: "cơ học đất ứng dụng" }
    ],
    nuance: "",
    usage: "'Soil mechanics' là môn khoa học/lý thuyết; 'geotechnical engineering' là ngành kỹ thuật ứng dụng rộng hơn, bao gồm cả thiết kế và thi công."
  },
  {
    id: "geotechnical-investigation", term: "geotechnical investigation", ipa: "/ˌdʒiːoʊˈteknɪkəl ɪnˌvestəˈɡeɪʃən/",
    meaning: "khảo sát địa kỹ thuật",
    examples: [
      { en: "A geotechnical investigation was carried out prior to the design phase.", vi: "Một cuộc khảo sát địa kỹ thuật đã được thực hiện trước giai đoạn thiết kế." },
      { en: "The geotechnical investigation included boreholes, sampling, and laboratory testing.", vi: "Khảo sát địa kỹ thuật bao gồm khoan, lấy mẫu và thí nghiệm trong phòng." },
      { en: "Results from the geotechnical investigation informed the foundation design.", vi: "Kết quả khảo sát địa kỹ thuật là cơ sở cho thiết kế móng." }
    ],
    collocations: [
      { phrase: "carry out a geotechnical investigation", ipa: "/ˈkæri aʊt ə ˌdʒiːoʊˈteknɪkəl ɪnˌvestəˈɡeɪʃən/", meaning: "thực hiện khảo sát địa kỹ thuật" },
      { phrase: "geotechnical investigation report", ipa: "/ˌdʒiːoʊˈteknɪkəl ɪnˌvestəˈɡeɪʃən rɪˈpɔːrt/", meaning: "báo cáo khảo sát địa kỹ thuật" }
    ],
    nuance: "",
    usage: "Cũng thường gọi là 'site investigation' khi nhấn mạnh công tác khảo sát hiện trường nói chung, không chỉ riêng khía cạnh địa kỹ thuật."
  },
  {
    id: "borehole", term: "borehole", ipa: "/ˈbɔːrhoʊl/",
    meaning: "lỗ khoan",
    examples: [
      { en: "Soil samples were collected from boreholes at 2-meter intervals.", vi: "Mẫu đất được lấy từ các lỗ khoan cách nhau 2 mét." },
      { en: "The borehole log recorded changes in soil type with depth.", vi: "Nhật ký hố khoan ghi lại sự thay đổi loại đất theo độ sâu." },
      { en: "Groundwater level was measured in the borehole after drilling.", vi: "Mực nước ngầm được đo trong lỗ khoan sau khi khoan xong." }
    ],
    collocations: [
      { phrase: "borehole log", ipa: "/ˈbɔːrhoʊl lɔːɡ/", meaning: "nhật ký hố khoan" },
      { phrase: "drill a borehole", ipa: "/drɪl ə ˈbɔːrhoʊl/", meaning: "khoan một lỗ khoan" },
      { phrase: "borehole depth", ipa: "/ˈbɔːrhoʊl depθ/", meaning: "độ sâu lỗ khoan" }
    ],
    nuance: "",
    usage: ""
  },
  {
    id: "groundwater-table", term: "groundwater table", ipa: "/ˈɡraʊndˌwɔːtər ˈteɪbəl/",
    meaning: "mực nước ngầm",
    examples: [
      { en: "The groundwater table rose significantly during the monsoon season.", vi: "Mực nước ngầm dâng lên đáng kể trong mùa mưa." },
      { en: "A high groundwater table reduces the effective stress in the soil.", vi: "Mực nước ngầm cao làm giảm ứng suất hiệu quả trong đất." },
      { en: "Dewatering was required to lower the groundwater table during excavation.", vi: "Cần hạ mực nước ngầm bằng bơm hút nước trong quá trình đào đất." }
    ],
    collocations: [
      { phrase: "rise/fall of the groundwater table", ipa: "/raɪz ɔːr fɔːl əv ðə ˈɡraʊndˌwɔːtər ˈteɪbəl/", meaning: "sự dâng/hạ của mực nước ngầm" },
      { phrase: "lower the groundwater table", ipa: "/ˈloʊər ðə ˈɡraʊndˌwɔːtər ˈteɪbəl/", meaning: "hạ mực nước ngầm" }
    ],
    nuance: "",
    usage: "Còn gọi ngắn gọn là 'water table'; 'groundwater table' nêu rõ hơn đây là nước ngầm, hay dùng trong báo cáo địa kỹ thuật."
  },
  {
    id: "liquefaction", term: "liquefaction", ipa: "/ˌlɪkwəˈfækʃən/",
    meaning: "hóa lỏng (của đất)",
    examples: [
      { en: "Liquefaction of saturated sand occurred during the earthquake.", vi: "Hiện tượng hóa lỏng của cát bão hòa nước xảy ra trong trận động đất." },
      { en: "Liquefaction potential was assessed using SPT blow counts.", vi: "Khả năng hóa lỏng được đánh giá dựa trên số búa của thí nghiệm SPT." },
      { en: "Buildings on liquefiable soil suffered severe damage.", vi: "Các công trình trên nền đất có khả năng hóa lỏng bị hư hại nghiêm trọng." }
    ],
    collocations: [
      { phrase: "liquefaction potential", ipa: "/ˌlɪkwəˈfækʃən pəˈtenʃəl/", meaning: "khả năng hóa lỏng" },
      { phrase: "soil liquefaction", ipa: "/sɔɪl ˌlɪkwəˈfækʃən/", meaning: "hóa lỏng đất" },
      { phrase: "trigger liquefaction", ipa: "/ˈtrɪɡər ˌlɪkwəˈfækʃən/", meaning: "gây ra hóa lỏng" }
    ],
    nuance: "Gợi hình ảnh đất 'biến thành lỏng' đột ngột, thường gắn với động đất — mang tính hình tượng mạnh dù là thuật ngữ kỹ thuật chính xác.",
    usage: ""
  },
  {
    id: "embankment", term: "embankment", ipa: "/ɪmˈbæŋkmənt/",
    meaning: "đê / nền đắp",
    examples: [
      { en: "The embankment was built using compacted granular fill.", vi: "Nền đắp được xây dựng bằng vật liệu hạt rời đã đầm chặt." },
      { en: "Embankment slopes must be designed against both sliding and erosion.", vi: "Mái nền đắp phải được thiết kế để chống cả trượt lẫn xói mòn." },
      { en: "Settlement of the embankment was monitored using settlement plates.", vi: "Độ lún của nền đắp được quan trắc bằng bàn đo lún." }
    ],
    collocations: [
      { phrase: "embankment dam", ipa: "/ɪmˈbæŋkmənt dæm/", meaning: "đập đất (đập nền đắp)" },
      { phrase: "embankment slope", ipa: "/ɪmˈbæŋkmənt sloʊp/", meaning: "mái nền đắp" },
      { phrase: "construct an embankment", ipa: "/kənˈstrʌkt ən ɪmˈbæŋkmənt/", meaning: "thi công nền đắp" }
    ],
    nuance: "",
    usage: "Khác với 'dam' (đập, thường chắn nước), 'embankment' là khối đất/đá đắp lên, có thể dùng cho đường, đê, hoặc thân đập đất."
  },
  {
    id: "excavation", term: "excavation", ipa: "/ˌekskəˈveɪʃən/",
    meaning: "đào đất / hố móng",
    examples: [
      { en: "Temporary shoring was installed to support the sides of the excavation.", vi: "Hệ chống đỡ tạm được lắp đặt để đỡ thành hố đào." },
      { en: "Groundwater seepage into the excavation was controlled by pumping.", vi: "Nước ngầm thấm vào hố đào được kiểm soát bằng cách bơm hút." },
      { en: "The excavation reached a depth of six meters below ground level.", vi: "Hố đào đạt độ sâu sáu mét so với mặt đất." }
    ],
    collocations: [
      { phrase: "deep excavation", ipa: "/diːp ˌekskəˈveɪʃən/", meaning: "hố đào sâu" },
      { phrase: "excavation support", ipa: "/ˌekskəˈveɪʃən səˈpɔːrt/", meaning: "hệ chống đỡ hố đào" },
      { phrase: "open excavation", ipa: "/ˈoʊpən ˌekskəˈveɪʃən/", meaning: "hố đào lộ thiên" }
    ],
    nuance: "",
    usage: ""
  },
  {
    id: "slope-angle", term: "slope angle", ipa: "/sloʊp ˈæŋɡəl/",
    meaning: "góc dốc",
    examples: [
      { en: "Reducing the slope angle can improve the overall stability.", vi: "Giảm góc dốc có thể cải thiện độ ổn định tổng thể." },
      { en: "The natural slope angle of dry sand is close to its angle of repose.", vi: "Góc dốc tự nhiên của cát khô gần bằng góc nghỉ của nó." },
      { en: "Steeper slope angles generally result in a lower factor of safety.", vi: "Góc dốc càng lớn thường dẫn đến hệ số an toàn càng thấp." }
    ],
    collocations: [
      { phrase: "reduce the slope angle", ipa: "/rɪˈduːs ðə sloʊp ˈæŋɡəl/", meaning: "giảm góc dốc" },
      { phrase: "steep slope angle", ipa: "/stiːp sloʊp ˈæŋɡəl/", meaning: "góc dốc lớn (dốc đứng)" }
    ],
    nuance: "",
    usage: "Liên quan chặt với 'angle of repose' (góc nghỉ tự nhiên của vật liệu rời), nhưng 'slope angle' áp dụng cho mái dốc nói chung, kể cả mái nhân tạo."
  },
  {
    id: "rockfall", term: "rockfall", ipa: "/ˈrɑːkfɔːl/",
    meaning: "đá lở / đá rơi",
    examples: [
      { en: "Rockfall protection nets were installed along the highway cut slope.", vi: "Lưới chắn đá lở được lắp đặt dọc theo mái dốc đào của đường cao tốc." },
      { en: "Freeze-thaw cycles can trigger rockfall in mountainous terrain.", vi: "Chu kỳ đóng băng - tan băng có thể gây ra đá lở ở địa hình núi." },
      { en: "The rockfall damaged several vehicles on the road below.", vi: "Trận đá lở đã làm hư hỏng một số phương tiện trên đường bên dưới." }
    ],
    collocations: [
      { phrase: "rockfall protection", ipa: "/ˈrɑːkfɔːl prəˈtekʃən/", meaning: "biện pháp chống đá lở" },
      { phrase: "rockfall hazard", ipa: "/ˈrɑːkfɔːl ˈhæzərd/", meaning: "nguy cơ đá lở" }
    ],
    nuance: "",
    usage: "'Rockfall' chỉ riêng đá rơi rời rạc, khác với 'landslide' (thường chỉ khối đất/đá trượt lớn hơn, có mặt trượt rõ ràng)."
  },
  {
    id: "erosion", term: "erosion", ipa: "/ɪˈroʊʒən/",
    meaning: "xói mòn",
    examples: [
      { en: "Surface erosion can undermine the toe of a slope over time.", vi: "Xói mòn bề mặt có thể làm suy yếu chân mái dốc theo thời gian." },
      { en: "Vegetation helps prevent soil erosion on exposed slopes.", vi: "Thực vật giúp ngăn ngừa xói mòn đất trên các mái dốc trơ trọi." },
      { en: "Erosion control measures were implemented after construction.", vi: "Các biện pháp chống xói mòn được thực hiện sau khi thi công." }
    ],
    collocations: [
      { phrase: "soil erosion", ipa: "/sɔɪl ɪˈroʊʒən/", meaning: "xói mòn đất" },
      { phrase: "erosion control", ipa: "/ɪˈroʊʒən kənˈtroʊl/", meaning: "kiểm soát xói mòn" },
      { phrase: "prevent erosion", ipa: "/prɪˈvent ɪˈroʊʒən/", meaning: "ngăn ngừa xói mòn" }
    ],
    nuance: "",
    usage: ""
  },
  {
    id: "permeability", term: "permeability", ipa: "/ˌpɜːrmiəˈbɪləti/",
    meaning: "độ thấm",
    examples: [
      { en: "Low permeability layers restrict the drainage of pore water.", vi: "Các lớp đất có độ thấm thấp hạn chế sự thoát nước lỗ rỗng." },
      { en: "The permeability of sand is much higher than that of clay.", vi: "Độ thấm của cát cao hơn nhiều so với đất sét." },
      { en: "Permeability was measured using a falling head test.", vi: "Độ thấm được đo bằng thí nghiệm cột nước giảm dần." }
    ],
    collocations: [
      { phrase: "coefficient of permeability", ipa: "/ˌkoʊəˈfɪʃənt əv ˌpɜːrmiəˈbɪləti/", meaning: "hệ số thấm" },
      { phrase: "low/high permeability", ipa: "/loʊ ɔːr haɪ ˌpɜːrmiəˈbɪləti/", meaning: "độ thấm thấp/cao" }
    ],
    nuance: "",
    usage: ""
  },
  {
    id: "void-ratio", term: "void ratio", ipa: "/vɔɪd ˈreɪʃioʊ/",
    meaning: "hệ số rỗng",
    examples: [
      { en: "The void ratio decreases as the soil undergoes consolidation.", vi: "Hệ số rỗng giảm khi đất trải qua quá trình cố kết." },
      { en: "Initial void ratio is an important input for settlement calculations.", vi: "Hệ số rỗng ban đầu là số liệu đầu vào quan trọng cho tính toán lún." },
      { en: "Loose sands have a higher void ratio than dense sands.", vi: "Cát rời có hệ số rỗng cao hơn cát chặt." }
    ],
    collocations: [
      { phrase: "initial void ratio", ipa: "/ɪˈnɪʃəl vɔɪd ˈreɪʃioʊ/", meaning: "hệ số rỗng ban đầu" },
      { phrase: "critical void ratio", ipa: "/ˈkrɪtɪkəl vɔɪd ˈreɪʃioʊ/", meaning: "hệ số rỗng tới hạn" }
    ],
    nuance: "",
    usage: "Liên quan tới 'porosity' (độ rỗng) nhưng void ratio là tỷ số thể tích rỗng trên thể tích hạt rắn, còn porosity là tỷ số thể tích rỗng trên tổng thể tích — hai đại lượng khác nhau dù cùng mô tả độ rỗng."
  },
  {
    id: "plasticity-index", term: "plasticity index", ipa: "/plæˈstɪsəti ˈɪndeks/",
    meaning: "chỉ số dẻo",
    examples: [
      { en: "Soils with a high plasticity index tend to shrink and swell significantly.", vi: "Đất có chỉ số dẻo cao thường co ngót và trương nở đáng kể." },
      { en: "The plasticity index is calculated as the liquid limit minus the plastic limit.", vi: "Chỉ số dẻo được tính bằng giới hạn chảy trừ đi giới hạn dẻo." },
      { en: "A low plasticity index indicates the soil behaves more like silt than clay.", vi: "Chỉ số dẻo thấp cho thấy đất có tính chất giống bùn (silt) hơn là sét." }
    ],
    collocations: [
      { phrase: "high/low plasticity index", ipa: "/haɪ ɔːr loʊ plæˈstɪsəti ˈɪndeks/", meaning: "chỉ số dẻo cao/thấp" }
    ],
    nuance: "",
    usage: "Là một trong các chỉ số suy ra từ [[atterberg-limits]]."
  },
  {
    id: "atterberg-limits", term: "Atterberg limits", ipa: "/ˈætərbɜːrɡ ˈlɪmɪts/",
    meaning: "giới hạn Atterberg",
    examples: [
      { en: "The Atterberg limits are used to classify fine-grained soils.", vi: "Các giới hạn Atterberg được dùng để phân loại đất hạt mịn." },
      { en: "Laboratory tests were conducted to determine the Atterberg limits.", vi: "Các thí nghiệm trong phòng được thực hiện để xác định giới hạn Atterberg." },
      { en: "The Atterberg limits include the liquid limit, plastic limit, and shrinkage limit.", vi: "Giới hạn Atterberg bao gồm giới hạn chảy, giới hạn dẻo và giới hạn co ngót." }
    ],
    collocations: [
      { phrase: "determine the Atterberg limits", ipa: "/dɪˈtɜːrmɪn ðə ˈætərbɜːrɡ ˈlɪmɪts/", meaning: "xác định giới hạn Atterberg" }
    ],
    nuance: "",
    usage: ""
  },
  {
    id: "undrained-shear-strength", term: "undrained shear strength", ipa: "/ʌnˈdreɪnd ʃɪr streŋθ/",
    meaning: "sức kháng cắt không thoát nước",
    examples: [
      { en: "The undrained shear strength was obtained from unconfined compression tests.", vi: "Sức kháng cắt không thoát nước được xác định từ thí nghiệm nén nở hông." },
      { en: "Soft clays are often characterized by low undrained shear strength.", vi: "Đất sét yếu thường có sức kháng cắt không thoát nước thấp." },
      { en: "Undrained shear strength is commonly used for short-term stability analysis.", vi: "Sức kháng cắt không thoát nước thường được dùng để phân tích ổn định ngắn hạn." }
    ],
    collocations: [
      { phrase: "undrained shear strength ratio", ipa: "/ʌnˈdreɪnd ʃɪr streŋθ ˈreɪʃioʊ/", meaning: "tỷ số sức kháng cắt không thoát nước" }
    ],
    nuance: "",
    usage: "Đối lập với 'drained shear strength' (dùng cho phân tích dài hạn, khi áp lực nước lỗ rỗng đã tiêu tán hoàn toàn)."
  },
  {
    id: "effective-stress", term: "effective stress", ipa: "/ɪˈfektɪv stres/",
    meaning: "ứng suất hiệu quả",
    examples: [
      { en: "Effective stress controls the shear strength and deformation behavior of soil.", vi: "Ứng suất hiệu quả chi phối sức kháng cắt và ứng xử biến dạng của đất." },
      { en: "An increase in pore water pressure causes a decrease in effective stress.", vi: "Sự tăng áp lực nước lỗ rỗng làm giảm ứng suất hiệu quả." },
      { en: "The principle of effective stress was first proposed by Karl Terzaghi.", vi: "Nguyên lý ứng suất hiệu quả lần đầu được đề xuất bởi Karl Terzaghi." }
    ],
    collocations: [
      { phrase: "effective stress principle", ipa: "/ɪˈfektɪv stres ˈprɪnsəpəl/", meaning: "nguyên lý ứng suất hiệu quả" },
      { phrase: "increase/decrease in effective stress", ipa: "/ˈɪnkriːs ɔːr ˈdiːkriːs ɪn ɪˈfektɪv stres/", meaning: "sự tăng/giảm ứng suất hiệu quả" }
    ],
    nuance: "",
    usage: "Khác với 'total stress' (tổng ứng suất, bao gồm cả áp lực nước lỗ rỗng); effective stress = total stress − pore water pressure."
  },
  {
    id: "geosynthetic", term: "geosynthetic", ipa: "/ˌdʒiːoʊsɪnˈθetɪk/",
    meaning: "vật liệu địa kỹ thuật tổng hợp",
    examples: [
      { en: "Geosynthetics are often used to reinforce steep slopes.", vi: "Vật liệu địa kỹ thuật tổng hợp thường được dùng để gia cường mái dốc đứng." },
      { en: "A geosynthetic liner was installed to prevent water infiltration.", vi: "Một lớp lót địa kỹ thuật tổng hợp được lắp đặt để ngăn nước thấm." },
      { en: "Geosynthetics include geotextiles, geogrids, and geomembranes.", vi: "Vật liệu địa kỹ thuật tổng hợp bao gồm vải địa kỹ thuật, lưới địa kỹ thuật và màng địa kỹ thuật." }
    ],
    collocations: [
      { phrase: "geosynthetic reinforcement", ipa: "/ˌdʒiːoʊsɪnˈθetɪk ˌriːɪnˈfɔːrsmənt/", meaning: "gia cường bằng vật liệu địa kỹ thuật tổng hợp" },
      { phrase: "geosynthetic liner", ipa: "/ˌdʒiːoʊsɪnˈθetɪk ˈlaɪnər/", meaning: "lớp lót địa kỹ thuật tổng hợp" }
    ],
    nuance: "",
    usage: "Là danh mục chung bao gồm [[geotextile]], geogrid, geomembrane."
  },
  {
    id: "toe-of-slope", term: "toe of slope", ipa: "/toʊ əv sloʊp/",
    meaning: "chân mái dốc",
    examples: [
      { en: "Loading at the toe of slope can trigger a slope failure.", vi: "Chất tải tại chân mái dốc có thể gây ra sạt lở." },
      { en: "Erosion at the toe of slope reduced the overall stability.", vi: "Xói mòn tại chân mái dốc làm giảm độ ổn định tổng thể." },
      { en: "A retaining structure was built near the toe of slope.", vi: "Một kết cấu chắn giữ được xây dựng gần chân mái dốc." }
    ],
    collocations: [
      { phrase: "load at the toe of slope", ipa: "/loʊd æt ðə toʊ əv sloʊp/", meaning: "chất tải tại chân mái dốc" },
      { phrase: "erosion at the toe", ipa: "/ɪˈroʊʒən æt ðə toʊ/", meaning: "xói mòn tại chân mái dốc" }
    ],
    nuance: "",
    usage: "Đối lập trực tiếp với [[crest-of-slope]]."
  },
  {
    id: "crest-of-slope", term: "crest of slope", ipa: "/krest əv sloʊp/",
    meaning: "đỉnh mái dốc",
    examples: [
      { en: "Tension cracks appeared near the crest of the slope before failure.", vi: "Các vết nứt do kéo xuất hiện gần đỉnh mái dốc trước khi sạt lở." },
      { en: "A safety barrier was installed at the crest of the slope.", vi: "Một rào chắn an toàn được lắp đặt tại đỉnh mái dốc." },
      { en: "Construction loads near the crest of the slope should be avoided.", vi: "Nên tránh chất tải thi công gần đỉnh mái dốc." }
    ],
    collocations: [
      { phrase: "tension cracks at the crest", ipa: "/ˈtenʃən kræks æt ðə krest/", meaning: "vết nứt do kéo tại đỉnh mái dốc" }
    ],
    nuance: "",
    usage: "Đối lập trực tiếp với [[toe-of-slope]]."
  },
  {
    id: "rotational-slide", term: "rotational slide", ipa: "/roʊˈteɪʃənəl slaɪd/",
    meaning: "trượt xoay (dạng cung tròn)",
    examples: [
      { en: "A rotational slide typically occurs along a curved slip surface.", vi: "Trượt xoay thường xảy ra theo một mặt trượt dạng cong." },
      { en: "The rotational slide caused the upper slope to tilt backward.", vi: "Trượt xoay làm phần mái dốc phía trên nghiêng ngược lại." },
      { en: "Rotational slides are common in homogeneous clay slopes.", vi: "Trượt xoay thường gặp ở mái dốc đất sét đồng nhất." }
    ],
    collocations: [
      { phrase: "rotational slide mechanism", ipa: "/roʊˈteɪʃənəl slaɪd ˈmekəˌnɪzəm/", meaning: "cơ chế trượt xoay" }
    ],
    nuance: "",
    usage: "Đối lập với [[translational-slide]] — trượt theo mặt cong, khác với trượt tịnh tiến theo mặt phẳng."
  },
  {
    id: "translational-slide", term: "translational slide", ipa: "/trænsˈleɪʃənəl slaɪd/",
    meaning: "trượt tịnh tiến (trượt phẳng)",
    examples: [
      { en: "A translational slide moves along a relatively planar surface.", vi: "Trượt tịnh tiến di chuyển theo một mặt phẳng tương đối." },
      { en: "Translational slides often occur where a weak layer underlies stronger soil.", vi: "Trượt tịnh tiến thường xảy ra ở nơi có lớp đất yếu nằm dưới lớp đất cứng hơn." },
      { en: "The translational slide advanced several meters downslope.", vi: "Khối trượt tịnh tiến di chuyển vài mét xuống phía dưới dốc." }
    ],
    collocations: [
      { phrase: "translational slide plane", ipa: "/trænsˈleɪʃənəl slaɪd pleɪn/", meaning: "mặt trượt tịnh tiến" }
    ],
    nuance: "",
    usage: "Xem so sánh với [[rotational-slide]]."
  },
  {
    id: "debris-flow", term: "debris flow", ipa: "/dəˈbriː floʊ/",
    meaning: "dòng lũ bùn đá",
    examples: [
      { en: "The debris flow swept through the valley after intense rainfall.", vi: "Dòng lũ bùn đá quét qua thung lũng sau trận mưa lớn." },
      { en: "Debris flows can travel at high speed, posing a serious hazard.", vi: "Dòng lũ bùn đá có thể di chuyển với tốc độ cao, gây nguy hiểm nghiêm trọng." },
      { en: "Check dams were built to slow down potential debris flows.", vi: "Các đập chắn nhỏ được xây dựng để làm chậm dòng lũ bùn đá có thể xảy ra." }
    ],
    collocations: [
      { phrase: "debris flow hazard", ipa: "/dəˈbriː floʊ ˈhæzərd/", meaning: "nguy cơ dòng lũ bùn đá" },
      { phrase: "trigger a debris flow", ipa: "/ˈtrɪɡər ə dəˈbriː floʊ/", meaning: "gây ra dòng lũ bùn đá" }
    ],
    nuance: "Gợi cảm giác nguy hiểm, tốc độ cao — thường dùng khi mô tả thiên tai trên báo chí lẫn báo cáo kỹ thuật.",
    usage: "Khác với 'landslide' (khối trượt tương đối rắn), 'debris flow' là hỗn hợp đất đá và nước di chuyển như chất lỏng nhớt."
  },
  {
    id: "talus", term: "talus", ipa: "/ˈteɪləs/",
    meaning: "sườn tích / đá vụn chân núi",
    examples: [
      { en: "Talus deposits accumulated at the base of the rock slope.", vi: "Đá vụn (sườn tích) tích tụ tại chân mái dốc đá." },
      { en: "The talus slope was composed of loose angular rock fragments.", vi: "Mái sườn tích được cấu tạo từ các mảnh đá góc cạnh rời rạc." },
      { en: "Vegetation was sparse on the unstable talus slope.", vi: "Thực vật thưa thớt trên mái sườn tích không ổn định." }
    ],
    collocations: [
      { phrase: "talus slope", ipa: "/ˈteɪləs sloʊp/", meaning: "mái sườn tích" },
      { phrase: "talus deposit", ipa: "/ˈteɪləs dɪˈpɑːzɪt/", meaning: "trầm tích sườn tích (đá vụn)" }
    ],
    nuance: "",
    usage: "Đồng nghĩa gần với 'scree', nhưng 'scree' phổ biến hơn trong tiếng Anh Anh (British English)."
  },
  {
    id: "in-situ-testing", term: "in-situ testing", ipa: "/ɪn ˈsaɪtuː ˈtestɪŋ/",
    meaning: "thí nghiệm hiện trường",
    examples: [
      { en: "In-situ testing provides valuable data without disturbing the soil structure.", vi: "Thí nghiệm hiện trường cung cấp số liệu quý giá mà không làm xáo trộn kết cấu đất." },
      { en: "Common in-situ tests include the SPT, CPT, and vane shear test.", vi: "Các thí nghiệm hiện trường phổ biến gồm SPT, CPT và thí nghiệm cắt cánh." },
      { en: "In-situ testing is often preferred over laboratory testing for soft soils.", vi: "Thí nghiệm hiện trường thường được ưu tiên hơn thí nghiệm trong phòng đối với đất yếu." }
    ],
    collocations: [
      { phrase: "in-situ test methods", ipa: "/ɪn ˈsaɪtuː test ˈmeθədz/", meaning: "các phương pháp thí nghiệm hiện trường" }
    ],
    nuance: "",
    usage: "Đối lập với 'laboratory testing' (thí nghiệm trong phòng); 'in situ' là cụm gốc Latin nghĩa 'tại chỗ'."
  },
  {
    id: "standard-penetration-test", term: "standard penetration test (SPT)", ipa: "/ˈstændərd ˌpenəˈtreɪʃən test/",
    meaning: "thí nghiệm xuyên tiêu chuẩn",
    examples: [
      { en: "The standard penetration test is widely used to estimate soil density.", vi: "Thí nghiệm xuyên tiêu chuẩn được sử dụng rộng rãi để ước tính độ chặt của đất." },
      { en: "SPT blow counts increased with depth in the sand layer.", vi: "Số búa SPT tăng dần theo độ sâu trong lớp cát." },
      { en: "The standard penetration test was performed at 1.5-meter intervals.", vi: "Thí nghiệm xuyên tiêu chuẩn được thực hiện cách nhau 1,5 mét." }
    ],
    collocations: [
      { phrase: "SPT blow count", ipa: "/ˌes piː ˈtiː bloʊ kaʊnt/", meaning: "số búa SPT" },
      { phrase: "SPT N-value", ipa: "/ˌes piː ˈtiː ˈɛn ˌvæljuː/", meaning: "chỉ số N của SPT" }
    ],
    nuance: "",
    usage: ""
  },
  {
    id: "triaxial-test", term: "triaxial test", ipa: "/traɪˈæksiəl test/",
    meaning: "thí nghiệm nén ba trục",
    examples: [
      { en: "A triaxial test was performed to measure the shear strength parameters.", vi: "Thí nghiệm nén ba trục được thực hiện để đo các thông số sức kháng cắt." },
      { en: "Triaxial tests can be conducted under drained or undrained conditions.", vi: "Thí nghiệm ba trục có thể được thực hiện trong điều kiện thoát nước hoặc không thoát nước." },
      { en: "The triaxial test apparatus applies confining pressure to the soil sample.", vi: "Thiết bị thí nghiệm ba trục tác dụng áp lực buồng lên mẫu đất." }
    ],
    collocations: [
      { phrase: "triaxial compression test", ipa: "/traɪˈæksiəl kəmˈpreʃən test/", meaning: "thí nghiệm nén ba trục" },
      { phrase: "consolidated undrained triaxial test", ipa: "/kənˈsɑːlədeɪtɪd ʌnˈdreɪnd traɪˈæksiəl test/", meaning: "thí nghiệm ba trục cố kết không thoát nước" }
    ],
    nuance: "",
    usage: "So với 'direct shear test' (đơn giản hơn, chỉ tạo cắt theo một mặt phẳng cố định), 'triaxial test' kiểm soát ứng suất theo ba phương, phản ánh điều kiện thực tế tốt hơn."
  },
  {
    id: "geotextile", term: "geotextile", ipa: "/ˌdʒiːoʊˈtekstaɪl/",
    meaning: "vải địa kỹ thuật",
    examples: [
      { en: "A geotextile layer was placed to improve drainage and filtration.", vi: "Một lớp vải địa kỹ thuật được trải để cải thiện thoát nước và lọc." },
      { en: "Geotextiles are commonly used to separate soil layers in road construction.", vi: "Vải địa kỹ thuật thường được dùng để phân cách các lớp đất trong thi công đường." },
      { en: "The geotextile prevented fine particles from clogging the drainage system.", vi: "Vải địa kỹ thuật ngăn các hạt mịn làm tắc hệ thống thoát nước." }
    ],
    collocations: [
      { phrase: "woven/nonwoven geotextile", ipa: "/ˈwoʊvən ɔːr ˌnɑːnˈwoʊvən ˌdʒiːoʊˈtekstaɪl/", meaning: "vải địa kỹ thuật dệt/không dệt" },
      { phrase: "geotextile filter", ipa: "/ˌdʒiːoʊˈtekstaɪl ˈfɪltər/", meaning: "vải địa kỹ thuật lọc" }
    ],
    nuance: "",
    usage: "Là một loại [[geosynthetic]] cụ thể, dạng vải (dệt hoặc không dệt)."
  }
];
