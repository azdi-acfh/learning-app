import type { ToeflSpeakingPrompt } from "@/types/toefl";

export const TOEFL_SPEAKING_PROMPTS: ToeflSpeakingPrompt[] = [
  {
    id: "toefl-speaking-group-vs-solo",
    title: "Studying in Groups vs. Studying Independently",
    category: "Education & Study Habits",
    level: "B2",
    promptQuestion:
      "Some students prefer to prepare for important university exams by studying alone, while others prefer studying in a small group. Which approach do you think is more effective, and why? Include specific reasons and details in your response.",
    prepSeconds: 15,
    speakSeconds: 45,
    keyIdeasHint: [
      "Pilih satu sisi dengan jelas di kalimat pertama",
      "Berikan 2 alasan kuat (mis. fokus & kontrol kecepatan vs. saling menguji)",
      "Sertakan 1 contoh pengalaman belajar singkat",
    ],
    modelResponse:
      "In my opinion, studying independently is much more effective when preparing for major university exams. First, studying alone allows me to control my own pace and focus strictly on weak chapters rather than waiting for classmates to review material I already know. For instance, before my statistics final last semester, I spent extra hours practicing regression problems without getting distracted by side conversations. Second, working solo creates a quiet testing environment where I can test my genuine recall without relying on hints from friends. For these reasons, independent study leads to stronger exam confidence.",
    modelTranslation:
      "Menurut pendapat saya, belajar mandiri jauh lebih efektif saat mempersiapkan ujian besar di universitas. Pertama, belajar sendiri memungkinkan saya mengatur ritme sendiri dan fokus hanya pada bab yang lemah, alih-alih menunggu teman mengulas materi yang sudah saya kuasai. Misalnya, sebelum ujian akhir statistika semester lalu, saya menghabiskan waktu ekstra melatih soal regresi tanpa terganggu obrolan sampingan. Kedua, belajar sendiri menciptakan suasana tenang untuk menguji ingatan murni tanpa bergantung pada petunjuk teman. Oleh karena itu, belajar mandiri menghasilkan kesiapan ujian yang lebih kuat.",
  },
  {
    id: "toefl-speaking-remote-internships",
    title: "Remote Internships vs. On-Site Office Experience",
    category: "Career & Workplace",
    level: "B2",
    promptQuestion:
      "Many companies now offer university students remote internships instead of traditional in-person office internships. Do you agree or disagree that remote internships provide an equally valuable learning experience? Explain your position.",
    prepSeconds: 15,
    speakSeconds: 45,
    keyIdeasHint: [
      "Nyatakan setuju atau tidak setuju secara tegas",
      "Bandingkan fleksibilitas vs. mentoring langsung & jaringan kerja",
      "Gunakan penanda urutan seperti First, Moreover, As a result",
    ],
    modelResponse:
      "I disagree that remote internships provide the same learning value as in-person office placements, especially for students early in their careers. To begin with, working on-site gives interns immediate access to informal mentoring, because you can observe how experienced staff handle client calls or unexpected problems in real time. When I shadowed a team in person last year, quick five-minute chats beside a supervisor's desk taught me more than any video meeting. Moreover, physical presence builds stronger professional relationships that lead to future job referrals. Therefore, traditional office internships remain much more beneficial.",
    modelTranslation:
      "Saya tidak setuju bahwa magang jarak jauh memberi nilai belajar yang sama dengan magang langsung di kantor, terutama bagi mahasiswa di awal karier. Pertama, bekerja di lokasi memberi pemagang akses langsung pada bimbingan informal karena bisa mengamati cara staf berpengalaman menangani klien atau masalah mendadak secara langsung. Saat saya mendampingi tim di kantor tahun lalu, obrolan lima menit di dekat meja supervisor mengajarkan jauh lebih banyak daripada rapat video. Selain itu, kehadiran fisik membangun relasi profesional lebih kuat untuk peluang kerja nanti. Jadi, magang tatap muka tetap jauh lebih bermanfaat.",
  },
  {
    id: "toefl-speaking-ai-study-tools",
    title: "Restricting Automated Writing Tools in University Courses",
    category: "Technology & Academic Integrity",
    level: "C1",
    promptQuestion:
      "Some professors believe universities should completely ban automated writing assistants from undergraduate coursework, whereas others argue students should learn to use them transparently as editing aids. Which viewpoint do you support, and why?",
    prepSeconds: 15,
    speakSeconds: 45,
    keyIdeasHint: [
      "Beri posisi bernuansa namun jelas (larang total vs. ajarkan penggunaan etis)",
      "Hubungkan dengan realita dunia kerja dan keterampilan berpikir kritis",
      "Beri contoh konkret cara penggunaan yang bertanggung jawab",
    ],
    modelResponse:
      "I strongly support teaching undergraduates to use automated writing assistants transparently rather than enforcing a blanket ban. First, prohibition rarely works in practice and ignores the fact that modern workplaces expect graduates to verify and refine automated drafts critically. Instead, universities should require students to submit both their initial outlines and a brief note explaining which grammar suggestions they accepted or rejected. For example, in a seminar course, checking clarity with a digital editor frees students to focus on stronger evidence while keeping original arguments intact. Thus, guided transparency builds both writing ethics and practical digital literacy.",
    modelTranslation:
      "Saya sangat mendukung agar mahasiswa diajarkan memakai asisten penulisan otomatis secara transparan alih-alih melarangnya secara menyeluruh. Pertama, larangan total jarang efektif di lapangan dan mengabaikan kenyataan bahwa dunia kerja modern mengharapkan lulusan mampu memeriksa serta menyaring draf otomatis secara kritis. Sebaliknya, universitas bisa mewajibkan mahasiswa mengumpulkan kerangka awal beserta catatan singkat tentang saran tata bahasa yang mereka terima atau tolak. Misalnya di kelas seminar, mengecek kejelasan kalimat lewat editor digital membantu mahasiswa berfokus pada kekuatan bukti tanpa menghilangkan argumen asli. Dengan demikian, transparansi terpandu membangun etika sekaligus literasi digital.",
  },
  {
    id: "toefl-speaking-public-transit-funding",
    title: "Prioritizing Public Transit Over Highway Expansion",
    category: "Public Policy & Urban Planning",
    level: "C1",
    promptQuestion:
      "When municipal budgets are tight, some cities prioritize expanding highways to ease traffic congestion, while others invest primarily in bus and rail networks. Which investment strategy do you think brings greater long-term benefits to residents?",
    prepSeconds: 15,
    speakSeconds: 45,
    keyIdeasHint: [
      "Tegaskan pilihan antara transit publik vs. pelebaran jalan raya",
      "Jelaskan dampak jangka panjang (induced demand, efisiensi ruang, akses warga)",
      "Sertakan contoh kota atau situasi komuter sehari-hari",
    ],
    modelResponse:
      "I believe investing in public bus and rail networks delivers far greater long-term value than widening urban highways. Primarily, adding extra highway lanes often triggers induced demand, meaning more people decide to drive until congestion returns within just a few years. By contrast, a reliable light-rail line or dedicated bus lane moves thousands of commuters simultaneously while consuming a fraction of the street space. Furthermore, frequent transit improves economic mobility for students and elderly residents who cannot afford private vehicles. Ultimately, public transit addresses congestion sustainably rather than offering a temporary fix.",
    modelTranslation:
      "Saya percaya berinvestasi pada jaringan bus dan kereta publik memberikan manfaat jangka panjang jauh lebih besar daripada melebarkan jalan tol perkotaan. Utamanya, menambah lajur jalan raya sering memicu permintaan terinduksi, artinya makin banyak orang memilih menyetir hingga kemacetan kembali terjadi dalam beberapa tahun saja. Sebaliknya, jalur kereta ringan atau jalur bus khusus yang andal mengangkut ribuan komuter sekaligus dengan ruang jalan jauh lebih kecil. Selain itu, transportasi publik meningkatkan mobilitas ekonomi bagi mahasiswa dan lansia yang tidak mampu memiliki mobil pribadi. Pada akhirnya, transportasi publik mengatasi macet secara berkelanjutan, bukan solusi sementara.",
  },
];
