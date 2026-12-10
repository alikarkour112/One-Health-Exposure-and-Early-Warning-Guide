// Extras pack: fills data gaps (diseases without risk drivers, missing diseases, animals, pathways, protection group).
// Educational summaries; review with medical and veterinary professionals. Loads after protection.js, before app.js.
(function () {
    const N = (id, n, p, u, spread, fx, dos, inc, as, dx, tx, pv, rk) =>
        DIS[id] = { n, p, u, spread, fx, do: dos, inc, as, dx, tx, pv, rk };

    N("tularemia", "Tularemia (rabbit fever)", "Francisella tularensis (bacterium)", "soon",
        "Rabbits, hares and rodents carry it. People are infected by tick or deer-fly bites, skinning or butchering infected animals, breathing dust, or contaminated water and undercooked meat.",
        "Skin ulcer and swollen glands, fever and chills; pneumonia if breathed in.",
        ["Wear gloves when skinning or handling wild rabbits, hares and rodents; cook game thoroughly.", "Remove ticks promptly and wash the area.", "See a doctor if fever or swollen glands follow such contact, and mention it."],
        "Usually 3 to 5 days (range 1 to 14).", "Sudden death in wild rabbits and rodents; sluggish, sick animals.", "Culture, PCR or antibody tests.", "Antibiotics chosen by the doctor.",
        "Gloves, repellent, tick checks, cook game well, avoid untreated water.", "Hunters, trappers, hikers, farm and lab workers.");

    N("mpox", "Mpox", "Monkeypox virus", "soon",
        "Rodents and some primates in Central and West Africa carry it. People are infected by bites, scratches, bushmeat or contact with sick animals, and then by close contact with patients.",
        "Fever, swollen glands, then a rash of painful blisters. Usually heals in 2 to 4 weeks; more severe in weak immunity and children.",
        ["Avoid sick or dead wild animals and bushmeat; cook meat well.", "Isolate and call a health worker before visiting a clinic if you have an unexplained rash and fever.", "Avoid skin contact with patients and their bedding."],
        "Usually 6 to 13 days (range 3 to 21).", "Skin lesions or no signs in rodents; sick primates may have a rash.", "PCR on lesion samples.", "Supportive care; vaccine and antivirals are used on medical decision.",
        "Avoid bushmeat and sick animals, hand hygiene, vaccination for high-risk groups where offered.", "Hunters, bushmeat handlers, close contacts of patients.");

    N("bvirus", "B virus infection (macaque herpesvirus)", "Macacine alphaherpesvirus 1", "emergency",
        "Macaque monkeys carry it, often without signs. People are infected by bites, scratches, or saliva and fluids in eyes, mouth or wounds.",
        "Blisters at the site, fever, headache, then brain inflammation. Often fatal without early treatment.",
        ["Wash the wound or splash for 15 minutes with soap and water; flush eyes with clean water.", "Go to a medical facility at once for preventive antiviral treatment; do not wait for symptoms.", "Tell staff it was a monkey and that B virus is possible."],
        "Usually within a month; can be days.", "Usually none; sores may appear on the mouth.", "PCR and antibody tests in specialist labs.", "Antiviral drugs started early under medical care.",
        "Do not feed or touch macaques, protective gear for handlers, safe cage handling.", "Primate keepers, lab and temple-area workers, tourists feeding macaques.");

    N("trichino", "Trichinellosis", "Trichinella (roundworm)", "soon",
        "Pigs, wild boar, bears and horses carry larvae in muscle. People are infected by eating raw or undercooked meat.",
        "Diarrhea and nausea first, then fever, muscle pain and swelling around the eyes.",
        ["Cook pork and wild game to at least 71 °C (160 °F) inside; freezing does not kill every species.", "See a doctor for fever and muscle pain after eating undercooked meat."],
        "1 to 2 days for gut signs; 2 to 8 weeks for muscle signs.", "Animals show no signs.", "Blood tests and sometimes muscle biopsy.", "Antiparasitic drugs decided by the doctor.",
        "Cook meat well, meat inspection, do not feed raw scraps to pigs.", "Hunters, home slaughterers, raw-meat eaters.");

    N("giardia", "Giardiasis", "Giardia (parasite)", "watch",
        "Dogs, cats, cattle and wildlife shed cysts in feces. People swallow them from contaminated water, hands or surfaces.",
        "Watery, foul-smelling diarrhea, bloating and cramps lasting weeks.",
        ["Wash hands with soap after animal contact.", "Drink safe, boiled or filtered water and replace fluids.", "See a doctor if diarrhea lasts more than a few days."],
        "Usually 1 to 2 weeks (range 3 to 25 days).", "Diarrhea in young animals; many look normal.", "Stool test.", "Antiparasitic drugs decided by the doctor.",
        "Hand hygiene, safe water, pick up pet feces, vet checks for puppies and kittens.", "Young children, campers, weak immunity.");

    N("scabies", "Animal mange (zoonotic scabies)", "Sarcoptes scabiei mites", "watch",
        "Mites on dogs, pigs, foxes and other animals burrow into human skin on contact.",
        "Intense itching and small red bumps, usually on arms and trunk; usually clears once the animal is treated, because the mites do not breed on people.",
        ["Wash hands and clothing after contact.", "Have the animal examined and treated by a vet.", "See a doctor or pharmacist if itching persists."],
        "A few days to 2 weeks.", "Hair loss, crusts and severe itching in animals.", "Examination and skin scraping.", "Skin treatments decided by the doctor; treat the animal too.",
        "Treat infested animals, wash bedding, avoid contact with mangy wildlife.", "Pet owners, farm workers.");

    N("taenia", "Pork tapeworm and cysticercosis", "Taenia solium (tapeworm)", "soon",
        "Pigs carry cysts in meat; eating undercooked pork gives people an intestinal tapeworm. Eggs passed by a human carrier can then infect others, causing cysts in muscle and brain.",
        "Tapeworm often has mild or no signs. Brain cysts can cause seizures and headaches, sometimes years later.",
        ["Cook pork thoroughly and wash hands after the toilet.", "See a doctor for seizures or long-term headaches, or if segments appear in stool, and mention pork exposure."],
        "Tapeworm 2 to 3 months; brain cysts months to years.", "Pigs usually show no signs; cysts may be found in the tongue or meat.", "Stool tests, imaging, blood tests.", "Antiparasitic drugs and other care decided by the doctor.",
        "Cook pork, keep pigs penned and away from human feces, use latrines, meat inspection.", "Pig keepers and families in rural areas with poor sanitation.");

    // Risk drivers for the 3 diseases that had none, plus the new diseases
    ("pasteurella:ppe,wild,mixed;catscratch:import,crowd;toxocara:water,crowd,vacc;tularemia:tick,wild,rodents,water,carc;mpox:rodents,wild,import,ppe;bvirus:import,ppe,wild;trichino:carc,raw,wild;giardia:water,crowd,rain;scabies:crowd,import,ppe;taenia:raw,carc,water")
        .split(";").forEach(s => { const p = s.split(":"); DR[p[0]] = p[1].split(","); });

    ANIMALS.push(
        { id: "rabbit", n: "Rabbit or hare", d: [] },
        { id: "primate", n: "Monkey or ape", d: [] },
        { id: "wildboar", n: "Wild boar or deer", d: [] }
    );

    // [animal, disease, routes]
    [
        ["rabbit", "tularemia", "touch,carcass,vector,food,water"], ["rabbit", "pasteurella", "bite"], ["rabbit", "ringworm", "touch"],
        ["primate", "bvirus", "bite,mucous,touch"], ["primate", "rabies", "bite,mucous"], ["primate", "mpox", "touch,bite,carcass,food"], ["primate", "marburg", "touch,mucous,carcass,food"],
        ["wildboar", "trichino", "food,carcass"], ["wildboar", "hepe", "food,carcass"], ["wildboar", "brucella", "carcass,mucous,food"], ["wildboar", "ecoli", "food,carcass"], ["wildboar", "lepto", "water,waste"], ["wildboar", "cchf", "vector,carcass"],
        ["pig", "taenia", "food"], ["pig", "trichino", "food"], ["pig", "scabies", "touch"],
        ["dog", "giardia", "waste,water"], ["dog", "scabies", "touch"], ["cat", "giardia", "waste,water"], ["cattle", "giardia", "waste,water"],
        ["rodent", "mpox", "touch,bite,carcass,food"], ["rodent", "tularemia", "touch,vector,carcass,water"], ["cat", "plague", "carcass,touch,air,vector"]
    ].forEach(l => {
        const a = ANIMALS.find(x => x.id === l[0]), r = l[2].split(","), e = a.d.find(x => x[0] === l[1]);
        e ? r.forEach(v => e[1].includes(v) || e[1].push(v)) : a.d.push([l[1], r]);
    });

    Object.assign(TIPS, {
        rabbit: ["Wear gloves when skinning wild rabbits or hares, and cook the meat thoroughly.", "Do not handle a rabbit found dead or sluggish.", "Use tick repellent and check yourself after being outdoors."],
        primate: ["Never feed, touch or corner monkeys; keep food out of sight.", "Any monkey bite or scratch needs urgent medical care, even if it looks small.", "Do not handle or eat bushmeat."],
        wildboar: ["Wear gloves when field-dressing; wash tools and hands afterwards.", "Cook wild game to at least 71 °C (160 °F) inside.", "Check for ticks after hunting and report sick or odd-looking animals."]
    });

    PATHS.push(
        { n: "Food chain (milk, meat, eggs)", chain: "Animals → raw milk, undercooked meat or eggs → people",
          env: "Informal milk trade, home slaughter, no cold chain, no meat inspection",
          sig: "Several people with diarrhea or fever after the same meal; fevers in herders",
          brk: "Pasteurize or boil milk, cook meat and eggs fully, separate raw and cooked food, inspect meat, wash hands" },
        { n: "Pets and companion animals", chain: "Pets → bites, scratches, feces, fleas → household, especially children",
          env: "Strays, unvaccinated or unwormed pets, litter boxes, sandpits",
          sig: "Pet with diarrhea, skin lesions or fleas; family members with itching or fever",
          brk: "Vaccinate, deworm, flea control, wash hands, cover sandpits, vet checks" },
        { n: "Wildlife, hunting and bushmeat", chain: "Wild animals (bats, primates, rodents, game) → hunters and butchers → community",
          env: "Habitat loss, hunting, bushmeat trade, caves and mines",
          sig: "Dead apes or other wildlife, unexplained illness in hunters or butchers",
          brk: "Gloves and protection, cook meat well, avoid sick or dead wildlife, report die-offs, safe burials" },
        { n: "Water and feces", chain: "Animal feces → water, soil, crops → people",
          env: "Flooding, shared ponds, poor sanitation, manure near wells",
          sig: "Diarrhea clusters, cloudy water, calves with diarrhea",
          brk: "Fence water sources, boil or filter water, compost manure, latrines, hand washing" }
    );

    STRATS.food = {
        n: "Safe milk, meat and eggs",
        s: [
            ["Pasteurize or boil milk", "Kills Brucella, E. coli, Listeria, Campylobacter and TB bacteria.", "strong"],
            ["Cook meat and eggs fully", "Cook poultry to 74 °C (165 °F) and pork and game to at least 71 °C (160 °F).", "strong"],
            ["Separate raw and cooked food", "Use separate boards and knives and wash hands after raw meat.", "strong"],
            ["Meat inspection and safe slaughter", "Inspect carcasses, never open animals that died suddenly, wear gloves.", "strong"],
            ["Keep a cold chain", "Chill milk and meat promptly and keep them cold.", "moderate"]
        ]
    };
})();
