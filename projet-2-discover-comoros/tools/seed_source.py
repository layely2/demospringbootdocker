#!/usr/bin/env python3
"""
Source éditoriale de Discover Comoros (FR / EN / AR) et générateur de la migration
Flyway V2__seed_content.sql.

Usage (depuis la racine du projet) :
    python3 tools/seed_source.py

Les textes ne contiennent que des informations factuelles vérifiées (sources publiques :
encyclopédies, guides de voyage). Toute modification de contenu se fait ici, puis on
régénère le SQL. Aucune photo n'est référencée : les champs image_key désignent des
fichiers optionnels placés dans src/main/resources/static/media/ (voir README).
"""
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "src/main/resources/db/migration/V2__seed_content.sql"


def T(fr, en, ar):
    return {"fr": fr, "en": en, "ar": ar}


# --------------------------------------------------------------------------------------
# Îles et lieux
# --------------------------------------------------------------------------------------
ISLANDS = [
    {
        "slug": "grande-comore", "native": "Ngazidja", "lat": 11.60, "lng": 43.34,
        "image": "island-grande-comore",
        "name": T("Grande Comore", "Grande Comore", "القمر الكبرى"),
        "tagline": T("L'île du volcan et de la capitale", "The island of the volcano and the capital",
                     "جزيرة البركان والعاصمة"),
        "summary": T(
            "La plus vaste île de l'Union abrite Moroni, la capitale, et le Karthala, volcan actif qui culmine à 2 361 m.",
            "The largest island of the Union is home to Moroni, the capital, and Karthala, an active volcano rising to 2,361 m.",
            "أكبر جزر الاتحاد، وفيها العاصمة موروني وبركان كارثالا النشط الذي يرتفع إلى 2361 مترًا."),
        "description": T(
            "Ngazidja est la plus vaste des îles de l'Union (environ 1 024 km²). Moroni, sa ville principale, est la capitale du pays : vieille ville, port et marché animent le front de mer. Au sud, le Karthala domine l'île et attire les randonneurs, accompagnés de guides locaux. Les côtes alternent plages, coulées de lave et villages où se perpétue la tradition du grand mariage.",
            "Ngazidja is the largest island of the Union (about 1,024 km²). Moroni, its main town, is the country's capital: an old town, a harbour and a market animate the waterfront. In the south, Karthala towers over the island and draws hikers, who go with local guides. The coast alternates between beaches, lava flows and villages where the tradition of the grand mariage lives on.",
            "نغازيجا هي أكبر جزر الاتحاد (نحو 1024 كم²). وموروني، مدينتها الرئيسية، هي عاصمة البلاد: مدينة قديمة وميناء وسوق تُنعش الواجهة البحرية. وفي الجنوب يطلّ كارثالا على الجزيرة ويجذب المتنزهين برفقة مرشدين محليين. وتتناوب على السواحل الشواطئ وتدفقات الحمم والقرى التي لا يزال فيها تقليد الزواج الكبير حيًّا."),
        "note": None,
        "places": [
            ("moroni", "city", 11.7022, 43.2551,
             T("Moroni", "Moroni", "موروني"),
             T("Capitale de l'Union des Comores : vieille ville, port, mosquées et marché au bord de l'océan.",
               "Capital of the Union of the Comoros: an old town, a harbour, mosques and a market by the ocean.",
               "عاصمة اتحاد القمر: مدينة قديمة وميناء ومساجد وسوق على شاطئ المحيط.")),
            ("karthala", "volcano", 11.7547, 43.3786,
             T("Le Karthala", "Mount Karthala", "بركان كارثالا"),
             T("Volcan actif et point culminant du pays (2 361 m). Ascension avec un guide ; renseignez-vous sur l'activité du volcan avant de partir.",
               "An active volcano and the country's highest point (2,361 m). Climb with a guide, and check the volcano's activity before you go.",
               "بركان نشط وأعلى قمة في البلاد (2361 م). يُصعد إليه برفقة مرشد، ويُستحسن الاستعلام عن نشاط البركان قبل الانطلاق.")),
            ("mitsamiouli", "beach", 11.3833, 43.2833,
             T("Mitsamiouli", "Mitsamiouli", "ميتساميولي"),
             T("Village côtier du nord de l'île, connu pour ses plages de sable clair.",
               "A coastal village in the north of the island, known for its light-sand beaches.",
               "قرية ساحلية في شمال الجزيرة، معروفة بشواطئها ذات الرمال الفاتحة.")),
        ],
    },
    {
        "slug": "anjouan", "native": "Ndzuwani", "lat": 12.23, "lng": 44.43,
        "image": "island-anjouan",
        "name": T("Anjouan", "Anjouan", "أنجوان"),
        "tagline": T("L'île des reliefs et de la médina", "The island of mountains and the medina",
                     "جزيرة الجبال والمدينة القديمة"),
        "summary": T(
            "Reliefs marqués dominés par le mont Ntringui (1 575 m), médina de Mutsamudu, cascades et plantations.",
            "Rugged landscapes dominated by Mount Ntringui (1,575 m), the Mutsamudu medina, waterfalls and plantations.",
            "تضاريس وعرة يعلوها جبل نترينغي (1575 م)، والمدينة القديمة في موتسامودو، والشلالات والمزارع."),
        "description": T(
            "Ndzuwani (environ 424 km²) se distingue par ses reliefs prononcés et sa végétation luxuriante. Mutsamudu, sa principale ville, conserve une médina aux ruelles étroites qui témoigne des échanges de l'océan Indien. Le mont Ntringui (1 575 m) domine l'île ; cascades, plantations et villages traditionnels complètent un paysage propice à la randonnée.",
            "Ndzuwani (about 424 km²) stands out for its pronounced relief and lush vegetation. Mutsamudu, its main town, keeps a medina of narrow lanes that bears witness to Indian Ocean exchanges. Mount Ntringui (1,575 m) rises over the island; waterfalls, plantations and traditional villages complete a landscape made for hiking.",
            "تتميّز ندزواني (نحو 424 كم²) بتضاريسها البارزة ونباتاتها الكثيفة. وتحتفظ موتسامودو، مدينتها الرئيسية، بمدينة قديمة ذات أزقة ضيقة تشهد على التبادلات في المحيط الهندي. ويعلو جبل نترينغي (1575 م) الجزيرة، وتكمل الشلالات والمزارع والقرى التقليدية مشهدًا يناسب التنزه."),
        "note": None,
        "places": [
            ("mutsamudu", "city", 12.1667, 44.3997,
             T("Mutsamudu et sa médina", "Mutsamudu and its medina", "موتسامودو ومدينتها القديمة"),
             T("Principale ville d'Anjouan : port et médina historique aux ruelles étroites.",
               "Anjouan's main town: a harbour and a historic medina of narrow lanes.",
               "المدينة الرئيسية في أنجوان: ميناء ومدينة قديمة تاريخية ذات أزقة ضيقة.")),
            ("ntringui", "mountain", 12.19, 44.42,
             T("Mont Ntringui", "Mount Ntringui", "جبل نترينغي"),
             T("Point culminant d'Anjouan (1 575 m), au cœur d'un massif de forêts et de plantations.",
               "Anjouan's highest point (1,575 m), at the heart of a massif of forests and plantations.",
               "أعلى نقطة في أنجوان (1575 م)، في قلب كتلة جبلية من الغابات والمزارع.")),
            ("domoni", "heritage", 12.2569, 44.5328,
             T("Domoni", "Domoni", "دوموني"),
             T("Ville historique de la côte est, avec son port et sa vieille ville.",
               "A historic town on the east coast, with its harbour and old quarter.",
               "مدينة تاريخية على الساحل الشرقي، بميناءها وحيّها القديم.")),
        ],
    },
    {
        "slug": "moheli", "native": "Mwali", "lat": 12.32, "lng": 43.74,
        "image": "island-moheli",
        "name": T("Mohéli", "Mohéli", "موهيلي"),
        "tagline": T("L'île des tortues et de la nature préservée", "The island of turtles and unspoiled nature",
                     "جزيرة السلاحف والطبيعة المحفوظة"),
        "summary": T(
            "La plus petite île de l'Union, réputée pour son parc national, ses tortues marines et ses plages préservées.",
            "The smallest island of the Union, renowned for its national park, sea turtles and unspoiled beaches.",
            "أصغر جزر الاتحاد، تشتهر بحديقتها الوطنية وسلاحفها البحرية وشواطئها المحفوظة."),
        "description": T(
            "Mwali (environ 211 km²) est la plus petite des trois îles de l'Union. Le parc national de Mohéli protège une partie de son littoral et de ses eaux, refuge notamment de tortues vertes qui viennent pondre sur ses plages. Villages paisibles, forêts et plages peu fréquentées en font une destination pour les amoureux de nature.",
            "Mwali (about 211 km²) is the smallest of the Union's three islands. Mohéli National Park protects part of its coastline and waters, a refuge notably for green turtles that come to lay their eggs on its beaches. Quiet villages, forests and little-visited beaches make it a destination for nature lovers.",
            "موالي (نحو 211 كم²) هي أصغر الجزر الثلاث في الاتحاد. وتحمي الحديقة الوطنية لموهيلي جزءًا من ساحلها ومياهها، وهي ملاذ للسلاحف الخضراء التي تأتي لتضع بيضها على شواطئها. قرى هادئة وغابات وشواطئ قليلة الزوار تجعلها وجهة لعشّاق الطبيعة."),
        "note": None,
        "places": [
            ("fomboni", "city", 12.2833, 43.7167,
             T("Fomboni", "Fomboni", "فومبوني"),
             T("Chef-lieu de l'île de Mohéli, petite ville tournée vers la mer.",
               "The main town of Mohéli, a small town facing the sea.",
               "مركز جزيرة موهيلي، مدينة صغيرة تطلّ على البحر.")),
            ("parc-national", "nature", 12.36, 43.68,
             T("Parc national de Mohéli", "Mohéli National Park", "الحديقة الوطنية لموهيلي"),
             T("Aire protégée du sud de l'île, refuge de tortues vertes et de nombreuses espèces marines.",
               "A protected area in the south of the island, a refuge for green turtles and many marine species.",
               "منطقة محمية في جنوب الجزيرة، ملاذ للسلاحف الخضراء وأنواع بحرية كثيرة.")),
            ("cote-sud", "beach", 12.37, 43.72,
             T("Côte sud et îlots", "The south coast and islets", "الساحل الجنوبي والجزر الصغيرة"),
             T("Plages isolées et îlots, propices à l'observation de la nature.",
               "Secluded beaches and islets, ideal for observing nature.",
               "شواطئ معزولة وجزر صغيرة تناسب مراقبة الطبيعة.")),
        ],
    },
    {
        "slug": "mayotte", "native": "Maoré", "lat": 12.83, "lng": 45.17,
        "image": "island-mayotte",
        "name": T("Mayotte", "Mayotte", "مايوت"),
        "tagline": T("L'île du grand lagon", "The island of the great lagoon", "جزيرة البحيرة الكبرى"),
        "summary": T(
            "Île de l'archipel des Comores dotée d'un vaste lagon ceint d'une barrière de corail. Administrée par la France, elle est revendiquée par l'Union des Comores.",
            "An island of the Comoros archipelago with a vast lagoon ringed by a coral barrier. Administered by France, it is claimed by the Union of the Comoros.",
            "جزيرة من أرخبيل القمر لها بحيرة واسعة يحيط بها حاجز مرجاني. تديرها فرنسا وتطالب بها اتحاد القمر."),
        "description": T(
            "Mayotte (Maoré) comprend deux îles principales, la Grande-Terre et la Petite-Terre, entourées d'un vaste lagon que borde une barrière de corail. Mamoudzou, sur la Grande-Terre, est son chef-lieu ; le rocher de Dzaoudzi, sur la Petite-Terre, en fut le chef-lieu historique. Cette présentation décrit son patrimoine naturel et culturel, partagé avec le reste de l'archipel.",
            "Mayotte (Maoré) has two main islands, Grande-Terre and Petite-Terre, surrounded by a vast lagoon bordered by a coral barrier. Mamoudzou, on Grande-Terre, is its main town; the rock of Dzaoudzi, on Petite-Terre, was its historic capital. This presentation describes its natural and cultural heritage, shared with the rest of the archipelago.",
            "تتألف مايوت (ماوري) من جزيرتين رئيسيتين هما الأرض الكبيرة والأرض الصغيرة، تحيط بهما بحيرة واسعة يحدّها حاجز مرجاني. وماموزو، على الأرض الكبيرة، هي مركزها، أما صخرة دزاودزي على الأرض الصغيرة فكانت مركزها التاريخي. ويصف هذا العرض تراثها الطبيعي والثقافي المشترك مع بقية الأرخبيل."),
        "note": T(
            "Statut : Mayotte est administrée par la France, dont elle est un département depuis 2011. L'Union des Comores la revendique et la considère comme partie de son territoire. Ce site ne tranche pas ce différend politique. Les formalités d'entrée peuvent différer d'une île à l'autre : vérifiez-les auprès des autorités compétentes.",
            "Status: Mayotte is administered by France, of which it has been a department since 2011. The Union of the Comoros claims it and considers it part of its territory. This site takes no side in this political dispute. Entry requirements may differ from one island to another: check them with the competent authorities.",
            "الوضع: تديرها فرنسا وهي إدارة تابعة لها كمقاطعة منذ عام 2011، وتطالب بها اتحاد القمر وتعدّها جزءًا من أراضيها. ولا يفصل هذا الموقع في هذا الخلاف السياسي. وقد تختلف شروط الدخول من جزيرة إلى أخرى، فيُرجى التحقق منها لدى الجهات المختصة."),
        "places": [
            ("mamoudzou", "city", 12.7806, 45.2279,
             T("Mamoudzou", "Mamoudzou", "ماموزو"),
             T("Chef-lieu de Mayotte, sur la Grande-Terre, face à la Petite-Terre.",
               "The main town of Mayotte, on Grande-Terre, facing Petite-Terre.",
               "مركز مايوت على الأرض الكبيرة، قبالة الأرض الصغيرة.")),
            ("dzaoudzi", "heritage", 12.7872, 45.2594,
             T("Dzaoudzi", "Dzaoudzi", "دزاودزي"),
             T("Le rocher de Dzaoudzi, sur la Petite-Terre, ancien chef-lieu de l'île.",
               "The rock of Dzaoudzi, on Petite-Terre, the island's former capital.",
               "صخرة دزاودزي على الأرض الصغيرة، المركز السابق للجزيرة.")),
            ("lagon", "nature", 12.85, 45.2,
             T("Le lagon", "The lagoon", "البحيرة"),
             T("Vaste lagon ceint d'une barrière de corail, propice à la plongée et à l'observation de la vie marine.",
               "A vast lagoon ringed by a coral barrier, ideal for diving and observing marine life.",
               "بحيرة واسعة يحيط بها حاجز مرجاني، تناسب الغوص ومراقبة الحياة البحرية.")),
        ],
    },
]

# --------------------------------------------------------------------------------------
# Contenus éditoriaux : (kind, category, image_key, extra, title, subtitle, body)
# --------------------------------------------------------------------------------------
ITEMS = []


def item(kind, title, subtitle=None, body=None, category=None, image=None, extra=None, credit=None):
    ITEMS.append(dict(kind=kind, category=category, image=image, extra=extra, credit=credit,
                      title=title, subtitle=subtitle, body=body))


# --- Chiffres clés
item("fact", T("4", "4", "4"),
     T("îles dans l'archipel", "islands in the archipelago", "جزر في الأرخبيل"),
     T("Ngazidja, Ndzuwani, Mwali et Maoré.", "Ngazidja, Ndzuwani, Mwali and Maoré.",
       "نغازيجا وندزواني وموالي وماوري."))
item("fact", T("6 juillet 1975", "6 July 1975", "6 يوليو 1975"),
     T("indépendance", "independence", "الاستقلال"),
     T("Déclaration d'indépendance vis-à-vis de la France.", "Declaration of independence from France.",
       "إعلان الاستقلال عن فرنسا."))
item("fact", T("3", "3", "3"),
     T("langues officielles", "official languages", "لغات رسمية"),
     T("Shikomori, arabe et français.", "Comorian, Arabic and French.", "الكومورية والعربية والفرنسية."))
item("fact", T("2 361 m", "2,361 m", "2361 م"),
     T("le Karthala", "Mount Karthala", "كارثالا"),
     T("Volcan actif et point culminant du pays.", "An active volcano and the country's highest point.",
       "بركان نشط وأعلى قمة في البلاد."))
item("fact", T("1 659 km²", "1,659 km²", "1659 كم²"),
     T("superficie de l'Union", "area of the Union", "مساحة الاتحاد"),
     T("Les trois îles de l'Union, hors Mayotte.", "The Union's three islands, excluding Mayotte.",
       "جزر الاتحاد الثلاث دون مايوت."))
item("fact", T("+ 900 000", "900,000+", "+ 900 ألف"),
     T("habitants (estimation)", "inhabitants (estimate)", "نسمة (تقدير)"),
     T("Estimation pour l'Union des Comores.", "Estimate for the Union of the Comoros.",
       "تقدير لاتحاد القمر."))

# --- Merveilles naturelles (galerie avec filtres)
NATURE = [
    ("beaches", T("Plages de sable clair", "Light-sand beaches", "شواطئ الرمال الفاتحة"),
     T("Des criques bordées de cocotiers.", "Coves lined with coconut palms.", "خلجان تصطفّ على حوافها أشجار جوز الهند.")),
    ("lagoon", T("Eaux turquoise", "Turquoise waters", "مياه فيروزية"),
     T("Des lagons aux teintes changeantes, de l'émeraude au bleu profond.",
       "Lagoons whose colours shift from emerald to deep blue.", "بحيرات تتبدّل ألوانها من الزمرّد إلى الأزرق العميق.")),
    ("reef", T("Récifs coralliens", "Coral reefs", "الشعاب المرجانية"),
     T("Un monde sous-marin riche en poissons et en coraux, idéal pour la plongée.",
       "An underwater world rich in fish and coral, ideal for diving.", "عالم تحت الماء غني بالأسماك والمرجان يناسب الغوص.")),
    ("volcano", T("Le volcan Karthala", "Karthala volcano", "بركان كارثالا"),
     T("Volcan actif de Grande Comore, point culminant du pays (2 361 m).",
       "An active volcano on Grande Comore, the country's highest point (2,361 m).",
       "بركان نشط في القمر الكبرى وأعلى قمة في البلاد (2361 م).")),
    ("forest", T("Forêts tropicales", "Tropical forests", "الغابات الاستوائية"),
     T("Une végétation dense sur les pentes humides des îles.",
       "Dense vegetation on the islands' humid slopes.", "نباتات كثيفة على المنحدرات الرطبة للجزر.")),
    ("waterfall", T("Cascades", "Waterfalls", "الشلالات"),
     T("Des eaux vives qui dévalent les reliefs, notamment à Anjouan.",
       "Fast water tumbling down the relief, notably on Anjouan.", "مياه جارية تنحدر من المرتفعات، خصوصًا في أنجوان.")),
    ("turtles", T("Tortues marines", "Sea turtles", "السلاحف البحرية"),
     T("Mohéli est un haut lieu de ponte des tortues vertes.",
       "Mohéli is a prime nesting site for green turtles.", "تُعدّ موهيلي موقعًا مهمًا لتعشيش السلاحف الخضراء.")),
    ("wildlife", T("Dauphins et baleines", "Dolphins and whales", "الدلافين والحيتان"),
     T("Au large, dauphins et baleines croisent selon les saisons.",
       "Offshore, dolphins and whales pass through depending on the season.", "في عرض البحر تمرّ الدلافين والحيتان بحسب المواسم.")),
    ("mountains", T("Paysages montagneux", "Mountain landscapes", "المناظر الجبلية"),
     T("Des crêtes volcaniques, du Karthala au mont Ntringui.",
       "Volcanic ridges, from Karthala to Mount Ntringui.", "قمم بركانية من كارثالا إلى جبل نترينغي.")),
]
for cat, title, cap in NATURE:
    item("gallery", title, cap, category=cat, image=f"nature-{cat}")

# --- Galerie vidéo et photographique (albums)
MEDIA = [
    ("aerial", T("Vues aériennes", "Aerial views", "مناظر جوية"),
     T("L'archipel vu du ciel : récifs, lagons et reliefs.", "The archipelago from the sky: reefs, lagoons and relief.",
       "الأرخبيل من السماء: شعاب وبحيرات وتضاريس."), "video"),
    ("villages", T("Découverte des villages", "Discovering the villages", "اكتشاف القرى"),
     T("Ruelles, mosquées et maisons au bord de l'eau.", "Lanes, mosques and houses by the water.",
       "أزقة ومساجد وبيوت على حافة الماء."), None),
    ("daily", T("Vie quotidienne", "Daily life", "الحياة اليومية"),
     T("Marchés, pêche et gestes du quotidien.", "Markets, fishing and everyday gestures.",
       "أسواق وصيد وتفاصيل الحياة اليومية."), None),
    ("events", T("Événements culturels", "Cultural events", "الفعاليات الثقافية"),
     T("Cérémonies, danses et grands mariages.", "Ceremonies, dances and grand weddings.",
       "احتفالات ورقصات وأعراس كبرى."), "video"),
    ("nature", T("Plages et nature", "Beaches and nature", "الشواطئ والطبيعة"),
     T("La beauté des plages et de la nature comorienne.", "The beauty of Comorian beaches and nature.",
       "جمال الشواطئ والطبيعة في القمر."), None),
]
for cat, title, cap, extra in MEDIA:
    item("media", title, cap, category=cat, image=f"media-{cat}", extra=extra)

# --- Culture et traditions
CULTURE = [
    ("anda", T("Le grand mariage (Anda)", "The grand mariage (Anda)", "الزواج الكبير (أندا)"),
     T("À Grande Comore, le grand mariage scelle le rang social d'un couple dans la communauté. Il intervient souvent des années après un premier mariage plus simple, réunit familles, voisins et diaspora, et se prolonge pendant plusieurs jours de cérémonies, de processions et de danses, souvent en juillet et en août.",
      "On Grande Comore, the grand mariage seals a couple's social standing in the community. It often takes place years after a simpler first wedding, gathers families, neighbours and the diaspora, and runs for several days of ceremonies, processions and dances, often in July and August.",
      "في القمر الكبرى، يرسّخ الزواج الكبير مكانة الزوجين الاجتماعية داخل المجتمع. وكثيرًا ما يُقام بعد سنوات من زواج أول أبسط، ويجمع العائلات والجيران والجالية في الخارج، ويمتد عدة أيام من الاحتفالات والمواكب والرقصات، غالبًا في يوليو وأغسطس.")),
    ("dances", T("Danses traditionnelles", "Traditional dances", "الرقصات التقليدية"),
     T("Danses et percussions rythment les fêtes de l'archipel. Lors des grands mariages, on danse notamment le dinahou, une danse exécutée avec des bâtons.",
       "Dances and percussion give the archipelago's festivities their rhythm. At grand weddings, one of the dances is the dinahou, performed with sticks.",
       "تُضفي الرقصات والإيقاعات إيقاعها على احتفالات الأرخبيل. وفي الأعراس الكبرى تُؤدّى رقصة «دينهو» بالعصي.")),
    ("music", T("La musique comorienne", "Comorian music", "الموسيقى القمرية"),
     T("Le twarab, genre musical populaire, accompagne mariages et fêtes. La musique comorienne reflète les héritages africains et arabes de l'archipel.",
       "Twarab, a popular musical genre, accompanies weddings and festivities. Comorian music reflects the archipelago's African and Arab heritage.",
       "تصاحب موسيقى «توراب» الشعبية الأعراس والاحتفالات. وتعكس الموسيقى القمرية الموروث الإفريقي والعربي للأرخبيل.")),
    ("clothing", T("Vêtements traditionnels", "Traditional clothing", "الأزياء التقليدية"),
     T("Les tenues de cérémonie s'inspirent de l'élégance des anciens sultans : turbans, robes et étoffes brodées de fil d'or pour les hommes, foulards et parures éclatants pour les femmes. Le chiromani et la kofia font partie des pièces traditionnelles portées dans l'archipel.",
       "Ceremonial dress draws on the elegance of the former sultans: turbans, robes and cloth embroidered with gold thread for men, bright headscarves and finery for women. The chiromani and the kofia are among the traditional pieces worn across the archipelago.",
       "تستلهم أزياء المناسبات أناقة السلاطين القدامى: عمائم وثياب وأقمشة مطرّزة بخيوط الذهب للرجال، وأوشحة وحليّ زاهية للنساء. ويُعدّ «شيروماني» و«كوفيا» من القطع التقليدية التي تُرتدى في الأرخبيل.")),
    ("ceremonies", T("Cérémonies et vie religieuse", "Ceremonies and religious life", "الاحتفالات والحياة الدينية"),
     T("La vie sociale est rythmée par les fêtes religieuses et les cérémonies familiales. L'islam, religion de la grande majorité de la population, marque profondément la culture comorienne.",
       "Social life is shaped by religious festivals and family ceremonies. Islam, the religion of the great majority of the population, deeply marks Comorian culture.",
       "تتشكّل الحياة الاجتماعية على إيقاع الأعياد الدينية والاحتفالات العائلية. ويترك الإسلام، دين الغالبية العظمى من السكان، أثرًا عميقًا في الثقافة القمرية.")),
    ("family", T("Traditions familiales", "Family traditions", "التقاليد العائلية"),
     T("La « mila », l'ensemble des coutumes transmises de génération en génération, organise la vie des familles et des villages. À Grande Comore, la maison familiale se transmet traditionnellement par les femmes.",
       "The “mila”, the body of customs passed down from generation to generation, shapes the life of families and villages. On Grande Comore, the family home is traditionally passed down through the women.",
       "تنظّم «ميلا»، أي مجموع العادات المتوارثة جيلًا بعد جيل، حياة الأسر والقرى. وفي القمر الكبرى يُورَّث بيت العائلة تقليديًا عبر النساء.")),
    ("crafts", T("Artisanat", "Crafts", "الحرف اليدوية"),
     T("Sculpture sur bois, notamment les portes ouvragées des médinas, broderie sur étoffes de cérémonie et bijouterie de parure témoignent du savoir-faire des artisans.",
       "Woodcarving, notably the ornate doors of the medinas, embroidery on ceremonial cloth and ceremonial jewellery showcase the artisans' skill.",
       "يشهد النحت على الخشب، ولا سيما الأبواب المزخرفة في المدن القديمة، والتطريز على أقمشة المناسبات وصناعة الحليّ، على مهارة الحرفيين.")),
    ("values", T("Solidarité et hospitalité", "Solidarity and hospitality", "التضامن وكرم الضيافة"),
     T("L'entraide entre familles et villages et l'accueil réservé aux visiteurs sont au cœur de la vie comorienne, comme l'exprime la devise nationale : Unité – Solidarité – Développement.",
       "Mutual help between families and villages and the welcome extended to visitors are at the heart of Comorian life, as the national motto puts it: Unity – Solidarity – Development.",
       "التعاضد بين الأسر والقرى وحفاوة استقبال الزوار في صميم الحياة القمرية، كما تعبّر عنه الحكمة الوطنية: الوحدة – التضامن – التنمية.")),
]
for cat, title, body in CULTURE:
    item("culture", title, None, body, category=cat, image=f"culture-{cat}")

# --- Gastronomie
DISHES = [
    ("langouste", T("Langouste à la vanille", "Vanilla lobster", "الكركند بالفانيليا"),
     T("Langouste parfumée à la vanille, souvent servie dans une sauce onctueuse : un plat de fête emblématique.",
       "Lobster scented with vanilla, often served in a creamy sauce: an emblematic festive dish.",
       "كركند معطّر بالفانيليا يُقدَّم غالبًا مع صلصة كريمية، وهو طبق احتفالي رمزي.")),
    ("pilao", T("Pilao", "Pilao", "البيلاو"),
     T("Riz parfumé à la cannelle, à la cardamome et au clou de girofle, cuit avec de la viande de bœuf, de chèvre ou de poulet.",
       "Rice fragrant with cinnamon, cardamom and clove, cooked with beef, goat or chicken.",
       "أرز معطّر بالقرفة والهيل والقرنفل، يُطهى مع لحم البقر أو الماعز أو الدجاج.")),
    ("mkatra", T("Mkatra foutra", "Mkatra foutra", "مكاترا فوترا"),
     T("Pain plat moelleux à la noix de coco, parfois relevé de sésame, cuit à la poêle ; il accompagne currys et sauces.",
       "A soft flatbread made with coconut, sometimes topped with sesame, cooked on a griddle; it goes with curries and sauces.",
       "خبز مسطّح طري بجوز الهند، يُزيَّن أحيانًا بالسمسم ويُطهى على صاج، ويُقدَّم مع الكاري والصلصات.")),
    ("grillades", T("Langouste et poissons grillés", "Grilled lobster and fish", "الكركند والأسماك المشوية"),
     T("Les produits de la pêche locale, grillés et servis avec du riz, du manioc ou de la banane.",
       "Local catch, grilled and served with rice, cassava or banana.",
       "ثمار الصيد المحلي مشوية، تُقدَّم مع الأرز أو الكسافا أو الموز.")),
    ("batabata", T("Batabata", "Batabata", "باتاباتا"),
     T("Une spécialité de la table comorienne, partagée en famille ; la recette varie d'un foyer à l'autre.",
       "A specialty of the Comorian table, shared with family; the recipe varies from one household to another.",
       "من مأكولات المائدة القمرية، تُتقاسَم مع العائلة، وتختلف طريقة تحضيرها من بيت إلى آخر.")),
    ("mataba", T("Mataba", "Mataba", "ماتابا"),
     T("Feuilles de manioc pilées et mijotées dans du lait de coco, parfois avec du poisson ou de la viande.",
       "Pounded cassava leaves simmered in coconut milk, sometimes with fish or meat.",
       "أوراق كسافا مدقوقة تُطهى ببطء في حليب جوز الهند، وأحيانًا مع السمك أو اللحم.")),
    ("samboussa", T("Samboussa", "Samboussa", "سمبوسة"),
     T("Version comorienne du samoussa : petit chausson fourré de viande hachée, de poisson ou de légumes, frit ou cuit au four.",
       "The Comorian version of the samosa: a small pastry filled with minced meat, fish or vegetables, fried or baked.",
       "النسخة القمرية من السمبوسة: فطيرة صغيرة محشوة بلحم مفروم أو سمك أو خضار، تُقلى أو تُخبز.")),
    ("fruits", T("Fruits tropicaux", "Tropical fruits", "الفواكه الاستوائية"),
     T("Noix de coco, bananes et autres fruits selon les saisons, présents dans de nombreux plats comme au marché.",
       "Coconut, bananas and other fruit depending on the season, found in many dishes as well as at the market.",
       "جوز الهند والموز وفواكه أخرى بحسب المواسم، حاضرة في أطباق كثيرة وفي الأسواق.")),
]
for cat, title, body in DISHES:
    item("dish", title, None, body, category=cat, image=f"dish-{cat}")

# --- Histoire (chronologie) : subtitle = date affichée
HISTORY = [
    (T("Des origines au Moyen Âge", "From the origins to the Middle Ages", "من الأصول إلى العصور الوسطى"),
     T("Le peuplement de l'archipel", "Settling the archipelago", "استيطان الأرخبيل"),
     T("Les îles sont peuplées par des vagues successives venues d'Afrique de l'Est, de Madagascar et de la péninsule arabique. Ce brassage fonde la culture comorienne.",
       "The islands are settled by successive waves from East Africa, Madagascar and the Arabian Peninsula. This mixing lays the foundation of Comorian culture.",
       "استوطنت الجزر موجات متعاقبة قادمة من شرق إفريقيا ومدغشقر وشبه الجزيرة العربية، وقد أرسى هذا الامتزاج أسس الثقافة القمرية.")),
    (T("Époque des sultanats", "The era of the sultanates", "عهد السلطنات"),
     T("Islam, commerce et sultanats", "Islam, trade and sultanates", "الإسلام والتجارة والسلطنات"),
     T("L'islam s'installe et l'archipel s'inscrit dans les réseaux commerciaux de l'océan Indien ; des sultanats se constituent sur les îles.",
       "Islam takes root and the archipelago joins the Indian Ocean trade networks; sultanates form on the islands.",
       "يستقرّ الإسلام ويندمج الأرخبيل في شبكات التجارة بالمحيط الهندي، وتتشكّل السلطنات في الجزر.")),
    (T("1841", "1841", "1841"),
     T("Mayotte cédée à la France", "Mayotte ceded to France", "تنازل عن مايوت لفرنسا"),
     T("Un sultan cède Mayotte à la France par traité.", "A sultan cedes Mayotte to France by treaty.",
       "يتنازل سلطان عن مايوت لفرنسا بموجب معاهدة.")),
    (T("À partir de 1886", "From 1886", "ابتداءً من 1886"),
     T("Les protectorats français", "French protectorates", "الحمايات الفرنسية"),
     T("Les autres îles passent progressivement sous protectorat français.",
       "The other islands gradually come under French protection.", "تدخل الجزر الأخرى تدريجيًا تحت الحماية الفرنسية.")),
    (T("1912", "1912", "1912"),
     T("Une seule colonie", "A single colony", "مستعمرة واحدة"),
     T("Les protectorats sont abolis et les îles sont administrées comme une colonie unique.",
       "The protectorates are abolished and the islands are administered as a single colony.",
       "تُلغى الحمايات وتُدار الجزر كمستعمرة واحدة.")),
    (T("1946", "1946", "1946"),
     T("Territoire d'outre-mer", "Overseas territory", "إقليم ما وراء البحار"),
     T("L'archipel devient un territoire d'outre-mer français.", "The archipelago becomes a French overseas territory.",
       "يصبح الأرخبيل إقليمًا فرنسيًا ما وراء البحار.")),
    (T("1974", "1974", "1974"),
     T("Le référendum", "The referendum", "الاستفتاء"),
     T("Un référendum est organisé sur les quatre îles : trois votent pour l'indépendance, Mayotte vote contre.",
       "A referendum is held on all four islands: three vote for independence, Mayotte votes against.",
       "يُجرى استفتاء في الجزر الأربع: تصوّت ثلاث منها للاستقلال وتصوّت مايوت ضدّه.")),
    (T("6 juillet 1975", "6 July 1975", "6 يوليو 1975"),
     T("L'indépendance", "Independence", "الاستقلال"),
     T("Le Parlement comorien proclame l'indépendance. Mayotte reste sous administration française et demeure revendiquée par les Comores.",
       "The Comorian parliament proclaims independence. Mayotte remains under French administration and is still claimed by the Comoros.",
       "يعلن البرلمان القمري الاستقلال. وتبقى مايوت تحت الإدارة الفرنسية وما زالت جزر القمر تطالب بها.")),
    (T("2001", "2001", "2001"),
     T("L'Union des Comores", "The Union of the Comoros", "اتحاد القمر"),
     T("Les accords de Fomboni et une nouvelle constitution donnent aux îles une large autonomie au sein de l'Union des Comores.",
       "The Fomboni Accords and a new constitution give the islands broad autonomy within the Union of the Comoros.",
       "تمنح اتفاقات فومبوني ودستور جديد الجزر استقلالًا ذاتيًا واسعًا داخل اتحاد القمر.")),
]
for i, (date, title, body) in enumerate(HISTORY):
    item("history", title, date, body, category="timeline")

# Grandes figures et patrimoine
item("heritage", T("Le patrimoine bâti", "Built heritage", "التراث العمراني"),
     None,
     T("Médinas, mosquées et villes côtières historiques, dont Mutsamudu et Domoni à Anjouan et la vieille ville de Moroni, rappellent le rôle de l'archipel dans le commerce de l'océan Indien.",
       "Medinas, mosques and historic coastal towns, among them Mutsamudu and Domoni on Anjouan and the old town of Moroni, recall the archipelago's role in Indian Ocean trade.",
       "تذكّر المدن القديمة والمساجد والمدن الساحلية التاريخية، ومنها موتسامودو ودوموني في أنجوان والمدينة القديمة في موروني، بدور الأرخبيل في تجارة المحيط الهندي."),
     category="heritage")
item("figure", T("Andriantsoly", "Andriantsoly", "أندريانتسولي"),
     T("Sultan de Mayotte", "Sultan of Mayotte", "سلطان مايوت"),
     T("Le sultan qui cède Mayotte à la France en 1841.", "The sultan who ceded Mayotte to France in 1841.",
       "السلطان الذي تنازل عن مايوت لفرنسا عام 1841."), category="figure")
item("figure", T("Saïd Mohamed Cheikh", "Said Mohamed Cheikh", "سعيد محمد الشيخ"),
     T("Figure politique du XXe siècle", "20th-century political figure", "شخصية سياسية في القرن العشرين"),
     T("Personnalité politique majeure de la période coloniale tardive, décédé en 1970.",
       "A major political figure of the late colonial period, who died in 1970.",
       "شخصية سياسية بارزة في أواخر الحقبة الاستعمارية، توفي عام 1970."), category="figure")
item("figure", T("Ahmed Abdallah", "Ahmed Abdallah", "أحمد عبد الله"),
     T("Premier président", "First president", "أول رئيس"),
     T("Premier président du pays après l'indépendance de 1975.", "First president of the country after independence in 1975.",
       "أول رئيس للبلاد بعد استقلال 1975."), category="figure")

# --- Expériences touristiques : extra = icône
EXPERIENCES = [
    ("dive", T("Plongée sous-marine", "Scuba diving", "الغوص"),
     T("Explorez récifs et épaves, notamment dans le lagon de Mayotte et les eaux de Mohéli.",
       "Explore reefs and wrecks, notably in Mayotte's lagoon and the waters of Mohéli.",
       "استكشف الشعاب المرجانية والحطام، ولا سيما في بحيرة مايوت ومياه موهيلي.")),
    ("boat", T("Excursions en bateau", "Boat trips", "رحلات القوارب"),
     T("Longez les côtes, rejoignez des îlots et observez dauphins et baleines selon la saison.",
       "Cruise along the coast, reach islets and watch dolphins and whales in season.",
       "تجوّل على الساحل وزر الجزر الصغيرة وراقب الدلافين والحيتان في موسمها.")),
    ("hike", T("Randonnée au Karthala", "Hiking Karthala", "تسلّق كارثالا"),
     T("Une ascension vers le point culminant du pays (2 361 m), à faire avec un guide local.",
       "A climb to the country's highest point (2,361 m), to be done with a local guide.",
       "صعود إلى أعلى قمة في البلاد (2361 م) برفقة مرشد محلي.")),
    ("turtle", T("Observation des tortues", "Turtle watching", "مراقبة السلاحف"),
     T("À Mohéli, rencontrez les tortues vertes dans le respect de leur habitat.",
       "On Mohéli, meet green turtles while respecting their habitat.", "في موهيلي، التقِ بالسلاحف الخضراء مع احترام موطنها.")),
    ("village", T("Découverte des villages", "Discovering villages", "اكتشاف القرى"),
     T("Flânez dans les ruelles des villages et des médinas, à la rencontre des habitants.",
       "Wander the lanes of villages and medinas and meet the locals.", "تجوّل في أزقة القرى والمدن القديمة والتقِ بأهلها.")),
    ("culture", T("Immersion culturelle", "Cultural immersion", "الانغماس الثقافي"),
     T("Musique, danses et cérémonies : vivez les traditions avec respect, en été si possible pour les grands mariages.",
       "Music, dances and ceremonies: experience the traditions with respect, in summer if you wish to see grand weddings.",
       "موسيقى ورقصات واحتفالات: عِش التقاليد باحترام، وفي الصيف إن أردت مشاهدة الأعراس الكبرى.")),
    ("market", T("Marchés locaux", "Local markets", "الأسواق المحلية"),
     T("Épices, fruits, poissons et étoffes : le marché est le cœur battant de la ville.",
       "Spices, fruit, fish and cloth: the market is the beating heart of the town.", "توابل وفواكه وأسماك وأقمشة: السوق قلب المدينة النابض.")),
    ("stay", T("Hébergements traditionnels", "Traditional stays", "الإقامة التقليدية"),
     T("Séjournez dans de petites structures locales, au plus près de la vie des villages.",
       "Stay in small local places, close to village life.", "أقم في مرافق محلية صغيرة قريبة من حياة القرى.")),
]
for icon, title, body in EXPERIENCES:
    item("experience", title, None, body, category=icon, extra=icon)

# --- Itinéraires : subtitle = durée, body = étapes (une par ligne)
ITINERARIES = [
    (T("Grande Comore en 5 jours", "Grande Comore in 5 days", "القمر الكبرى في 5 أيام"),
     T("5 jours · culture et volcan", "5 days · culture and volcano", "5 أيام · ثقافة وبركان"),
     T("Jour 1 : Moroni, vieille ville, port et marché\nJours 2-3 : ascension du Karthala avec un guide\nJour 4 : plages et villages du nord, vers Mitsamiouli\nJour 5 : rencontres d'artisans et détente",
       "Day 1: Moroni, old town, harbour and market\nDays 2-3: climb Karthala with a guide\nDay 4: beaches and villages of the north, towards Mitsamiouli\nDay 5: meet artisans and unwind",
       "اليوم 1: موروني، المدينة القديمة والميناء والسوق\nاليومان 2-3: تسلّق كارثالا برفقة مرشد\nاليوم 4: شواطئ وقرى الشمال نحو ميتساميولي\nاليوم 5: لقاء الحرفيين والاسترخاء")),
    (T("Anjouan, médina et montagne", "Anjouan, medina and mountain", "أنجوان: مدينة قديمة وجبل"),
     T("4 jours · patrimoine et randonnée", "4 days · heritage and hiking", "4 أيام · تراث وتنزّه"),
     T("Jour 1 : Mutsamudu et sa médina\nJour 2 : randonnée vers le mont Ntringui\nJour 3 : cascades et plantations\nJour 4 : Domoni et la côte est",
       "Day 1: Mutsamudu and its medina\nDay 2: hike towards Mount Ntringui\nDay 3: waterfalls and plantations\nDay 4: Domoni and the east coast",
       "اليوم 1: موتسامودو ومدينتها القديمة\nاليوم 2: تنزّه نحو جبل نترينغي\nاليوم 3: الشلالات والمزارع\nاليوم 4: دوموني والساحل الشرقي")),
    (T("Mohéli, nature et tortues", "Mohéli, nature and turtles", "موهيلي: طبيعة وسلاحف"),
     T("3 jours · nature préservée", "3 days · unspoiled nature", "3 أيام · طبيعة محفوظة"),
     T("Jour 1 : Fomboni et rencontre avec les habitants\nJour 2 : parc national de Mohéli et observation de la nature\nJour 3 : côte sud, îlots et plages isolées",
       "Day 1: Fomboni and meeting the locals\nDay 2: Mohéli National Park and wildlife watching\nDay 3: the south coast, islets and secluded beaches",
       "اليوم 1: فومبوني ولقاء السكان\nاليوم 2: الحديقة الوطنية لموهيلي ومراقبة الطبيعة\nاليوم 3: الساحل الجنوبي والجزر والشواطئ المعزولة")),
]
for title, dur, steps in ITINERARIES:
    item("itinerary", title, dur, steps, category="itinerary")

# --- Économie et opportunités : extra = icône
ECONOMY = [
    ("tourism", T("Tourisme", "Tourism", "السياحة"),
     T("Nature préservée, plongée, randonnée et culture vivante : un potentiel d'écotourisme et de tourisme culturel.",
       "Unspoiled nature, diving, hiking and living culture: potential for ecotourism and cultural tourism.",
       "طبيعة محفوظة وغوص وتنزّه وثقافة حيّة: إمكانات للسياحة البيئية والثقافية.")),
    ("agri", T("Agriculture", "Agriculture", "الزراعة"),
     T("Cultures vivrières et cultures d'exportation font vivre une grande partie des familles rurales.",
       "Food crops and export crops support a large share of rural families.",
       "تُعيل المحاصيل الغذائية ومحاصيل التصدير جزءًا كبيرًا من الأسر الريفية.")),
    ("vanilla", T("Vanille", "Vanilla", "الفانيليا"),
     T("Culture d'exportation emblématique des îles de l'océan Indien.",
       "A signature export crop of the Indian Ocean islands.", "محصول تصدير رمزي في جزر المحيط الهندي.")),
    ("ylang", T("Ylang-ylang", "Ylang-ylang", "الإيلانغ إيلانغ"),
     T("Fleur dont on distille l'essence pour la parfumerie ; les Comores figurent parmi les tout premiers producteurs mondiaux.",
       "A flower distilled into an essence for perfumery; the Comoros is among the world's leading producers.",
       "زهرة تُقطَّر منها خلاصة لصناعة العطور، وتُعدّ جزر القمر من أكبر المنتجين في العالم.")),
    ("clove", T("Girofle", "Cloves", "القرنفل"),
     T("Principale exportation du pays, cueillie à la main sur les pentes des îles.",
       "The country's main export, picked by hand on the islands' slopes.",
       "أهم صادرات البلاد، يُقطف يدويًا على منحدرات الجزر.")),
    ("fishing", T("Pêche", "Fishing", "الصيد"),
     T("Ressource alimentaire et économique essentielle, pratiquée surtout de façon artisanale.",
       "An essential food and economic resource, practised mostly on an artisanal scale.",
       "مورد غذائي واقتصادي أساسي، يُمارَس في الغالب بصورة حرفية.")),
    ("crafts", T("Artisanat", "Crafts", "الحرف"),
     T("Sculpture, broderie, bijouterie et savoir-faire à valoriser auprès des visiteurs.",
       "Carving, embroidery, jewellery and know-how to showcase to visitors.",
       "نحت وتطريز وصناعة حليّ ومهارات تستحق التعريف بها لدى الزوار.")),
    ("entrepreneur", T("Entrepreneuriat", "Entrepreneurship", "ريادة الأعمال"),
     T("Petites entreprises, coopératives et initiatives de la diaspora contribuent à créer des activités locales.",
       "Small businesses, cooperatives and diaspora initiatives help create local activity.",
       "تسهم المشاريع الصغيرة والتعاونيات ومبادرات الجالية في خلق أنشطة محلية.")),
    ("invest", T("Investissements", "Investments", "الاستثمارات"),
     T("Tourisme, agriculture de qualité, pêche et transformation locale offrent des perspectives à explorer avec les acteurs institutionnels.",
       "Tourism, quality agriculture, fishing and local processing offer opportunities to explore with institutional partners.",
       "تتيح السياحة والزراعة الجيدة والصيد والتحويل المحلي آفاقًا يمكن استكشافها مع الجهات المؤسسية.")),
    ("digital", T("Innovation et numérique", "Innovation and digital", "الابتكار والتحول الرقمي"),
     T("Services numériques, paiement mobile et outils de promotion en ligne peuvent désenclaver les îles.",
       "Digital services, mobile payment and online promotion tools can help connect the islands.",
       "يمكن للخدمات الرقمية والدفع عبر الهاتف وأدوات الترويج عبر الإنترنت أن تفكّ عزلة الجزر.")),
]
for icon, title, body in ECONOMY:
    item("economy", title, None, body, category=icon, extra=icon)

item("invest", T("Investir aux Comores", "Invest in the Comoros", "الاستثمار في جزر القمر"),
     T("Une porte d'entrée pour les porteurs de projets", "A gateway for project leaders", "بوابة لأصحاب المشاريع"),
     T("Vous envisagez un projet dans le tourisme, l'agriculture, la pêche ou le numérique ? Présentez-le-nous : nous vous orienterons vers les interlocuteurs institutionnels et professionnels compétents. Les informations de cette page sont indicatives et ne constituent pas un conseil en investissement.",
       "Considering a project in tourism, agriculture, fishing or digital? Tell us about it: we will point you to the relevant institutional and professional contacts. The information on this page is indicative and is not investment advice.",
       "هل تفكّر في مشروع في السياحة أو الزراعة أو الصيد أو المجال الرقمي؟ حدّثنا عنه وسنوجّهك إلى الجهات المؤسسية والمهنية المختصة. المعلومات في هذه الصفحة إرشادية ولا تُعدّ نصيحة استثمارية."),
     category="invest")

# --- Identité nationale : extra = clé de rendu (le drapeau et les armoiries sont dessinés côté interface)
item("symbol", T("Le drapeau", "The flag", "العلم"), None,
     T("Quatre bandes horizontales (jaune, blanche, rouge, bleue) et un triangle vert portant un croissant blanc et quatre étoiles. Les quatre étoiles représentent les quatre îles de l'archipel.",
       "Four horizontal stripes (yellow, white, red, blue) and a green triangle bearing a white crescent and four stars. The four stars stand for the archipelago's four islands.",
       "أربعة أشرطة أفقية (أصفر وأبيض وأحمر وأزرق) ومثلث أخضر يحمل هلالًا أبيض وأربع نجوم. وتمثّل النجوم الأربع جزر الأرخبيل الأربع."),
     category="flag", extra="flag")
item("symbol", T("L'hymne national", "The national anthem", "النشيد الوطني"), None,
     T("L'hymne s'intitule « Udzima wa ya Masiwa », c'est-à-dire « L'Union des îles ».",
       "The anthem is titled “Udzima wa ya Masiwa”, meaning “The Union of the Islands”.",
       "عنوان النشيد «أودزيما وا يا ماسيوا»، أي «اتحاد الجزر»."),
     category="anthem", extra="anthem")
item("symbol", T("Les armoiries", "The coat of arms", "شعار النبالة"), None,
     T("Le croissant et les quatre étoiles, symboles repris du drapeau, figurent au cœur des armoiries nationales.",
       "The crescent and four stars, symbols also found on the flag, appear at the heart of the national coat of arms.",
       "يظهر الهلال والنجوم الأربع، وهما رمزان موجودان على العلم، في قلب الشعار الوطني."),
     category="arms", extra="arms")
item("symbol", T("La devise nationale", "The national motto", "الحكمة الوطنية"), None,
     T("« Unité – Solidarité – Développement ».", "“Unity – Solidarity – Development”.", "«الوحدة – التضامن – التنمية»."),
     category="motto", extra="motto")
item("symbol", T("Les langues", "Languages", "اللغات"), None,
     T("Le shikomori, l'arabe et le français sont les langues officielles de l'Union des Comores.",
       "Comorian (shikomori), Arabic and French are the official languages of the Union of the Comoros.",
       "الكومورية (شيكومورية) والعربية والفرنسية هي اللغات الرسمية لاتحاد القمر."),
     category="languages", extra="languages")


# --------------------------------------------------------------------------------------
# Génération SQL
# --------------------------------------------------------------------------------------
def q(value):
    if value is None:
        return "NULL"
    return "'" + str(value).replace("'", "''") + "'"


def loc(d):
    if d is None:
        return ["NULL", "NULL", "NULL"]
    return [q(d["fr"]), q(d["en"]), q(d["ar"])]


def main():
    lines = [
        "-- ============================================================================",
        "-- Contenu initial de Discover Comoros (FR / EN / AR).",
        "-- FICHIER GÉNÉRÉ par tools/seed_source.py : modifiez la source puis régénérez.",
        "-- ============================================================================",
        "",
    ]
    for order, isl in enumerate(ISLANDS, start=1):
        cols = ("slug, sort_order, native_name, lat, lng, image_key, "
                "name_fr, name_en, name_ar, tagline_fr, tagline_en, tagline_ar, "
                "summary_fr, summary_en, summary_ar, description_fr, description_en, description_ar, "
                "note_fr, note_en, note_ar")
        vals = [q(isl["slug"]), str(order), q(isl["native"]), str(-abs(isl["lat"])), str(isl["lng"]), q(isl["image"])]
        for key in ("name", "tagline", "summary", "description", "note"):
            vals += loc(isl[key])
        lines.append(f"INSERT INTO island ({cols}) VALUES ({', '.join(vals)});")
    lines.append("")
    for isl in ISLANDS:
        for porder, (slug, cat, lat, lng, name, desc) in enumerate(isl["places"], start=1):
            vals = [f"(SELECT id FROM island WHERE slug = {q(isl['slug'])})", q(slug), str(porder), q(cat),
                    str(-abs(lat)), str(lng)] + loc(name) + loc(desc)
            lines.append("INSERT INTO place (island_id, slug, sort_order, category, lat, lng, "
                         "name_fr, name_en, name_ar, description_fr, description_en, description_ar) "
                         f"VALUES ({', '.join(vals)});")
    lines.append("")
    counters = {}
    for it in ITEMS:
        counters[it["kind"]] = counters.get(it["kind"], 0) + 1
        vals = [q(it["kind"]), q(it["category"]), str(counters[it["kind"]]), q(it["image"]), q(it["credit"]),
                q(it["extra"])] + loc(it["title"]) + loc(it["subtitle"]) + loc(it["body"])
        lines.append("INSERT INTO content_item (kind, category, sort_order, image_key, image_credit, extra, "
                     "title_fr, title_en, title_ar, subtitle_fr, subtitle_en, subtitle_ar, "
                     "body_fr, body_en, body_ar) "
                     f"VALUES ({', '.join(vals)});")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"{OUT} : {len(ISLANDS)} îles, {sum(len(i['places']) for i in ISLANDS)} lieux, {len(ITEMS)} éléments")


if __name__ == "__main__":
    main()
