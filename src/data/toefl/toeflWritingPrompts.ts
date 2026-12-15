import type { ToeflWritingPrompt } from "@/types/toefl";

export const TOEFL_WRITING_PROMPTS: ToeflWritingPrompt[] = [
  {
    id: "toefl-writing-four-day-workweek",
    title: "Productivity and the Four-Day Workweek",
    courseName: "Organizational Behavior · Academic Discussion",
    level: "B2",
    timeLimitSeconds: 600,
    minWords: 100,
    professorQuestion:
      "In this week's seminar, we are examining alternative work schedules. Some companies have recently shifted from the traditional five-day, 40-hour schedule to a four-day workweek without reducing employee salaries. Do you think adopting a four-day workweek would improve overall productivity for most organizations, or would it create serious operational drawbacks? Explain your perspective.",
    studentPosts: [
      {
        studentName: "Daniel",
        stanceLabel: "Mendukung 4 Hari Kerja",
        message:
          "I think most office-based companies would actually gain productivity. When employees know they have a three-day weekend ahead, they cut out unnecessary status meetings and focus harder during the four workdays. Burnout also drops sharply, which lowers costly staff turnover.",
      },
      {
        studentName: "Nadia",
        stanceLabel: "Khawatir Hambatan Operasional",
        message:
          "While that sounds great for software firms, I worry about customer-facing businesses like clinics, banks, and logistics hubs. If staff work fewer days without hiring extra shifts, clients wait longer for help, or employees end up exhausted trying to cram ten hours into every single shift.",
      },
    ],
    modelResponse:
      "While Nadia raises a valid operational concern regarding service-oriented industries, I agree with Daniel that a four-day workweek can boost overall productivity when implemented thoughtfully. First, as Daniel noted, shorter weekly schedules incentivize teams to eliminate redundant meetings and prioritize high-impact tasks rather than stretching work to fill five days. More importantly, organizations in retail or healthcare do not need to shut down on Fridays; instead, they can stagger four-day shifts across staff so full weekly coverage remains intact while each employee still receives three rest days. For example, a regional hospital administrative team can split into Monday-Thursday and Tuesday-Friday rotations, preserving client access while lowering burnout and absenteeism. Therefore, with smart shift scheduling, a compressed workweek strengthens both employee well-being and long-term output.",
    modelTranslation:
      "Meskipun Nadia menyampaikan kekhawatiran operasional yang valid terkait sektor layanan, saya sependapat dengan Daniel bahwa pekan kerja empat hari dapat meningkatkan produktivitas keseluruhan bila diterapkan secara cermat. Pertama, seperti dicatat Daniel, jadwal mingguan yang lebih singkat mendorong tim memangkas rapat yang berulang dan memprioritaskan tugas berdampak tinggi alih-alih mengulur pekerjaan selama lima hari. Lebih penting lagi, organisasi di bidang ritel atau kesehatan tidak harus tutup pada hari Jumat; mereka bisa menerapkan jadwal bergilir empat hari sehingga cakupan layanan tetap penuh sementara tiap pegawai mendapat tiga hari istirahat. Misalnya, tim administrasi rumah sakit dapat dibagi ke rotasi Senin-Kamis dan Selasa-Jumat guna menjaga layanan pasien sekaligus menekan kelelahan dan angka absen. Oleh karena itu, dengan pengaturan giliran yang cerdas, pekan kerja ringkas memperkuat kesejahteraan staf sekaligus kinerja jangka panjang.",
  },
  {
    id: "toefl-writing-recorded-lectures",
    title: "Mandatory Attendance vs. Recorded University Lectures",
    courseName: "Higher Education Policy · Academic Discussion",
    level: "B2",
    timeLimitSeconds: 600,
    minWords: 100,
    professorQuestion:
      "Many universities now record every large lecture and post the video online immediately after class. Some faculty argue that making recorded lectures freely available lowers classroom engagement, so attendance should remain mandatory. Others believe students should be free to rely on recordings without attendance penalties. Where do you stand on this issue?",
    studentPosts: [
      {
        studentName: "Kevin",
        stanceLabel: "Tetap Wajib Hadir",
        message:
          "Recording classes makes it far too easy to procrastinate. If attendance isn't required, half the hall stays empty, and professors lose the live questions and spontaneous debates that make university courses feel alive.",
      },
      {
        studentName: "Sinta",
        stanceLabel: "Bebaskan Lewat Rekaman",
        message:
          "Many students commute long distances, fall sick, or work part-time jobs to afford tuition. Letting them watch recorded lectures—especially with pause and replay—actually helps non-native speakers and busy students master dense material more thoroughly.",
      },
    ],
    modelResponse:
      "Although Kevin is right that half-empty lecture halls can dampen spontaneous debate, I strongly support Sinta's view that universities should allow students to rely on recorded lectures without strict attendance penalties. Requiring physical presence in massive two-hundred-seat classes rarely guarantees active participation; students can still sit in the back row distracted on their laptops. In contrast, recorded lectures offer crucial flexibility for commuters, working students, and learners who benefit from pausing complex explanations to check unfamiliar terminology. To keep classroom engagement strong without punishing absences, instructors can shift large passive lectures online and reserve smaller weekly discussion sections for graded interactive dialogue. In this way, universities preserve academic accessibility while still rewarding genuine in-person collaboration.",
    modelTranslation:
      "Meskipun Kevin benar bahwa ruang kuliah yang setengah kosong dapat melemahkan diskusi spontan, saya mendukung pandangan Sinta bahwa universitas sebaiknya memperbolehkan mahasiswa memakai rekaman kuliah tanpa denda kehadiran yang kaku. Mewajibkan kehadiran fisik di kelas besar berisi dua ratus mahasiswa jarang menjamin partisipasi aktif; mahasiswa tetap bisa duduk di baris belakang sambil terdistraksi laptopnya. Sebaliknya, rekaman kuliah memberi fleksibilitas penting bagi komuter, mahasiswa yang bekerja paruh waktu, dan pembelajar yang perlu menjeda penjelasan padat untuk mengecek istilah baru. Untuk menjaga keterlibatan kelas tanpa menghukum ketidakhadiran, dosen dapat memindahkan ceramah pasif secara daring dan memfokuskan sesi diskusi mingguan yang lebih kecil untuk dialog interaktif bernilai. Dengan cara ini, aksesibilitas pendidikan tetap terjaga sambil tetap menghargai kolaborasi tatap muka.",
  },
  {
    id: "toefl-writing-urban-car-free-zones",
    title: "Car-Free Downtown Zones in Historic Cities",
    courseName: "Urban Geography · Academic Discussion",
    level: "C1",
    timeLimitSeconds: 600,
    minWords: 100,
    professorQuestion:
      "Several European and Asian cities have permanently banned private cars from historic downtown districts, turning narrow avenues into pedestrian and cycling plazas. Should more mid-sized cities adopt strict car-free downtown zones, or could such bans unintentionally harm local businesses and residents?",
    studentPosts: [
      {
        studentName: "Elena",
        stanceLabel: "Dukung Zona Bebas Mobil",
        message:
          "Pedestrian-only streets revitalize downtown areas almost immediately. Once noise and exhaust disappear, cafés expand outdoor seating and people linger much longer, which consistently raises foot traffic for neighborhood shops.",
      },
      {
        studentName: "Farhan",
        stanceLabel: "Risiko Akses & Logistik",
        message:
          "In cities without dense subway networks, banning cars can isolate elderly shoppers, families with young children, and small shopkeepers who rely on frequent van deliveries. Without reliable public transit first, pedestrian bans might simply push shoppers out toward suburban malls.",
      },
    ],
    modelResponse:
      "While I appreciate Elena's point that pedestrian plazas enhance street life and lower emissions, I share Farhan's caution that strict car-free zones succeed only when paired with robust transit and delivery exemptions. If a mid-sized city shuts down central streets before building frequent shuttle loops or park-and-ride hubs at the perimeter, shoppers with limited mobility may indeed abandon historic shops in favor of suburban strip malls with ample parking. However, rather than rejecting pedestrianization altogether, planners can implement phased restrictions: permitting commercial delivery vans before nine in the morning and running accessible electric micro-buses along main corridors. By combining calmer pedestrian streets with reliable access infrastructure, mid-sized cities protect small merchants while reclaiming cleaner, safer public spaces.",
    modelTranslation:
      "Meskipun saya mengapresiasi poin Elena bahwa alun-alun pejalan kaki menghidupkan jalanan dan menekan emisi, saya sejalan dengan kehati-hatian Farhan bahwa zona bebas mobil yang ketat hanya berhasil bila dipasangkan dengan transportasi publik yang kuat serta pengecualian logistik. Bila kota menengah menutup jalan pusat sebelum membangun rute shuttle yang sering atau kantong parkir tepi kota, pembeli dengan keterbatasan mobilitas memang berisiko meninggalkan toko bersejarah menuju mal pinggiran. Namun alih-alih menolak zona pedestrian sepenuhnya, perencana kota dapat menerapkan pembatasan bertahap: mengizinkan mobil pengiriman barang sebelum pukul sembilan pagi dan mengoperasikan mikrobus listrik ramah akses di koridor utama. Dengan memadukan jalan tenang bagi pejalan kaki dan akses yang andal, pedagang kecil tetap terlindungi sekaligus ruang publik menjadi lebih bersih.",
  },
  {
    id: "toefl-writing-citizen-science-data",
    title: "Reliability of Volunteer Data in Environmental Research",
    courseName: "Environmental Methods · Academic Discussion",
    level: "C1",
    timeLimitSeconds: 600,
    minWords: 100,
    professorQuestion:
      "In ecology, researchers increasingly incorporate citizen-science observations—such as bird counts, water turbidity photos, and flowering dates logged by trained volunteers—into peer-reviewed datasets. Does relying on non-professional volunteers weaken scientific rigor, or does citizen science provide advantages that traditional lab teams cannot match?",
    studentPosts: [
      {
        studentName: "Toby",
        stanceLabel: "Manfaat Skala Data Luas",
        message:
          "A handful of university researchers simply cannot monitor thousands of wetlands every week. Volunteer networks collect continental-scale data across seasons, revealing migration shifts that small professional teams would completely miss.",
      },
      {
        studentName: "Raisa",
        stanceLabel: "Risiko Bias & Kesalahan",
        message:
          "Even well-meaning volunteers misidentify rare species or submit observations mostly near accessible parks and weekends. If datasets carry uneven sampling bias, flawed conclusions could misguide real conservation budgets.",
      },
    ],
    modelResponse:
      "Although Raisa highlights a genuine methodological risk regarding species misidentification and uneven weekend sampling, I agree with Toby that citizen science offers indispensable geographic scale when governed by rigorous validation protocols. Traditional research grants rarely cover the labor required to track ecological shifts simultaneously across thousands of watersheds, making volunteer observers irreplaceable for detecting early climate trends. Fortunately, scientists do not need to accept raw submissions uncritically: modern platforms filter anomalies automatically using GPS timestamps, require photographic verification for unusual sightings, and apply statistical weighting to correct for over-sampled urban parks. Through standardized training guides and layered quality checks, citizen science complements professional fieldwork rather than compromising scientific standards.",
    modelTranslation:
      "Meskipun Raisa menyoroti risiko metodologis yang nyata terkait kesalahan identifikasi spesies dan bias pengambilan sampel di akhir pekan, saya sependapat dengan Toby bahwa sains warga memberi skala geografis yang tak tergantikan apabila dikelola dengan protokol validasi ketat. Hibah riset konvensional jarang mencukupi biaya tenaga kerja untuk memantau perubahan ekologi secara serentak di ribuan daerah aliran sungai, sehingga pengamat sukarelawan menjadi kunci mendeteksi tren iklim lebih dini. Untungnya, ilmuwan tidak harus menerima data mentah begitu saja: platform modern menyaring anomali secara otomatis lewat stempel waktu GPS, mewajibkan bukti foto untuk temuan langka, dan menerapkan pembobotan statistik untuk mengoreksi kepadatan sampel taman kota. Dengan panduan pelatihan terstandar dan pemeriksaan kualitas berlapis, sains warga melengkapi kerja lapangan profesional tanpa mengorbankan standar ilmiah.",
  },
];
