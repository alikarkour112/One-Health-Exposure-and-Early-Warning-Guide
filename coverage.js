

// Coverage pack: fills gaps found by data analysis (empty animal x exposure combinations, missing diseases, missing animal groups).
// Educational summaries; review with medical and veterinary professionals. Loads after onehealth.js and before app.js.
(function () {
    const N = (id, n, p, u, spread, fx, dos, inc, as, dx, tx, pv, rk) => {
        DIS[id] = {
            n: n,
            p: p,
            u: u,
            spread: spread,
            fx: fx,
            do: dos,
            inc: inc,
            as: as,
            dx: dx,
            tx: tx,
            pv: pv,
            rk: rk
        };
    };

    N("campylo", "Campylobacteriosis", "Campylobacter (bacterium)", "watch", "Carried by poultry, cattle, dogs and cats, often without signs. People are infected through feces, raw milk or undercooked poultry.", "Diarrhea (sometimes bloody), cramps and fever. Rarely nerve weakness (Guillain-Barre) afterwards.", [
        "Wash hands after animal contact and before eating.",
        "Drink plenty of fluids.",
        "See a doctor for bloody diarrhea, high fever, dehydration, or if you are high risk."
    ], "Usually 2 to 5 days (range 1 to 10).", "Usually none; young animals may have diarrhea.", "Stool test.", "Fluids; antibiotics only for severe cases or high-risk people.", "Cook poultry well, pasteurize milk, separate raw meat from other food, wash hands.", "Young children, older adults, weak immunity.");

    N("ecoli", "Shiga-toxin E. coli (E. coli O157)", "Escherichia coli STEC (bacterium)", "soon", "Cattle and sheep carry it without signs. People are infected through feces on hands, raw milk, undercooked beef or contaminated water, including after petting farm animals.", "Severe cramps and bloody diarrhea. In some children, kidney failure (hemolytic uremic syndrome).", [
        "Wash hands with soap after touching animals, pens or manure; supervise children at farms.",
        "Drink fluids and rest.",
        "See a doctor promptly for bloody diarrhea, and do not take anti-diarrheal drugs unless the doctor says so."
    ], "Usually 3 to 4 days (range 1 to 10).", "None. Carriers look healthy.", "Stool test.", "Fluids and monitoring. Antibiotics are often avoided; the doctor decides.", "Hand washing, cook beef thoroughly, no raw milk, protect water, keep manure away from food crops.", "Children under 5, older adults, weak immunity.");

    N("crypto", "Cryptosporidiosis", "Cryptosporidium (parasite)", "watch", "Calves and lambs shed the parasite in feces. People swallow it from hands, water or surfaces. It resists chlorine.", "Watery diarrhea, cramps and nausea; severe and prolonged with weak immunity.", [
        "Wash hands with soap (hand sanitizer is not enough).",
        "Drink safe, boiled or filtered water and replace fluids.",
        "See a doctor if diarrhea lasts more than a few days or you have weak immunity."
    ], "Usually about 7 days (range 2 to 10).", "Diarrhea in young calves and lambs.", "Stool test.", "Fluids; a doctor may give an antiparasitic drug.", "Hand washing, boil or filter water, clean calf and lamb pens, keep young animals away from children.", "Children, weak immunity.");

    N("toxocara", "Toxocariasis (roundworm)", "Toxocara (roundworm)", "watch", "Dogs and cats shed eggs in feces. People swallow eggs from soil, sandpits or unwashed hands.", "Often none. Larvae can reach the liver, eyes (vision loss) or brain.", [
        "Wash hands after contact with soil, pets or sandpits.",
        "See a doctor for eye problems or long-lasting fever or cough after exposure."
    ], "Weeks to months.", "Puppies and kittens may have pot bellies, diarrhea or poor growth; many look normal.", "Blood antibody tests.", "Antiparasitic drugs decided by the doctor.", "Deworm puppies, kittens and pets regularly (vet), pick up feces, cover sandpits, wash vegetables.", "Young children who eat soil.");

    N("orf", "Orf (contagious ecthyma)", "Parapoxvirus", "watch", "Sheep, goats and sometimes camels have scabby lip sores. People are infected by touching them, especially through cuts.", "One or a few red-blue nodules, usually on fingers or hands; heal in about 4 to 8 weeks.", [
        "Wear gloves when handling animals with lip or mouth sores.",
        "Wash hands and keep the lesion covered.",
        "See a doctor if the sore grows, becomes very painful or weak immunity is present."
    ], "Usually 3 to 7 days.", "Crusty sores on the lips, muzzle and teats.", "Examination; lab test if needed.", "Usually heals alone; wound care.", "Gloves, hygiene, isolate affected animals; vaccinate flocks where used.", "Weak immunity.");

    N("listeria", "Listeriosis", "Listeria monocytogenes (bacterium)", "soon", "Found in soil, silage and animal feces. People are infected through raw milk, soft cheese or contaminated food, and contact with infected animals and birth products.", "Fever and aches; meningitis in some; miscarriage or serious newborn illness in pregnancy.", [
        "Avoid raw milk and soft cheese, especially if pregnant.",
        "See a doctor urgently for fever with headache or stiff neck, and tell them if you are pregnant."
    ], "Usually 1 to 4 weeks (up to 70 days).", "Circling, facial weakness and abortion in sheep and cattle.", "Blood or spinal fluid culture.", "Antibiotics chosen by the doctor.", "Pasteurized milk, good silage, hygiene at births, isolate sick animals.", "Pregnancy, newborns, older adults, weak immunity.");

    N("bovtb", "Zoonotic tuberculosis (bovine TB)", "Mycobacterium bovis (bacterium)", "soon", "Infects cattle and some other animals, including camels. People are infected through raw milk or by breathing in droplets from infected animals.", "Long-lasting cough, weight loss, night sweats, fever, swollen neck glands.", [
        "Boil or pasteurize milk.",
        "See a doctor if you have a cough for more than 2 weeks, and mention cattle or raw milk."
    ], "Months to years.", "Often none early; cough, weight loss in advanced cases.", "Sputum or tissue tests; animal skin tests by a vet.", "Several months of combined TB drugs under medical care.", "Test and manage herds with the vet, pasteurize milk, ventilate sheds.", "Livestock workers, raw-milk drinkers, weak immunity.");

    N("plague", "Plague", "Yersinia pestis (bacterium)", "emergency", "Rodent fleas spread it. People are infected by flea bites, by handling infected animals, or by breathing droplets from a person or cat with pneumonic plague. It occurs in certain regions only.", "Fever and painful swollen lymph nodes; the lung form causes severe cough and is fatal without treatment.", [
        "Seek urgent medical care after fever with swollen glands or severe cough in an affected area.",
        "Avoid dead rodents, and use gloves and a mask if you must handle animals.",
        "Control fleas on pets and rodents."
    ], "Usually 1 to 7 days; lung form 1 to 4 days.", "Rodent die-offs; sick cats may have swollen glands.", "Culture or PCR on lymph node fluid, blood or sputum.", "Antibiotics started early; isolation for lung form.", "Rodent and flea control, no contact with dead rodents, report rodent die-offs.", "Hunters, campers, people in rodent-infested housing.");

    N("ratbite", "Rat-bite fever", "Streptobacillus moniliformis (bacterium)", "soon", "Rats carry it in the mouth and throat. People are infected by bites, scratches, contact with rat urine or food contaminated by rats.", "Fever, rash and joint pain; heart and other organ infection if untreated.", [
        "Wash bites and scratches well with soap and water.",
        "See a doctor after a rat bite or if fever and rash appear within 3 weeks."
    ], "Usually 3 to 10 days (up to 3 weeks).", "None; rats look healthy.", "Blood culture or PCR.", "Antibiotics chosen by the doctor.", "Rodent control, gloves, hand washing, no contact with wild rats.", "Pet-rat owners, lab workers, people in infested housing.");

    N("histo", "Histoplasmosis", "Histoplasma capsulatum (fungus)", "watch", "Grows in soil enriched with bat and bird droppings. People breathe in spores while cleaning attics, barns or caves.", "Fever, cough and tiredness, usually mild; severe in weak immunity.", [
        "Wet droppings before cleaning and wear a mask and gloves.",
        "See a doctor for fever and cough after cleaning droppings or visiting caves."
    ], "Usually 3 to 17 days.", "Bats and birds usually show no signs.", "Antigen or antibody tests, chest imaging.", "Antifungal drugs for severe or long cases.", "Avoid dusty droppings, use respiratory protection, restrict cave access.", "Cave visitors, clean-up workers, weak immunity.");

    N("marburg", "Marburg and Ebola virus disease", "Filoviruses (viruses)", "emergency", "Fruit bats, especially in caves and mines, are a reservoir. People are infected by contact with bats or sick animals, then spread it through body fluids of patients. It occurs in parts of Africa.", "Sudden fever, severe headache, vomiting, diarrhea and bleeding. High fatality.", [
        "Do not touch bats, sick or dead wildlife, or bushmeat; avoid caves and mines with bats.",
        "Seek urgent care for fever after exposure, tell staff in advance and avoid contact with others.",
        "Never touch patients' blood or fluids."
    ], "2 to 21 days.", "Bats show no signs; apes and other wildlife can die.", "PCR in specialist labs.", "Supportive hospital care; a licensed vaccine and treatments exist for Ebola.", "Avoid bat roosts and bushmeat, strict infection control and safe burials.", "Cave visitors, miners, hunters, health-care workers.");

    N("fleatyphus", "Flea-borne rickettsiosis (murine typhus)", "Rickettsia typhi and R. felis (bacteria)", "soon", "Rat, cat and dog fleas spread it. Infected flea feces enter bites or scratches.", "Fever, headache and rash; usually mild but can be severe.", [
        "Treat fleas on pets and control rodents.",
        "See a doctor for fever and rash after flea exposure."
    ], "Usually 6 to 14 days.", "Animals usually show no signs.", "Blood tests (antibodies, PCR).", "Doxycycline, chosen by the doctor.", "Flea control on pets, rodent control, clean bedding.", "Residents of flea-infested housing.");

    N("jev", "Japanese encephalitis", "Japanese encephalitis virus", "soon", "Culex mosquitoes spread it between pigs and wading birds. People are infected by mosquito bites near rice fields and pig farms in Asia and the Western Pacific.", "Most infections are mild or silent; a few people develop severe brain inflammation.", [
        "Use repellent and nets; avoid mosquito bites near pig farms and rice fields at dusk.",
        "Ask about vaccination before travel or if you live in a risk area.",
        "Seek urgent care for fever with headache, confusion or seizures."
    ], "Usually 5 to 15 days.", "Pigs: stillbirths and abortions; horses: neurological signs.", "Antibody tests on blood or spinal fluid.", "Supportive care.", "Human vaccine, mosquito control, keep pigs away from homes, vaccinate pigs where advised.", "Farm families near pig farms, travelers.");

    N("hendra", "Hendra virus infection", "Hendra virus", "emergency", "Reported in Australia. Fruit bats infect horses, and people are infected by close contact with the body fluids, nasal secretions or birth fluids of sick horses.", "Flu-like illness, then brain inflammation. Often fatal.", [
        "Treat any sick horse with fever, breathing or nerve signs as a risk: do not touch it without a vet and protective gear.",
        "Seek urgent medical care after exposure and tell staff about the horse."
    ], "About 5 to 21 days.", "Horses: fever, fast breathing, frothy nose discharge, nerve signs, sudden death.", "PCR on samples, by specialist labs.", "Supportive care.", "Vaccinate horses where available, protect feed and water from bat droppings, no feed under fruiting trees, use protective gear and call the vet.", "Vets, horse owners and handlers.");

    N("chlabortus", "Enzootic abortion (Chlamydia abortus infection)", "Chlamydia abortus (bacterium)", "soon", "Sheep and goats shed it in birth fluids and afterbirth. In pregnant people it can cause severe illness.", "Flu-like illness; in pregnancy, severe blood infection and miscarriage.", [
        "Pregnant people should not handle lambing ewes, newborn lambs or afterbirth.",
        "See a doctor urgently for fever during pregnancy after lambing contact."
    ], "Days to a few weeks.", "Late abortion, stillbirth, weak lambs.", "PCR or antibody tests.", "Antibiotics chosen by the doctor.", "Vaccinate flocks, isolate aborting ewes, dispose of afterbirth safely, wear gloves.", "Pregnant women, shepherds.");

    // Add or merge links: [animal, disease, "routes"]
    const LK = [
        ["dog", "brucella", "birth"],
        ["dog", "salmo", "food,waste"],
        ["dog", "campylo", "food,waste,touch"],
        ["dog", "toxocara", "waste,touch"],
        ["dog", "fleatyphus", "vector"],
        ["cat", "qfever", "birth,air"],
        ["cat", "salmo", "food,waste"],
        ["cat", "toxo", "food,water"],
        ["cat", "toxocara", "waste,touch"],
        ["cat", "fleatyphus", "vector,touch"],
        ["cat", "catscratch", "vector"],
        ["cat", "campylo", "waste"],
        ["bat", "histo", "waste,air"],
        ["bat", "marburg", "touch,mucous,waste,carcass"],
        ["bat", "rabies", "carcass"],
        ["bat", "nipah", "waste"],
        ["rodent", "plague", "touch,vector,carcass,air"],
        ["rodent", "ratbite", "bite,mucous,touch,food"],
        ["rodent", "lepto", "food,carcass,touch"],
        ["rodent", "salmo", "food,waste"],
        ["rodent", "fleatyphus", "vector,touch"],
        ["rodent", "tick", "vector"],
        ["rodent", "hanta", "touch"],
        ["cattle", "rabies", "bite,mucous"],
        ["cattle", "brucella", "mucous,touch,waste"],
        ["cattle", "ecoli", "waste,food,touch,water"],
        ["cattle", "crypto", "waste,water,touch"],
        ["cattle", "listeria", "food,birth"],
        ["cattle", "bovtb", "food,air,touch"],
        ["cattle", "campylo", "food,waste"],
        ["cattle", "salmo", "waste,food"],
        ["sheep", "rabies", "bite,mucous"],
        ["sheep", "brucella", "mucous,touch"],
        ["sheep", "chlabortus", "birth,touch"],
        ["sheep", "orf", "touch"],
        ["sheep", "listeria", "food,birth"],
        ["sheep", "ecoli", "waste,food,touch,water"],
        ["sheep", "crypto", "waste,water,touch"],
        ["sheep", "lepto", "water,waste"],
        ["sheep", "campylo", "food,waste,birth"],
        ["sheep", "qfever", "mucous,touch"],
        ["camel", "rabies", "bite"],
        ["camel", "brucella", "mucous,waste,touch"],
        ["camel", "mers", "mucous,waste"],
        ["camel", "orf", "touch"],
        ["camel", "bovtb", "food,air"],
        ["poultry", "avian", "mucous,food,waste,water"],
        ["poultry", "salmo", "water"],
        ["poultry", "campylo", "food,touch,waste"],
        ["poultry", "wnv", "vector"],
        ["wildbird", "avian", "food,waste,mucous,water"],
        ["wildbird", "wnv", "vector"],
        ["wildbird", "salmo", "waste,touch,water"],
        ["wildbird", "psitt", "touch"],
        ["petbird", "psitt", "bite,mucous,touch,carcass"],
        ["petbird", "salmo", "food,water"],
        ["petbird", "avian", "carcass,mucous"],
        ["reptile", "salmo", "bite,mucous,water,food"],
        ["pig", "pasteurella", "bite"],
        ["pig", "swineflu", "mucous"],
        ["pig", "strepsuis", "mucous,carcass"],
        ["pig", "brucella", "mucous"],
        ["pig", "hepe", "waste,water,carcass"],
        ["pig", "salmo", "waste,food"],
        ["pig", "lepto", "waste,water"],
        ["pig", "jev", "vector"],
        ["horse", "hendra", "birth,air,mucous,waste,touch"],
        ["horse", "lepto", "waste,water"],
        ["horse", "salmo", "waste"]
    ];

    LK.forEach(function (l) {
        const a = ANIMALS.find(x => x.id === l[0]);
        if (!a || !DIS[l[1]]) return;

        const r = l[2].split(",");
        const e = a.d.find(x => x[0] === l[1]);

        if (e) {
            r.forEach(v => {
                if (!e[1].includes(v)) e[1].push(v);
            });
        } else {
            a.d.push([l[1], r]);
        }
    });

    // Early-warning drivers for the new diseases
    ("campylo:crowd,water,raw;ecoli:raw,water,crowd,ppe;crypto:water,rain,crowd;orf:ppe,import;listeria:raw,abort;bovtb:raw,import,crowd;plague:rodents,wild,heat;ratbite:rodents;histo:bats,wild;marburg:bats,wild,carc,ppe;fleatyphus:rodents,crowd;jev:mosq,rain,crowd,mixed;hendra:bats,import;chlabortus:abort,ppe,import")
        .split(";")
        .forEach(function (s) {
            const p = s.split(":");
            DR[p[0]] = p[1].split(",");
        });

    // Extra antibiotic-free protection groups
    STRATS.horse = {
        n: "Horses",
        s: [
            ["Vaccinate as advised", "Tetanus, rabies, West Nile and Hendra (where available) per vet and region.", "strong"],
            ["Protect feed and water", "Cover feed and water, and do not feed or graze under fruiting trees with bats.", "strong"],
            ["Isolate sick horses", "Fever, breathing or nerve signs: isolate, wear protective gear and call the vet before touching.", "strong"],
            ["Mosquito control", "Remove standing water, use stable screens and fly sheets.", "moderate"],
            ["Clean stables and rest pastures", "Remove manure regularly and rotate pastures to cut parasite and bacterial load.", "moderate"]
        ]
    };

    STRATS.env = {
        n: "Environment, rodents and vectors",
        s: [
            ["Rodent-proof stores and housing", "Seal gaps, keep feed in closed containers, remove waste. This cuts leptospirosis, hantavirus and plague risk.", "strong"],
            ["Drain standing water", "Cuts mosquito breeding for Rift Valley fever, West Nile and Japanese encephalitis.", "strong"],
            ["Tick management", "Clear brush, rotate pastures, use tick control chosen with the vet.", "moderate"],
            ["Separate wildlife and livestock", "Fences, covered water, no shared feeding, and no feeding of wildlife.", "moderate"],
            ["Compost manure", "Hot composting and keeping manure away from crops and water lowers pathogens and resistant bacteria.", "moderate"],
            ["Protect water sources", "Fence ponds and wells, treat or boil drinking water.", "strong"],
            ["Cover date-palm sap and fruit", "Prevents bat contamination (Nipah).", "strong"]
        ]
    };

    // Safety tips for horses and cats already exist; add environment-aware reminder for pigs and horses
})();

