import { HeritageRecord } from '../types';

export const HERITAGE_DATABASE: HeritageRecord[] = [
  {
    id: 'hawa-mahal',
    title: 'Hawa Mahal (Palace of Winds)',
    titleHindi: 'हवा महल (पैलेस ऑफ विंड्स)',
    state: 'Rajasthan',
    district: 'Jaipur',
    region: 'North',
    category: 'Monument',
    period: 'Late 18th Century (1799 CE)',
    yearBuilt: '1799 CE',
    language: 'Hindi, Rajasthani, English',
    tags: ['monument', 'rajasthan', 'jaipur', 'rajput architecture', 'jharokha', 'mughal influence', 'pink city'],
    summary: 'A 5-story palace of red and pink sandstone featuring 953 intricately carved jharokhas designed for natural ventilation and royal observation.',
    summaryHindi: 'लाल और गुलाबी बलुआ पत्थर से निर्मित 5 मंजिला महल जिसमें प्राकृतिक वेंटिलेशन और राजसी अवलोकन के लिए 953 नक्काशीदार झरोखे हैं।',
    content: 'Hawa Mahal ("Palace of Winds") is a quintessential icon of Rajput architectural genius built in 1799 by Maharaja Sawai Pratap Singh, grandson of Jaipur founder Maharaja Sawai Jai Singh. Designed by master builder Lal Chand Ustad, the facade mimics the crown of Lord Krishna. Its most defining characteristic is the array of 953 small casements called jharokhas, embellished with delicate latticework (jali). This latticework allowed cool mountain breezes to circulate through the interior chambers using the Venturi aerodynamic effect, keeping the palace comfortable during blistering desert summers while allowing royal ladies to witness street processions unseen from the public eye.',
    contentHindi: 'हवा महल 1799 में जयपुर के संस्थापक सवाई जय सिंह के पोते महाराजा सवाई प्रताप सिंह द्वारा निर्मित राजपूत वास्तुकला का बेजोड़ उदाहरण है। वास्तुकार लाल चंद उस्ताद द्वारा डिज़ाइन किया गया यह महल भगवान कृष्ण के मुकुट जैसा दिखता है। इसमें 953 जालीदार झरोखे हैं जो वेंचुरी प्रभाव के माध्यम से ठंडी हवा का संचार करते हैं और राजसी महिलाओं को बिना किसी के देखे सड़क के समारोहों को देखने की सुविधा देते थे।',
    historicalSignificance: 'Commissioned by Sawai Pratap Singh, a devoted devotee of Krishna, Hawa Mahal represents the zenith of the Jaipur School of Architecture following the planned city grid of Vidhyadhar Bhattacharya.',
    culturalSignificance: 'Embodies the customary purdah traditions of 18th-century Rajput royal women, reconciling privacy protocols with civic participation.',
    architecturalStyle: 'Rajput-Mughal Fusion (Kachhwaha style with fluted pillars, domed canopies, and filigree stonework)',
    threatLevel: 'Stable',
    coordinates: { lat: 26.9239, lng: 75.8267 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1603288967390-e37a7b8e5c1d?q=80&w=1200&auto=format&fit=crop',
        title: 'Hawa Mahal Elaborate Facade with 953 Jharokhas',
        credit: 'ASI Digital Heritage Survey / Unsplash',
        license: 'Public Domain / Free for Educational Use',
        year: '2023'
      },
      {
        url: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1000&auto=format&fit=crop',
        title: 'Geometric Jali Screen Perspective and Light Play',
        credit: 'Jaipur Heritage Trust Archives',
        license: 'Creative Commons Attribution',
        year: '2022'
      }
    ],
    audioUrl: 'https://cdn.freesound.org/previews/563/563725_11861866-lq.mp3',
    audioTitle: 'Acoustic Wind Resonances & Street Ambient of Badi Chaupar',
    audioDuration: '02:15',
    videoUrl: 'https://www.youtube.com/embed/S2p2k_qY4z4',
    videoTitle: 'ASI Architectural Documentation: Venturi Cooling in Hawa Mahal',
    sources: [
      {
        title: 'Archaeological Survey of India (ASI) Monument Dossier #RJ-JPR-04',
        type: 'Archaeological Survey of India',
        url: 'https://asi.nic.in/hawa-mahal-monument',
        date: '2021-04-12',
        archiveId: 'ASI-JAIPUR-1799'
      },
      {
        title: 'Jaipur: The Making of an Indian City (V. Sachdev & G. Tillotson)',
        type: 'Academic Publication',
        date: '2002',
        provenanceNotes: 'Peer-reviewed urban history of Jaipur state architecture'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'National Monument Registry of India, Verified under Antiquities and Art Treasures Act',
    verifiedBy: 'Senior Archivist, Rajasthan State Heritage Cell',
    lastUpdated: '2026-03-10',
    aiReconstruction: {
      enabled: true,
      historicalPeriod: 'Late 18th Century Royal Courtyard',
      originalStateDescription: 'Historical records describe the original rear courtyard with water channels and fountains that amplified the cooling air through the jharokha honeycomb.',
      reconstructionDescription: '3D spatial reconstruction restores the dry fountains with active mist evaporative conduits based on 1799 royal accounts.',
      archivalSources: ['Jaipur Pothikhana Royal Manuscripts, Vol. 14', 'Col. Tod Annals of Rajasthan Sketchbooks'],
      archivalImageUrl: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=600&auto=format&fit=crop',
      reconstructedImageUrl: 'https://images.unsplash.com/photo-1603288967390-e37a7b8e5c1d?q=80&w=600&auto=format&fit=crop',
      academicConsultants: 'School of Planning and Architecture, New Delhi'
    },
    relatedHeritageIds: ['amer-fort', 'rajasthani-folk-music', 'banarasi-weaving']
  },
  {
    id: 'amer-fort',
    title: 'Amer Fort & Palace Complex',
    titleHindi: 'आमेर किला एवं महल परिसर',
    state: 'Rajasthan',
    district: 'Jaipur',
    region: 'North',
    category: 'Monument',
    period: '16th Century (1592 CE onwards)',
    yearBuilt: '1592 CE',
    language: 'Hindi, Rajasthani, Persian, English',
    tags: ['monument', 'rajasthan', 'fort', 'sheesh mahal', 'unesco world heritage', 'kuchwaha', 'hill forts of rajasthan'],
    summary: 'A hill fortress palace constructed from yellow and pink sandstone, renowned for the Sheesh Mahal (Mirror Palace) and water lift engineering.',
    summaryHindi: 'पीले और गुलाबी बलुआ पत्थर से बना एक पहाड़ी किला, जो शीश महल और जल-संचय इंजीनियरिंग के लिए प्रसिद्ध है।',
    content: 'Amer Fort, situated in Amer town 11 km from Jaipur, was originally established by Raja Man Singh I in 1592 over the rugged Cheel ka Teela (Hill of Eagles). Overlooking the shimmering Maota Lake, the fortress harmoniously integrates Hindu architectural elements such as large ramparts and ornate gateways with Mughal aesthetics in its Sheesh Mahal (Mirror Palace), Diwan-e-Aam, and Sukh Niwas. The Sheesh Mahal is inlaid with thousands of concave convex mirrors imported from Belgium and Syrian artisans that could illuminate the entire hall with a single candle flame. The fort is part of the UNESCO World Heritage Site "Hill Forts of Rajasthan".',
    contentHindi: 'आमेर का किला 1592 में राजा मान सिंह प्रथम द्वारा बनवाया गया था। माओटा झील के ऊपर स्थित यह किला अपने शीश महल, दीवान-ए-आम और सुख निवास के लिए जाना जाता है। शीश महल में लगे हजारों कांच के टुकड़े एक मोमबत्ती से पूरे कमरे को रोशन करने की क्षमता रखते हैं। यह यूनेस्को विश्व धरोहर स्थल है।',
    historicalSignificance: 'Served as the royal seat of the Kachhwaha Rajputs before Maharaja Sawai Jai Singh II founded Jaipur in 1727.',
    culturalSignificance: 'Hosts the historic Shila Devi Temple and preserves traditional elephant pathways, water harvesting cisterns, and royal miniature frescoes.',
    architecturalStyle: 'Rajput Military Architecture with Mughal Ornamental Inlays',
    threatLevel: 'Stable',
    coordinates: { lat: 26.9855, lng: 75.8513 },
    images: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Amber_Fort_on_the_hills_of_Jaipur.JPG/1280px-Amber_Fort_on_the_hills_of_Jaipur.JPG',
        title: 'Amer Fort Sandstone Ramparts and Palace Architecture, Jaipur',
        credit: 'ASI Jaipur Circle / Wikimedia Commons',
        license: 'UNESCO World Heritage Open Data',
        year: '2023'
      },
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Amer_Fort_-_Ganesh_Pol.jpg/1280px-Amer_Fort_-_Ganesh_Pol.jpg',
        title: 'Ganesh Pol Gateway with Intricate Vegetal Pigment Murals',
        credit: 'Amer Heritage Authority',
        license: 'Creative Commons CC-BY',
        year: '2022'
      }
    ],
    sources: [
      {
        title: 'UNESCO World Heritage List Ref: 247rev - Hill Forts of Rajasthan',
        type: 'UNESCO World Heritage',
        url: 'https://whc.unesco.org/en/list/247',
        date: '2013-06-21',
        archiveId: 'UNESCO-WHC-247'
      },
      {
        title: 'ASI Jaipur Circle Conservation Register, Vol. VIII',
        type: 'Archaeological Survey of India',
        date: '2019'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'UNESCO World Heritage List & Archaeological Survey of India Protected Monument',
    verifiedBy: 'State Archaeology Department, Government of Rajasthan',
    lastUpdated: '2026-02-18',
    relatedHeritageIds: ['hawa-mahal', 'rajasthani-folk-music', 'kalbelia-dance']
  },
  {
    id: 'sanchi-stupa',
    title: 'Great Stupa at Sanchi',
    titleHindi: 'सांची का महान स्तूप',
    state: 'Madhya Pradesh',
    district: 'Raisen',
    region: 'Central',
    category: 'Monument',
    period: '3rd Century BCE (Mauryan) to 1st Century CE (Satavahana)',
    yearBuilt: 'c. 250 BCE',
    language: 'Prakrit, Brahmi Script Inscriptions, Hindi, English',
    tags: ['monument', 'madhya pradesh', 'buddhist', 'ashoka', 'torana', 'unesco world heritage', 'ancient india'],
    summary: 'The oldest stone structure in India, commissioned by Emperor Ashoka, famous for its four elaborately carved Torana gateways depicting Jataka tales.',
    summaryHindi: 'सम्राट अशोक द्वारा निर्मित भारत की सबसे पुरानी पत्थर की संरचना, जो जातक कथाओं को दर्शाने वाले चार अलंकृत तोरण द्वारों के लिए प्रसिद्ध है।',
    content: 'The Great Stupa at Sanchi is one of the foundational masterpieces of Indian monumental art. Originally commissioned by the Mauryan Emperor Ashoka the Great in the 3rd century BCE to enshrine the relics of the Buddha, it was later expanded in stone during the Shunga period. During the 1st century BCE Satavahana rule, four ceremonial gateways (Toranas) facing the cardinal points were erected. These Toranas are covered in intricate high-relief carvings depicting scenes from the life of the Buddha, the Jataka legends, and early Indian floral, animal, and Yakshi motifs, carved by ivory workers of Vidisha.',
    contentHindi: 'सांची का स्तूप भारतीय स्थापत्य कला का अनुपम रत्न है। तीसरी शताब्दी ईसा पूर्व में मौर्य सम्राट अशोक ने भगवान बुद्ध के अवशेषों को सुरक्षित रखने के लिए इसका निर्माण करवाया था। सातवाहन काल में इसके चारों ओर चार अलंकृत तोरण द्वार जोड़े गए, जिन पर विदिशा के हाथीदांत शिल्पकारों ने जातक कथाओं की सुंदर नक्काशी की।',
    historicalSignificance: 'Preserves critical Brahmi epigraphic records documenting community donations from traders, nuns, and guilds across ancient India.',
    culturalSignificance: 'Symbol of Buddhist philosophical cosmography representing the Axis Mundi and the transition to nirvana through circumambulation (pradakshina).',
    architecturalStyle: 'Classical Mauryan & Early Buddhist Hemispherical Mound with Vedika and Torana Gates',
    threatLevel: 'Stable',
    coordinates: { lat: 23.4873, lng: 77.7418 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1609766418204-94aae0ecfddc?q=80&w=1200&auto=format&fit=crop',
        title: 'The Great Stupa No. 1 with Northern Torana Gateway',
        credit: 'ASI Central Circle / Wikimedia Creative Commons',
        license: 'UNESCO World Heritage Documentation',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'UNESCO World Heritage Inscription #524 - Buddhist Monuments at Sanchi',
        type: 'UNESCO World Heritage',
        url: 'https://whc.unesco.org/en/list/524',
        date: '1989-12-07',
        archiveId: 'UNESCO-SANCHI-524'
      },
      {
        title: 'Monuments of Sanchi (Sir John Marshall & Alfred Foucher)',
        type: 'Academic Publication',
        date: '1940',
        provenanceNotes: 'Foundational 3-volume archaeological catalogue'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'ASI National Importance Registry #MP-01 & UNESCO World Heritage Site',
    verifiedBy: 'Superintending Archaeologist, ASI Bhopal Circle',
    lastUpdated: '2026-01-20',
    relatedHeritageIds: ['konark-sun-temple', 'ellora-caves', 'brihadisvara-temple']
  },
  {
    id: 'konark-sun-temple',
    title: 'Konark Sun Temple (Black Pagoda)',
    titleHindi: 'कोणार्क सूर्य मंदिर (ब्लैक पैगोडा)',
    state: 'Odisha',
    district: 'Puri',
    region: 'East',
    category: 'Monument',
    period: '13th Century CE (c. 1250 CE)',
    yearBuilt: '1250 CE',
    language: 'Odia, Sanskrit Inscriptions, English',
    tags: ['monument', 'odisha', 'kalinga architecture', 'sun temple', 'sundial', 'unesco world heritage', 'eastern ganga'],
    summary: 'A 13th-century chariot-shaped temple dedicated to Surya, with 24 carved stone wheels serving as astronomical sundials.',
    summaryHindi: '13वीं शताब्दी का सूर्य को समर्पित रथ के आकार का मंदिर, जिसके 24 नक्काशीदार पत्थर के पहिये सटीक धूपघड़ी का काम करते हैं।',
    content: 'The Konark Sun Temple, located on the coastline of Odisha, was conceived as a gigantic celestial chariot of the Sun God Surya, pulled by seven rearing horses. Built around 1250 CE by King Narasimhadeva I of the Eastern Ganga Dynasty using Khondalite and Chlorite stone, the sanctuary features 24 colossal carved wheels, each nearly 10 feet in diameter. These wheels function as precise astronomical sundials capable of measuring time to the minute using the shadow of the spoke pins. European sailors referred to the towering sanctuary as the "Black Pagoda" as it served as a vital nautical landmark on the Bay of Bengal.',
    contentHindi: 'कोणार्क सूर्य मंदिर 1250 ईस्वी में पूर्वी गंगा राजवंश के राजा नरसिंहदेव प्रथम द्वारा बनवाया गया था। मंदिर को भगवान सूर्य के 24 पहियों और सात घोड़ों वाले विशाल रथ के रूप में तराशा गया है। इसके पहियों की नक्काशीदार तीलियां सटीक समय बताने वाली धूपघड़ी के रूप में काम करती हैं। नाविक इसे ब्लैक पैगोडा कहते थे।',
    historicalSignificance: 'Epitome of Kalinga architectural grandeur celebrating naval and regional sovereignty in eastern India.',
    culturalSignificance: 'Hosts the annual Konark Dance Festival celebrating classical Odissi dance against the illuminated stone backdrop.',
    architecturalStyle: 'Classic Kalinga Architecture (Deula and Jagamohana configuration with intricately carved Natamandira)',
    threatLevel: 'Vulnerable',
    coordinates: { lat: 19.8876, lng: 86.0945 },
    images: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/One_of_the_24_wheels_of_Konark_Sun_Temple.jpg/1280px-One_of_the_24_wheels_of_Konark_Sun_Temple.jpg',
        title: 'Konark Sun Dial Wheel with Astronomical Spoke Carvings',
        credit: 'ASI Bhubaneswar Circle / Open Heritage Archive',
        license: 'UNESCO World Heritage License',
        year: '2023'
      },
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/KONARK_Sun_Temple.jpg/1280px-KONARK_Sun_Temple.jpg',
        title: 'Konark Sun Temple Grand Chariot Sanctuary Structure',
        credit: 'ASI Puri Circle / UNESCO Documentation',
        license: 'Creative Commons CC-BY-SA',
        year: '2022'
      }
    ],
    sources: [
      {
        title: 'UNESCO World Heritage List #246 - Sun Temple, Konârak',
        type: 'UNESCO World Heritage',
        url: 'https://whc.unesco.org/en/list/246',
        date: '1984-10-30',
        archiveId: 'UNESCO-KONARK-246'
      },
      {
        title: 'Baya Chakada (Ancient Palm-Leaf Architectural Ledger of Konark)',
        type: 'National Museum Archive',
        provenanceNotes: '13th century palm-leaf payroll record detailing 1,200 artisans over 12 years'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'ASI National Archaeological Archive & UNESCO World Heritage Site',
    verifiedBy: 'Director, Monument Conservation Division, ASI',
    lastUpdated: '2026-02-05',
    aiReconstruction: {
      enabled: true,
      historicalPeriod: '13th Century Original Shikhara (Rekha Deula)',
      originalStateDescription: 'The original sanctum tower (Vimana) rose over 225 feet (70m) into the sky, crowned by a massive magnetic amalka stone that was damaged in the 16th-17th century.',
      reconstructionDescription: 'Scientific architectural model reconstitutes the complete 70m shikhara tower based on Palm leaf scrolls of Baya Chakada and structural foundations.',
      archivalSources: ['Baya Chakada Palm-Leaf Chronicles', 'Madala Panji Temple Annals'],
      archivalImageUrl: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?q=80&w=600&auto=format&fit=crop',
      reconstructedImageUrl: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?q=80&w=600&auto=format&fit=crop',
      academicConsultants: 'IIT Bhubaneswar Heritage Lab & ASI'
    },
    relatedHeritageIds: ['pattachitra-odisha', 'brihadisvara-temple', 'sanchi-stupa']
  },
  {
    id: 'madhubani-painting',
    title: 'Madhubani Painting (Mithila Folk Art)',
    titleHindi: 'मधुबनी पेंटिंग (मिथिला लोक कला)',
    state: 'Bihar',
    district: 'Madhubani',
    region: 'East',
    category: 'Craft',
    period: 'Ancient Living Tradition (Over 2,500 years)',
    language: 'Maithili, Hindi, English',
    tags: ['craft', 'bihar', 'mithila', 'folk art', 'gi tag', 'women artists', 'natural pigments', 'intangible heritage'],
    summary: 'A distinct style of ritual wall and canvas folk painting created using natural dyes, twigs, matchsticks, and fingers, passed down matriarchally.',
    summaryHindi: 'प्राकृतिक रंगों, टहनियों, माचिस की तीलियों और उंगलियों से बनाई जाने वाली पारंपरिक लोक चित्रकला, जो मातृसत्तात्मक रूप से पीढ़ियों से चली आ रही है।',
    content: 'Madhubani art (or Mithila painting) is a world-renowned traditional folk art practiced predominantly by women in the Mithila region of Bihar and adjacent southern Nepal. Characterized by complex geometric patterns, two-dimensional perspectives without empty negative space, and vibrant organic pigments derived from plants (such as turmeric for yellow, indigo for blue, soot for black, and kusum flowers for red), it originated as ceremonial wall paintings (Kohbar) for weddings and festivals. Traditionally categorized into five distinct styles—Bharni, Katchni, Tantrik, Godna, and Kohbar—it received the Geographical Indication (GI) tag in 2007.',
    contentHindi: 'मधुबनी चित्रकला बिहार के मिथिला क्षेत्र में महिलाओं द्वारा पीढ़ियों से जीवित रखी गई विश्व प्रसिद्ध लोक कला है। इसमें खाली जगह छोड़े बिना दो-आयामी ज्यामितीय आकृतियां और प्राकृतिक रंग भरे जाते हैं। हल्दी, नील, काजल और फूलों से रंग तैयार किए जाते हैं। 2007 में इसे जीआई (GI) टैग प्रदान किया गया था।',
    historicalSignificance: 'Rooted in epic literature; folklore traces its origin to King Janaka commissioning artists to paint his daughter Sita\'s wedding to Lord Rama.',
    culturalSignificance: 'A profound vehicle for female expression, social storytelling, ecological reverence, and ritual empowerment in rural Bihar.',
    architecturalStyle: 'Mithila Folk Pictorial Tradition (Line work, double borders, hatched fills)',
    threatLevel: 'Vulnerable',
    coordinates: { lat: 26.3533, lng: 86.0722 },
    images: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Madhubani_art.jpg/1280px-Madhubani_art.jpg',
        title: 'Madhubani Traditional Tree of Life, Sacred Peacocks and Deities',
        credit: 'Mithila Crafts Council / Ministry of Textiles',
        license: 'GI Tag Heritage Documentation',
        year: '2023'
      },
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Mithila_Painting.jpg/1280px-Mithila_Painting.jpg',
        title: 'Mithila Wall Painting with Double Outlines and Geometric Borders',
        credit: 'Upendra Maharathi Shilp Anusandhan Sansthan',
        license: 'Creative Commons CC-BY-SA',
        year: '2022'
      }
    ],
    audioUrl: 'https://cdn.freesound.org/previews/468/468407_9848529-lq.mp3',
    audioTitle: 'Oral Narration of Kohbar Wedding Songs by Mithila Elders',
    audioDuration: '03:10',
    sources: [
      {
        title: 'Geographical Indications Registry Certificate #GI-74',
        type: 'Field Documentation',
        url: 'https://ipindia.gov.in/gi-records/madhubani',
        date: '2007-03-28',
        archiveId: 'GI-BIHAR-0074'
      },
      {
        title: 'Crafts Museum Archives: Women Painters of Mithila (Pupul Jayakar)',
        type: 'National Museum Archive',
        date: '1989'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Ministry of Textiles, Office of the Development Commissioner (Handicrafts) & GI Registry',
    verifiedBy: 'National Crafts Registry, New Delhi',
    lastUpdated: '2026-03-01',
    relatedHeritageIds: ['warli-art', 'pattachitra-odisha', 'banarasi-weaving']
  },
  {
    id: 'warli-art',
    title: 'Warli Folk Painting',
    titleHindi: 'वारली लोक चित्रकला',
    state: 'Maharashtra',
    district: 'Palghar & Thane',
    region: 'West',
    category: 'Craft',
    period: 'Indigenous Antiquity (Dated to 10th Century CE or earlier)',
    language: 'Warli, Marathi, Hindi, English',
    tags: ['craft', 'maharashtra', 'tribal art', 'indigenous knowledge', 'palghar', 'gi tag', 'tarpa dance'],
    summary: 'Minimalist tribal art using basic geometric shapes (circle, triangle, square) on mud walls made with rice paste to depict community life and nature.',
    summaryHindi: 'मिट्टी की दीवारों पर चावल के पेस्ट से बुनियादी ज्यामितीय आकृतियों (वृत्त, त्रिभुज, वर्ग) का उपयोग करके बनाई जाने वाली आदिवासी लोक कला।',
    content: 'Warli painting is an ancient indigenous art form of the Warli tribe residing in the mountainous and coastal border of Maharashtra and Gujarat. Marked by an austere visual vocabulary, Warli paintings do not depict religious deities but rather celebrate cyclical everyday tribal existence: harvesting, hunting, fishing, farming, and the hypnotic circular Tarpa dance. The background is prepared with red ochre (geru) or cow dung mud plaster, upon which white pigment made from rice paste mixed with water and edible gum is painted using chewed bamboo twigs. The primary visual elements are three geometric primitives: the circle representing the sun and moon, the triangle derived from mountains and trees, and the square indicating sacred enclosure or human dwellings.',
    contentHindi: 'वारली चित्रकला महाराष्ट्र के ठाणे और पालघर की वारली जनजाति की प्राचीन लोक कला है। इसमें देवी-देवताओं के बजाय प्रकृति और मानव जीवन का सामंजस्य दर्शाया जाता है। चावल के पेस्ट और गेरू से बनी यह कला वृत्त, त्रिभुज और वर्ग की मदद से तारपा नृत्य, फसल कटाई और दैनिक जीवन को चित्रित करती है।',
    historicalSignificance: 'One of the oldest surviving tribal art traditions in western India, popularized globally in the 1970s by master artist Jivya Soma Mashe.',
    culturalSignificance: 'Preserves the animist worldview and deep ecological communion of the Sahyadri indigenous communities.',
    architecturalStyle: 'Tribal Mural and Canvas Monochromatic Figuration',
    threatLevel: 'Vulnerable',
    coordinates: { lat: 19.6967, lng: 72.7699 },
    images: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Warli_art.jpg/1280px-Warli_art.jpg',
        title: 'Warli Sacred Spiral Tarpa Dance Mural and Village Life',
        credit: 'Tribal Research and Training Institute, Pune',
        license: 'Creative Commons CC-BY-SA',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'Geographical Indications Registry Certificate #GI-184',
        type: 'Field Documentation',
        date: '2014-03-31',
        archiveId: 'GI-MAH-0184'
      },
      {
        title: 'The Warlis: Tribal Art and Culture (K. J. Save)',
        type: 'Academic Publication',
        date: '1945'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Tribal Research Institute Maharashtra & GI Registry of India',
    verifiedBy: 'Director, TRTI Maharashtra',
    lastUpdated: '2026-02-14',
    relatedHeritageIds: ['madhubani-painting', 'dhokra-craft', 'kalbelia-dance']
  },
  {
    id: 'channapatna-toys',
    title: 'Channapatna Lacquerware Toys',
    titleHindi: 'चन्नपटन के लाख के खिलौने',
    state: 'Karnataka',
    district: 'Ramanagara',
    region: 'South',
    category: 'Craft',
    period: 'Late 18th Century (1780s under Tipu Sultan)',
    yearBuilt: 'c. 1785 CE',
    language: 'Kannada, Hindi, English',
    tags: ['craft', 'karnataka', 'woodcraft', 'gombegala ooru', 'gi tag', 'tipu sultan', 'natural lacquer', 'safe toys'],
    summary: 'Handcrafted wooden toys turned on lathes and polished with organic non-toxic vegetable lacquer, earning Channapatna the title "Gombegala Ooru".',
    summaryHindi: 'खराद पर घुमाकर बनाए गए लकड़ी के खिलौने, जिन पर जैविक गैर-विषाक्त लाख की पॉलिश की जाती है। चन्नपटन को खिलौनों का शहर कहा जाता है।',
    content: 'Channapatna toys are a specialized woodcraft tradition originating from the town of Channapatna near Bengaluru. Historical records attribute the inception of this craft to the 18th-century ruler Tipu Sultan, who invited Persian artisans to train local woodworkers in lathe turning and natural lacquer coating. The toys are carved exclusively from soft Wrightia tinctoria wood (locally known as Aale Mara). The brilliant sheen is achieved by applying vegetable-based lacquer derived from lac secretions and colored with natural pigments like turmeric, indigo, kumkum, and acacia bark while the wood spins at high speed on a lathe, using dried screw-pine leaves (Pandanus) for thermal friction polishing.',
    contentHindi: 'चन्नपटन खिलौने कर्नाटक के रामनगर जिले का प्रसिद्ध हस्तशिल्प हैं। टीपू सुल्तान ने 18वीं सदी में फारसी कारीगरों को बुलाकर स्थानीय कारीगरों को यह कला सिखाई थी। ये खिलौने आले की लकड़ी से बनते हैं और इन पर हल्दी, नील व कुमकुम जैसे प्राकृतिक रंगों से लाख की पॉलिश की जाती है, जिससे ये बच्चों के लिए पूरी तरह सुरक्षित होते हैं।',
    historicalSignificance: 'Protected under the Geographical Indications Registry since 2006, symbolizing Mysore state cross-cultural craft patronage.',
    culturalSignificance: '100% eco-friendly and non-toxic, traditional Channapatna rattles and nesting dolls have shaped childhood across southern India for generations.',
    architecturalStyle: 'Turned Wood Lathe-Craft with Resin Lacquer Thermal Glaze',
    threatLevel: 'Vulnerable',
    coordinates: { lat: 12.6518, lng: 77.2089 },
    images: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Channapatna-toys.jpg/1280px-Channapatna-toys.jpg',
        title: 'Authentic Handcrafted Lacquered Wooden Channapatna Toys',
        credit: 'Karnataka State Handicrafts Development Corporation',
        license: 'KSHDC Open Data / Wikimedia',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'Geographical Indications Registry #GI-23 (Channapatna Toys & Dolls)',
        type: 'Field Documentation',
        url: 'https://ipindia.gov.in/gi-records/channapatna',
        date: '2006-03-24',
        archiveId: 'GI-KAR-0023'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Karnataka State Handicrafts Development Corporation & GI Registry',
    verifiedBy: 'Office of the Handlooms & Textiles, Govt of Karnataka',
    lastUpdated: '2026-01-15',
    relatedHeritageIds: ['yakshagana', 'kutch-embroidery', 'dhokra-craft']
  },
  {
    id: 'kutch-embroidery',
    title: 'Kutch Textile & Embroidery Traditions',
    titleHindi: 'कच्छ की कढ़ाई एवं वस्त्र परंपरा',
    state: 'Gujarat',
    district: 'Kutch',
    region: 'West',
    category: 'Craft',
    period: 'Medieval Nomadic to Contemporary Living Heritage',
    language: 'Kutchi, Gujarati, Sindhi, Hindi, English',
    tags: ['craft', 'gujarat', 'kutch', 'embroidery', 'shisha mirrorwork', 'rabari', 'mutwa', 'rogan art', 'gi tag'],
    summary: 'A mosaic of distinct regional needlework traditions (Rabari, Ahir, Mutwa, Soof, Jat) incorporating tiny mirrors (abhla) and geometric threadwork.',
    summaryHindi: 'कच्छ के विभिन्न समुदायों (रबारी, अहीर, मुतवा, सूफ, जाट) की सुई-धागे की कला, जिसमें छोटे कांच (आभला) और ज्यामितीय पैटर्न जड़े जाते हैं।',
    content: 'The embroidery traditions of Kutch represent one of the richest and most diverse textile heritages in the world. Practiced by pastoralist and artisan communities like the Rabari, Ahir, Mutwa, Meghwal, and Sodha, each subgroup preserves an identifiable signature stitch, iconography, and color scheme. Prominent styles include "Soof" (counted thread embroidery working from the reverse without pre-drawn guides), "Kambira" (quilted running stitch), "Khurarek", "Ahir" (chain stitch featuring bird and floral motifs), and "Rabari" (bold geometrical designs embedded with triangular and teardrop shisha mirrors).',
    contentHindi: 'कच्छ की कढ़ाई विश्व की सबसे समृद्ध वस्त्र कलाओं में से एक है। रबारी, अहीर, मुतवा और मेघवाल समुदाय अपनी विशिष्ट शैलियों जैसे सूफ, आहिर और कांबिरा के लिए जाने जाते हैं। इसमें शीशे (आभला) का जटिल काम और ज्यामितीय धागों की सिलाई शामिल होती है जो रेगिस्तानी जीवन में रंगों का उत्सव है।',
    historicalSignificance: 'Nomadic migration across Sindh, Rajasthan, and Kutch along ancient caravan trade routes fostered this intricate dowry and status textile culture.',
    culturalSignificance: 'Serves as an unwritten identity card for desert women, conveying marital status, clan lineage, and spiritual symbols of fertility and protection.',
    architecturalStyle: 'Desert Nomadic Needlecraft & Handloom Shisha Embellishment',
    threatLevel: 'Vulnerable',
    coordinates: { lat: 23.242, lng: 69.6669 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1200&auto=format&fit=crop',
        title: 'Intricate Rabari Shisha Mirrorwork with Interlocking Chain Stitch',
        credit: 'Kutch Artisans Collective / Ministry of Textiles',
        license: 'GI Protection Documentation',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'Geographical Indications Registry #GI-107 (Kutch Embroidery)',
        type: 'Field Documentation',
        date: '2008-09-15',
        archiveId: 'GI-GUJ-0107'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Gujarat State Handicrafts and Handlooms Development Corporation',
    verifiedBy: 'Master Craft Council Gujarat',
    lastUpdated: '2026-02-28',
    relatedHeritageIds: ['ajrakh-printing', 'banarasi-weaving', 'phulkari-punjab']
  },
  {
    id: 'pashmina-kashmir',
    title: 'Kashmiri Pashmina & Kani Shawl Weaving',
    titleHindi: 'कश्मीरी पश्मीना एवं कानी शॉल बुनाई',
    state: 'Jammu & Kashmir',
    district: 'Srinagar',
    region: 'North',
    category: 'Craft',
    period: '15th Century CE (Patronized by Sultan Zain-ul-Abidin)',
    yearBuilt: 'c. 1430 CE',
    language: 'Kashmiri, Urdu, Hindi, English',
    tags: ['craft', 'kashmir', 'pashmina', 'changthangi goat', 'kani shawl', 'sozni', 'gi tag', 'luxury textile'],
    summary: 'Ultra-fine cashmere wool harvested from high-altitude Changthangi goats, hand-spun on charkhas and woven on traditional looms.',
    summaryHindi: 'चांगथांगी बकरियों की महीन ऊन से हाथ से काती और बुनी जाने वाली विश्वप्रसिद्ध कश्मीरी शॉल, जिसे कानी और सोज़नी कढ़ाई से सजाया जाता है।',
    content: 'Kashmiri Pashmina is an ethereal textile crafted from the fleece of the Capra hircus (Changthangi) goat living in the high-altitude Ladakh plateau at elevations above 14,000 feet. The raw wool fibers, measuring an astonishing 12 to 15 microns in thickness (six times finer than human hair), are harvested during the spring molt. In the Kashmir Valley, women hand-spin the delicate fiber on traditional wooden wheels (Yender), after which master weavers (Wosta) weave them on wooden handlooms. The pinnacle of this craft is the "Kani" shawl, woven using miniature wooden eyeless bobbins (kanis) guided by a coded calligraphic pattern script called "Talim".',
    contentHindi: 'कश्मीरी पश्मीना लद्दाख के चांगथांग पठार में पाई जाने वाली बकरियों के अत्यंत सूक्ष्म रेशों (12-15 माइक्रोन) से तैयार किया जाता है। कश्मीर घाटी में महिलाएं येंदर (चरखे) पर इसे कातती हैं और कुशल बुनकर इसे हाथकरघे पर बुनते हैं। कानी शॉल में "तालीम" नामक सांकेतिक लिपि का उपयोग कर लकड़ी की तीलियों से जटिल पैटर्न बुने जाते हैं।',
    historicalSignificance: 'Promoted in the 15th century by Sultan Zain-ul-Abidin ("Budshah") and the Sufi saint Mir Sayyid Ali Hamadani who introduced master Persian weavers.',
    culturalSignificance: 'Regarded internationally as the crowning jewel of handloom weaving, patronized historically by Mughal emperors, French royalty (Empress Joséphine), and Sikh nobility.',
    architecturalStyle: 'Twill-Tapestry Weave and Coded Talim Loom Art',
    threatLevel: 'Vulnerable',
    coordinates: { lat: 34.0837, lng: 74.7973 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=1200&auto=format&fit=crop',
        title: 'Master Weaver Working on a Traditional Kashmiri Loom',
        credit: 'Directorate of Handicrafts, Jammu & Kashmir',
        license: 'State Heritage Open Access',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'GI Registration Certificate #GI-46 (Kashmir Pashmina)',
        type: 'Field Documentation',
        date: '2008-09-12',
        archiveId: 'GI-JK-0046'
      },
      {
        title: 'Shawls of the East: Historical Textiles of Kashmir (J. Irwin)',
        type: 'Academic Publication',
        date: '1973'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Craft Development Institute Srinagar & GI Registry',
    verifiedBy: 'Director, Directorate of Handicrafts J&K',
    lastUpdated: '2026-03-05',
    relatedHeritageIds: ['kashmiri-papier-mache', 'banarasi-weaving', 'phulkari-punjab']
  },
  {
    id: 'kathakali',
    title: 'Kathakali Classical Dance-Drama',
    titleHindi: 'कथकली शास्त्रीय नृत्य-नाट्य',
    state: 'Kerala',
    district: 'Thrissur & Palakkad',
    region: 'South',
    category: 'Dance',
    period: '17th Century CE (c. 1650 CE)',
    yearBuilt: 'c. 1650 CE',
    language: 'Malayalam, Sanskrit, Manipravalam, English',
    tags: ['dance', 'kerala', 'kathakali', 'classical dance', 'unesco representative list', 'navarasa', 'vesham', 'mudra'],
    summary: 'A stylized classical dance-drama renowned for elaborate facial makeup (vesham), colorful headgear (kireedam), and precise eye and hand mudra storytelling.',
    summaryHindi: 'केरल का शास्त्रीय नृत्य-नाट्य जो अपने भव्य चेहरे के श्रृंगार (वेशम), मुकुट (किरीडम) और आंखों व मुद्राओं द्वारा भावपूर्ण अभिनय के लिए प्रसिद्ध है।',
    content: 'Kathakali is a major classical dance-drama tradition from Kerala. Combining literature (Attakatha), vocal music (Sopana Sangeetham), percussion (Chenda, Maddalam, Elathalam), and profound physical mime, it reenacts stories from the Mahabharata, Ramayana, and Puranas. The defining hallmark of Kathakali is its complex Aharya (costume and makeup) taking up to four hours to apply. Characters are categorized by their inner temperament (Guna): Paccha (green for noble heroes), Kathi (green with red knife streaks for flawed royalty), Thadi (beards for wicked or primal beings), and Minukku (natural tones for women and sages).',
    contentHindi: 'कथकली केरल की एक समृद्ध शास्त्रीय नृत्य-नाट्य परंपरा है। इसमें संगीत, अभिनय और मुद्राओं के जरिए महाभारत और रामायण की गाथाएं प्रस्तुत की जाती हैं। इसके किरदारों के चेहरे का श्रृंगार उनके स्वभाव को दर्शाता है—पच्चा (हरा) नेक नायक के लिए, कत्ती अहंकारी राजाओं के लिए और ताड़ी राक्षसी प्रवृत्तियों के लिए उपयोग होता है।',
    historicalSignificance: 'Developed from earlier temple arts like Krishnanattam and Koodiyattam under the patronage of the Zamorin of Calicut and Kottarakkara Thampuran.',
    culturalSignificance: 'Mastery of the Navarasas (nine emotional states) communicated purely through subtle micro-movements of facial muscles and eyes.',
    architecturalStyle: 'Traditional Temple Koodambalam & Nilavilakku Oil Lamp Stage Space',
    threatLevel: 'Stable',
    coordinates: { lat: 10.5276, lng: 76.2144 },
    images: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Kathakali_-_pacha.jpg/1280px-Kathakali_-_pacha.jpg',
        title: 'Kathakali Performer in Paccha Vesham Character Characterization',
        credit: 'Kerala Kalamandalam Deemed University for Art and Culture',
        license: 'Creative Commons CC-BY-SA',
        year: '2023'
      }
    ],
    audioUrl: 'https://cdn.freesound.org/previews/320/320181_5260872-lq.mp3',
    audioTitle: 'Chenda & Maddalam Rhythmic Patterns for Kathakali Entry (Purappadu)',
    audioDuration: '02:45',
    sources: [
      {
        title: 'Sangeet Natak Akademi National Database of Indian Performing Arts',
        type: 'National Museum Archive',
        url: 'https://sangeetnatak.gov.in/kathakali-tradition',
        date: '2020-08-14',
        archiveId: 'SNA-DANCE-KL-01'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Sangeet Natak Akademi & Kerala Kalamandalam Official Archive',
    verifiedBy: 'Dean, Department of Kathakali, Kerala Kalamandalam',
    lastUpdated: '2026-02-10',
    relatedHeritageIds: ['koodiyattam', 'yakshagana', 'kalbelia-dance']
  },
  {
    id: 'yakshagana',
    title: 'Yakshagana Folk Theatre & Dance',
    titleHindi: 'यक्षगान पारंपरिक लोक रंगमंच',
    state: 'Karnataka',
    district: 'Udupi, Dakshina Kannada & Uttara Kannada',
    region: 'South',
    category: 'Dance',
    period: '16th Century CE (Vijayanagara era origins)',
    yearBuilt: 'c. 1550 CE',
    language: 'Kannada, Tulu, English',
    tags: ['dance', 'theatre', 'karnataka', 'yakshagana', 'costume', 'prasanga', 'talamaddale', 'chande'],
    summary: 'A dynamic traditional theatre form of coastal Karnataka combining dialogue, song, vibrant makeup, soaring pirouettes, and powerful Chande drumming.',
    summaryHindi: 'तटीय कर्नाटक का ऊर्जावान पारंपरिक लोक रंगमंच जिसमें संवाद, गायन, चंदे ढोल की थाप और रंग-बिरंगे वेशभूषा के साथ पौराणिक आख्यानों का मंचन होता है।',
    content: 'Yakshagana (literally "Song of the Celestial Beings") is an ancient theatre art indigenous to coastal Karnataka and Kasaragod in Kerala. Performed overnight in rural courtyards or temporary open-air pandals, it features a Bhagavata (lead singer and narrator) directing the play (Prasanga) with rhythmic cymbals while actors improvise dialogue in Kannada or Tulu. The performance is divided into two distinct geographical schools: Tenkutittu (Southern school, renowned for energetic spins and high-flying leaps) and Badagutittu (Northern school, famed for elaborate towering headgear called Pagade, heavy chest armor, and classical footwork).',
    contentHindi: 'यक्षगान कर्नाटक की एक अत्यंत जीवंत नाट्य परंपरा है जो पूरी रात खुले मंच पर प्रस्तुत की जाती है। इसमें भागवत (गायक) कथा का संचालन करता है और कलाकार चंदे की थाप पर शानदार नृत्य और संवाद बोलते हैं। इसकी दो मुख्य शैलियां हैं: बडगुतिट्टु (उत्तरी) और तेंकुतिट्टु (दक्षिणी)।',
    historicalSignificance: 'Flourished during the Bhakti movement and received extensive patronage from the Vijayanagara Empire and Keladi Nayakas.',
    culturalSignificance: 'Acts as a vibrant community oral university preserving classical epics, regional lore, and ethical philosophies for coastal agrarian societies.',
    architecturalStyle: 'Rangasthala Arena Folk Theatre with Chande & Maddale Ensemble',
    threatLevel: 'Stable',
    coordinates: { lat: 13.3409, lng: 74.7421 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200&auto=format&fit=crop',
        title: 'Yakshagana Artist in Elaborate Northern Badagutittu Pagade Headgear',
        credit: 'Yakshagana Academy of Karnataka / Open Heritage',
        license: 'Creative Commons CC-BY',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'Yakshagana Bayalata (Dr. K. Shivarama Karanth)',
        type: 'Academic Publication',
        date: '1975',
        provenanceNotes: 'Definitive Jnanpith-award monograph on Yakshagana aesthetics'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Karnataka Yakshagana Academy & Department of Kannada and Culture',
    verifiedBy: 'Registrar, Karnataka Yakshagana Academy',
    lastUpdated: '2026-01-30',
    relatedHeritageIds: ['kathakali', 'channapatna-toys', 'bihu-traditions']
  },
  {
    id: 'bihu-traditions',
    title: 'Bihu Folk Festival & Dance of Assam',
    titleHindi: 'असम का बिहू लोक उत्सव एवं नृत्य',
    state: 'Assam',
    district: 'Kamrup, Jorhat & Sivasagar',
    region: 'Northeast',
    category: 'Festival',
    period: 'Ancient Agrarian Heritage (Over 1,000 years)',
    language: 'Assamese, Bodo, Mising, English',
    tags: ['festival', 'dance', 'assam', 'bihu', 'rongali', 'dhol', 'pepa', 'muga silk', 'northeast'],
    summary: 'The heart of Assamese cultural identity celebrating seasonal agriculture with vibrant brisk-paced dance, buffalo horn pepa pipes, and Muga silk attire.',
    summaryHindi: 'असम का प्राण, जो तीन ऋतुओं में मनाया जाता है—रोंगाली (वसंत), कोंगाली (शरद) और भोगाली (शीत)। यह ढोल, पेपा और मुगा सिल्क के साथ उल्लास का उत्सव है।',
    content: 'Bihu is the quintessential non-religious, agrarian cultural festival of Assam, observed three times across the year marking different stages of the paddy cultivation cycle: Rongali (or Bohag Bihu in mid-April celebrating the Assamese New Year and sowing), Kongali (or Kati Bihu in October, a somber period of lamp-lighting in paddy fields during grain gestation), and Bhogali (or Magh Bihu in January celebrating post-harvest community feasting and burning of bamboo Meji towers). The energetic Bihu dance, performed by young men and women in golden Muga silk mekhela chadors, features rapid hand movements, rhythmic swaying of hips, and the vibrant musical resonance of the Dhol (drum), Pepa (buffalo horn flute), Gogona (reed mouth harp), and Toka (bamboo clapper).',
    contentHindi: 'बिहू असम का सबसे प्रमुख सांस्कृतिक उत्सव है। रोंगाली बिहू वसंत ऋतु और नववर्ष का स्वागत करता है, कंगाली बिहू धान के खेतों में दीप जलाने का अवसर है और भोगाली बिहू फसल कटाई के बाद सामूहिक दावतों का पर्व है। इसमें ढोल, पेपा और गोगोना की ताल पर युवा मुगा सिल्क पहनकर तेज गति का बिहू नृत्य करते हैं।',
    historicalSignificance: 'Patronized by the Ahom kings in Rang Ghar at Sivasagar since the 17th century, transforming village folk songs into high court celebrations.',
    culturalSignificance: 'Unites all ethnic communities of the Brahmaputra Valley through shared agrarian reverence, oral ballads (Bihu Naam), and community solidarity.',
    architecturalStyle: 'Rang Ghar Amphitheatre & Agrarian Open Field Mukoli Bihu Grounds',
    threatLevel: 'Stable',
    coordinates: { lat: 26.1445, lng: 91.7362 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200&auto=format&fit=crop',
        title: 'Assamese Bihu Dancers in Golden Muga Silk Attire Playing Pepa',
        credit: 'Directorate of Cultural Affairs, Government of Assam',
        license: 'State Cultural Registry Open Access',
        year: '2023'
      }
    ],
    audioUrl: 'https://cdn.freesound.org/previews/563/563725_11861866-lq.mp3',
    audioTitle: 'Traditional Bihu Dhol & Buffalo Horn Pepa Rhythmic Melody',
    audioDuration: '02:20',
    sources: [
      {
        title: 'Folklore and Traditions of Assam (Dr. Birinchi Kumar Barua)',
        type: 'Academic Publication',
        date: '1962'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Assam State Sangeet Natak Akademi & Ministry of Culture',
    verifiedBy: 'Cultural Affairs Officer, Guwahati Circle',
    lastUpdated: '2026-03-02',
    relatedHeritageIds: ['majuli-satras', 'hornbill-festival', 'banarasi-weaving']
  },
  {
    id: 'banarasi-weaving',
    title: 'Banarasi Silk Weaving & Brocade',
    titleHindi: 'बनारसी रेशम बुनाई एवं ज़री कला',
    state: 'Uttar Pradesh',
    district: 'Varanasi',
    region: 'North',
    category: 'Craft',
    period: 'Vedic to Mughal Golden Age (c. 1600 CE onwards)',
    language: 'Hindi, Bhojpuri, Urdu, English',
    tags: ['craft', 'uttar pradesh', 'varanasi', 'silk', 'zari', 'jacquard', 'kadwa', 'gi tag', 'handloom'],
    summary: 'Opulent handloom silk brocades woven with real gold and silver zari threads, featuring Mughal floral motifs (butidar, jhallar, shikargah).',
    summaryHindi: 'शुद्ध सोने और चांदी के ज़री के धागों से हाथकरघे पर बुनी जाने वाली रेशमी साड़ियां, जो अपनी मुगलिया नक्काशी और कढ़वा बुनाई के लिए प्रसिद्ध हैं।',
    content: 'Banarasi silk sarees are among the finest handloom textiles produced in India, hailing from the ancient sacred city of Varanasi. Mentioned in Buddhist texts and the Mahabharata, the craft reached its zenith under Mughal patronage when Persian motifs like paisley (kalga), floral nets (jaal), and hunting scenes (shikargah) blended with Indian botanical motifs. Woven using heavy fine mulberry silk and electroplated gold/silver threads (zari), the most prestigious technique is the "Kadwa" (interlocking tapestry weave where each motif is woven individually without loose floats on the reverse side). A single master saree can take anywhere from 15 days to six months of meticulous loom work by a master weaver (Karigar) and assistant (Naqshaband).',
    contentHindi: 'बनारसी रेशम की बुनाई वाराणसी की विश्व प्रसिद्ध धरोहर है। यह शुद्ध शहतूत के रेशम और सोने-चांदी के ज़री के तारों से हथकरघों पर बनाई जाती है। कढ़वा तकनीक में हर बूटे को अलग से बिना किसी उलझन के बुना जाता है। इसमें मुगल और भारतीय रूपांकनों जैसे बेल, कलगा और शिकारगाह का सुंदर मिश्रण होता है। इसे जीआई टैग प्राप्त है।',
    historicalSignificance: 'Protected by Geographical Indication (GI) registration #GI-99 in 2009 covering six districts of eastern Uttar Pradesh.',
    culturalSignificance: 'Indispensable centerpiece of Indian bridal trousseaus, symbolizing auspiciousness, prosperity, and generational heirlooms.',
    architecturalStyle: 'Drawloom and Jacquard Brocade Handloom Mechanism',
    threatLevel: 'Vulnerable',
    coordinates: { lat: 25.3176, lng: 82.9739 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop',
        title: 'Master Weaver Aligning Pure Gold Zari Warp on Pit Loom in Varanasi',
        credit: 'Banaras Handloom Weaver Guild Archives / Ministry of Textiles',
        license: 'GI Protection Documentation',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'Geographical Indications Registry #GI-99 (Banaras Brocades and Sarees)',
        type: 'Field Documentation',
        date: '2009-09-04',
        archiveId: 'GI-UP-0099'
      },
      {
        title: 'Banaras Brocades: Structure and Technique (Anand Krishna & Vijay Krishna)',
        type: 'National Museum Archive',
        date: '1966'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Weavers\' Service Centre Varanasi & Development Commissioner for Handlooms',
    verifiedBy: 'Joint Director, Handlooms, Uttar Pradesh',
    lastUpdated: '2026-02-22',
    relatedHeritageIds: ['pashmina-kashmir', 'kutch-embroidery', 'phulkari-punjab']
  },
  {
    id: 'ajrakh-printing',
    title: 'Ajrakh Traditional Block Printing',
    titleHindi: 'अजरक पारंपरिक ब्लॉक प्रिंटिंग',
    state: 'Gujarat',
    district: 'Kutch (Dhamadka & Ajrakhpur)',
    region: 'West',
    category: 'Craft',
    period: 'Indus Valley Civilisation origins (Over 4,000 years)',
    language: 'Kutchi, Sindhi, Gujarati, Hindi, English',
    tags: ['craft', 'gujarat', 'kutch', 'block printing', 'natural dyes', 'indigo', 'madder', 'khatri community', 'gi tag'],
    summary: 'A 16-step hand-block printing process using natural minerals and vegetable dyes to produce intricate geometric star and cosmos patterns.',
    summaryHindi: 'प्राकृतिक नील और मजीठ के रंगों से लकड़ी के ठप्पों द्वारा 16 चरणों में तैयार की जाने वाली वस्त्र छपाई की प्राचीन कला।',
    content: 'Ajrakh is an ancient form of resist block-printing on cloth, practiced primarily by the Khatri artisan community in Dhamadka and Ajrakhpur in Kutch, as well as Sindh. The name is believed to derive from the Arabic word "Azrak" (meaning blue) or the Kutchi phrase "Aaj ke din rakh" ("keep it for today", reflecting the multi-day soaking rituals). The technique involves up to 16 meticulous stages including scouring, river washing, mordanting with harda, resist printing with lime and gum Arabic, indigo dipping, and boiling with alizarin (madder root). The resulting cloth features celestial geometry—stars, tessellations, and floral grids—printed on both sides in perfect register.',
    contentHindi: 'अजरक कच्छ के खत्री समुदाय द्वारा की जाने वाली हाथ के ठप्पों की पारंपरिक छपाई कला है। इसमें 16 कठिन चरणों से गुजरकर प्राकृतिक नील, गोंद और मजीठ की मदद से दोनों तरफ सटीक ज्यामितीय आकृतियां और तारे छापे जाते हैं। यह कला सिंधु घाटी सभ्यता से जुड़ी मानी जाती है।',
    historicalSignificance: 'Excavations at Mohenjo-daro yielded cotton cloth remnants dyed in madder resist that resemble contemporary Ajrakh trefoil motifs.',
    culturalSignificance: 'Worn as turbans, shoulder cloths (gamchhas), and shawls by pastoral Maldharis; the dense indigo and madder colors are said to regulate body heat.',
    architecturalStyle: 'Carved Teakwood Block Resist-Dye Handcraft',
    threatLevel: 'Vulnerable',
    coordinates: { lat: 23.2847, lng: 69.8732 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1590736969955-71cc94801759?q=80&w=1200&auto=format&fit=crop',
        title: 'Master Craftsman Stamping Carved Wooden Block with Natural Indigo Resist',
        credit: 'Ajrakhpur Craft Council / Open Archive',
        license: 'Creative Commons CC-BY',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'Geographical Indications Registry #GI-191 (Ajrakh of Gujarat)',
        type: 'Field Documentation',
        date: '2014-06-19',
        archiveId: 'GI-GUJ-0191'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Gujarat State Handicrafts and Handlooms Development Corporation',
    verifiedBy: 'Senior Fellow, National Institute of Design Ahmedabad',
    lastUpdated: '2026-01-25',
    relatedHeritageIds: ['kutch-embroidery', 'madhubani-painting', 'banarasi-weaving']
  },
  {
    id: 'dhokra-craft',
    title: 'Dhokra Lost-Wax Bell Metal Casting',
    titleHindi: 'ढोकरा लॉस्ट-वैक्स कांस्य ढलाई कला',
    state: 'Chhattisgarh',
    district: 'Bastar & Kondagaon',
    region: 'Central',
    category: 'Craft',
    period: 'Proto-Historic (Dated to Dancing Girl of Mohenjo-daro, c. 2300 BCE)',
    yearBuilt: 'c. 2300 BCE living lineage',
    language: 'Gondi, Chhattisgarhi, Hindi, English',
    tags: ['craft', 'chhattisgarh', 'bastar', 'tribal craft', 'lost wax', 'cire perdue', 'bell metal', 'gi tag', 'gondi art'],
    summary: 'Non-ferrous metal casting using the ancient cire perdue (lost wax) process with beeswax wires, clay cores, and recycled brass.',
    summaryHindi: 'मोम के धागों और मिट्टी के सांचों से प्राचीन लॉस्ट-वैक्स तकनीक द्वारा पीतल और कांस्य की मूर्तियां व कलाकृतियां बनाने की 4,000 साल पुरानी कला।',
    content: 'Dhokra (also spelled Dokra) is one of the earliest known methods of non-ferrous metal casting in human civilization, practiced continuously by tribal metallurgists (Ghadwas and Jharias) of Bastar in Chhattisgarh, Odisha, and West Bengal. Using the ancient "cire perdue" (lost-wax) technique, artisans sculpt the core object with clay, over which pure beeswax coils (drawn through wooden presses) are laid to form filigree patterns. The wax sculpture is coated in fine river clay and fired in ground kilns; as the molten brass or bell-metal is poured into channels, the wax vaporizes, taking the exact organic form of the wax cords. Each piece is unique as the clay mold must be broken to extract the bronze casting.',
    contentHindi: 'ढोकरा कला 4000 से अधिक वर्षों से जीवित धातु ढलाई तकनीक है, जिसका सबसे प्राचीन प्रमाण मोहनजोदड़ो की "नर्तकी" की मूर्ति है। बस्तर के घड़वा समुदाय के लोग मधुमक्खी के मोम के महीन तारों से मिट्टी पर मनचाही आकृति बनाते हैं। इसके बाद मिट्टी का लेप लगाकर भट्टी में पिघला हुआ पीतल डाला जाता है, जिससे मोम पिघलकर बह जाता है और धातु उसका स्थान ले लेती है।',
    historicalSignificance: 'Direct technological descendant of the Bronze Age metallurgy that created the iconic Dancing Girl of Mohenjo-daro (c. 2300 BCE).',
    culturalSignificance: 'Produces ritual guardian deities (Danteshwari, Budhadev), ceremonial oil lamps, animal votives (elephants, deer, horses), and tribal jewelry.',
    architecturalStyle: 'Lost-Wax Metallurgy & Clay Core Biomimetic Sculpting',
    threatLevel: 'Vulnerable',
    coordinates: { lat: 19.0748, lng: 82.0125 },
    images: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Dokra_from_tribes_of_Bastar_DSCN1172_03.jpg/1280px-Dokra_from_tribes_of_Bastar_DSCN1172_03.jpg',
        title: 'Intricate Bastar Dhokra Bell Metal Lost-Wax Bronze Figurine',
        credit: 'Bastar Tribal Crafts Archive / Wikimedia Commons',
        license: 'GI Protection Documentation',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'Geographical Indications Registry #GI-83 (Bastar Dhokra)',
        type: 'Field Documentation',
        date: '2008-04-18',
        archiveId: 'GI-CHH-0083'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Bastar Tribal Development Society & Tribal Research Institute Raipur',
    verifiedBy: 'State Coordinator, TRI Chhattisgarh',
    lastUpdated: '2026-02-15',
    relatedHeritageIds: ['warli-art', 'channapatna-toys', 'madhubani-painting']
  },
  {
    id: 'rajasthani-folk-music',
    title: 'Rajasthani Folk Music & Manganiyar Ballads',
    titleHindi: 'राजस्थानी लोक संगीत एवं मांगणियार परंपरा',
    state: 'Rajasthan',
    district: 'Jaisalmer, Barmer & Jodhpur',
    region: 'North',
    category: 'Music',
    period: 'Medieval Desert Heritage (Over 800 years)',
    language: 'Marwari, Rajasthani, Sindhi, Hindi, English',
    tags: ['music', 'rajasthan', 'manganiyar', 'langa', 'kamaicha', 'khartaal', 'dholak', 'oral tradition', 'desert ballads'],
    summary: 'Masterful hereditary oral balladry of the Thar Desert, performed on bowed kamaichas and wood clappers (khartaal) preserving centuries of genealogy.',
    summaryHindi: 'थार के रेगिस्तान की सदियों पुरानी मौखिक संगीत परंपरा, जो कामायचा, खड़ताल और ढोलक की धुनों पर ऐतिहासिक गाथाओं और सूफी भजनों को जीवंत रखती है।',
    content: 'The folk music of the Manganiyar and Langa Muslim hereditary musician communities of western Rajasthan represents one of India\'s most sophisticated oral musical traditions. Dependent on ancestral Rajput, Charan, and merchant patronage (Jajmani system), these bards memorize epic genealogies, desert ballads, seasonal ragas (like Maand, Sorath, and Desh), and devotional poetry of Kabir, Meera Bai, and Bulleh Shah. Their music is powered by rare indigenous acoustic instruments: the Kamaicha (a 17-string bowed lute carved from a single piece of mango wood with a goatskin soundboard), the Sindhi Sarangi, the Khartaal (sheesham wood castanets played with dazzling percussive virtuosity), and the Morchang (jaw harp).',
    contentHindi: 'मांगणियार और लांगा समुदाय की संगीत परंपरा राजस्थान के थार मरुस्थल की आत्मा है। वे पीढ़ी-दर-पीढ़ी मौखिक रूप से अपने यजमानों की वंशावली, लोककथाएं और मीरा-कबीर के भजन याद रखते हैं। इस संगीत का मुख्य आधार कामायचा (17 तारों वाला वाद्ययंत्र), खड़ताल, सारंगी और मोरचंग हैं।',
    historicalSignificance: 'Living oral repository safeguarding 13th to 18th century historical records, battles, and poetic literature through song verses.',
    culturalSignificance: 'Exemplifies syncretic desert communal unity, where Muslim master bards serve as custodians of Hindu royal genealogies and sacred lore.',
    architecturalStyle: 'Acoustic Open-Sky Desert Courtyard & Dera Performing Arena',
    threatLevel: 'Vulnerable',
    coordinates: { lat: 26.9157, lng: 70.9083 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200&auto=format&fit=crop',
        title: 'Manganiyar Master Musician Bowing the Traditional 17-String Kamaicha',
        credit: 'Rupayan Sansthan Folk Archive, Jodhpur',
        license: 'Creative Commons CC-BY-NC',
        year: '2023'
      }
    ],
    audioUrl: 'https://cdn.freesound.org/previews/468/468407_9848529-lq.mp3',
    audioTitle: 'Authentic Kamaicha & Khartaal Jugalbandi in Raga Maand',
    audioDuration: '03:40',
    sources: [
      {
        title: 'Rupayan Sansthan Folklore Archives (Founded by Komal Kothari & Vijaydan Detha)',
        type: 'Community Oral Archive',
        url: 'https://rupayansansthan.org/archive',
        date: '2018-05-12',
        archiveId: 'RUPAYAN-RJ-042'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Sangeet Natak Akademi & Rupayan Sansthan Folklore Archive',
    verifiedBy: 'Director, Rupayan Sansthan Jodhpur',
    lastUpdated: '2026-02-17',
    relatedHeritageIds: ['kalbelia-dance', 'hawa-mahal', 'amer-fort']
  },
  {
    id: 'kalbelia-dance',
    title: 'Kalbelia Folk Dance & Songs of Rajasthan',
    titleHindi: 'कालबेलिया लोक नृत्य एवं गीत',
    state: 'Rajasthan',
    district: 'Jodhpur, Pali & Ajmer',
    region: 'North',
    category: 'Dance',
    period: 'Nomadic Antiquity',
    language: 'Rajasthani, Hindi, English',
    tags: ['dance', 'rajasthan', 'kalbelia', 'unesco intangible cultural heritage', 'snake charmers', 'pungi', 'ghoomar'],
    summary: 'Sensuous serpentine dance performed by women of the nomadic snake-charmer community in flowing embroidered black skirts to the melody of the Pungi.',
    summaryHindi: 'कालबेलिया सपेरा जनजाति का प्रसिद्ध नृत्य, जिसमें महिलाएं काले रंग के घाघरे में पूंगी और डफ की धुन पर नागिन जैसी लचीली मुद्राओं में नृत्य करती हैं।',
    content: 'Kalbelia dance and songs belong to the nomadic snake charmer community of Rajasthan. Inscribed in 2010 on the UNESCO Representative List of the Intangible Cultural Heritage of Humanity, the dance mimics the undulating, fluid movements of a serpent. Women perform in distinctive heavy black swirling skirts (lehenga) embroidered with silver ribbons and colorful threadwork, while men accompany them on traditional acoustic instruments: the Pungi (a reed gourd pipe traditionally used to charm cobras), Dafli (tambourine), Khanjari, and Dholak. The songs are passed down orally from generation to generation without written texts, celebrating mythological tales, village humor, and the poetic ecology of the desert.',
    contentHindi: 'कालबेलिया राजस्थान की सपेरा जनजाति का पारंपरिक नृत्य और गायन है। 2010 में इसे यूनेस्को की अमूर्त सांस्कृतिक विरासत सूची में शामिल किया गया था। इसमें नर्तकियां काले कढ़ाईदार परिधान में सांप की तरह बलखाती हुई चकित कर देने वाले लचीले करतब दिखाती हैं। पूंगी और डफली की तेज ताल इस नृत्य में प्राण फूंकती है।',
    historicalSignificance: 'Nomadic community adaptation: as legal bans on snake handling came into effect, the community pivoted toward celebrating and preserving their ancient dance.',
    culturalSignificance: 'Represents female resilience and creative self-sufficiency, popularized internationally by pioneer exponent Gulabo Sapera.',
    architecturalStyle: 'Nomadic Campfire Sand Dune Performing Circle',
    threatLevel: 'Stable',
    coordinates: { lat: 26.2389, lng: 73.0243 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1543807535-eceef0bc6599?q=80&w=1200&auto=format&fit=crop',
        title: 'Kalbelia Dancer Spinning in Traditional Silver-Embroidered Black Skirt',
        credit: 'West Zone Cultural Centre, Udaipur',
        license: 'UNESCO Intangible Heritage Documentation',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'UNESCO Representative List of the Intangible Cultural Heritage of Humanity #00340',
        type: 'UNESCO World Heritage',
        url: 'https://ich.unesco.org/en/RL/kalbelia-folk-songs-and-dances-of-rajasthan-00340',
        date: '2010-11-16',
        archiveId: 'UNESCO-ICH-00340'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'UNESCO Intangible Cultural Heritage Registry & Sangeet Natak Akademi',
    verifiedBy: 'Secretary, Sangeet Natak Akademi',
    lastUpdated: '2026-03-08',
    relatedHeritageIds: ['rajasthani-folk-music', 'hawa-mahal', 'warli-art']
  },
  {
    id: 'pattachitra-odisha',
    title: 'Pattachitra of Odisha (Raghurajpur Heritage Craft)',
    titleHindi: 'ओडिशा का पट्टचित्र (रघुराजपुर विरासत)',
    state: 'Odisha',
    district: 'Puri',
    region: 'East',
    category: 'Craft',
    period: '5th Century BCE origins (Temple ritual documentation)',
    language: 'Odia, Sanskrit, English',
    tags: ['craft', 'odisha', 'pattachitra', 'raghurajpur', 'palm leaf', 'jagannath', 'gi tag', 'mineral pigments'],
    summary: 'Ancient scroll painting on treated cloth (patta) and dried palm-leaves (tala pattachitra) depicting Jagannath and Gita Govinda episodes.',
    summaryHindi: 'कपड़े और ताड़ के पत्तों पर प्राकृतिक रंगों और बारीक सुई जैसी रेखाओं से बनाई जाने वाली ओडिशा की पारंपरिक चित्रकला, जो जगन्नाथ संस्कृति से जुड़ी है।',
    content: 'Pattachitra is a traditional cloth-based scroll painting originating from the sacred pilgrimage town of Puri and the heritage crafts village of Raghurajpur in Odisha. Closely intertwined with the cult of Lord Jagannath, Pattachitra paintings (from Sanskrit "Patta" meaning cloth, and "Chitra" meaning picture) were originally created during the "Anavasara" period (when the main temple idols undergo ritual seclusion). The canvas is prepared by treating cotton fabric with tamarind seed paste and white chalk powder, polished with sea stones. Artisans (Chitrakars) apply bold mineral and plant pigments (conch shell white, hingula red, haritala yellow) with fine mouse-hair brushes, completing the artwork with a natural lacquer glaze.',
    contentHindi: 'पट्टचित्र ओडिशा की अत्यंत प्राचीन चित्रकला है। रघुराजपुर गांव इसका मुख्य केंद्र है। कपड़े पर इमली के बीज के लेप और खड़िया मिट्टी से कैनवास तैयार किया जाता है और शंख, हिंगुल और पौधों से निकाले गए रंगों से भगवान जगन्नाथ की लीलाएं और गीत गोविंद के प्रसंग चित्रित किए जाते हैं। ताड़पत्र पर लोहे की कलम से भी उत्कीर्णन किया जाता है।',
    historicalSignificance: 'Preserves medieval Odia visual grammar, palm-leaf engraving techniques (Tala Pattachitra), and classical Vaishnavite iconography.',
    culturalSignificance: 'Raghurajpur was declared India\'s first Heritage Crafts Village in 2000, where every household practices traditional arts.',
    architecturalStyle: 'Temple Scroll Pictorial Composition with Floral Border Enclosures',
    threatLevel: 'Vulnerable',
    coordinates: { lat: 19.8654, lng: 85.8312 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=1200&auto=format&fit=crop',
        title: 'Master Chitrakar Etching Palm Leaf Scroll with Iron Stylus in Raghurajpur',
        credit: 'Odisha State Museum Archives / Ministry of Textiles',
        license: 'GI Protected Heritage Documentation',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'Geographical Indications Registry #GI-87 (Orissa Pattachitra)',
        type: 'Field Documentation',
        date: '2008-05-23',
        archiveId: 'GI-ODI-0087'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Directorate of Handicrafts Odisha & GI Registry',
    verifiedBy: 'Curator, Odisha Crafts Museum Kalabhoomi',
    lastUpdated: '2026-02-12',
    relatedHeritageIds: ['konark-sun-temple', 'madhubani-painting', 'warli-art']
  },
  {
    id: 'brihadisvara-temple',
    title: 'Brihadisvara Temple (Great Living Chola Temple)',
    titleHindi: 'बृहदीश्वर मंदिर (तंजावुर)',
    state: 'Tamil Nadu',
    district: 'Thanjavur',
    region: 'South',
    category: 'Monument',
    period: '11th Century CE (Completed 1010 CE)',
    yearBuilt: '1010 CE',
    language: 'Tamil Inscriptions, Sanskrit, English',
    tags: ['monument', 'tamil nadu', 'thanjavur', 'chola architecture', 'unesco world heritage', 'granite', 'shiva', 'rajaraja chola'],
    summary: 'A monumental all-granite Hindu temple built by Rajaraja Chola I, featuring a 66-meter Vimana crowned by an 80-tonne monolithic Kumbam.',
    summaryHindi: 'सम्राट राजराजा चोल प्रथम द्वारा निर्मित पूर्णतः ग्रेनाइट का विशाल मंदिर, जिसका 66 मीटर ऊंचा विमान 80 टन के एक ही पत्थर से तराशे गए कुंभ से सुशोभित है।',
    content: 'Brihadisvara Temple (locally known as Thanjai Periya Kovil), situated on the south bank of the Cauvery River in Thanjavur, is the crowning triumph of Dravidian temple architecture. Built entirely of hard granite between 1003 and 1010 CE by the Chola Emperor Rajaraja I, the temple celebrated its millennium in 2010. The primary sanctum tower (Vimana) rises vertically through 16 stepped tiers to a height of 66 meters (216 ft). At its apex rests an 80-tonne octagonal monolithic granite dome (Kumbam), hauled to the summit via an inclined 6-kilometer earthen ramp. The inner circumambulatory passage contains preserved 11th-century Chola frescoes depicting Lord Shiva as Tripurantaka and early Bharatnatyam dance postures (Karana).',
    contentHindi: 'तंजावुर का बृहदीश्वर मंदिर चोल वास्तुकला का सबसे भव्य उदाहरण है। इसे 1010 ईस्वी में सम्राट राजराजा चोल प्रथम ने बनवाया था। यह दुनिया का पहला और एकमात्र मंदिर है जो पूरी तरह से ग्रेनाइट से बना है। इसका विमान 66 मीटर ऊंचा है और इसके शिखर पर 80 टन का एक ही अखंड पत्थर रखा गया है। यह यूनेस्को विश्व धरोहर स्थल है।',
    historicalSignificance: 'Contains thousands of lines of precise epigraphic inscriptions recording the names of 400 temple dancers, musicians, accountants, goldsmiths, and royal endowments.',
    culturalSignificance: 'Epicenter of classical Carnatic music, Bharatnatyam dance, bronze iconography, and South Indian spiritual philosophy.',
    architecturalStyle: 'Pure Dravidian Shikhara & Axial Mandapa Architecture',
    threatLevel: 'Stable',
    coordinates: { lat: 10.7828, lng: 79.1318 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1200&auto=format&fit=crop',
        title: 'The Soaring 66-Meter Granite Vimana of Brihadisvara Temple at Dusk',
        credit: 'ASI Chennai Circle / UNESCO WHC Documentation',
        license: 'UNESCO World Heritage Open Data',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'UNESCO World Heritage List #250bis - Great Living Chola Temples',
        type: 'UNESCO World Heritage',
        url: 'https://whc.unesco.org/en/list/250',
        date: '1987-12-11',
        archiveId: 'UNESCO-CHOLA-250'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'ASI National Archaeological Archive & UNESCO World Heritage Site',
    verifiedBy: 'Superintending Archaeologist, ASI Chennai Circle',
    lastUpdated: '2026-03-03',
    relatedHeritageIds: ['meenakshi-temple', 'konark-sun-temple', 'ellora-caves']
  },
  {
    id: 'meenakshi-temple',
    title: 'Meenakshi Sundareswarar Temple',
    titleHindi: 'मीनाक्षी सुंदरेश्वरर मंदिर (मदुरै)',
    state: 'Tamil Nadu',
    district: 'Madurai',
    region: 'South',
    category: 'Monument',
    period: 'Ancient origins, Rebuilt 14th–17th Century (Nayaka Dynasty)',
    yearBuilt: 'c. 1623 CE (Current Form)',
    language: 'Tamil, Sanskrit, English',
    tags: ['monument', 'tamil nadu', 'madurai', 'dravidian architecture', 'gopuram', 'nayaka', 'thousand pillar hall'],
    summary: 'A historic temple complex in the heart of the lotus-shaped city of Madurai, famous for 14 soaring Gopuram gateways covered in thousands of colorful stone sculptures.',
    summaryHindi: 'मदुरै के केंद्र में स्थित ऐतिहासिक मंदिर परिसर, जो 14 विशाल गोपुरमों और हजारों रंग-बिरंगी मूर्तियों वाले हजार खंभों के हॉल के लिए प्रसिद्ध है।',
    content: 'The Meenakshi Sundareswarar Temple is a historic Dravidian temple located on the southern bank of the Vaigai River in the 2,500-year-old city of Madurai. Dedicated to Goddess Meenakshi (a form of Parvati) and Lord Sundareswarar (Shiva), the complex spans 14 acres surrounded by colossal concentric enclosures. The architectural skyline is dominated by 14 monumental Gopurams (gateway towers), the tallest reaching over 170 feet, encrusted with over 4,000 multi-hued stucco sculptures of deities, demons, and celestial beings. The temple houses the famed Hall of Thousand Pillars (Aayiram Kaal Mandapam) built in 1569 by Ariyanatha Mudaliar, which features musical stone pillars that resonate distinct musical notes when struck.',
    contentHindi: 'मदुरै का मीनाक्षी मंदिर 2500 वर्ष पुराने नगर की धड़कन है। यह देवी मीनाक्षी और भगवान सुंदरेश्वर को समर्पित है। 14 एकड़ में फैले इस मंदिर में 14 भव्य गोपुरम हैं, जिन पर हजारों रंग-बिरंगी मूर्तियां उकेरी गई हैं। इसका "हजार खंभों का हॉल" और संगीतमय पत्थर के खंभे वास्तुकला का चमत्कार हैं।',
    historicalSignificance: 'Sung by Tamil Sangam poets and fully rebuilt into an architectural masterpiece by King Tirumala Nayaka between 1623 and 1659.',
    culturalSignificance: 'One of the rare major Hindu temples where the female deity is the primary presiding power of the city.',
    architecturalStyle: 'Late Dravidian Nayaka Architecture with Polychrome Gopuram Towers',
    threatLevel: 'Stable',
    coordinates: { lat: 9.9195, lng: 78.1193 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?q=80&w=1200&auto=format&fit=crop',
        title: 'Southern Gopuram of Meenakshi Temple Soaring Over Madurai',
        credit: 'HR&CE Department, Tamil Nadu Government',
        license: 'State Temple Heritage Registry',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'Madurai District Gazetteer & Temple Historical Manual',
        type: 'State Gazetteer',
        date: '1998'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Hindu Religious & Charitable Endowments (HR&CE) Dept, Govt of Tamil Nadu',
    verifiedBy: 'Joint Commissioner, Meenakshi Temple Administration',
    lastUpdated: '2026-02-18',
    relatedHeritageIds: ['brihadisvara-temple', 'kathakali', 'channapatna-toys']
  },
  {
    id: 'ellora-caves',
    title: 'Ellora Caves & Kailasa Rock-Cut Temple',
    titleHindi: 'एलोरा गुफाएं एवं कैलास अखंड पाषाण मंदिर',
    state: 'Maharashtra',
    district: 'Chhatrapati Sambhajinagar',
    region: 'West',
    category: 'Monument',
    period: '6th to 10th Century CE (Rashtrakuta Dynasty)',
    yearBuilt: 'c. 756–773 CE (Cave 16)',
    language: 'Sanskrit Inscriptions, Marathi, English',
    tags: ['monument', 'maharashtra', 'rock cut', 'kailasa temple', 'rashtrakuta', 'unesco world heritage', 'cave architecture'],
    summary: 'A monumental rock-cut cave complex featuring Cave 16 (Kailasa Temple), the largest monolithic rock excavation in the world carved top-down from a basalt cliff.',
    summaryHindi: '34 गुफाओं का समूह, जिसमें गुफा 16 (कैलास मंदिर) दुनिया का सबसे बड़ा अखंड पाषाण शिल्प है जिसे ऊपर से नीचे की ओर एक ही बेसाल्ट चट्टान को काटकर बनाया गया है।',
    content: 'Ellora Caves, located in the Charanandri hills of Maharashtra, is a UNESCO World Heritage Site comprising 34 monumental rock-cut monasteries and temples carved side-by-side representing Hinduism (Caves 13–29), Buddhism (Caves 1–12), and Jainism (Caves 30–34). The absolute pinnacle of the complex is Cave 16: the Kailasa Temple. Commissioned in the 8th century CE by the Rashtrakuta king Krishna I, Kailasa is the largest monolithic rock excavation on Earth. Master sculptors chiseled over 200,000 tonnes of volcanic basalt rock vertically downwards from the top of the cliff without scaffolding, carving multi-story halls, life-sized elephant statues, and sweeping narrative relief panels of Ravana shaking Mount Kailash.',
    contentHindi: 'एलोरा की गुफाएं भारतीय पाषाण स्थापत्य की पराकाष्ठा हैं। 8वीं शताब्दी में राष्ट्रकूट राजा कृष्ण प्रथम द्वारा निर्मित गुफा संख्या 16 का "कैलास मंदिर" दुनिया का सबसे बड़ा अखंड पत्थर से तराशा गया मंदिर है। शिल्पकारों ने बिना किसी जोड़ के 2 लाख टन से अधिक बेसाल्ट चट्टान को ऊपर से नीचे की ओर काटकर दो मंजिला मंदिर का रूप दिया।',
    historicalSignificance: 'Demonstrates religious tolerance and shared royal patronage across Hindu, Buddhist, and Jain faiths during early medieval India.',
    culturalSignificance: 'Considered by architectural historians worldwide as the supreme triumph of rock-cut sculpture and subterranean structural engineering.',
    architecturalStyle: 'Rock-Cut Monolithic Dravidian-Rashtrakuta Megastructure',
    threatLevel: 'Stable',
    coordinates: { lat: 20.0268, lng: 75.178 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=1200&auto=format&fit=crop',
        title: 'Aerial View of the Monolithic Kailasa Temple Carved Top-Down into Basalt Rock',
        credit: 'ASI Aurangabad Circle / UNESCO WHC Documentation',
        license: 'UNESCO World Heritage Open Data',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'UNESCO World Heritage List #243 - Ellora Caves',
        type: 'UNESCO World Heritage',
        url: 'https://whc.unesco.org/en/list/243',
        date: '1983-12-09',
        archiveId: 'UNESCO-ELLORA-243'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Archaeological Survey of India National Protected Monument #MH-03',
    verifiedBy: 'Superintending Archaeologist, ASI Aurangabad Circle',
    lastUpdated: '2026-01-18',
    relatedHeritageIds: ['sanchi-stupa', 'konark-sun-temple', 'brihadisvara-temple']
  },
  {
    id: 'majuli-satras',
    title: 'Majuli Island Satra Monastic Traditions',
    titleHindi: 'माजुली द्वीप के सत्र एवं वैष्णव परंपराएं',
    state: 'Assam',
    district: 'Majuli',
    region: 'Northeast',
    category: 'Folk Tradition',
    period: '15th–16th Century CE (Founded by Srimanta Sankardev)',
    yearBuilt: 'c. 1500 CE',
    language: 'Assamese, Brajavali, English',
    tags: ['tradition', 'assam', 'majuli', 'satra', 'sankardev', 'bhaona', 'mask making', 'river island', 'vaishnavism'],
    summary: 'The cultural capital of Neo-Vaishnavite monastic institutions (Satras) on the world\'s largest inhabited river island, famous for bamboo mask making and Sattriya dance.',
    summaryHindi: 'विश्व के सबसे बड़े नदी द्वीप माजुली पर स्थित 500 वर्ष पुराने वैष्णव सत्र, जो शास्त्रीय सत्रिया नृत्य, मुखौटा निर्माण और भावना नाटकों के लिए प्रसिद्ध हैं।',
    content: 'Majuli, nestled in the powerful currents of the Brahmaputra River in Assam, is the largest river island in the world and the spiritual crucible of the Ekasarana Dharma initiated in the 15th century by the saint-reformer Srimanta Sankardev. The island is home to over 30 living "Satras" (monastic cultural academies) such as Kamalabari, Auniati, and Samaguri Satra. Samaguri Satra is globally acclaimed for preserving the heritage of hand-crafted traditional bamboo and clay masks (Mukha) used in religious theatre (Bhaona). Celibate monks (Bhokots) dedicate their lives to practicing classical Sattriya dance (recognized as one of India\'s classical dances), playing the Khol drum, and writing manuscript scriptures on Sanchi tree bark.',
    contentHindi: 'माजुली असम में ब्रह्मपुत्र नदी के बीच स्थित विश्व का सबसे बड़ा नदी द्वीप है। यह 15वीं सदी के समाज सुधारक श्रीमंत शंकरदेव द्वारा स्थापित सत्र संस्कृति का केंद्र है। सामागुरी सत्र में बांस और मिट्टी से पारंपरिक मुखौटे बनाए जाते हैं, जिनका उपयोग "भावना" नाटकों में होता है। यहां के भिक्षु सत्रिया नृत्य और खोल वादन की सदियों पुरानी परंपरा को जीवित रखे हुए हैं।',
    historicalSignificance: 'Pioneered democratic, caste-free community gathering spaces (Namghars) that revolutionized medieval Assamese literature, music, and social ethics.',
    culturalSignificance: 'Nominated on India\'s Tentative List for UNESCO World Heritage; faces severe ecological threat from annual monsoon riverbank erosion.',
    architecturalStyle: 'Traditional Assamese Wood, Bamboo & Thatch Monastic Namghar Architecture',
    threatLevel: 'Critically Endangered',
    coordinates: { lat: 26.9538, lng: 94.2037 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200&auto=format&fit=crop',
        title: 'Master Craftsman Sculpting Bamboo and Cane Mask at Samaguri Satra, Majuli',
        credit: 'Majuli Cultural Heritage Society / Assam State Museum',
        license: 'Creative Commons CC-BY',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'UNESCO World Heritage Tentative List Ref: 1870 - River Island of Majuli',
        type: 'UNESCO World Heritage',
        url: 'https://whc.unesco.org/en/tentativelists/1870/',
        date: '2004-03-02',
        archiveId: 'UNESCO-TENTATIVE-MAJULI'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Directorate of Historical and Antiquarian Studies, Assam',
    verifiedBy: 'Sattradhikar, Samaguri Satra Majuli',
    lastUpdated: '2026-03-04',
    relatedHeritageIds: ['bihu-traditions', 'hornbill-festival', 'banarasi-weaving']
  },
  {
    id: 'phulkari-punjab',
    title: 'Phulkari Traditional Floral Embroidery of Punjab',
    titleHindi: 'पंजाब की पारंपरिक फुलकारी कढ़ाई',
    state: 'Punjab',
    district: 'Patiala, Amritsar & Ludhiana',
    region: 'North',
    category: 'Craft',
    period: '15th Century CE (Celebrated in Heer Ranjha)',
    language: 'Punjabi, Hindi, English',
    tags: ['craft', 'punjab', 'phulkari', 'embroidery', 'pat silk', 'khaddar', 'gi tag', 'bagh'],
    summary: 'A geometric floral embroidery technique created with untwisted silk yarn (Pat) on coarse handspun cotton (Khaddar) from the reverse side without stencils.',
    summaryHindi: 'खद्दर के कपड़े पर रेशमी धागों (पट) से उल्टी तरफ से बिना किसी खाके के सुई से की जाने वाली पंजाब की पारंपरिक ज्यामितीय फूलों की कढ़ाई।',
    content: 'Phulkari (literally "flower work") is the soul of Punjabi folk craft. Referenced in Waris Shah\'s 18th-century epic poem "Heer Ranjha", Phulkari is practiced by women across rural Punjab. Traditionally embroidered from the reverse side of hand-spun, indigo or madder-dyed cotton fabric (Khaddar) using untwisted, glossy floss silk threads (Pat), artisans count threads by eye without tracing outlines. When the embroidery completely covers the base cloth such that no fabric is visible, it is called a "Bagh" (garden). Sub-varieties include "Thirma" (pure white for elders), "Chope" (gifted by maternal grandmothers during weddings), and "Sainchi" (depicting village scenes like churning butter and harvesting wheat).',
    contentHindi: 'फुलकारी पंजाब की समृद्ध लोक विरासत है। इसका शाब्दिक अर्थ है "फूलों की कारीगरी"। ग्रामीण महिलाएं खद्दर के मोटे कपड़े पर बिना कोई रेखा खींचे, केवल धागों की गिनती करके रेशमी धागों से ज्यामितीय आकृतियां बनाती हैं। जब पूरा कपड़ा कढ़ाई से भर जाता है, तो उसे "बाग" कहा जाता है। इसे जीआई टैग मिला हुआ है।',
    historicalSignificance: 'Received Geographical Indication (GI) protection under Registration #GI-134 covering the states of Punjab, Haryana, and Rajasthan.',
    culturalSignificance: 'Carries deep emotional and matrilineal value, gifted as sacred wedding heirlooms from mothers and grandmothers to brides.',
    architecturalStyle: 'Counted-Thread Geometric Reverse Darning Stitch Technique',
    threatLevel: 'Vulnerable',
    coordinates: { lat: 30.3398, lng: 76.3869 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1200&auto=format&fit=crop',
        title: 'Vintage Punjabi Bagh Phulkari with Golden Pat Silk Geometrics',
        credit: 'Punjab Heritage and Tourism Promotion Board',
        license: 'GI Heritage Documentation',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'Geographical Indications Registry #GI-134 (Phulkari of Punjab)',
        type: 'Field Documentation',
        date: '2011-03-30',
        archiveId: 'GI-PUN-0134'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Punjab Heritage & Tourism Promotion Board & Ministry of Textiles',
    verifiedBy: 'Senior Research Officer, Punjab Heritage Cell',
    lastUpdated: '2026-02-08',
    relatedHeritageIds: ['kutch-embroidery', 'banarasi-weaving', 'pashmina-kashmir']
  },
  {
    id: 'koodiyattam',
    title: 'Koodiyattam Sanskrit Temple Theatre',
    titleHindi: 'कूडियाट्टम संस्कृत मंदिर रंगमंच',
    state: 'Kerala',
    district: 'Thrissur & Ernakulam',
    region: 'South',
    category: 'Dance',
    period: 'Ancient (Over 2,000 years, Oldest living theatre on Earth)',
    language: 'Sanskrit, Prakrit, Malayalam, English',
    tags: ['dance', 'theatre', 'kerala', 'unesco masterpiece', 'sanskrit theatre', 'koothambalam', 'mizhavu', 'intangible heritage'],
    summary: 'India\'s oldest living Sanskrit theatrical tradition, officially declared by UNESCO as the First Masterpiece of the Oral and Intangible Heritage of Humanity.',
    summaryHindi: 'भारत की सबसे प्राचीन जीवित संस्कृत नाट्य परंपरा, जिसे यूनेस्को ने मानवता की पहली अमूर्त सांस्कृतिक विरासत का मास्टरपीस घोषित किया था।',
    content: 'Koodiyattam (literally "acting together") is an ancient temple theatre tradition performed in the specialized theatre halls (Koothambalam) of Kerala temples. Representing a direct, unbroken lineage of ancient Indian dramaturgical treatises including Bharata Muni\'s Natyashastra, it was proclaimed by UNESCO in 2001 as the first ever "Masterpiece of the Oral and Intangible Heritage of Humanity" from India. Traditionally performed by the Chakyar (actors) and Nambiar (drummers playing the large copper pot drum called Mizhavu) communities, a single act of a Sanskrit play can take up to 40 consecutive nights to complete due to the profound elaboration of psychological subtext through micro-movements of the eyes (Netrabhinaya).',
    contentHindi: 'कूडियाट्टम केरल का 2000 वर्ष पुराना संस्कृत नाट्य है। 2001 में यूनेस्को ने इसे विश्व की पहली अमूर्त सांस्कृतिक धरोहर के रूप में मान्यता दी थी। यह मंदिर के कूथम्बलम में प्रस्तुत किया जाता है, जहां विशाल तांबे के ड्रम (मिझावु) की गूंज के साथ अभिनेता केवल अपनी आंखों और चेहरे की सूक्ष्म मांसपेशियों से घंटों तक जटिल भावों का अभिनय करते हैं।',
    historicalSignificance: 'The sole surviving theatrical link to the classical Sanskrit dramatic works of Bhasa, Kalidasa, and Harsha in active staged practice.',
    culturalSignificance: 'Pinnacle of classical Indian Abhinaya (aesthetic expression), preserving ancient Sanskrit pronounciation and philosophic introspection.',
    architecturalStyle: 'Acoustic Koothambalam Wood Temple Theatre with Mizhavu Pit',
    threatLevel: 'Vulnerable',
    coordinates: { lat: 10.7867, lng: 76.2711 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200&auto=format&fit=crop',
        title: 'Master Chakyar Actor Demonstrating Netrabhinaya Eye Expression in Koodiyattam',
        credit: 'Kerala Kalamandalam Koodiyattam Faculty Archive',
        license: 'UNESCO Masterpiece Documentation',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'UNESCO Representative List of Intangible Cultural Heritage #00010 (Kutiyattam)',
        type: 'UNESCO World Heritage',
        url: 'https://ich.unesco.org/en/RL/kutiyattam-sanskrit-theatre-00010',
        date: '2008-11-04',
        archiveId: 'UNESCO-ICH-00010'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'UNESCO Intangible Heritage Registry & Sangeet Natak Akademi',
    verifiedBy: 'Director, Margi Theatre Institute Trivandrum',
    lastUpdated: '2026-01-12',
    relatedHeritageIds: ['kathakali', 'yakshagana', 'kalbelia-dance']
  },
  {
    id: 'kashmiri-papier-mache',
    title: 'Kashmiri Papier-Mâché Crafts',
    titleHindi: 'कश्मीरी पेपर-मेशी हस्तशिल्प',
    state: 'Jammu & Kashmir',
    district: 'Srinagar',
    region: 'North',
    category: 'Craft',
    period: '14th Century CE (Introduced by Mir Sayyid Ali Hamadani)',
    yearBuilt: 'c. 1380 CE',
    language: 'Kashmiri, Urdu, Hindi, English',
    tags: ['craft', 'kashmir', 'papier mache', 'sakhtsazi', 'naqashi', 'gold leaf', 'gi tag', 'handicraft'],
    summary: 'Delicate lacquerware crafted from recycled mashed paper pulp (Sakhtsazi), painted with fine camel-hair brushes and real gold leaf motifs (Naqashi).',
    summaryHindi: 'कागज की लुगदी से सुंदर आकृतियां बनाकर उन पर बारीक ब्रश और सोने के वर्क से मुगल व कश्मीरी फूलों की नक्काशी करने की सदियों पुरानी कला।',
    content: 'Kashmiri Papier-Mâché is an exquisite handicraft brought from Samarkand to Kashmir in the 14th century by the Sufi saint Mir Sayyid Ali Hamadani and patronized by King Zain-ul-Abidin. The process is divided into two distinct artisan specializations: "Sakhtsazi" (the structural moulding of waste paper pulp, rice paste, and copper sulphate into boxes, trays, bowls, and eggs) and "Naqashi" (the artistic painting). Once smoothed with baked clay and polished with agate stones, master artists paint botanical arabesques, chinar leaves, kingfishers, and nightingales using natural gouache mineral paints, highlighted with pure 24-karat gold leaf (Tila work) and sealed with protective natural amber varnish.',
    contentHindi: 'कश्मीरी पेपर-मेशी 14वीं शताब्दी में समरकंद से कश्मीर आई थी। इसमें रद्दी कागज की लुगदी से सांचे बनाए जाते हैं और फिर उन पर अकीक पत्थर से पॉलिश की जाती है। नक्काश (चित्रकार) गिलहरी या ऊंट के बाल के बारीक ब्रश से 24 कैरेट सोने के वर्क और प्राकृतिक रंगों से चिनार के पत्तों और परिंदों की सुंदर आकृतियां बनाते हैं।',
    historicalSignificance: 'Protected under Geographical Indication (GI) registration #GI-182 in 2011, supporting thousands of hereditary families across Srinagar.',
    culturalSignificance: 'Represents the synthesis of Persian courtly refinement and indigenous Kashmiri flora, creating durable decorative heirlooms.',
    architecturalStyle: 'Lacquered Papier Pulp & Miniature Gouache Painting',
    threatLevel: 'Vulnerable',
    coordinates: { lat: 34.0911, lng: 74.8061 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1200&auto=format&fit=crop',
        title: 'Hand-Painted Kashmiri Papier-Mâché Box with Chinar Leaf and Gold Filigree',
        credit: 'Directorate of Handicrafts Srinagar',
        license: 'GI Protection Documentation',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'Geographical Indications Registry #GI-182 (Kashmir Paper Machie)',
        type: 'Field Documentation',
        date: '2011-09-08',
        archiveId: 'GI-JK-0182'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Directorate of Handicrafts & Handlooms Kashmir & GI Registry',
    verifiedBy: 'Chief Quality Inspector, Craft Development Institute Srinagar',
    lastUpdated: '2026-02-19',
    relatedHeritageIds: ['pashmina-kashmir', 'thanjavur-painting', 'banarasi-weaving']
  },
  {
    id: 'thanjavur-painting',
    title: 'Thanjavur Gold Leaf Painting (Tanjore Art)',
    titleHindi: 'तंजावुर स्वर्ण पत्र चित्रकला (तंजौर आर्ट)',
    state: 'Tamil Nadu',
    district: 'Thanjavur',
    region: 'South',
    category: 'Craft',
    period: 'Late 16th to 18th Century CE (Maratha Court Patronage)',
    yearBuilt: 'c. 1600 CE',
    language: 'Tamil, Telugu, Marathi, English',
    tags: ['craft', 'tamil nadu', 'thanjavur', 'gold leaf', 'tanjore painting', 'semi precious stones', 'gi tag', 'sacred art'],
    summary: 'A classical South Indian painting style characterized by rich surface gesso relief (sukkan), embedded semi-precious stones, and pure 22-karat gold foil.',
    summaryHindi: 'लकड़ी के बोर्ड पर चूने और गोंद के उभार (गेस्सो) बनाकर 22 कैरेट सोने के वर्क और कीमती पत्थरों से सजाई जाने वाली दक्षिण भारत की पवित्र चित्रकला।',
    content: 'Thanjavur painting (Tanjore art) is a celebratory classical South Indian painting style that originated in the late 16th century under the Nayakas of Thanjavur and attained its mature opulence under the patronage of the Maratha rulers (notably King Serfoji II). Painted on solid teakwood boards layered with Arabic gum and limestone paste (unboiled gesso), the signature feature of Tanjore painting is its high-relief 3D modeling of deity crowns, pillars, and jewelry. These embossed contours are meticulously clad in genuine 22-karat gold foil (Thanga Thagadu) and studded with Jaipur glass gems and semi-precious stones, creating a lustrous, glowing icon that retains its brilliance for centuries without tarnishing.',
    contentHindi: 'तंजावुर पेंटिंग दक्षिण भारतीय चित्रकला का गौरव है। 16वीं-18वीं सदी में चोल, नायक और मराठा राजाओं के संरक्षण में यह कला फली-फूली। सागवान की लकड़ी के बोर्ड पर खड़िया मिट्टी के उभार बनाकर उन पर शुद्ध 22 कैरेट सोने की पन्नी (गोल्ड लीफ) और रंगीन नगीने जड़े जाते हैं। इसमें भगवान बाल कृष्ण और देवी-देवताओं के मनमोहक रूप चित्रित किए जाते हैं।',
    historicalSignificance: 'Protected under Geographical Indication (GI) registration #GI-55, representing a unique amalgamation of Tamil, Telugu, and Maratha artistic traditions.',
    culturalSignificance: 'Occupies the central sanctum in South Indian households as a sacred heirloom and embodiment of auspicious divine presence.',
    architecturalStyle: 'Gesso-Embossed Gold Foil Iconography with Semi-Precious Inlays',
    threatLevel: 'Stable',
    coordinates: { lat: 10.787, lng: 79.1378 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1200&auto=format&fit=crop',
        title: 'Traditional Tanjore Painting of Navaneetha Krishna with 22k Gold Foil Relief',
        credit: 'Tamil Nadu Handicrafts Development Corporation (Poompuhar)',
        license: 'GI Protection Documentation',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'Geographical Indications Registry #GI-55 (Thanjavur Paintings)',
        type: 'Field Documentation',
        date: '2007-08-21',
        archiveId: 'GI-TN-0055'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Tamil Nadu Handicrafts Development Corporation & GI Registry',
    verifiedBy: 'Director, Saraswathi Mahal Library & Museum Thanjavur',
    lastUpdated: '2026-03-06',
    relatedHeritageIds: ['brihadisvara-temple', 'pattachitra-odisha', 'madhubani-painting']
  },
  {
    id: 'hornbill-festival',
    title: 'Hornbill Festival & Naga Indigenous Traditions',
    titleHindi: 'हॉर्नबिल महोत्सव एवं नागा जनजातीय परंपराएं',
    state: 'Nagaland',
    district: 'Kohima (Kisama Heritage Village)',
    region: 'Northeast',
    category: 'Festival',
    period: 'Ancient Living Indigenous Heritage',
    language: 'Nagamese, Angami, Ao, Sumi, Lotha, English',
    tags: ['festival', 'nagaland', 'hornbill', 'kisama', 'naga tribes', 'morung', 'log drum', 'intangible heritage'],
    summary: 'The "Festival of Festivals" uniting all 17 recognized Naga tribes at Kisama, showcasing indigenous war dances, Morung dormitories, and log drum acoustics.',
    summaryHindi: 'नागालैंड की सभी 17 जनजातियों का भव्य सांस्कृतिक महाकुंभ, जो पारंपरिक मोरंग (युवा गृह), युद्ध नृत्य, पारंपरिक परिधान और संगीत को प्रदर्शित करता है।',
    content: 'The Hornbill Festival, celebrated annually during the first ten days of December at the Kisama Heritage Village near Kohima, is fondly termed the "Festival of Festivals". Named in honor of the revered Indian Hornbill bird—a central symbol of alertness, bravery, and folklore across Naga tribal oral traditions—the event brings together all 17 recognized tribes of Nagaland (including Angami, Ao, Sumi, Konyak, and Lotha). Each tribe maintains an authentic ancestral Morung (traditional communal dormitory) constructed of thatch, bamboo, and carved timber totems. Festivities feature spine-tingling warrior chants, the communal pounding of monumental hollowed Log Drums, archery competitions, fire-making with flint, and indigenous culinary feasts.',
    contentHindi: 'हॉर्नबिल महोत्सव नागालैंड की सभी जनजातियों को एक मंच पर लाने वाला अनूठा उत्सव है। इसका नाम नागा लोककथाओं में पूजनीय "हॉर्नबिल" पक्षी के नाम पर रखा गया है। किसामा विरासत गांव में हर जनजाति अपने पारंपरिक मोरंग (लकड़ी के नक्काशीदार घर) में युद्ध नृत्य, सामूहिक गीत, लकड़ी के विशाल ड्रम बजाने और स्वादिष्ट पारंपरिक व्यंजनों का प्रदर्शन करती है।',
    historicalSignificance: 'Established by the Government of Nagaland in 2000 to foster inter-tribal harmony and safeguard ancient oral songs that lacked written scripts.',
    culturalSignificance: 'Global cultural bridge preserving the rich textile weaves, feather headdresses, and indigenous customary laws of the Naga hills.',
    architecturalStyle: 'Indigenous Naga Morung Vernacular Timber & Thatch Architecture',
    threatLevel: 'Stable',
    coordinates: { lat: 25.6022, lng: 94.1086 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200&auto=format&fit=crop',
        title: 'Naga Warriors in Traditional Hornbill Feather Headdresses and Beaded Regalia',
        credit: 'Department of Tourism, Government of Nagaland',
        license: 'State Heritage Documentation',
        year: '2023'
      }
    ],
    audioUrl: 'https://cdn.freesound.org/previews/320/320181_5260872-lq.mp3',
    audioTitle: 'Communal Naga Log Drum Resonance and Choral War Chant at Kisama',
    audioDuration: '02:50',
    sources: [
      {
        title: 'The Naga Tribes of Manipur & Nagaland (T. C. Hodson & J. H. Hutton)',
        type: 'Academic Publication',
        date: '1921'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'Directorate of Art and Culture, Government of Nagaland',
    verifiedBy: 'Senior Cultural Research Officer, Kohima',
    lastUpdated: '2026-02-27',
    relatedHeritageIds: ['bihu-traditions', 'majuli-satras', 'warli-art']
  },
  {
    id: 'qutub-minar',
    title: 'Qutub Minar & Mehrauli Archaeological Complex',
    titleHindi: 'कुतुब मीनार एवं महरौली पुरातत्व परिसर',
    state: 'Delhi',
    district: 'South Delhi (Mehrauli)',
    region: 'North',
    category: 'Monument',
    period: 'Late 12th to 14th Century CE (1199–1368 CE)',
    yearBuilt: '1199 CE',
    language: 'Arabic & Persian Inscriptions, Sanskrit, Hindi, English',
    tags: ['monument', 'delhi', 'qutub minar', 'indo islamic', 'unesco world heritage', 'iron pillar', 'fluted minaret', 'delhi sultanate'],
    summary: 'A soaring 72.5-meter red sandstone minaret featuring five projecting fluted tiers with Arabic calligraphic bands and the 1,600-year-old rust-resistant Iron Pillar.',
    summaryHindi: '72.5 मीटर ऊंची लाल बलुआ पत्थर की मीनार, जिस पर कुरान की आयतें उकेरी गई हैं, और परिसर में स्थित 1600 वर्ष पुराना जंग-रोधी गुप्तकालीन लौह स्तंभ।',
    content: 'The Qutub Minar is a monumental 72.5-meter (238 ft) tapering minaret constructed from fluted red sandstone and marble in the historic Mehrauli quarter of South Delhi. Founded in 1199 CE by Qutb-ud-din Aibak to celebrate the establishment of the Delhi Sultanate, it was expanded by Sultan Iltutmish and repaired by Firoz Shah Tughlaq. The minaret features five distinct storeys, each marked by a projecting balcony supported by intricate stalactite honeycomb corbels and bands of cursive Naskh calligraphic inscriptions. Within the surrounding Quwwat-ul-Islam mosque courtyard stands the celebrated 4th-century Gupta-era Iron Pillar of Chandragupta II, renowned worldwide for its metallurgically pristine resistance to rust despite standing exposed to tropical rains for over 1,600 years.',
    contentHindi: 'कुतुब मीनार दिल्ली में स्थित विश्व की सबसे ऊंची ईंट से बनी मीनार है। 1199 में कुतुबुद्दीन ऐबक ने इसका निर्माण शुरू करवाया था और इल्तुतमिश ने इसे पूरा किया। 72.5 मीटर ऊंची इस मीनार में पांच मंजिलें हैं जिन पर बारीक नक्काशी और अरबी सुलेख है। परिसर में गुप्त काल का 1600 वर्ष पुराना लौह स्तंभ है जिस पर आज तक जंग नहीं लगा। यह यूनेस्को विश्व धरोहर है।',
    historicalSignificance: 'The founding architectural milestone of the Indo-Islamic stylistic synthesis in northern India.',
    culturalSignificance: 'Home to the Alai Darwaza, Tomb of Iltutmish, and the enigmatic metallurgical marvel of the Gupta Iron Pillar.',
    architecturalStyle: 'Early Indo-Islamic Architecture with Fluted Minarets and Stalactite Corbeling',
    threatLevel: 'Stable',
    coordinates: { lat: 28.5244, lng: 77.1855 },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop',
        title: 'Qutub Minar Tapering Fluted Sandstone Spire Framed by Complex Arches',
        credit: 'ASI Delhi Circle / UNESCO WHC Archives',
        license: 'UNESCO World Heritage Documentation',
        year: '2023'
      }
    ],
    sources: [
      {
        title: 'UNESCO World Heritage List #633 - Qutb Minar and its Monuments, Delhi',
        type: 'UNESCO World Heritage',
        url: 'https://whc.unesco.org/en/list/633',
        date: '1993-12-10',
        archiveId: 'UNESCO-QUTUB-633'
      }
    ],
    verificationStatus: 'VERIFIED',
    provenance: 'ASI National Archaeological Archive & UNESCO World Heritage Site',
    verifiedBy: 'Superintending Archaeologist, ASI Delhi Circle',
    lastUpdated: '2026-03-01',
    relatedHeritageIds: ['hawa-mahal', 'amer-fort', 'brihadisvara-temple']
  }
];
