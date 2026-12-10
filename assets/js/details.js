

// Extra detail per disease (inc = incubation, as = signs in animals, dx = diagnosis, tx = treatment overview, pv = prevention, rk = higher-risk people),
// plus extra diseases and animals. Educational summaries; review with a medical or veterinary professional.

const X = (id, o) => Object.assign(DIS[id], o);

X("rabies", {
    inc: "Usually 1 to 3 months, but from days to over a year. Shorter with deep wounds or bites near the head and neck.",
    as: "Unusual aggression or unusual tameness, drooling, trouble swallowing, staggering, paralysis; death within days. Dogs and cats that stay healthy for 10 days after a bite were not shedding virus at the time.",
    dx: "Once symptoms begin, tests on saliva, skin and spinal fluid. No test before symptoms can rule infection out, so decisions are based on the exposure.",
    tx: "After exposure: wound care, a series of rabies vaccine doses, plus rabies immunoglobulin for severe exposures. There is no effective cure once symptoms start.",
    pv: "Vaccinate dogs and cats, avoid stray and wild animals, and give pre-exposure vaccine to vets, animal handlers and cave visitors.",
    rk: "Children (often bitten on the face), vets, animal handlers, bat researchers."
});

X("pasteurella", {
    inc: "Usually within 24 hours.",
    as: "None. The bacteria live in the mouths of healthy dogs and cats.",
    dx: "Examination; a wound swab if infected.",
    tx: "Wound cleaning, sometimes drainage, and antibiotics chosen by the doctor.",
    pv: "Do not provoke animals, supervise children, and clean bites promptly.",
    rk: "Diabetes, liver disease, weak immunity; bites to hands or joints."
});

X("catscratch", {
    inc: "3 to 14 days for the bump; swollen glands 1 to 3 weeks after the scratch.",
    as: "Cats usually look healthy. Fleas spread the bacteria between cats.",
    dx: "Clinical picture, sometimes blood tests.",
    tx: "Often clears by itself. The doctor may give antibiotics for severe cases or weak immunity.",
    pv: "Flea control, trimmed claws, avoid rough play, and wash scratches promptly.",
    rk: "Weak immunity (HIV, chemotherapy, transplants)."
});

X("toxo", {
    inc: "5 to 23 days.",
    as: "Cats usually show no signs.",
    dx: "Blood antibody tests; extra tests in pregnancy if infection is suspected.",
    tx: "Healthy people often need none. Antiparasitic drugs are used in pregnancy or weak immunity.",
    pv: "Cook meat well, wash produce, wear gloves for litter (pregnant people should not clean it), keep cats indoors and away from raw meat.",
    rk: "Pregnancy, weak immunity."
});

X("ringworm", {
    inc: "1 to 3 weeks.",
    as: "Round hairless scaly patches, broken hairs, crusts; some animals look normal.",
    dx: "Examination, skin scraping or fungal culture.",
    tx: "Antifungal cream or tablets for you, and treatment for the animal.",
    pv: "Wash hands, do not share towels, treat infected pets, clean bedding.",
    rk: "Children, weak immunity."
});

X("lepto", {
    inc: "Usually 5 to 14 days (range 2 to 30).",
    as: "Dogs: fever, vomiting, jaundice, kidney problems. Livestock may abort. Many carriers look healthy.",
    dx: "Blood tests (PCR, antibodies).",
    tx: "Antibiotics, best started early. Severe cases need hospital care.",
    pv: "Rodent control, boots and gloves, avoid floodwater, vaccinate dogs where recommended.",
    rk: "Farmers, sewer and flood workers, people who swim or wade in fresh water."
});

X("hanta", {
    inc: "1 to 8 weeks.",
    as: "Rodents carry the virus without signs.",
    dx: "Blood tests (antibodies, PCR).",
    tx: "No specific cure; supportive hospital care, and early care improves outcomes.",
    pv: "Seal rodents out, store food in sealed containers, clean droppings safely.",
    rk: "People cleaning closed sheds, barns or storage."
});

X("brucella", {
    inc: "Typically 2 to 4 weeks, sometimes months.",
    as: "Abortion late in pregnancy, retained placenta, infertility, swollen joints or testicles; some animals look normal.",
    dx: "Blood tests and cultures.",
    tx: "A combination of antibiotics for several weeks, led by a doctor.",
    pv: "Boil or pasteurize milk, avoid raw cheese, wear gloves at births, and have herds tested and vaccinated by a vet.",
    rk: "Farmers, vets, butchers, lab staff, raw-milk drinkers."
});

X("qfever", {
    inc: "2 to 3 weeks.",
    as: "Often none; abortions or stillbirths in sheep, goats and cattle.",
    dx: "Blood tests (antibodies, PCR).",
    tx: "Antibiotics such as doxycycline; longer courses for chronic forms.",
    pv: "Dispose of birth products safely, use pasteurized milk, wear masks in lambing sheds, vaccinate herds where available.",
    rk: "Pregnancy, heart valve disease, weak immunity."
});

X("anthrax", {
    inc: "Skin: 1 to 7 days. Inhalation: usually within a week, sometimes up to 2 months.",
    as: "Sudden death, bleeding from the nose, mouth or anus, and a bloated carcass.",
    dx: "Culture or PCR of a skin lesion or blood.",
    tx: "Antibiotics started early; hospital care for serious forms.",
    pv: "Vaccinate livestock in risk areas, never open carcasses, dispose of them as the veterinary authority directs, and cook meat well.",
    rk: "Farm workers, butchers, hide and wool handlers."
});

X("rvf", {
    inc: "2 to 6 days.",
    as: "Abortion storms, many newborn lamb and calf deaths, fever, bloody diarrhea.",
    dx: "Blood tests (PCR, antibodies).",
    tx: "No specific cure; supportive care.",
    pv: "Vaccinate livestock, control mosquitoes, wear gloves and protection when slaughtering, boil milk.",
    rk: "Herders, abattoir workers, vets."
});

X("cchf", {
    inc: "1 to 3 days after a tick bite; 5 to 6 days (up to 13) after contact with infected blood.",
    as: "Animals usually show no signs.",
    dx: "Blood tests (PCR, antibodies).",
    tx: "Supportive hospital care; an antiviral may be used on medical decision.",
    pv: "Repellent, tick checks, protective clothing, gloves when slaughtering, and avoiding contact with patients' fluids.",
    rk: "Farmers, slaughterhouse workers, health-care workers."
});

X("echino", {
    inc: "Months to years.",
    as: "Dogs usually look normal; sheep develop cysts found at slaughter.",
    dx: "Ultrasound or other imaging plus antibody tests.",
    tx: "Surgery, drugs (albendazole) or drainage, depending on the cyst.",
    pv: "Deworm dogs regularly (vet), dispose of offal safely, wash hands and vegetables.",
    rk: "Shepherds and rural families with dogs."
});

X("tick", {
    inc: "3 to 30 days for the Lyme rash.",
    as: "Pets may have fever, joint pain or tiredness; many look normal.",
    dx: "The rash plus blood tests.",
    tx: "Antibiotics; earlier treatment is simpler.",
    pv: "Repellent, long clothing, tick checks after being outdoors, and tick control for pets.",
    rk: "Hikers, campers, outdoor workers."
});

X("mers", {
    inc: "2 to 14 days (usually about 5).",
    as: "Camels may have a mild runny nose or show nothing.",
    dx: "PCR on respiratory samples.",
    tx: "Supportive hospital care; no approved specific drug.",
    pv: "Hand hygiene, no raw camel milk or urine, cook meat well, and avoid sick camels if you are high risk.",
    rk: "Chronic disease, diabetes, kidney disease, older adults, camel workers."
});

X("avian", {
    inc: "Usually 2 to 5 days, up to 10.",
    as: "Sudden flock deaths, swollen head, blue comb, fewer eggs. Wild birds may die without warning.",
    dx: "PCR on nose and throat swabs.",
    tx: "An antiviral such as oseltamivir, started as early as possible and led by a doctor.",
    pv: "Gloves, mask and boots around sick birds, keep sick or dead birds out of the house, cook poultry and eggs well, and report die-offs.",
    rk: "Poultry workers, backyard flock keepers, people culling birds."
});

X("psitt", {
    inc: "5 to 14 days.",
    as: "Ruffled feathers, eye or nose discharge, green droppings; some birds look healthy.",
    dx: "PCR or antibody tests.",
    tx: "Antibiotics, commonly doxycycline.",
    pv: "Quarantine and test new birds, keep cages clean, avoid breathing dust.",
    rk: "Bird owners, pet-shop and poultry workers."
});

X("salmo", {
    inc: "6 hours to 6 days.",
    as: "Usually none.",
    dx: "Stool test.",
    tx: "Fluids; antibiotics only for severe cases.",
    pv: "Wash hands, keep reptiles out of kitchens, cook eggs and poultry well, clean surfaces.",
    rk: "Children under 5, adults over 65, weak immunity."
});

X("nipah", {
    inc: "4 to 14 days, rarely longer.",
    as: "Bats show none; pigs may have fever and cough.",
    dx: "PCR and antibody tests in specialist labs.",
    tx: "Intensive supportive care; no approved specific cure.",
    pv: "Cover sap collection, boil sap, wash and peel fruit, avoid sick pigs.",
    rk: "Raw date palm sap drinkers, pig farmers, carers of patients."
});

DIS.strepsuis = {
    n: "Streptococcus suis infection",
    p: "Streptococcus suis (bacterium)",
    u: "soon",
    spread: "Common in pigs' tonsils and airways. People are infected through cuts while handling pigs or raw pork.",
    fx: "Meningitis (fever, severe headache, stiff neck), blood infection, and hearing loss.",
    do: [
        "Cover cuts and wear gloves when handling pigs or raw pork; wash well afterwards.",
        "Get urgent care for fever with headache or stiff neck, and mention pig or pork contact."
    ],
    inc: "A few hours to 3 days.",
    as: "Many pigs look healthy; sick pigs may have fever, joint swelling or meningitis.",
    dx: "Blood or spinal fluid cultures.",
    tx: "Antibiotics and hospital care.",
    pv: "Gloves and boots, cover wounds, cook pork thoroughly.",
    rk: "Pig farmers, slaughterhouse workers, butchers."
};

DIS.hepe = {
    n: "Hepatitis E",
    p: "Hepatitis E virus",
    u: "watch",
    spread: "Pigs carry strains that infect people through undercooked pork or liver products. Other strains spread between people through contaminated water.",
    fx: "Tiredness, nausea, dark urine, jaundice. Usually resolves, but can be severe in pregnancy or chronic with weak immunity.",
    do: [
        "Cook pork and organ meats thoroughly; use safe drinking water; wash hands.",
        "See a doctor for yellow eyes or skin, and tell them if you are pregnant."
    ],
    inc: "2 to 10 weeks.",
    as: "Pigs usually show no signs.",
    dx: "Blood tests.",
    tx: "Supportive care; antivirals in some chronic cases.",
    pv: "Safe water, good hygiene, cook meat well.",
    rk: "Pregnancy, weak immunity, chronic liver disease."
};

DIS.swineflu = {
    n: "Swine influenza",
    p: "Influenza A viruses (swine variants)",
    u: "watch",
    spread: "Circulates in pigs and occasionally infects people with close contact, such as at farms or fairs.",
    fx: "Usual flu symptoms: fever, cough, sore throat, aches. Some develop severe illness.",
    do: [
        "Wash hands, avoid sick pigs, and stay home when ill.",
        "See a doctor for shortness of breath or if you are high risk."
    ],
    inc: "1 to 4 days.",
    as: "Fever, cough, nasal discharge, reduced appetite in pigs.",
    dx: "PCR on nose and throat swabs.",
    tx: "Rest and fluids; antivirals for severe or high-risk cases.",
    pv: "Hand hygiene, farm biosecurity, annual flu vaccination for workers.",
    rk: "Pregnancy, young children, older adults, chronic disease."
};

DIS.wnv = {
    n: "West Nile virus infection",
    p: "West Nile virus",
    u: "watch",
    spread: "Mosquitoes spread it between wild birds. People and horses are accidental hosts and do not pass it on.",
    fx: "About 8 in 10 infected people have no symptoms. Some get fever, headache and rash; a few develop meningitis or encephalitis.",
    do: [
        "Use mosquito repellent and remove standing water.",
        "Get urgent care for severe headache, stiff neck, confusion or weakness."
    ],
    inc: "2 to 14 days, up to 21.",
    as: "Horses: fever, weakness, staggering, tremors, paralysis. Birds may die.",
    dx: "Antibody tests on blood or spinal fluid.",
    tx: "Supportive care.",
    pv: "Vaccinate horses (vet), control mosquitoes, protect against bites.",
    rk: "Older adults, weak immunity."
};

ANIMALS.push(
    {
        id: "pig",
        n: "Pig",
        d: [
            ["strepsuis", ["touch", "food"]],
            ["hepe", ["food", "touch"]],
            ["swineflu", ["air", "touch"]],
            ["brucella", ["birth", "carcass", "food"]]
        ]
    },
    {
        id: "horse",
        n: "Horse or donkey",
        d: [
            ["rabies", ["bite", "mucous"]],
            ["anthrax", ["carcass", "touch"]],
            ["wnv", ["vector"]],
            ["ringworm", ["touch"]]
        ]
    }
);

const TIPS = {
    dog: [
        "Vaccinate dogs against rabies and keep the records.",
        "Deworm regularly with your vet.",
        "Never approach stray dogs, and supervise children."
    ],

    cat: [
        "Keep up rabies vaccination and flea control.",
        "Clean the litter daily with gloves; pregnant people should not do it.",
        "Keep cats indoors and do not feed them raw meat."
    ],

    bat: [
        "Never touch a bat with bare hands.",
        "If a bat was in a room with a sleeper or a child, get medical advice even without a visible bite.",
        "Do not drink raw date palm sap where Nipah occurs."
    ],

    rodent: [
        "Seal entry points and store food in sealed containers.",
        "Clean droppings wet, with gloves and a mask.",
        "Avoid floodwater or wear boots."
    ],

    cattle: [
        "Buy from tested herds and vaccinate as your vet advises.",
        "Wear gloves and eye protection at calving, and wash after.",
        "Boil milk, and never use meat or milk from an animal that died suddenly."
    ],

    sheep: [
        "Use gloves and a mask at lambing; bury or burn afterbirth.",
        "Keep dogs away from offal and deworm them.",
        "Report abortions to the vet; do not slaughter sick animals."
    ],

    camel: [
        "Avoid raw camel milk and urine; boil milk.",
        "Wash hands, and wear a mask if you work with sick camels.",
        "Report sick camels to the vet."
    ],

    poultry: [
        "Wash hands after contact and keep separate shoes for the coop.",
        "Cook poultry to 74 °C (165 °F) inside and eggs until firm.",
        "Report sudden flock deaths to the vet."
    ],

    wildbird: [
        "Do not touch sick or dead wild birds; use gloves and a bag if you must move one.",
        "Report die-offs to the authorities."
    ],

    petbird: [
        "Buy from reputable sources and quarantine new birds.",
        "Clean cages damp, not dry.",
        "Take an unwell bird to a vet."
    ],

    reptile: [
        "Wash hands after every contact, and keep tanks out of kitchens.",
        "Avoid reptiles in homes with children under 5 or weak immunity."
    ],

    pig: [
        "Cover cuts and wear gloves at slaughter.",
        "Cook pork and organ meats thoroughly.",
        "Stay away from pigs when you have flu symptoms."
    ],

    horse: [
        "Vaccinate horses as your vet advises.",
        "Wear gloves with a horse that has neurological signs.",
        "Control mosquitoes around stables."
    ]
};

