
// Full details for every protection measure in STRATS. Key = group + ":" + measure title (must match the title in STRATS exactly).
// Fields: why, how (steps separated by |), when, prev (diseases helped), mis (common mistakes, separated by |), mon (how to tell it works), effort (Low/Medium/High), vet (Optional/Advised/Required).
// Educational summaries; no drug doses. Confirm local rules and schedules with your veterinarian.
(function () {
    const PD = {};

    const P = (k, why, how, when, prev, mis, mon, eff, vet) => {
        PD[k] = {
            why: why,
            how: how.split("|"),
            when: when,
            prev: prev,
            mis: mis.split("|"),
            mon: mon,
            effort: eff,
            vet: vet
        };
    };

    // ---------- All animals ----------
    P(
        "general:Biosecurity first",
        "Stops germs from entering and spreading. It is the cheapest and most effective way to prevent disease without medicines.",
        "Use one controlled entrance with a boot change or footbath (remove mud first)|Keep a visitor log and give visitors clean boots and clothes|Clean and disinfect vehicles, crates and tools before they enter animal areas|Fence out wildlife, stray dogs and pests; cover feed and water|Work from young and healthy animals to old and sick ones, and separate tools for sick animals",
        "Every day as routine; review the plan twice a year and after any outbreak nearby.",
        "Most infectious diseases, for example avian influenza, salmonellosis, brucellosis and leptospirosis.",
        "Dirty or diluted disinfectant in footbaths (change it daily)|Letting vehicles or visitors reach animal pens|Mixing sick and healthy animals",
        "Fewer new diseases introduced, visitor log filled in, fresh disinfectant every day.",
        "Low",
        "Advised"
    );

    P(
        "general:Quarantine new animals",
        "Newly bought or returning animals can carry infections without any signs.",
        "Keep newcomers in a separate pen or area away from the herd for 2 to 4 weeks (the vet may advise longer)|Use separate tools, and handle them last|Check appetite, behavior and temperature daily|Test and vaccinate as the vet advises, for example for brucellosis or TB|Release them only if they stay healthy and tests are clear",
        "Every time animals arrive, or return from markets, shows or other farms.",
        "Brucellosis, bovine TB, avian influenza, psittacosis, ringworm and parasites.",
        "Quarantine that is too short|Sharing water, tools or people with the main herd|Skipping tests",
        "Dates, tests and health notes recorded for each newcomer; no illness after release.",
        "Low",
        "Advised"
    );

    P(
        "general:Vaccination plan",
        "Vaccines train immunity so animals do not become sick or spread germs. This lowers treatment needs and human risk.",
        "Ask the vet which diseases occur locally|Write a schedule by species, age and season|Keep vaccines cold exactly as the label says and use clean needles|Record batch number, date and animal, and give boosters on time|Vaccinate healthy animals only",
        "Following the vet's schedule, for example before mosquito season or before breeding.",
        "Depending on region: rabies, brucellosis, anthrax, Rift Valley fever, clostridial diseases, Newcastle disease.",
        "Broken cold chain|Skipping boosters|Vaccinating sick animals",
        "Share of animals vaccinated on time; fewer cases and abortions.",
        "Medium",
        "Required"
    );

    P(
        "general:Clean water and feed",
        "Contaminated water and moldy feed spread bacteria, parasites and toxins.",
        "Scrub troughs and drinkers weekly or more often|Cover feed and water against birds, rodents and flies; store feed dry and off the floor|Throw away moldy or wet feed|Treat or test water if the source is uncertain, and chlorinate only as labeled|Never feed raw offal, dead animals or kitchen swill",
        "Check daily; clean on a fixed schedule.",
        "Salmonellosis, leptospirosis, E. coli infections, cryptosporidiosis, mold-toxin disease, hydatid disease.",
        "Topping up dirty troughs|Storing feed on damp floors",
        "Clear water without slime; fewer diarrhea cases.",
        "Low",
        "Optional"
    );

    P(
        "general:Space and air",
        "Crowding and poor air spread respiratory and gut disease and stress animals.",
        "Follow recommended space per animal for the species and age|Provide fresh air without drafts; a strong ammonia smell means poor ventilation|Keep bedding dry and remove it regularly|Rest and clean housing between groups|Give shade and water in hot weather",
        "Check at every visit and adjust with the season.",
        "Respiratory disease, salmonellosis, coccidiosis, and fast spread of avian influenza.",
        "Sealing barns completely to keep warm|Adding animals beyond capacity",
        "Little coughing, dry bedding, no ammonia smell, steady growth.",
        "Medium",
        "Advised"
    );

    P(
        "general:Early detection",
        "Finding illness early lets you isolate and treat before it spreads, and helps spot unusual outbreaks.",
        "Look at every animal daily: appetite, behavior, breathing, droppings and milk|Take the temperature of any animal that looks unwell|Isolate sick animals at once in a separate pen|Keep simple records of illness, deaths and abortions|Report unusual deaths, abortions or several sick animals to the vet or authority",
        "Daily, and more often in risky seasons.",
        "Early signs of anthrax, avian influenza, brucellosis, Rift Valley fever and many others.",
        "Waiting several days to see|Moving sick animals through shared areas|Not reporting unusual deaths",
        "Short time between the first sign and isolation; low death rate.",
        "Low",
        "Advised"
    );

    P(
        "general:Genetics and low stress",
        "Stress weakens immunity, and animals suited to the local climate cope with disease better.",
        "Choose breeds adapted to local heat, feed and diseases|Handle calmly, and avoid long transport and mixing unfamiliar groups|Provide shade, rest and steady feed|Change diets gradually",
        "At breeding and purchase decisions, and in daily handling.",
        "General susceptibility to respiratory and gut disease.",
        "Choosing only for high production|Crowding during transport",
        "Fewer treatments needed and steady growth.",
        "Low",
        "Optional"
    );

    P(
        "general:Antibiotics only on diagnosis",
        "Antibiotics treat bacterial illness, but misuse creates resistant bacteria that can reach people.",
        "Call the vet for a sick animal and get a diagnosis, ideally with a sensitivity test|Use only the drug, dose and duration prescribed|Record treatments and respect withdrawal times for meat, milk and eggs|Never use antibiotics for viral illness, as routine prevention or for growth|Do not keep or share leftover drugs",
        "Only when prescribed.",
        "Antimicrobial resistance; keeps treatments working for later.",
        "Stopping the course early|Using human medicines|Sharing medicine between animals or farms",
        "Treatment records kept and fewer animals needing treatment over time.",
        "Low",
        "Required"
    );

    // ---------- Cattle, sheep and goats ----------
    P(
        "cattle:Colostrum within hours of birth",
        "Newborns get their antibodies only from colostrum, and absorption drops quickly after birth.",
        "Make sure the newborn drinks colostrum as soon as possible, within the first few hours|Use a clean bottle or teat and colostrum from a healthy mother|Ask the vet how much to give and how to check quality|Dip the navel as the vet advises",
        "At every birth.",
        "Calf and lamb diarrhea, pneumonia, navel and joint infections, blood infection.",
        "Late feeding|Pooling colostrum from sick animals|Dirty feeding equipment",
        "Newborns stand and suckle early; the vet can check blood antibody levels.",
        "Low",
        "Optional"
    );

    P(
        "cattle:Clean, dry calving and lambing pens",
        "Birth is the highest-risk moment for newborns and for people exposed to birth fluids.",
        "Use a dedicated pen with clean bedding, changed between births|Isolate animals that abort, and use gloves, mask and eye protection|Dispose of afterbirth and dead newborns safely (deep burial or burning, following local rules)|Wash hands and change clothes afterwards; pregnant people stay away",
        "At every birth; clean the pen between animals.",
        "Brucellosis, Q fever, enzootic abortion, listeriosis, newborn diarrhea.",
        "Leaving afterbirth for dogs|Using the same pen for sick and birthing animals",
        "Fewer newborn deaths and abortion events.",
        "Low",
        "Advised"
    );

    P(
        "cattle:Test and vaccinate herds",
        "Testing finds infected animals and vaccination protects the rest. Official programs also protect people.",
        "Ask the vet or authority which tests and vaccines are required locally|Test new animals and breeding stock|Remove or manage positive animals as the official program says|Vaccinate young animals on time and keep records|Do not buy from untested herds",
        "Usually once a year and before purchase, following the program.",
        "Brucellosis, bovine TB, leptospirosis, clostridial diseases, anthrax.",
        "Testing only part of the herd|Keeping positive animals",
        "Herd status stays clear; fewer abortions.",
        "Medium",
        "Required"
    );

    P(
        "cattle:Mastitis prevention",
        "Udder infection is the main reason dairy animals receive antibiotics, and much of it is preventable.",
        "Clean teats and use clean hands and equipment|Dip teats after milking as the label says|Milk infected animals last and record cases|Keep dry-cow pens clean and dry, and use antibiotic dry-cow treatment only for infected animals on vet advice|Service milking machines on schedule",
        "At every milking.",
        "Mastitis and spread of bacteria through milk.",
        "Using one cloth for all udders|Blanket antibiotic dry-cow treatment without advice",
        "Fewer clinical cases; lower somatic cell count on milk tests.",
        "Medium",
        "Advised"
    );

    P(
        "cattle:Parasite and tick control",
        "Parasites weaken animals, and ticks spread diseases such as CCHF and Lyme.",
        "Rotate pastures and avoid overgrazing|Use fecal egg counts so only animals that need deworming get it|Use tick control chosen with the vet and rotate products|Check animals for ticks and clear brush near pens|Wear gloves when removing ticks",
        "Seasonally; check monthly in warm months.",
        "Worm burdens and tick-borne diseases including CCHF.",
        "Treating every animal on a fixed schedule|Under-dosing",
        "Lower egg counts and tick counts; good body condition.",
        "Medium",
        "Advised"
    );

    P(
        "cattle:Rumen and gut health",
        "A stable rumen resists digestive infection better.",
        "Change diets gradually over 1 to 2 weeks|Provide enough roughage and clean water|Use probiotics or yeast only on the nutritionist's or vet's advice|Throw away moldy feed",
        "Continuously.",
        "Digestive upset, acidosis and diarrhea.",
        "Sudden grain increases|Expecting additives to replace good management",
        "Healthy droppings and steady intake.",
        "Low",
        "Advised"
    );

    // ---------- Poultry ----------
    P(
        "poultry:All-in all-out and cleaning",
        "Removing a whole flock and cleaning completely breaks the cycle of disease between flocks.",
        "Keep one age group per house|Remove all birds, remove litter, wash, disinfect and dry the house|Leave it empty to rest (the vet advises how long)|Clean drinkers and feeders|Use separate boots and tools for each house",
        "Between every flock.",
        "Salmonella, coccidiosis, E. coli, Newcastle disease and avian influenza carry-over.",
        "Restocking before the house is dry|Mixing ages",
        "Fewer losses and cleaner flocks over cycles.",
        "Medium",
        "Advised"
    );

    P(
        "poultry:Vaccination",
        "Vaccines prevent major poultry diseases and reduce losses and human risk.",
        "Ask the vet for a schedule by age and local disease|Keep vaccines cold and use them before expiry|Use the correct method for each vaccine (eye drop, drinking water, spray or injection)|For drinking-water vaccines, use clean water without chlorine|Record everything",
        "Following the vet's age schedule.",
        "Newcastle disease, infectious bronchitis, fowl pox, Marek's disease, and avian influenza where authorities allow.",
        "Poor cold chain|Wrong method|Missed boosters",
        "Antibody tests and fewer outbreaks.",
        "Medium",
        "Required"
    );

    P(
        "poultry:Wild bird barriers",
        "Wild waterfowl and other wild birds carry avian influenza and other germs.",
        "Net or roof ranges and ponds|Cover feed and water|Keep poultry away from shared ponds and wild waterfowl|Change boots and clothes after being outdoors|Report dead wild birds to the authority",
        "Always; most important in migration season.",
        "Avian influenza, Newcastle disease, salmonellosis.",
        "Leaving feed outdoors|Letting ducks and chickens mix",
        "No wild birds in pens; no sudden flock deaths.",
        "Medium",
        "Advised"
    );

    P(
        "poultry:Gut health programs",
        "A healthy gut resists Salmonella and other infections, so fewer birds need treatment.",
        "Ask the vet or nutritionist which registered products suit your system|Give day-old chick cultures, probiotics, organic acids or enzymes as the label says|Keep litter dry and water clean|Record results",
        "From day one and through the cycle.",
        "Salmonella colonization, enteric disease.",
        "Using products instead of hygiene|Buying unregistered products",
        "Fewer digestive problems; lower Salmonella test results.",
        "Medium",
        "Advised"
    );

    P(
        "poultry:Stocking density and litter",
        "Crowding and wet litter drive respiratory, gut and foot disease.",
        "Follow recommended birds per square meter for the type of bird|Keep litter dry and loose, and fix leaking drinkers|Stir or replace wet litter|Ventilate to remove ammonia|Check footpads",
        "Daily checks.",
        "Coccidiosis, respiratory disease, E. coli, footpad lesions, Salmonella.",
        "Overstocking in cold weather|Ignoring wet patches",
        "Dry litter, no ammonia smell, healthy feet.",
        "Low",
        "Optional"
    );

    P(
        "poultry:Essential oils and herbs",
        "Some products may support gut health, but results vary.",
        "Choose products from reputable makers and follow the label|Use them as support alongside hygiene and vaccination|Test on a small group and record weights and deaths|Never use them to treat sick birds",
        "As a supplement only.",
        "No proven prevention of specific diseases.",
        "Believing herbs cure infections|Overdosing",
        "Compare records with and without the product.",
        "Low",
        "Advised"
    );

    // ---------- Pigs ----------
    P(
        "pig:Piglet care",
        "Piglets are born with little protection and chill easily.",
        "Make sure every piglet drinks colostrum quickly|Provide a warm, dry creep area|Keep the farrowing pen clean|Do navel care and iron supplementation as the vet advises",
        "From birth to weaning.",
        "Piglet diarrhea, chilling, E. coli and Streptococcus infections.",
        "Cold floors|Leaving weak piglets unattended",
        "Even piglet growth; low deaths in the first week.",
        "Low",
        "Advised"
    );

    P(
        "pig:Gradual weaning and low stress",
        "Weaning stress and mixing cause diarrhea and disease.",
        "Wean at a steady age the vet recommends|Keep litters together|Offer palatable creep feed before weaning|Keep pens warm and dry|Avoid mixing unfamiliar groups",
        "At weaning.",
        "Post-weaning diarrhea, Streptococcus suis infection.",
        "Abrupt feed change|Mixing litters",
        "Steady feed intake; firm droppings.",
        "Low",
        "Advised"
    );

    P(
        "pig:Vaccination",
        "Vaccines protect sows, piglets and workers against local diseases.",
        "Ask the vet which diseases matter locally|Follow sow and piglet schedules|Keep vaccines cold|Record dates|Vaccinate healthy pigs only",
        "Following the vet's schedule.",
        "Swine influenza, erysipelas, parvovirus and sow-vaccine protection against piglet E. coli; others by region.",
        "Skipping boosters|Weak cold chain",
        "Fewer outbreaks and abortions.",
        "Medium",
        "Required"
    );

    P(
        "pig:Fiber, organic acids, zinc oxide alternatives",
        "Diet can support gut health and reduce reliance on medicines at weaning.",
        "Ask the vet or nutritionist about local rules on zinc oxide and approved alternatives|Add fermentable fiber, organic acids or probiotics as labeled|Control protein level and change diets gradually|Keep feeders and water clean",
        "At weaning and in post-weaning diets.",
        "Post-weaning diarrhea.",
        "Adding many additives at once|Ignoring hygiene",
        "Firm droppings; fewer treatments.",
        "Medium",
        "Required"
    );

    P(
        "pig:Pest and wild boar control",
        "Wild boar, rodents and swill bring serious diseases to pigs.",
        "Use double fences against wild boar|Never feed kitchen waste or swill|Control rodents and cover feed|Change boots and clothes between pens and visitors",
        "Always.",
        "African swine fever, brucellosis, leptospirosis, hepatitis E and others.",
        "Feeding food scraps|Open feed stores",
        "No wild boar or rodent signs near pens.",
        "Medium",
        "Advised"
    );

    // ---------- Camels ----------
    P(
        "camel:Vet screening",
        "Camels can carry infections without signs, including brucellosis and MERS virus.",
        "Have the vet test camels for brucellosis and TB|Check for respiratory signs before new camels join the herd|Isolate any camel with nasal discharge or poor health|Keep results in a record",
        "Yearly and before any new camel joins.",
        "Brucellosis, TB, MERS and respiratory disease.",
        "Skipping tests for healthy-looking animals",
        "Test results on file; no new infections.",
        "Medium",
        "Required"
    );

    P(
        "camel:Calf management",
        "Camel calves are very vulnerable in the first weeks.",
        "Make sure the calf receives colostrum|Use a clean birthing area|Separate sick calves|Offer clean water",
        "At every birth.",
        "Calf diarrhea, pneumonia, brucellosis exposure.",
        "Late colostrum|Dirty birthing areas",
        "Calves stand and nurse early; low calf deaths.",
        "Low",
        "Advised"
    );

    P(
        "camel:Safe milk",
        "Raw camel milk can carry brucellosis, MERS, TB and other germs.",
        "Bring milk to a full boil or pasteurize it|Do not sell or drink raw milk|Use clean milking hands and containers|Keep milk cool and covered",
        "Every time milk is used.",
        "Brucellosis, MERS, TB, Q fever, E. coli.",
        "Heating until just warm|Drinking raw milk for tradition",
        "No milk-linked illness in the household.",
        "Low",
        "Optional"
    );

    P(
        "camel:Market hygiene",
        "Markets and races mix many animals and people.",
        "Clean pens between lots|Use separate troughs|Do not allow sick camels in|Quarantine camels returning from markets|Workers wash hands and wear masks when ill",
        "At every market or event.",
        "MERS, brucellosis, respiratory disease.",
        "Shared troughs|Allowing sick animals",
        "Clean pens and no sick animals at events.",
        "Medium",
        "Advised"
    );

    // ---------- Dogs, cats and pet birds ----------
    P(
        "pets:Vaccination and deworming",
        "Protects pets and people from infections spread by pets.",
        "Give rabies and core vaccines on schedule|Deworm puppies and kittens early and then regularly as the vet advises|Use flea and tick control chosen by the vet|Keep a vaccination card",
        "Following the vet's schedule.",
        "Rabies, toxocariasis, hydatid disease, flea-borne typhus, cat-scratch disease.",
        "Skipping boosters|Using dog products on cats",
        "Up-to-date vaccination card; no worms in droppings.",
        "Low",
        "Advised"
    );

    P(
        "pets:Clean feeding",
        "Raw diets and dirty litter can carry germs to people.",
        "Feed commercial or well-cooked food, and avoid raw meat diets|Wash bowls daily|Clean the litter box daily|Pregnant people should not clean litter|Keep pet food away from kitchen surfaces",
        "Every day.",
        "Salmonella, Campylobacter, E. coli, toxoplasmosis.",
        "Leaving litter for days|Feeding raw meat",
        "No stomach illness in the household.",
        "Low",
        "Optional"
    );

    P(
        "pets:Hygiene and handling",
        "Simple habits stop most pet-related infections.",
        "Wash hands after touching pets, reptiles or their feces|Do not kiss reptiles or birds|Keep reptiles out of kitchens|Supervise young children|Wash scratches and bites at once",
        "Every contact.",
        "Salmonellosis, ringworm, cat-scratch disease, bite infections.",
        "Washing only occasionally|Cleaning tanks in kitchen sinks",
        "No skin or stomach infections.",
        "Low",
        "Optional"
    );

    P(
        "pets:Bird cages",
        "Bird droppings and dust can carry psittacosis and other infections.",
        "Clean cages damp, not dry|Wear a mask and gloves|Quarantine new birds for about 30 days and have a vet check them|Remove droppings daily|Buy only from reputable sellers",
        "Daily cleaning; quarantine for every new bird.",
        "Psittacosis, salmonellosis, avian influenza.",
        "Dry sweeping dust|Mixing new and old birds",
        "Healthy birds; no illness in the household.",
        "Low",
        "Advised"
    );

    // ---------- Horses ----------
    P(
        "horse:Vaccinate as advised",
        "Vaccines protect horses and their handlers.",
        "Ask the vet which vaccines apply locally|Give tetanus, rabies, West Nile and influenza vaccines as advised|Use Hendra vaccine where it is available|Keep records",
        "Following the vet's schedule.",
        "Tetanus, rabies, West Nile virus, influenza and Hendra virus.",
        "Missing boosters|No records",
        "Complete vaccine record.",
        "Medium",
        "Required"
    );

    P(
        "horse:Protect feed and water",
        "Bat droppings and urine can contaminate feed and water and spread Hendra virus.",
        "Cover feed and water containers|Do not feed or graze under fruiting trees where bats feed|Fence off trees near paddocks|Clean troughs regularly",
        "Always, especially in fruiting season.",
        "Hendra virus, leptospirosis.",
        "Placing feed under trees|Leaving troughs open",
        "No droppings in feed or water.",
        "Low",
        "Advised"
    );

    P(
        "horse:Isolate sick horses",
        "Sick horses can spread dangerous infections to other horses and people.",
        "Isolate any horse with fever, breathing or nerve signs|Do not touch it before calling the vet|Wear gloves, mask, eye protection and overalls when handling|Clean and disinfect after",
        "As soon as a horse looks unwell.",
        "Hendra virus, strangles, influenza, rabies.",
        "Handling a sick horse without protection|Waiting too long",
        "Fast isolation; no spread to other horses.",
        "Low",
        "Required"
    );

    P(
        "horse:Mosquito control",
        "Mosquitoes spread West Nile virus and other infections.",
        "Remove standing water|Use stable screens, fans and fly sheets|Keep horses in at dusk and dawn in mosquito season|Vaccinate as advised",
        "In mosquito season.",
        "West Nile virus, equine encephalitis.",
        "Leaving water buckets and tires full",
        "Fewer mosquitoes around stables.",
        "Low",
        "Optional"
    );

    P(
        "horse:Clean stables and rest pastures",
        "Manure and dirty bedding spread parasites and bacteria.",
        "Remove manure and wet bedding daily|Compost manure away from stables|Rotate and rest pastures|Use fecal egg counts to guide deworming|Provide clean water",
        "Daily; rotate pastures regularly.",
        "Worms, salmonellosis, leptospirosis, ringworm.",
        "Overgrazing|Leaving manure in paddocks",
        "Lower egg counts and healthy hooves and coats.",
        "Medium",
        "Advised"
    );

    // ---------- Environment, rodents and vectors ----------
    P(
        "env:Rodent-proof stores and housing",
        "Rodents spread leptospirosis, hantavirus, plague and other germs through urine and droppings.",
        "Seal holes and gaps (mice fit through gaps about 1 cm wide)|Store feed in sealed metal or plastic bins|Remove spilled feed, waste and clutter|Use traps or bait stations safely, away from animals and children|Wet-clean droppings with gloves and a mask",
        "Always; inspect monthly.",
        "Leptospirosis, hantavirus, plague, rat-bite fever, salmonellosis.",
        "Leaving bags of feed open|Dry sweeping droppings",
        "No droppings or gnaw marks.",
        "Medium",
        "Optional"
    );

    P(
        "env:Drain standing water",
        "Mosquitoes breed in standing water.",
        "Empty or turn over containers, tires and buckets weekly|Fill ruts and drain puddles|Clean troughs and drains|Use screens and, where the authority advises, larvicides",
        "Weekly; especially after rain.",
        "Rift Valley fever, West Nile virus, Japanese encephalitis.",
        "Ignoring small containers|Leaving puddles after rain",
        "Fewer mosquitoes; no larvae in containers.",
        "Low",
        "Optional"
    );

    P(
        "env:Tick management",
        "Ticks spread CCHF, Lyme disease and other infections.",
        "Clear brush and mow near pens|Rotate and rest pastures|Use tick control chosen with the vet and rotate products|Check animals and remove ticks with tweezers close to the skin|Wear long clothes and repellent",
        "Seasonally; check animals regularly in tick season.",
        "CCHF, Lyme disease, tick fever.",
        "Crushing or burning ticks on the skin|Using one product for years",
        "Fewer ticks found on animals and people.",
        "Medium",
        "Advised"
    );

    P(
        "env:Separate wildlife and livestock",
        "Wildlife can carry diseases that spread to livestock and people.",
        "Fence animals away from wildlife areas|Keep feed and water covered|Never feed wildlife|Remove carcasses safely|Avoid grazing near bat roosts or wild bird ponds",
        "Always.",
        "Avian influenza, brucellosis, TB, Nipah virus, anthrax.",
        "Leaving feed outdoors|Sharing ponds",
        "No wild animals at feed or water points.",
        "Medium",
        "Advised"
    );

    P(
        "env:Compost manure",
        "Manure can carry pathogens and resistant bacteria into soil and water.",
        "Stack manure, keep it moist and turn it so it reaches high heat (commonly 55 to 65 degrees C for several days)|Store it away from wells and streams|Follow local waiting periods before harvest, and avoid fresh manure on vegetables|Wear gloves and wash hands",
        "Continuous; turn on a schedule.",
        "Salmonella, E. coli, Cryptosporidium and resistant bacteria.",
        "Spreading fresh manure on vegetables|Storing manure near wells",
        "Compost reaches high temperature and has no bad smell.",
        "Medium",
        "Optional"
    );

    P(
        "env:Protect water sources",
        "Contaminated water spreads many infections to animals and people.",
        "Fence ponds and wells and raise well covers|Keep latrines and manure away from water (local rules give distances)|Boil, chlorinate or filter drinking water|Test water at least yearly|Give animals water that is separate from ponds",
        "Always; test yearly.",
        "Leptospirosis, cryptosporidiosis, E. coli, salmonellosis, hepatitis E, avian influenza.",
        "Letting animals wade in drinking-water sources|Placing latrines uphill of wells",
        "Clear water; no waterborne illness.",
        "Medium",
        "Optional"
    );

    P(
        "env:Cover date-palm sap and fruit",
        "Bats can contaminate raw date-palm sap and fruit with Nipah virus in affected regions.",
        "Cover collection pots overnight with nets or skirts|Boil sap, or do not drink raw sap|Wash and peel fruit|Throw away fruit bitten by bats",
        "In sap collection season in affected areas.",
        "Nipah virus.",
        "Drinking raw sap|Eating partly eaten fruit",
        "Covered pots and no bat contact marks.",
        "Low",
        "Optional"
    );

    // ---------- Attach details to the strategy items ----------
    Object.keys(STRATS).forEach(function (g) {
        STRATS[g].s.forEach(function (s) {
            const d = PD[g + ":" + s[0]];
            if (d) s[3] = d;
        });
    });
})();
