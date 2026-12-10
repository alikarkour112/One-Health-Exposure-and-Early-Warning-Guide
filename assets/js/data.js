

// Educational summaries. Review with a medical or veterinary professional before public use.

const EXPOSURES = [
    ["all", "Not sure / show all"],
    ["bite", "Bite or scratch"],
    ["mucous", "Saliva or fluid in eyes, mouth or open wound"],
    ["touch", "Touched or handled the animal"],
    ["waste", "Feces, urine or bedding"],
    ["birth", "Birth fluids or afterbirth"],
    ["food", "Raw milk, undercooked meat or eggs"],
    ["air", "Dust or close breathing contact"],
    ["carcass", "Carcass, hide or butchering"],
    ["vector", "Tick or mosquito bite"],
    ["water", "Contaminated water"]
];

const URG = {
    emergency: "Get medical care today",
    soon: "See a doctor soon",
    watch: "Watch and practice hygiene"
};

const DIS = {
    rabies: {
        n: "Rabies",
        p: "Rabies virus (virus)",
        u: "emergency",
        spread: "Spreads between mammals mainly through bites. Vaccinating dogs is the main way to stop it.",
        fx: "Early: fever, headache, tingling or pain at the bite. Later: confusion, agitation, fear of water, paralysis. Once symptoms start it is almost always fatal, but vaccination after exposure prevents the disease.",
        do: [
            "Wash the wound for 15 minutes with soap and water, then apply an antiseptic.",
            "Go to a medical facility today for post-exposure vaccination (and immunoglobulin if advised). Do not wait for symptoms.",
            "Do not stitch the wound. Report the animal to the vet or health authority; do not try to catch it."
        ]
    },

    pasteurella: {
        n: "Bite-wound infection (Pasteurella and others)",
        p: "Bacteria",
        u: "soon",
        spread: "Bacteria live in the mouths of healthy dogs and cats and enter through bites or deep scratches.",
        fx: "Redness, swelling, pain and pus, often within 24 hours. Can spread to joints or bone.",
        do: [
            "Wash well with soap and running water.",
            "See a doctor the same day if the bite is deep, on the hand, face or joint, or if you have diabetes or weak immunity.",
            "Ask about tetanus protection and antibiotics."
        ]
    },

    catscratch: {
        n: "Cat-scratch disease",
        p: "Bartonella henselae (bacterium)",
        u: "watch",
        spread: "Cats (especially kittens) carry it, spread between cats by fleas, and pass it to people by scratches or bites.",
        fx: "A bump at the scratch, then swollen tender lymph nodes, fever and tiredness. Usually mild, but can be serious with weak immunity.",
        do: [
            "Wash the scratch with soap and water; do not squeeze it.",
            "See a doctor if swelling, fever or pain develops, or if your immunity is weak."
        ]
    },

    toxo: {
        n: "Toxoplasmosis",
        p: "Toxoplasma gondii (parasite)",
        u: "watch",
        spread: "Cats shed eggs in feces; people are infected by contaminated hands, soil or undercooked meat.",
        fx: "Often no symptoms, or flu-like illness with swollen glands. Infection during pregnancy can harm the baby; it can be severe with weak immunity.",
        do: [
            "Wash hands with soap. Use gloves for litter and garden soil.",
            "If you are pregnant or have weak immunity, tell your doctor about the exposure."
        ]
    },

    ringworm: {
        n: "Ringworm (fungal skin infection)",
        p: "Dermatophyte fungi",
        u: "watch",
        spread: "Spreads by touching infected skin or fur of cats, dogs and cattle, or contaminated surfaces.",
        fx: "Itchy, scaly, ring-shaped patches on skin or scalp. Not caused by a worm.",
        do: [
            "Wash hands and skin; keep the area dry.",
            "See a doctor or pharmacist for antifungal treatment, and have the animal checked by a vet."
        ]
    },

    lepto: {
        n: "Leptospirosis",
        p: "Leptospira (bacterium)",
        u: "soon",
        spread: "Rodents and livestock shed it in urine. People are infected through skin cuts or mucous membranes in contaminated water or soil.",
        fx: "Fever, headache, severe muscle pain, red eyes. Some develop jaundice, kidney or lung problems.",
        do: [
            "Wash skin with soap and water and cover cuts.",
            "See a doctor if fever or muscle pain starts within about 30 days, and mention water, rodent or animal exposure."
        ]
    },

    hanta: {
        n: "Hantavirus disease",
        p: "Hantaviruses (viruses)",
        u: "soon",
        spread: "Wild rodents shed the virus in urine, droppings and saliva; people breathe in contaminated dust.",
        fx: "Fever and muscle aches, then kidney problems or severe breathing difficulty depending on the virus type.",
        do: [
            "Do not sweep or vacuum dry droppings. Wet them with disinfectant and clean with gloves and a mask.",
            "See a doctor if fever or breathing trouble starts within about 8 weeks."
        ]
    },

    brucella: {
        n: "Brucellosis",
        p: "Brucella species (bacteria)",
        u: "soon",
        spread: "Infects cattle, sheep, goats and camels. People are infected through birth fluids, raw milk or cheese, or contact with infected tissue.",
        fx: "Fever that comes and goes, night sweats, fatigue, joint and back pain. Can become chronic if untreated.",
        do: [
            "Remove contaminated clothing, wash skin with soap and rinse eyes with clean water.",
            "See a doctor within days and mention livestock or raw milk exposure. Do not self-medicate.",
            "Stop drinking raw milk; boil or pasteurize it."
        ]
    },

    qfever: {
        n: "Q fever",
        p: "Coxiella burnetii (bacterium)",
        u: "soon",
        spread: "Livestock shed it in birth products and milk; people breathe in contaminated dust.",
        fx: "Flu-like fever, headache, cough or pneumonia, sometimes hepatitis. A few develop long-term heart infection.",
        do: [
            "Leave the dusty area, change clothes and wash.",
            "See a doctor if fever or cough starts in the next 2 to 3 weeks. Pregnant people and those with heart valve disease are at higher risk."
        ]
    },

    anthrax: {
        n: "Anthrax",
        p: "Bacillus anthracis (bacterium)",
        u: "emergency",
        spread: "Spores in soil infect grazing animals, which can die suddenly. People are infected by handling carcasses or hides, or eating infected meat.",
        fx: "Skin form: a painless sore with a black center. Breathing or eating spores causes life-threatening illness.",
        do: [
            "Do not open, cut up or eat an animal that died suddenly.",
            "Wash exposed skin with soap and water and get medical care promptly; tell staff about the dead animal.",
            "Report to the veterinary authority."
        ]
    },

    rvf: {
        n: "Rift Valley fever",
        p: "Rift Valley fever virus",
        u: "soon",
        spread: "Mosquitoes spread it between livestock. People are infected by mosquito bites or contact with blood and tissues of sick animals.",
        fx: "Often a flu-like illness. A few develop eye damage, brain inflammation or bleeding.",
        do: [
            "Wash skin well; avoid handling sick or aborted animals without gloves.",
            "Use mosquito protection.",
            "See a doctor if fever develops after exposure."
        ]
    },

    cchf: {
        n: "Crimean-Congo hemorrhagic fever",
        p: "CCHF virus",
        u: "emergency",
        spread: "Ticks carry it and infect livestock. People are infected by tick bites or by blood from infected animals, such as at slaughter.",
        fx: "Sudden fever and muscle pain, then bruising and bleeding in severe cases. Can be fatal.",
        do: [
            "Remove any tick promptly and wash the area.",
            "Get medical care urgently if fever starts within about 2 weeks; tell staff about ticks or slaughtering.",
            "Avoid contact with a patient's blood."
        ]
    },

    echino: {
        n: "Hydatid disease (echinococcosis)",
        p: "Echinococcus granulosus (tapeworm)",
        u: "watch",
        spread: "Dogs carry the tapeworm and shed eggs in feces. Sheep and other livestock become infected, and people swallow eggs from hands, fur or food.",
        fx: "Slow-growing cysts in the liver or lungs, often silent for years, later causing pain or cough.",
        do: [
            "Wash hands with soap, especially before eating.",
            "Wash vegetables; have dogs dewormed by a vet; do not feed dogs raw offal.",
            "See a doctor if you have long-term risk and symptoms."
        ]
    },

    tick: {
        n: "Tick-borne infections (for example Lyme disease)",
        p: "Bacteria such as Borrelia",
        u: "watch",
        spread: "Ticks pick up germs from wildlife and pets and pass them on when they feed on people.",
        fx: "Days to weeks later: fever, headache, muscle aches, sometimes an expanding red rash.",
        do: [
            "Remove the tick quickly with fine tweezers close to the skin, pulling straight. Do not crush or burn it.",
            "Clean the bite and note the date.",
            "See a doctor if a rash or fever appears."
        ]
    },

    mers: {
        n: "MERS",
        p: "MERS coronavirus",
        u: "soon",
        spread: "Dromedary camels are the animal source. People are infected by close contact with camels or raw camel milk or meat, and it can then spread between people.",
        fx: "Fever, cough and shortness of breath. Can progress to pneumonia and kidney failure, worse with chronic disease.",
        do: [
            "Avoid close contact with camels if you are sick or high risk; do not drink raw camel milk or urine.",
            "Seek medical care promptly if you develop fever and cough, and mention camel contact. Wear a mask and call ahead."
        ]
    },

    avian: {
        n: "Avian influenza (bird flu)",
        p: "Influenza A virus, such as H5N1",
        u: "soon",
        spread: "Spreads among wild and domestic birds. People are infected mainly through close unprotected contact with sick or dead birds.",
        fx: "Red eyes, fever and cough. Severe cases develop pneumonia.",
        do: [
            "Avoid touching sick or dead birds; wash hands with soap.",
            "If fever, cough or red eyes start within about 10 days, call a doctor, mention the birds and wear a mask.",
            "Report sick birds to the vet or authority."
        ]
    },

    psitt: {
        n: "Psittacosis (parrot fever)",
        p: "Chlamydia psittaci (bacterium)",
        u: "soon",
        spread: "Carried by parrots, pigeons, poultry and wild birds; people breathe in dried droppings or feather dust.",
        fx: "Fever, headache, dry cough and sometimes pneumonia, usually 5 to 14 days after exposure. Treatable with antibiotics.",
        do: [
            "Avoid dust: clean cages damp, with a mask and gloves.",
            "See a doctor if you develop fever or cough and mention bird contact."
        ]
    },

    salmo: {
        n: "Salmonellosis",
        p: "Salmonella (bacterium)",
        u: "watch",
        spread: "Carried by poultry, reptiles and many animals without signs of illness, and spread through feces or contaminated eggs and meat.",
        fx: "Diarrhea, fever and cramps within hours to days. Can be severe in babies, older adults and people with weak immunity.",
        do: [
            "Wash hands with soap after contact.",
            "Drink plenty of fluids.",
            "See a doctor for blood in stool, high fever, dehydration, or if you are high risk. Young children should avoid handling reptiles and chicks."
        ]
    },

    nipah: {
        n: "Nipah virus infection",
        p: "Nipah virus",
        u: "emergency",
        spread: "Fruit bats carry it. People are infected by raw date palm sap contaminated by bats, or contact with infected animals. Reported mainly in South and Southeast Asia.",
        fx: "Fever and headache, then brain inflammation and breathing problems. High fatality.",
        do: [
            "Do not drink raw date palm sap; avoid contact with bats.",
            "Get urgent medical care for fever with confusion or drowsiness after exposure in an affected region."
        ]
    }
};

// Each animal lists [disease, exposure routes that apply].
const ANIMALS = [
    {
        id: "dog",
        n: "Dog",
        d: [
            ["rabies", ["bite", "mucous"]],
            ["pasteurella", ["bite"]],
            ["lepto", ["waste", "water"]],
            ["echino", ["waste"]],
            ["ringworm", ["touch"]],
            ["tick", ["vector"]]
        ]
    },
    {
        id: "cat",
        n: "Cat",
        d: [
            ["rabies", ["bite", "mucous"]],
            ["catscratch", ["bite"]],
            ["pasteurella", ["bite"]],
            ["toxo", ["waste"]],
            ["ringworm", ["touch"]]
        ]
    },
    {
        id: "bat",
        n: "Bat",
        d: [
            ["rabies", ["bite", "mucous", "touch"]],
            ["nipah", ["food", "mucous"]]
        ]
    },
    {
        id: "rodent",
        n: "Rat or mouse",
        d: [
            ["lepto", ["waste", "water", "bite"]],
            ["hanta", ["air", "waste"]]
        ]
    },
    {
        id: "cattle",
        n: "Cattle",
        d: [
            ["brucella", ["birth", "food"]],
            ["qfever", ["birth", "air"]],
            ["anthrax", ["carcass", "food", "touch"]],
            ["rvf", ["carcass", "birth", "vector"]],
            ["cchf", ["vector", "carcass"]],
            ["lepto", ["waste", "water"]],
            ["ringworm", ["touch"]]
        ]
    },
    {
        id: "sheep",
        n: "Sheep or goat",
        d: [
            ["brucella", ["birth", "food"]],
            ["qfever", ["birth", "air"]],
            ["anthrax", ["carcass", "food"]],
            ["rvf", ["carcass", "birth", "vector"]],
            ["cchf", ["vector", "carcass"]],
            ["echino", ["waste", "touch"]]
        ]
    },
    {
        id: "camel",
        n: "Camel",
        d: [
            ["mers", ["air", "food", "touch"]],
            ["brucella", ["food", "birth"]],
            ["rvf", ["carcass", "vector"]]
        ]
    },
    {
        id: "poultry",
        n: "Chicken or poultry",
        d: [
            ["avian", ["touch", "air", "carcass"]],
            ["salmo", ["touch", "food", "waste"]],
            ["psitt", ["air", "waste"]]
        ]
    },
    {
        id: "wildbird",
        n: "Wild bird",
        d: [
            ["avian", ["touch", "air", "carcass"]],
            ["psitt", ["air", "waste"]]
        ]
    },
    {
        id: "petbird",
        n: "Pet bird or pigeon",
        d: [
            ["psitt", ["air", "waste"]],
            ["salmo", ["touch", "waste"]],
            ["avian", ["touch", "air"]]
        ]
    },
    {
        id: "reptile",
        n: "Reptile or turtle",
        d: [
            ["salmo", ["touch", "waste"]]
        ]
    }
];

