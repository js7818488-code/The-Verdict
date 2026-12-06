import { CaseFile } from "@/types/verdict";

export const CASES: CaseFile[] = [
    {
        id: "case-01",
        numberLabel: "Case 01",
        title: "The Missing Brioche Tin",
        subtitle: "Marigold & Crumb Bakery · 05:15 AM",
        setting: "Warm ovens, rain on the shopfront glass, and an empty brass charity tin.",
        incidentSummary:
        "Before sunrise, someone emptied the bakery's Sunday charity tin-420 coins saved for the neighborhood bookmobile. Nothing was smashed, and the cinnamon rolls were still proofed neatly on the rack.",
        accusation: "Did Clara Vance take the charity tin before opening?",
        suspect: {
            name: "Clara Vance",
            age: 28,
            occupation: "Night Pastry Apprentice",
            polaroidTheme: "bakery",
            polaroidCaption: "Clara, 05:18 AM - holding chamomile tea",
            appearanceTags: ["Neat linen apron", "Soft unhurried smile", "Flour on left cuff"],
            demeanorNote:
            "Spoke softly, kept both hands wrapped around a chipped ceramic mug, and never once glanced toward the empty shelf.",
            openingStatement: "I unlocked the side door at quarter to five, put the kettle on, and noticed the brass lid sitting crooked. Whoever took it didn't rush-they even wiped the counter.",
        },
        evidence: [
            {
                id: "c1-ev-appearance",
                code: "EX-01A",
                title: "Dawn Polaroid",
                category: "appearance",
                categoryLabel: "Appearance & Poise",
                format: "photo-note",
                tapeColor: "coral",
                summary: "Taken by the shop owner ten minutes after calling the night watch.",
                detail:
                "Clara's braid is tidy, her posture relaxed. There's a faint dusting of rye flour on her sleeve, yet her canvas tote sits zipped neatly beside the coat rack-no bulge, no mud from the alley.",
                marginWhisper: "Why does calm always look either completely innocent or carefully rehearsed?",
            },
            {
                id: "c1-ev-confidence",
                code: "EX-01B",
                title: "Recorded Statement",
                category: "confidence",
                categoryLabel: "Voice & Confidence",
                format: "transcript",
                tapeColor: "butter",
                summary: "Audio memo from Clara's seven-minute interview.",
                detail:
                "\"Check the streetlamp camera if you want,\" she says without hesitating. Her voice stays warm and even, offering exact times down to the minute-never defensive, almost reassuring the interviewer.",
                marginWhisper: "People who hand you the timeline first rarely expect you to question the gaps.",
            },
            {
                id: "c1-ev-logic",
                code: "EX-01C",
                title: "Door Latch & Fare Slip",
                category: "logic",
                categoryLabel: "Receipts & Logs",
                format: "receipt",
                tapeColor: "sky",
                summary: "Two small paper trails pinned to the kitchen corkboard.",
                detail:
                "The smart-latch logged an inside unlock at 04:39 AM-six minutes before Clara says she arrived. Yet a damp night-bus ticket stamped 04:25 AM three stops away was tucked inside her apron pocket.",
                marginWhisper: "Either the clock on the bus printer drifted, or someone else already had the spare key.",
            },
            {
                id: "c1-ev-intuition",
                code: "EX-01D",
                title: "Pressed Marigold Note",
                category: "intuition",
                categoryLabel: "Margin Clue",
                format: "whisper",
                tapeColor: "sage",
                summary: "Found folded inside the back of the bakery recipe binder.",
                detail:
                "In faded pencil beside the brioche glaze ratios, someone underlined: 'Rent due Friday-ask Auntie only as a last resort.' A dried marigold petal marks the page, matching the bouquet on Clara's bench.",
                marginWhisper: "Need is not proof-yet the quietest clues always ache a little.",
            },
        ],
        reasons: [
            {
                id: "c1-r-appearance",
                label: "Her calm posture and tidy presence felt telling",
                traitBoost: { appearance: 22 },
            },
            {
                id: "c1-r-confidence",
                label: "Her steady, unshaken tone swayed my verdict",
                traitBoost: { confidence: 22 },
            },
            {
                id: "c1-r-logic",
                label: "The 04:39 latch log vs. bus ticket didn't line up",
                traitBoost: { logic: 22 },
            },
            {
                id: "c1-r-intuition",
                label: "The pressed marigold note gave me a quiet gut feeling",
                traitBoost: { intuition: 22 },
            },
        ],
        verdictSignal: {
            guilty: { logic: 8, intuition: 6 },
            not_guilty: { appearance: 10, confidence: 8 },
        },
        caseReflection: {
            guilty:
            "You looked past Clara's gentle poise and decided that a tidy exterior can still hide an uneasy timeline.",
            not_guilty:
            "You gave weight to Clara's composure and the missing proof-refusing to condemn someone just because circumstances felt tight.",
        },
    },
    {
        id: "case-02",
        numberLabel: "Case 02",
        title: "The Midnight Greenhouse",
        subtitle: "Glasshouse Conservatory · 11:40 PM",
        setting: "Misted glass panes, cedar potting soil, and one missing silver-petal orchid.",
        incidentSummary:
        "The conservatory's prized moon-orchid vanished hours before the winter botanical showcase. Only one visitor signed the late guestbook, leaving behind a damp wool scarf and a half-finished ink sketch.",
        accusation: "Did Julian Mercer slip the moon-orchid into his portfolio?",
        suspect: {
            name: "Julian Mercer",
            age: 34,
            occupation: "Botanical Illustrator",
            polaroidTheme: "greenhouse",
            polaroidCaption: "Julian, 11:48 PM - ink-stained fingers",
            appearanceTags: ["Corduroy jacket", "Ink-stained thumb", "Wire-rim glasses"],
            demeanorNote:
            "Smiled crookedly when confronted, adjusted his spectacles twice, and spoke with theatrical ease.",
            openingStatement:
            "I paint flowers; I don't uproot them. The glasshouse mist ruins good paper anyway-I only stepped back in for my brass fountain pen.",
        },
        evidence: [
            {
                id: "c2-ev-appearance",
                code: "EX-02A",
                title: "Conservatory Snapshot",
                category: "appearance",
                categoryLabel: "Appearance & Poise",
                format: "photo-note",
                tapeColor: "coral",
                summary: "Polaroid snapped under the hanging amber bulbs.",
                detail:
                "Julian's cuffs carry dark botanical ink and a faint smear of wet peat moss. He looks disarmingly scholarly-like someone out of an old field journal-yet his satchel strap is worn smooth from heavy loads.",
                marginWhisper: "We forgive charming messes faster than we forgive polished lies.",
            },
            {
                id: "c2-ev-confidence",
                code: "EX-02B",
                title: "Hallway Exchange",
                category: "confidence",
                categoryLabel: "Voice & Confidence",
                format: "transcript",
                tapeColor: "butter",
                summary: "Notes from the night caretaker's conversation with Julian.",
                detail:
                "When asked why his portfolio wasn't checked at the gate, Julian laughed warmly and said, 'Honestly, if I'd stolen a flower, wouldn't I have drawn it first?' He never broke eye contact.",
                marginWhisper: "Wit can be a shield-or simply how an innocent artist breathes.",
            },
            {
                id: "c2-ev-logic",
                code: "EX-02C",
                title: "Humidity & Sketchbook",
                category: "logic",
                categoryLabel: "Receipts & Logs",
                format: "receipt",
                tapeColor: "sky",
                summary: "Physical notes from the orchid pedestal and Julian's pages.",
                detail:
                "The pedestal soil was scooped cleanly with a flat palette knife, not bare hands. Julian's sketchbook shows a half-dry watercolor study of the orchid's roots-normally hidden deep inside its ceramic pot.",
                marginWhisper: "How do you paint roots that were buried beneath moss?",
            },
            {
                id: "c2-ev-intuition",
                code: "EX-02D",
                title: "Worn Tag Ribbon",
                category: "intuition",
                categoryLabel: "Margin Clue",
                format: "whisper",
                tapeColor: "sage",
                summary: "A silk ribbon found snagged on the brass watering can.",
                detail:
                "Attached to the ribbon is an unsigned note in cramped handwriting: 'Don't let the collector lock it in a private vault.' Julian once protested the gala's private auction-quietly, in the margins of his letters.",
                marginWhisper: "Sometimes the heart knows a motive before the ledger confirms it.",
            },
        ],
        reasons: [
            {
                id: "c2-r-appearance",
                label: "The moss-smudged cuffs & scholarly look told a story",
                traitBoost: { appearance: 22 },
            },
            {
                id: "c2-r-confidence",
                label: "His quick wit and unblinking confidence stood out",
                traitBoost: { confidence: 22 },
            },
            {
                id: "c2-r-logic",
                label: "Painting the hidden roots didn't make sense otherwise",
                traitBoost: { logic: 22 },
            },
            {
                id: "c2-r-intuition",
                label: "The protest ribbon felt like a quiet confession of care",
                traitBoost: { intuition: 22 },
            },
        ],
        verdictSignal: {
            guilty: { logic: 10, intuition: 8 },
            not_guilty: { confidence: 10, appearance: 6 },
        },
        caseReflection: {
            guilty:
            "Charm didn't blur your focus-you noticed the root sketch or felt the quiet pull of his motive.",
            not_guilty:
            "You gave Julian's assured presence the benefit of the doubt, refusing to treat artistic curiosity as theft.",
        },
    },
    {
        id: "case-03",
        numberLabel: "Case 03",
        title: "The Whispering Typewriter",
        subtitle: "Alderbrook Archive · 09:10 PM",
        setting: "Cedar bookshelves, lukewarm oolong tea, and an unsigned confession slipped under the boardroom door.",
        incidentSummary:
        "An anonymous typewritten letter exposed the library board's quiet plan to sell off the children's wing. The keys on the old Olivetti in Maren's alcove share the exact crooked 'e'-yet Maren swears she stepped out for tea.",
        accusation: "Did Maren Lindqvist type and slip the anonymous letter?",
        suspect: {
            name: "Maren Lindqvist",
            age: 31,
            occupation: "Late-Shift Archivist",
            polaroidTheme: "typewriter",
            polaroidCaption: "Maren, 09:15 PM - reading room desk",
            appearanceTags: ["Oversized cardigan", "Round tortoise glasses", "Tired gentle eyes"],
            demeanorNote:
            "Kept her hands folded neatly over her notebook, answered every question after a small thoughtful pause.",
            openingStatement:
            "Anyone working the upper stacks knows my Olivetti sticks on the letter 'e'. If I wanted the board to hear me, I wouldn't hide behind a ribbon-I'd sign my name.",
        },
        evidence: [
            {
                id: "c3-ev-appearance",
                code: "EX-03A",
                title: "Alcove Polaroid",
                category: "appearance",
                categoryLabel: "Appearance & Poise",
                format: "photo-note",
                tapeColor: "coral",
                summary: "Taken beside the oak index drawers after closing bell.",
                detail:
                "Maren sits curled in an oversized oatmeal cardigan, looking genuinely exhausted. No smudge of correction fluid on her fingers-though a spare spool of fresh carbon ribbon rests right beside her teacup.",
                marginWhisper: "Gentleness makes us want to protect people-or makes us wonder if it's armor.",
            },
            {
                id: "c3-ev-confidence",
                code: "EX-03B",
                title: "Archivist's Reply",
                category: "confidence",
                categoryLabel: "Voice & Confidence",
                format: "transcript",
                tapeColor: "butter",
                summary: "Short transcript from Maren's desk conversation.",
                detail:
                "Unlike loud denials, Maren's quiet steadiness never wavers: 'I'm not apologizing for caring about the reading wing. I just didn't write that page.' Her pauses feel honest rather than calculated.",
                marginWhisper: "Quiet certainty can feel even stronger than loud confidence.",
            },
            {
                id: "c3-ev-logic",
                code: "EX-03C",
                title: "Ribbon & Keystroke Log",
                category: "logic",
                categoryLabel: "Receipts & Logs",
                format: "receipt",
                tapeColor: "sky",
                summary: "Comparison between the boardroom letter and Maren's typewriter.",
                detail:
                "The letter uses cream linen bond paper stocked only in the archivist's supply drawer. Security swipe logs show zero entries into the upper stacks between 08:30 and 09:05 PM-only Maren's badge was inside.",
                marginWhisper: "Locked rooms leave very small circles of possibility.",
            },
            {
                id: "c3-ev-intuition",
                code: "EX-03D",
                title: "Dog-Eared Library Card",
                category: "intuition",
                categoryLabel: "Margin Clue",
                format: "whisper",
                tapeColor: "sage",
                summary: "Tucked inside Maren's desk blotter beneath a pressed fern.",
                detail:
                "It's Maren's own childhood library card from 2003, stamped in the children's wing. On the back in faint ink: 'Some rules deserve a little crooked ink.' Maybe someone else planted it-or maybe she kept it for courage.",
                marginWhisper: "When the heart loves a place, even silence speaks.",
            }
        ],
        reasons: [
            {
                id: "c3-r-appearance",
                label: "Her tired, gentle look made me trust-or doubt-her",
                traitBoost: { appearance: 22 },
            },
            {
                id: "c3-r-confidence",
                label: "Her quiet, unhurried steadiness carried weight",
                traitBoost: { confidence: 22 },
            },
            {
                id: "c3-r-logic",
                label: "The locked swipe log and linen bond paper sealed it",
                traitBoost: { logic: 22 },
            },
            {
                id: "c3-r-intuition",
                label: "That childhood library card told me everything I needed",
                traitBoost: { intuition: 22 },
            },
        ],
        verdictSignal: {
            guilty: { logic: 10, intuition: 8 },
            not_guilty: { appearance: 8, confidence: 8 },
        },
        caseReflection: {
            guilty:
            "Whether guided by the locked swipe log or the tenderness of that childhood card, you read beneath Maren's quiet composure.",
            not_guilty:
            "You refused to box Maren in with circumstantial paper trails, trusting her quiet steadiness instead.",
        },
    },
];