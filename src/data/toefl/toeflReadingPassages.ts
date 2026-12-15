import type { ToeflReadingPassage } from "@/types/toefl";

export const TOEFL_READING_PASSAGES: ToeflReadingPassage[] = [
  {
    id: "toefl-reading-urban-heat",
    title: "Urban Heat Islands and Reflective Architecture",
    academicField: "Environmental Science",
    level: "B2",
    recommendedMinutes: 8,
    paragraphs: [
      "Large metropolitan centers frequently record daytime and nighttime temperatures several degrees higher than surrounding rural landscapes, a phenomenon known as the urban heat island (UHI) effect. Conventional asphalt roads and dark bitumen rooftops absorb up to ninety percent of incoming solar radiation and release that stored thermal energy slowly after sunset. Consequently, densely built districts remain uncomfortably warm long after neighboring fields have cooled, forcing households and offices to rely heavily on mechanical air conditioning.",
      "To mitigate this thermal imbalance, urban planners have turned to high-albedo surface coatings commonly referred to as cool roofs and cool pavements. Unlike dark materials, light-colored elastomeric membranes and mineral-tinted concrete reflect a substantial portion of visible and near-infrared light back into the atmosphere. Field measurements in Mediterranean and North American cities indicate that converting a flat commercial roof from black tar to a white reflective surface can lower peak indoor ceiling temperatures by as much as four degrees Celsius.",
      "Nevertheless, reflective materials are not universally advantageous across every climate or street geometry. In high-latitude cities with long, severe winters, highly reflective roofs reduce beneficial passive solar warming during cold months, slightly raising annual heating fuel consumption. Furthermore, when cool pavements are laid along narrow streets flanked by glass-facade skyscrapers, reflected radiation can bounce onto nearby windows and pedestrians, temporarily increasing street-level thermal discomfort rather than dispersing heat skyward.",
      "Effective urban cooling therefore depends on pairing reflective surfaces with biological infrastructure such as street trees and vegetated roofs. Plants absorb sunlight for photosynthesis while cooling surrounding air through evapotranspiration, creating localized shade that shields both pavements and building walls. When planners combine high-albedo rooftops on wide, unobstructed structures with dense canopy cover along pedestrian corridors, cities achieve durable temperature reductions without unintended thermal glare.",
    ],
    questions: [
      {
        id: "uhi-q1",
        type: "main_idea",
        prompt: "What is the primary purpose of the passage?",
        options: [
          "To compare electricity prices in rural towns and large metropolitan areas",
          "To explain how reflective urban surfaces work alongside vegetation to reduce urban heat",
          "To argue that glass skyscrapers should be banned in Mediterranean cities",
          "To trace the historical invention of asphalt and bitumen roofing materials",
        ],
        correctIndex: 1,
        explanation:
          "Paragraf 1 menjelaskan masalah urban heat island, paragraf 2–3 membahas cara kerja dan keterbatasan material reflektif, dan paragraf 4 menegaskan kombinasi permukaan reflektif dengan vegetasi sebagai solusi efektif.",
      },
      {
        id: "uhi-q2",
        type: "detail",
        paragraphRef: 1,
        prompt:
          "According to paragraph 1, why do densely built districts stay warm after sunset?",
        options: [
          "Surrounding rural fields trap warm winds inside city centers.",
          "Air conditioners emit continuous heat into underground tunnels.",
          "Dark asphalt and rooftops absorb solar energy and release it slowly.",
          "Tall buildings block rainfall from reaching metropolitan streets.",
        ],
        correctIndex: 2,
        explanation:
          "Di Paragraf 1 tertulis bahwa aspal dan atap bitumen gelap menyerap hingga 90% radiasi matahari dan melepaskan energi panas tersebut secara perlahan setelah matahari terbenam.",
      },
      {
        id: "uhi-q3",
        type: "vocab_in_context",
        paragraphRef: 2,
        prompt:
          'The word "substantial" in paragraph 2 is closest in meaning to:',
        options: ["significant", "fragile", "invisible", "temporary"],
        correctIndex: 0,
        explanation:
          '"Substantial portion" berarti bagian yang besar atau signifikan. Pilihan "significant" paling tepat menggantikan maknanya dalam konteks pemantulan cahaya.',
      },
      {
        id: "uhi-q4",
        type: "reference",
        paragraphRef: 1,
        prompt:
          'The phrase "that stored thermal energy" in paragraph 1 refers to:',
        options: [
          "mechanical air conditioning",
          "surrounding rural landscapes",
          "incoming solar radiation absorbed by dark surfaces",
          "nighttime humidity in metropolitan centers",
        ],
        correctIndex: 2,
        explanation:
          'Frasa "that stored thermal energy" merujuk langsung pada energi panas dari "incoming solar radiation" yang baru saja disebutkan telah diserap oleh jalan aspal dan atap gelap.',
      },
      {
        id: "uhi-q5",
        type: "negative_factual",
        paragraphRef: 3,
        prompt:
          "According to paragraph 3, all of the following are mentioned as drawbacks of reflective materials EXCEPT:",
        options: [
          "higher winter heating demand in cold high-latitude cities",
          "bounced radiation hitting glass facades in narrow streets",
          "short-term thermal discomfort for pedestrians near reflective pavements",
          "rapid chemical peeling of elastomeric coatings after light rain",
        ],
        correctIndex: 3,
        explanation:
          "Untuk soal EXCEPT, cari hal yang tidak ada di teks. Paragraf 3 menyebut konsumsi pemanas musim dingin, pantulan ke fasad kaca, dan ketidaknyamanan pejalan kaki, tetapi tidak pernah membahas pengelupasan coating akibat hujan.",
      },
      {
        id: "uhi-q6",
        type: "inference",
        paragraphRef: 4,
        prompt:
          "It can be inferred from paragraph 4 that installing white reflective roofs would be most beneficial when:",
        options: [
          "buildings are wide and unshaded while street corridors include tree canopies",
          "all street trees are removed so sunlight hits pavements directly",
          "winter heating costs are the primary concern in polar regions",
          "skyscrapers completely surround narrow asphalt alleys",
        ],
        correctIndex: 0,
        explanation:
          "Paragraf 4 menyatakan bahwa hasil terbaik dicapai ketika atap high-albedo dipasang pada bangunan lebar yang tidak terhalang (" +
          '"wide, unobstructed structures") sambil memadukan tutupan kanopi pohon di koridor jalan.',
      },
    ],
  },
  {
    id: "toefl-reading-sleep-memory",
    title: "Sleep Architecture and Memory Consolidation",
    academicField: "Cognitive Psychology",
    level: "B2",
    recommendedMinutes: 8,
    paragraphs: [
      "Far from being a passive shutdown of consciousness, human sleep is an actively regulated biological cycle composed of distinct neural stages. Throughout a typical night, the brain alternates roughly every ninety minutes between non-rapid eye movement (NREM) sleep—which progresses into deep slow-wave activity—and rapid eye movement (REM) sleep, a phase marked by vivid dreaming and heightened cortical activity. Each stage performs complementary maintenance tasks that keep waking cognition sharp.",
      "Neuroimaging studies show that deep slow-wave sleep plays a central role in consolidating declarative memories, such as historical dates, foreign vocabulary, and conceptual facts. During this phase, the hippocampus—a seahorse-shaped structure that temporarily buffers newly encoded experiences—replays recent neural firing patterns at accelerated speeds. This synchronized replay gradually transfers fragile memory traces to distributed networks across the neocortex, making them far more resistant to forgetting.",
      "While slow-wave sleep stabilizes factual knowledge, REM sleep contributes primarily to procedural learning and emotional regulation. Motor skills such as playing a musical passage or coordinating complex athletic movements improve markedly after a full night containing adequate REM episodes. Additionally, REM neurochemistry allows the brain to revisit stressful memories in an environment depleted of norepinephrine, stripping away excessive emotional charge while preserving practical lessons.",
      "These findings challenge the widespread student habit of sacrificing sleep for late-night cramming before an examination. Although intense reading shortly before midnight may load information briefly into temporary hippocampal storage, truncating sleep cuts off both early slow-wave cycles and the longer REM periods concentrated toward dawn. As a result, well-rested learners consistently outperform sleep-deprived peers on tasks requiring flexible synthesis rather than rote repetition.",
    ],
    questions: [
      {
        id: "sleep-q1",
        type: "main_idea",
        prompt: "What is the main topic of the passage?",
        options: [
          "How distinct stages of sleep support different forms of memory and learning",
          "Why dreaming occurs more frequently in adults than in young children",
          "Medical treatments used to cure chronic insomnia among university students",
          "The evolutionary origin of the ninety-minute human biological clock",
        ],
        correctIndex: 0,
        explanation:
          "Seluruh bacaan membahas siklus NREM (slow-wave) dan REM serta peran masing-masing dalam konsolidasi memori deklaratif, keterampilan motorik, regulasi emosi, dan performa belajar.",
      },
      {
        id: "sleep-q2",
        type: "detail",
        paragraphRef: 2,
        prompt:
          "According to paragraph 2, what happens in the brain during deep slow-wave sleep?",
        options: [
          "Norepinephrine levels surge to heighten emotional alertness.",
          "The hippocampus replays recent neural patterns to transfer memories to the neocortex.",
          "Motor skills are practiced automatically without cortical involvement.",
          "Temporary vocabulary traces are erased to make room for dreams.",
        ],
        correctIndex: 1,
        explanation:
          "Paragraf 2 secara eksplisit menjelaskan bahwa hipokampus memutar ulang pola penembakan saraf terbaru lalu memindahkan jejak memori yang rapuh ke neokorteks.",
      },
      {
        id: "sleep-q3",
        type: "vocab_in_context",
        paragraphRef: 4,
        prompt:
          'The word "truncating" in paragraph 4 is closest in meaning to:',
        options: ["extending", "shortening", "recording", "celebrating"],
        correctIndex: 1,
        explanation:
          '"Truncating sleep" berarti memotong atau mempersingkat durasi tidur sehingga siklus akhir menjelang fajar ikut terputus. Maka sinonim paling tepat adalah "shortening".',
      },
      {
        id: "sleep-q4",
        type: "reference",
        paragraphRef: 2,
        prompt: 'The word "them" in paragraph 2 refers to:',
        options: [
          "neuroimaging studies",
          "distributed networks",
          "fragile memory traces",
          "seahorse-shaped structures",
        ],
        correctIndex: 2,
        explanation:
          'Perhatikan kalimat: "transfers fragile memory traces to distributed networks across the neocortex, making them far more resistant to forgetting." Yang dibuat tahan terhadap lupa adalah "fragile memory traces".',
      },
      {
        id: "sleep-q5",
        type: "negative_factual",
        paragraphRef: 3,
        prompt:
          "According to paragraph 3, all of the following are associated with REM sleep EXCEPT:",
        options: [
          "refinement of motor sequences such as playing music",
          "processing stressful memories with reduced emotional charge",
          "reduced presence of norepinephrine during memory revisiting",
          "initial buffering of historical dates inside the hippocampus",
        ],
        correctIndex: 3,
        explanation:
          "Pemrosesan fakta/tanggal sejarah dan peran awal hipokampus dijelaskan pada slow-wave sleep di Paragraf 2, bukan pada tahap REM di Paragraf 3.",
      },
      {
        id: "sleep-q6",
        type: "inference",
        paragraphRef: 4,
        prompt:
          "What can be inferred about a student who sleeps only four hours after cramming until 2:00 a.m.?",
        options: [
          "They will experience longer REM episodes than usual at midnight.",
          "They are likely to miss late-night REM cycles concentrated toward dawn.",
          "Their neocortex will retain flexible concepts better than well-rested peers.",
          "Their hippocampal storage requires zero slow-wave activity to stabilize facts.",
        ],
        correctIndex: 1,
        explanation:
          "Paragraf 4 menyatakan bahwa memotong waktu tidur memangkas periode REM yang lebih panjang yang justru terkonsentrasi menjelang fajar (toward dawn).",
      },
    ],
  },
  {
    id: "toefl-reading-silk-road-glass",
    title: "Ancient Glassmaking Along Maritime Trade Routes",
    academicField: "History & Archaeology",
    level: "C1",
    recommendedMinutes: 10,
    paragraphs: [
      "For decades, archaeologists assumed that vibrant glass beads unearthed across Southeast Asian coastal burials were imported wholesale as finished ornaments from Mediterranean workshops. Recent trace-element spectrometry, however, has overturned that straightforward narrative. By measuring microscopic impurities such as aluminum, titanium, and rare-earth ratios locked inside glass matrices, researchers can now pinpoint both the geological origin of raw silica sand and the region where an artifact was shaped.",
      "These chemical signatures reveal a remarkably decentralized two-stage production system spanning the Indian Ocean between the third century BCE and the fifth century CE. Primary workshops along the eastern Mediterranean coast and northern Egypt fused local natron—a naturally occurring sodium carbonate mineral—with lime-rich beach sand in massive tank furnaces to manufacture raw glass ingots. Maritime merchants then shipped these unworked blocks eastward alongside textiles, amphorae, and silver coins.",
      "Upon arriving at port settlements in southern India and the Malay Peninsula, local artisans remelted the imported ingots in smaller crucibles at lower temperatures to draw beads, bangles, and vessels tailored to regional tastes. Crucially, they frequently blended Mediterranean glass with indigenous plant-ash fluxes or mineral colorants obtained nearby, producing hybrid chemical profiles that baffled earlier scholars relying solely on stylistic comparison.",
      "Beyond illuminating early technological exchange, chemical provenance tracking underscores the agency of Southeast Asian craftsmen within ancient global commerce. Rather than acting merely as passive consumers of distant luxury goods, coastal communities adapted foreign raw materials to local aesthetic standards and redistributed finished ornaments inland. In doing so, they forged regional trade networks whose sophistication rivaled the overland caravans of Central Asia.",
    ],
    questions: [
      {
        id: "glass-q1",
        type: "main_idea",
        prompt: "Which sentence best summarizes the passage?",
        options: [
          "Overland caravans across Central Asia carried more glass than ships in the Indian Ocean.",
          "Chemical analysis shows ancient Indian Ocean glassmaking involved imported raw ingots reshaped by skilled local artisans.",
          "Mediterranean tank furnaces were abandoned because Southeast Asian beaches lacked silica sand.",
          "Stylistic comparison remains more reliable than trace-element spectrometry in archaeology.",
        ],
        correctIndex: 1,
        explanation:
          "Bacaan memaparkan temuan spektrometri terbaru yang membuktikan sistem dua tahap: blok kaca mentah dibuat di Mediterania/Mesir lalu dilebur ulang dan dibentuk oleh perajin di Asia Selatan dan Asia Tenggara.",
      },
      {
        id: "glass-q2",
        type: "detail",
        paragraphRef: 2,
        prompt:
          "According to paragraph 2, what materials did primary workshops use to produce raw glass ingots?",
        options: [
          "Inland silver coins and crushed pottery amphorae",
          "Local natron and lime-rich coastal sand",
          "Plant-ash fluxes harvested in the Malay Peninsula",
          "Finished beads melted down from Central Asian caravans",
        ],
        correctIndex: 1,
        explanation:
          "Paragraf 2 menyebutkan bahwa bengkel primer di pesisir Mediterania timur dan Mesir utara melebur natron lokal dengan pasir pantai kaya kapur untuk menghasilkan ingot kaca mentah.",
      },
      {
        id: "glass-q3",
        type: "vocab_in_context",
        paragraphRef: 3,
        prompt:
          'The word "baffled" in paragraph 3 is closest in meaning to:',
        options: ["puzzled", "persuaded", "financed", "decorated"],
        correctIndex: 0,
        explanation:
          '"Baffled earlier scholars" berarti membingungkan para peneliti terdahulu karena profil kimia kacanya bersifat campuran (hibrida). Sinonim tepatnya adalah "puzzled".',
      },
      {
        id: "glass-q4",
        type: "reference",
        paragraphRef: 3,
        prompt: 'The word "they" in paragraph 3 refers to:',
        options: [
          "earlier scholars",
          "regional tastes",
          "local artisans",
          "imported ingots",
        ],
        correctIndex: 2,
        explanation:
          'Kalimat sebelumnya membicarakan "local artisans" yang melebur ulang ingot; pada kalimat berikutnya "they frequently blended..." tetap merujuk kepada para perajin lokal tersebut.',
      },
      {
        id: "glass-q5",
        type: "negative_factual",
        paragraphRef: 1,
        prompt:
          "According to paragraph 1, trace-element spectrometry measures all of the following inside glass EXCEPT:",
        options: [
          "aluminum impurities",
          "titanium traces",
          "rare-earth element ratios",
          "carbon-14 decay rates of silk textiles",
        ],
        correctIndex: 3,
        explanation:
          "Paragraf 1 menyebutkan pengotor aluminium, titanium, dan rasio unsur tanah jarang (rare-earth ratios) di dalam matriks kaca — tidak menyebut peluruhan karbon-14 pada tekstil sutra.",
      },
      {
        id: "glass-q6",
        type: "inference",
        paragraphRef: 4,
        prompt:
          "What does the author imply about earlier archaeological models of Southeast Asian glass beads?",
        options: [
          "They underestimated the technical creativity and economic role of local coastal workshops.",
          "They proved that overland trade never reached Central Asia before the fifth century CE.",
          "They correctly assumed every finished bead was blown inside Egyptian tank furnaces.",
          "They relied too heavily on chemical spectrometry rather than visual style.",
        ],
        correctIndex: 0,
        explanation:
          "Paragraf 4 menegaskan bahwa komunitas pesisir Asia Tenggara bukanlah konsumen pasif seperti anggapan lama, melainkan perajin aktif yang mengolah material asing menjadi standar estetika lokal.",
      },
    ],
  },
  {
    id: "toefl-reading-deep-sea-vents",
    title: "Chemosynthesis Around Hydrothermal Vents",
    academicField: "Marine Biology",
    level: "C1",
    recommendedMinutes: 10,
    paragraphs: [
      "Until the late 1970s, marine biologists considered sunlight the indispensable foundation of virtually all complex food webs on Earth. Under that paradigm, organisms inhabiting the abyssal ocean floor—thousands of meters beneath the reach of photosynthesis—were thought to subsist sparsely on organic detritus drifting down from sunlit surface waters. The 1977 discovery of thriving biological communities clustered around hydrothermal vents along the Galapagos Rift shattered that assumption within a single expedition.",
      "At volcanic seams where tectonic plates diverge, cold seawater percolates through fractured oceanic crust, heats up near magma chambers, and erupts back into the abyss at temperatures exceeding three hundred degrees Celsius. Rather than boiling away under immense hydrostatic pressure, these mineral-laden plumes precipitate sulfide chimneys rich in hydrogen sulfide—a compound acutely toxic to most surface fauna. Yet specialized vent bacteria oxidize hydrogen sulfide to fix carbon dioxide into organic sugars through chemosynthesis, replacing solar photons with chemical energy.",
      "On this microbial foundation rests an intricate ecosystem populated by giant tubeworms, blind vent shrimp, and pale clams. Adult tubeworms of the genus Riftia lack both a mouth and a digestive tract; instead, they house billions of symbiotic chemosynthetic bacteria inside a specialized internal organ called a trophosome. Specialized hemoglobin in the worm's blood binds both oxygen and toxic sulfide without sustaining cellular damage, delivering raw fuel directly to its microbial partners.",
      "Understanding how chemosynthetic life flourishes in total darkness under crushing pressure has broadened astrobiological research well beyond Earth's oceans. Because subsurface liquid oceans on icy moons such as Europa and Enceladus may harbor similar seafloor mineral vents warmed by tidal friction, deep-sea ecosystems serve as Earth's closest natural laboratories for studying how life could arise elsewhere in the solar system without stellar illumination.",
    ],
    questions: [
      {
        id: "vents-q1",
        type: "main_idea",
        prompt: "What is the primary focus of the passage?",
        options: [
          "How hydrothermal vent ecosystems survive via chemical energy and inform the search for extraterrestrial life",
          "Why tectonic plates along the Galapagos Rift move faster than plates in the Atlantic Ocean",
          "Methods marine biologists use to measure sunlight penetration at three hundred meters depth",
          "How giant tubeworms digest falling surface detritus without oxygen",
        ],
        correctIndex: 0,
        explanation:
          "Bacaan membahas penemuan ekosistem ventilasi hidrotermal yang digerakkan oleh kemosintesis (energi kimia, bukan cahaya matahari), simbiosis organisme laut dalam, serta relevansinya bagi riset astrobiologi.",
      },
      {
        id: "vents-q2",
        type: "detail",
        paragraphRef: 2,
        prompt:
          "According to paragraph 2, why does water erupting above 300°C at hydrothermal vents NOT boil away?",
        options: [
          "Symbiotic tubeworms cool the mineral plumes instantaneously.",
          "Hydrogen sulfide suppresses water evaporation on the ocean floor.",
          "Extreme hydrostatic pressure at abyssal depths prevents boiling.",
          "Fractured oceanic crust blocks contact with magma chambers.",
        ],
        correctIndex: 2,
        explanation:
          'Paragraf 2 menyatakan: "Rather than boiling away under immense hydrostatic pressure, these mineral-laden plumes..." Artinya tekanan hidrostatik yang sangat besar di dasar laut dalam mencegah air mendidih menjadi uap.',
      },
      {
        id: "vents-q3",
        type: "vocab_in_context",
        paragraphRef: 1,
        prompt:
          'The word "indispensable" in paragraph 1 is closest in meaning to:',
        options: ["essential", "optional", "predictable", "fragile"],
        correctIndex: 0,
        explanation:
          'Sebelum 1977, ahli biologi menganggap cahaya matahari sebagai fondasi yang tak tergantikan / sangat penting ("indispensable") bagi jaring makanan kompleks. Maka sinonim yang tepat adalah "essential".',
      },
      {
        id: "vents-q4",
        type: "reference",
        paragraphRef: 3,
        prompt: 'The word "its" in paragraph 3 refers to:',
        options: [
          "a trophosome",
          "the worm's",
          "oxygen",
          "raw fuel",
        ],
        correctIndex: 1,
        explanation:
          'Pada kalimat "Specialized hemoglobin in the worm\'s blood binds... delivering raw fuel directly to its microbial partners", kata ganti "its" merujuk kembali pada cacing ("the worm\'s").',
      },
      {
        id: "vents-q5",
        type: "negative_factual",
        paragraphRef: 3,
        prompt:
          "According to paragraph 3, all of the following are true of Riftia giant tubeworms EXCEPT:",
        options: [
          "They do not possess a mouth or digestive tract as adults.",
          "They host symbiotic bacteria within an organ called a trophosome.",
          "Their blood hemoglobin can transport both oxygen and sulfide safely.",
          "They hunt blind vent shrimp using mineral-coated tentacles.",
        ],
        correctIndex: 3,
        explanation:
          "Paragraf 3 menjelaskan Riftia tidak punya mulut maupun saluran cerna dan bergantung pada bakteri simbiotik di trophosome — mereka sama sekali tidak berburu udang.",
      },
      {
        id: "vents-q6",
        type: "inference",
        paragraphRef: 4,
        prompt:
          "Why do scientists regard icy moons like Europa and Enceladus as promising targets for life research?",
        options: [
          "Their icy surfaces receive stronger solar radiation than Earth's equatorial oceans.",
          "Tidal warming beneath their ice could drive seafloor vents suitable for chemosynthetic microbes.",
          "Giant tubeworms were recently photographed beneath Europa's surface crust.",
          "Hydrostatic pressure on Europa is identical to Earth's sunlit coral reefs.",
        ],
        correctIndex: 1,
        explanation:
          "Paragraf 4 menyatakan bahwa lautan cair di bawah permukaan Europa dan Enceladus berpotensi memiliki ventilasi mineral dasar laut yang dipanaskan oleh gesekan pasang surut (tidal friction), sehingga mirip dengan ekosistem kemosintesis di Bumi.",
      },
    ],
  },
];
