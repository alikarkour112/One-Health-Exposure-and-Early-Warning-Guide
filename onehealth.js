
// One Health data layer. Educational heuristics; review with medical, veterinary and environmental experts before public use.
// DRV = [id, label, sector, weight 1-3]. Weight = how strongly the driver signals rising spillover/outbreak risk.
const DRV = [
    ["rain", "Heavy rain or flooding", "env", 2],
    ["heat", "Drought, heat or dust storms", "env", 1],
    ["mosq", "Mosquito surge or standing water", "env", 2],
    ["tick", "Tick season or tick-infested pasture", "env", 2],
    ["water", "Contaminated or shared water sources", "env", 2],
    ["migr", "Wild bird migration season nearby", "env", 2],
    ["bats", "Bat roosts or fruit trees near farms or homes", "env", 2],
    ["rodents", "Rodent infestation in stores or housing", "env", 2],
    ["wild", "Contact with wildlife or wild-animal meat", "env", 2],
    ["crowd", "Overcrowded animal housing", "animal", 2],
    ["mixed", "Mixed species or live-animal markets", "animal", 2],
    ["import", "New animals bought or moved in without quarantine", "animal", 3],
    ["vacc", "Low vaccination coverage in animals", "animal", 3],
    ["abort", "Abortions or unexplained deaths in herd or flock", "animal", 3],
    ["sick", "Sick or dead wild birds or poultry nearby", "animal", 3],
    ["raw", "Raw milk, undercooked meat or eggs eaten", "human", 2],
    ["carc", "Home slaughter or butchering", "human", 2],
    ["camel", "Close camel contact (races, markets, milking)", "human", 2],
    ["ppe", "No gloves, masks or boots when handling animals", "human", 2]
];

// Disease -> drivers that raise its risk.
const DR = {};

("rabies:vacc,wild,import,ppe;lepto:rain,rodents,water,ppe;hanta:rodents,rain;brucella:raw,abort,import,carc,ppe;qfever:abort,crowd,heat,ppe;anthrax:carc,rain,heat,abort,ppe;rvf:rain,mosq,abort,import,carc;cchf:tick,carc,import,heat,ppe;mers:camel,raw,crowd;avian:migr,sick,mixed,crowd,import,ppe;psitt:crowd,import,mixed;salmo:crowd,water,raw;nipah:bats,raw,wild;tick:tick,wild;toxo:water,raw;echino:carc,water;ringworm:crowd,import;strepsuis:crowd,carc,raw,ppe;hepe:raw,water;swineflu:crowd,mixed,ppe;wnv:mosq,migr,rain,heat")
    .split(";")
    .forEach(s => {
        const p = s.split(":");
        DR[p[0]] = p[1].split(",");
    });

// Transmission pathways across the three sectors.
const PATHS = [
    {
        n: "Bat to people (Nipah and related viruses)",
        chain: "Bats → fruit, date-palm sap or pigs → people → carers",
        env: "Deforestation, fruit trees over pig pens, raw sap collection",
        sig: "Pig respiratory illness or deaths near orchards; clusters of fever with confusion in people",
        brk: "Cover sap pots, boil sap, wash and peel fruit, keep pigs away from orchards, isolate patients"
    },
    {
        n: "Wild birds to poultry to people (avian influenza)",
        chain: "Wild waterfowl → poultry → people (rarely person to person)",
        env: "Migration season, shared ponds, free-range flocks",
        sig: "Sudden flock deaths, swollen heads, drop in eggs, dead wild birds",
        brk: "Roof or net runs, separate footwear, no shared water with wild birds, report die-offs, vaccinate where authorities allow"
    },
    {
        n: "Mosquito cycle (Rift Valley fever, West Nile)",
        chain: "Mosquitoes → livestock, horses or birds → people",
        env: "Heavy rain after drought, irrigation, standing water",
        sig: "Abortion storms and newborn deaths in livestock; horses with neurological signs; dead crows",
        brk: "Vaccinate livestock and horses, drain standing water, screens and repellents, boil milk"
    },
    {
        n: "Tick cycle (CCHF, Lyme and others)",
        chain: "Ticks ↔ wildlife and livestock → people (bites or blood at slaughter)",
        env: "Warm winters, bushy pasture, wildlife near herds",
        sig: "Ticks on animals, rising tick counts, human fever after slaughter",
        brk: "Tick control on animals under vet advice, gloves at slaughter, repellent and clothing, no handling of patients' blood"
    },
    {
        n: "Rodent, water and soil (leptospirosis, hantavirus)",
        chain: "Rodents and livestock → urine or droppings → watLer, soil, dust → people",
        env: "Flooding, grain stores, closed sheds, poor drainage",
        sig: "Rodent surge, dogs with jaundice or kidney disease, fever after flood work",
        brk: "Rodent-proof stores, boots and gloves, wet-clean droppings, drain and avoid floodwater"
    },
    {
        n: "Livestock products (brucellosis, Q fever)",
        chain: "Infected herds → birth fluids, milk, dust → people",
        env: "Crowded lallllllllmbing or calving, dry dusty yards, informal milk trade",
        sig: "Late abortions, retained placentas, weak newborns, fevers in herders",
        brk: "Test and vaccinate herds, isolate aborting animals, bury afterbirth, pasteurize milk, gloves and masks at births"
    },
    {
        n: "Camels (MERS)",
        chain: "Dromedary camels → people → health-care settings",
        env: "Markets, races, raw milk and urine habits",
        sig: "Camel nasal discharge or calf illness; severe pneumonia in camel workers",
        brk: "Pasteurize milk, hand hygiene, masks for sick workers, infection control in clinics"
    },
    {
        n: "Carcasses and soil (anthrax)",
        chain: "Spores in soil → grazing animals → carcass → people",
        env: "Drought then rain, flooded pastures, disturbed old burial sites",
        sig: "Sudden deaths with bleeding and no rigor, several animals in days",
        brk: "Vaccinate in risk areas, never open the carcass, vet-directed disposal, avoid the meat"
    },
    {
        n: "People to animals (reverse zoonosis)",
        chain: "People → pets, livestock or wildlife",
        env: "Close contact, shared food and rooms, waste dumped in nature",
        sig: "Animals sick soon after a household member's flu, COVID or skin infection",
        brk: "Keep sick people away from animals, wash hands, mask when ill, do not feed wildlife"
    },
    {
        n: "Resistance loop (antimicrobial resistance)",
        chain: "Antibiotics on farms → resistant bacteria in manure, soil and water → people and wildlife",
        env: "Manure on crops, drug residues in water, wastewater",
        sig: "Treatment failures, repeat infections, resistance found in lab tests",
        brk: "Use antibiotics only on a vet's diagnosis, prevent disease first (see Protect animals), compost manure, test for resistance"
    }
];

// Antibiotic-free protection. [title, text, evidence strong|moderate|limited]
const STRATS = {
    general: {
        n: "All animals",
        s: [
            ["Biosecurity first", "Control visitors, vehicles and tools; use clean boots and wash stations; keep wild animals and rodents out of feed and water.", "strong"],
            ["Quarantine new animals", "Isolate newcomers 2 to 4 weeks and test or observe before mixing.", "strong"],
            ["Vaccination plan", "Follow a vet's schedule for local diseases. Vaccines prevent infection and cut the need for treatment.", "strong"],
            ["Clean water and feed", "Clean troughs, covered feed, tested water and no moldy feed.", "strong"],
            ["Space and air", "Avoid overcrowding, give ventilation and dry bedding, and clean and rest housing between groups.", "strong"],
            ["Early detection", "Daily health checks, temperature and records. Isolate sick animals fast and call the vet.", "strong"],
            ["Genetics and low stress", "Breed or buy robust animals; reduce transport, mixing and heat stress.", "moderate"],
            ["Antibiotics only on diagnosis", "Sick animals must still be treated. Use a vet's diagnosis, ideally with a sensitivity test, full course and withdrawal times.", "strong"]
        ]
    },
    cattle: {
        n: "Cattle, sheep and goats",
        s: [
            ["Colostrum within hours of birth", "Enough clean colostrum is the best protection for newborn calves, lambs and kids.", "strong"],
            ["Clean, dry calving and lambing pens", "Separate pens, fresh bedding, remove afterbirth safely.", "strong"],
            ["Test and vaccinate herds", "Brucellosis, clostridial and local viral vaccines under vet guidance.", "strong"],
            ["Mastitis prevention", "Milking hygiene, teat dipping, dry-cow management; selective dry-cow therapy only by vet.", "strong"],
            ["Parasite and tick control", "Rotational grazing and targeted treatment cut disease pressure.", "moderate"],
            ["Rumen and gut health", "Stable diet changes, good fiber; probiotics may help in some settings.", "limited"]
        ]
    },
    poultry: {
        n: "Poultry",
        s: [
            ["All-in all-out and cleaning", "One age group per house, full clean and rest between flocks.", "strong"],
            ["Vaccination", "Newcastle, infectious bronchitis and other vaccines per vet and authority.", "strong"],
            ["Wild bird barriers", "Netting, covered feed and water, no ponds in range.", "strong"],
            ["Gut health programs", "Competitive exclusion cultures, probiotics, organic acids and enzymes can lower Salmonella and enteric disease.", "moderate"],
            ["Stocking density and litter", "Dry litter, good ventilation and lower density reduce disease.", "strong"],
            ["Essential oils and herbs", "Some show benefit; results vary, so use as support, not a replacement.", "limited"]
        ]
    },
    pig: {
        n: "Pigs",
        s: [
            ["Piglet care", "Colostrum, warm dry creep areas and balanced weaning.", "strong"],
            ["Gradual weaning and low stress", "Reduces post-weaning diarrhea; avoid mixing litters.", "moderate"],
            ["Vaccination", "Vaccines for local pathogens, including influenza and Streptococcus, per vet.", "strong"],
            ["Fiber, organic acids, zinc oxide alternatives", "Dietary fiber and organic acids can support gut health; use only vet-approved feed additives.", "moderate"],
            ["Pest and wild boar control", "Fences, rodent control and no swill feeding.", "strong"]
        ]
    },
    camel: {
        n: "Camels",
        s: [
            ["Vet screening", "Test for brucellosis and observe for respiratory illness before herd entry.", "strong"],
            ["Calf management", "Colostrum, clean birthing area, separate sick animals.", "strong"],
            ["Safe milk", "Pasteurize or boil milk before sale or drinking.", "strong"],
            ["Market hygiene", "Clean pens, no shared water troughs, separate sick animals.", "moderate"]
        ]
    },
    pets: {
        n: "Dogs, cats and pet birds",
        s: [
            ["Vaccination and deworming", "Rabies and core vaccines; regular deworming and flea or tick control per vet.", "strong"],
            ["Clean feeding", "Avoid raw meat diets and clean bowls and litter daily.", "moderate"],
            ["Hygiene and handling", "Wash hands after contact; keep reptiles and chicks away from small children.", "strong"],
            ["Bird cages", "Damp cleaning, quarantine of new birds, and a vet check if one is unwell.", "strong"]
        ]
    }
};
