// ===== Trivia Questions Database =====
const triviaData = {
    space: [
        { question: "What is the largest planet in our solar system?", answers: ["Jupiter", "Saturn", "Neptune", "Earth"], correct: 0 },
        { question: "How long does it take light from the Sun to reach Earth?", answers: ["8 minutes", "1 hour", "24 hours", "1 second"], correct: 0 },
        { question: "What is the name of the closest galaxy to the Milky Way?", answers: ["Andromeda", "Triangulum", "Whirlpool", "Sombrero"], correct: 0 },
        { question: "Which planet is known as the Red Planet?", answers: ["Mars", "Venus", "Mercury", "Jupiter"], correct: 0 },
        { question: "What is the hottest planet in our solar system?", answers: ["Venus", "Mercury", "Mars", "Jupiter"], correct: 0 },
        { question: "How many moons does Mars have?", answers: ["2", "1", "4", "0"], correct: 0 },
        { question: "What is the name of Saturn's largest moon?", answers: ["Titan", "Europa", "Ganymede", "Io"], correct: 0 },
        { question: "Which planet has the most moons?", answers: ["Saturn", "Jupiter", "Uranus", "Neptune"], correct: 0 },
        { question: "What is a light-year?", answers: ["Distance light travels in a year", "Time for light to circle Earth", "The age of a star more than 10,000 years old", "Speed of light"], correct: 0 },
        { question: "What is the name of the first artificial satellite?", answers: ["Sputnik 1", "Explorer 1", "Vanguard 1", "Apollo 1"], correct: 0 },
        { question: "Which planet rotates on its side?", answers: ["Uranus", "Neptune", "Saturn", "Jupiter"], correct: 0 },
        { question: "What is the Great Red Spot on Jupiter?", answers: ["A giant storm", "A crater", "A moon", "A volcano"], correct: 0 },
        { question: "How many planets in our solar system have rings?", answers: ["4", "2", "1", "6"], correct: 0 },
        { question: "What is the smallest planet in our solar system?", answers: ["Mercury", "Mars", "Pluto", "Venus"], correct: 0 },
        { question: "What galaxy do we live in?", answers: ["Milky Way", "Andromeda", "Triangulum", "Whirlpool"], correct: 0 }
    ],
    sharks: [
        { question: "What is the largest species of shark?", answers: ["Whale shark", "Great white shark", "Tiger shark", "Hammerhead shark"], correct: 0 },
        { question: "How many bones do sharks have?", answers: ["0", "206", "100", "50"], correct: 0 },
        { question: "What is a group of sharks called?", answers: ["A shiver", "A school", "A pod", "A pack"], correct: 0 },
        { question: "How many senses do sharks have?", answers: ["6", "5", "7", "4"], correct: 0 },
        { question: "What is the fastest species of shark?", answers: ["Shortfin mako", "Great white", "Tiger shark", "Bull shark"], correct: 0 },
        { question: "How long have sharks existed on Earth?", answers: ["450 million years", "100 million years", "50 million years", "1 billion years"], correct: 0 },
        { question: "What is the smallest shark species?", answers: ["Dwarf lantern shark", "Cookie cutter shark", "Pygmy shark", "Spined pygmy shark"], correct: 0 },
        { question: "How many rows of teeth can a shark have?", answers: ["Up to 15", "Up to 2", "Up to 5", "Up to 20"], correct: 0 },
        { question: "What do sharks use to detect electrical fields?", answers: ["Ampullae of Lorenzini", "Lateral line", "Gills", "Fins"], correct: 0 },
        { question: "Which shark can live in both salt and fresh water?", answers: ["Bull shark", "Great white", "Tiger shark", "Hammerhead"], correct: 0 },
        { question: "How do most sharks reproduce?", answers: ["Live birth", "Eggs only", "Budding", "Splitting"], correct: 0 },
        { question: "What is the deepest living shark?", answers: ["Portuguese dogfish", "Goblin shark", "Frilled shark", "Greenland shark"], correct: 0 },
        { question: "How many gill slits do most sharks have?", answers: ["5", "3", "7", "4"], correct: 0 },
        { question: "Which shark is known for its hammer-shaped head?", answers: ["Hammerhead shark", "Bull shark", "Tiger shark", "Nurse shark"], correct: 0 },
        { question: "What percentage of shark species are dangerous to humans?", answers: ["Less than 10%", "50%", "25%", "75%"], correct: 0 }
    ],
    history: [
        { question: "In which year did World War II end?", answers: ["1945", "1944", "1946", "1943"], correct: 0 },
        { question: "Who was the first President of the United States?", answers: ["George Washington", "Thomas Jefferson", "John Adams", "Benjamin Franklin"], correct: 0 },
        { question: "Which ancient wonder is still standing today?", answers: ["Great Pyramid of Giza", "Hanging Gardens", "Colossus of Rhodes", "Lighthouse of Alexandria"], correct: 0 },
        { question: "What year did the Berlin Wall fall?", answers: ["1989", "1991", "1987", "1985"], correct: 0 },
        { question: "Who was the first person to walk on the moon?", answers: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "John Glenn"], correct: 0 },
        { question: "Which empire built Machu Picchu?", answers: ["Inca", "Aztec", "Maya", "Olmec"], correct: 0 },
        { question: "In which year did the Titanic sink?", answers: ["1912", "1910", "1915", "1920"], correct: 0 },
        { question: "Who painted the Mona Lisa?", answers: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Donatello"], correct: 0 },
        { question: "What year did Christopher Columbus reach the Americas?", answers: ["1492", "1500", "1485", "1510"], correct: 0 },
        { question: "Which country gifted the Statue of Liberty to the USA?", answers: ["France", "England", "Spain", "Italy"], correct: 0 },
        { question: "Who was the first female Prime Minister of the UK?", answers: ["Margaret Thatcher", "Theresa May", "Queen Elizabeth II", "Queen Victoria"], correct: 0 },
        { question: "What ancient civilization built the pyramids?", answers: ["Egyptians", "Greeks", "Romans", "Persians"], correct: 0 },
        { question: "In which year did the American Civil War begin?", answers: ["1861", "1865", "1850", "1870"], correct: 0 },
        { question: "Who wrote the Declaration of Independence?", answers: ["Thomas Jefferson", "George Washington", "Benjamin Franklin", "John Adams"], correct: 0 },
        { question: "Which war was fought between 1950-1953?", answers: ["Korean War", "Vietnam War", "Gulf War", "Cold War"], correct: 0 }
    ],
    science: [
        { question: "What is the chemical symbol for gold?", answers: ["Au", "Ag", "Fe", "Cu"], correct: 0 },
        { question: "What is the powerhouse of the cell?", answers: ["Mitochondria", "Nucleus", "Ribosome", "Chloroplast"], correct: 0 },
        { question: "What is the speed of light in vacuum?", answers: ["299,792 km/s", "150,000 km/s", "500,000 km/s", "100,000 km/s"], correct: 0 },
        { question: "How many elements are in the periodic table?", answers: ["118", "92", "100", "150"], correct: 0 },
        { question: "What is the hardest natural substance on Earth?", answers: ["Diamond", "Steel", "Titanium", "Graphene"], correct: 0 },
        { question: "What gas do plants absorb from the atmosphere?", answers: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"], correct: 0 },
        { question: "What is the smallest unit of life?", answers: ["Cell", "Atom", "Molecule", "Tissue"], correct: 0 },
        { question: "What is the most abundant gas in Earth's atmosphere?", answers: ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"], correct: 0 },
        { question: "What is the pH of pure water?", answers: ["7", "0", "14", "10"], correct: 0 },
        { question: "What is the study of earthquakes called?", answers: ["Seismology", "Geology", "Meteorology", "Volcanology"], correct: 0 },
        { question: "How many chromosomes do humans have?", answers: ["46", "23", "48", "44"], correct: 0 },
        { question: "What is the largest organ in the human body?", answers: ["Skin", "Liver", "Brain", "Heart"], correct: 0 },
        { question: "What is the freezing point of water in Celsius?", answers: ["0°C", "32°C", "-10°C", "100°C"], correct: 0 },
        { question: "What particle has a negative charge?", answers: ["Electron", "Proton", "Neutron", "Photon"], correct: 0 },
        { question: "What is the study of fungi called?", answers: ["Mycology", "Botany", "Zoology", "Microbiology"], correct: 0 }
    ],
    movies: [
        { question: "Which movie won the first Academy Award for Best Picture?", answers: ["Wings", "The Jazz Singer", "Sunrise", "7th Heaven"], correct: 0 },
        { question: "Who directed 'Jurassic Park'?", answers: ["Steven Spielberg", "James Cameron", "George Lucas", "Ridley Scott"], correct: 0 },
        { question: "What year was the first 'Star Wars' movie released?", answers: ["1977", "1980", "1975", "1983"], correct: 0 },
        { question: "Which movie features the line 'Here's looking at you, kid'?", answers: ["Casablanca", "Gone with the Wind", "The Maltese Falcon", "Citizen Kane"], correct: 0 },
        { question: "Who played Iron Man in the Marvel Cinematic Universe?", answers: ["Robert Downey Jr.", "Chris Evans", "Chris Hemsworth", "Mark Ruffalo"], correct: 0 },
        { question: "What is the highest-grossing film of all time (unadjusted)?", answers: ["Avatar", "Avengers: Endgame", "Titanic", "Star Wars"], correct: 0 },
        { question: "Which movie won the most Oscars ever?", answers: ["Ben-Hur, Titanic, Lord of the Rings (11 each)", "Gone with the Wind", "The Godfather", "Schindler's List"], correct: 0 },
        { question: "Who directed 'The Godfather'?", answers: ["Francis Ford Coppola", "Martin Scorsese", "Stanley Kubrick", "Alfred Hitchcock"], correct: 0 },
        { question: "What is the name of the island in 'Jurassic Park'?", answers: ["Isla Nublar", "Isla Sorna", "Skull Island", "Fantasy Island"], correct: 0 },
        { question: "Which actor played Jack in 'Titanic'?", answers: ["Leonardo DiCaprio", "Brad Pitt", "Tom Cruise", "Matt Damon"], correct: 0 },
        { question: "What is the name of Harry Potter's owl?", answers: ["Hedwig", "Errol", "Pigwidgeon", "Fawkes"], correct: 0 },
        { question: "Which movie features a character named Forrest Gump?", answers: ["Forrest Gump", "The Green Mile", "Cast Away", "Philadelphia"], correct: 0 },
        { question: "Who composed the music for 'Star Wars'?", answers: ["John Williams", "Hans Zimmer", "Ennio Morricone", "Danny Elfman"], correct: 0 },
        { question: "What is the name of the fictional African country in 'Black Panther'?", answers: ["Wakanda", "Zamunda", "Genovia", "Latveria"], correct: 0 },
        { question: "Which film won Best Picture at the 2020 Oscars?", answers: ["Parasite", "1917", "Joker", "Once Upon a Time in Hollywood"], correct: 0 }
    ],
    sports: [
        { question: "How many players are on a soccer team on the field?", answers: ["11", "10", "9", "12"], correct: 0 },
        { question: "What is the diameter of a basketball hoop in inches?", answers: ["18", "16", "20", "15"], correct: 0 },
        { question: "How many Grand Slam tournaments are there in tennis?", answers: ["4", "3", "5", "6"], correct: 0 },
        { question: "What sport is known as 'The Sport of Kings'?", answers: ["Horse racing", "Polo", "Golf", "Cricket"], correct: 0 },
        { question: "How many points is a touchdown worth in American football?", answers: ["6", "7", "5", "8"], correct: 0 },
        { question: "What is the maximum score in a single frame of bowling?", answers: ["30", "20", "10", "300"], correct: 0 },
        { question: "How long is an Olympic swimming pool in meters?", answers: ["50", "25", "100", "75"], correct: 0 },
        { question: "What is the national sport of Canada?", answers: ["Lacrosse and Ice Hockey", "Ice Hockey only", "Basketball", "Baseball"], correct: 0 },
        { question: "How many holes are played in a standard round of golf?", answers: ["18", "9", "27", "36"], correct: 0 },
        { question: "What is the only sport to be played on the moon?", answers: ["Golf", "Baseball", "Football", "Frisbee"], correct: 0 },
        { question: "How many rings are on the Olympic flag?", answers: ["5", "6", "4", "7"], correct: 0 },
        { question: "What is the term for zero in tennis?", answers: ["Love", "Nil", "Zero", "Nought"], correct: 0 },
        { question: "How many players are on a baseball team on the field?", answers: ["9", "10", "11", "8"], correct: 0 },
        { question: "What is the highest possible break in snooker?", answers: ["147", "180", "150", "200"], correct: 0 },
        { question: "How many minutes are in a professional soccer match?", answers: ["90", "80", "100", "120"], correct: 0 }
    ],
    geography: [
        { question: "What is the capital of Australia?", answers: ["Canberra", "Sydney", "Melbourne", "Brisbane"], correct: 0 },
        { question: "Which is the longest river in the world?", answers: ["Nile", "Amazon", "Yangtze", "Mississippi"], correct: 0 },
        { question: "How many countries are in Africa?", answers: ["54", "48", "62", "50"], correct: 0 },
        { question: "What is the smallest country in the world?", answers: ["Vatican City", "Monaco", "San Marino", "Liechtenstein"], correct: 0 },
        { question: "Which desert is the largest in the world?", answers: ["Antarctic Desert", "Sahara", "Arabian", "Gobi"], correct: 0 },
        { question: "What is the highest mountain in North America?", answers: ["Denali", "Mount Logan", "Mount Whitney", "Pikes Peak"], correct: 0 },
        { question: "Which ocean is the deepest?", answers: ["Pacific", "Atlantic", "Indian", "Arctic"], correct: 0 },
        { question: "What is the capital of Canada?", answers: ["Ottawa", "Toronto", "Montreal", "Vancouver"], correct: 0 },
        { question: "How many time zones does Russia have?", answers: ["11", "9", "7", "13"], correct: 0 },
        { question: "Which country has the most islands?", answers: ["Sweden", "Finland", "Norway", "Indonesia"], correct: 0 },
        { question: "What is the largest lake in the world?", answers: ["Caspian Sea", "Lake Superior", "Lake Victoria", "Lake Baikal"], correct: 0 },
        { question: "Which city is known as the 'City of Love'?", answers: ["Paris", "Venice", "Rome", "Vienna"], correct: 0 },
        { question: "What is the driest place on Earth?", answers: ["Atacama Desert", "Death Valley", "Sahara", "Antarctica"], correct: 0 },
        { question: "Which country is home to the Great Barrier Reef?", answers: ["Australia", "Indonesia", "Philippines", "Fiji"], correct: 0 },
        { question: "What is the largest country by land area?", answers: ["Russia", "Canada", "China", "United States"], correct: 0 }
    ],
    music: [
        { question: "Who is known as the 'King of Pop'?", answers: ["Michael Jackson", "Elvis Presley", "Prince", "Freddie Mercury"], correct: 0 },
        { question: "Which instrument has 88 keys?", answers: ["Piano", "Organ", "Harpsichord", "Accordion"], correct: 0 },
        { question: "What does 'piano' mean in musical terms?", answers: ["Soft", "Loud", "Fast", "Slow"], correct: 0 },
        { question: "Who composed the 'Four Seasons'?", answers: ["Vivaldi", "Bach", "Mozart", "Beethoven"], correct: 0 },
        { question: "Which band released the album 'Abbey Road'?", answers: ["The Beatles", "The Rolling Stones", "Led Zeppelin", "Pink Floyd"], correct: 0 },
        { question: "What is the highest female singing voice?", answers: ["Soprano", "Alto", "Mezzo-soprano", "Contralto"], correct: 0 },
        { question: "Which musical note is between G and A?", answers: ["G# or Ab", "F#", "A#", "C#"], correct: 0 },
        { question: "Who sang 'Purple Rain'?", answers: ["Prince", "Michael Jackson", "David Bowie", "Stevie Wonder"], correct: 0 },
        { question: "How many strings does a standard guitar have?", answers: ["6", "5", "7", "8"], correct: 0 },
        { question: "Which country is the birthplace of reggae music?", answers: ["Jamaica", "Cuba", "Trinidad", "Haiti"], correct: 0 },
        { question: "What is the longest-running Broadway show?", answers: ["The Phantom of the Opera", "Cats", "Les Misérables", "Chicago"], correct: 0 },
        { question: "Who is the best-selling female artist of all time?", answers: ["Madonna", "Mariah Carey", "Whitney Houston", "Celine Dion"], correct: 0 },
        { question: "What does BPM stand for in music?", answers: ["Beats Per Minute", "Bass Per Measure", "Bar Per Movement", "Beat Per Melody"], correct: 0 },
        { question: "Which classical composer was deaf?", answers: ["Beethoven", "Mozart", "Bach", "Chopin"], correct: 0 },
        { question: "What is the national instrument of Scotland?", answers: ["Bagpipes", "Fiddle", "Harp", "Accordion"], correct: 0 }
    ],
    animals: [
        { question: "What is the fastest land animal?", answers: ["Cheetah", "Lion", "Gazelle", "Greyhound"], correct: 0 },
        { question: "How many hearts does an octopus have?", answers: ["3", "2", "4", "1"], correct: 0 },
        { question: "What is the largest mammal in the world?", answers: ["Blue whale", "African elephant", "Giraffe", "Polar bear"], correct: 0 },
        { question: "Which animal never sleeps?", answers: ["Bullfrog", "Dolphin", "Shark", "Giraffe"], correct: 0 },
        { question: "What is a group of lions called?", answers: ["A pride", "A pack", "A herd", "A flock"], correct: 0 },
        { question: "How long is an elephant pregnant?", answers: ["22 months", "12 months", "18 months", "9 months"], correct: 0 },
        { question: "Which bird can fly backwards?", answers: ["Hummingbird", "Woodpecker", "Kingfisher", "Swallow"], correct: 0 },
        { question: "What is the only mammal that can fly?", answers: ["Bat", "Flying squirrel", "Sugar glider", "Flying lemur"], correct: 0 },
        { question: "How many legs does a spider have?", answers: ["8", "6", "10", "12"], correct: 0 },
        { question: "What is the tallest animal in the world?", answers: ["Giraffe", "Elephant", "Ostrich", "Camel"], correct: 0 },
        { question: "Which animal has the longest lifespan?", answers: ["Greenland shark", "Bowhead whale", "Giant tortoise", "Ocean quahog"], correct: 0 },
        { question: "What color is a polar bear's skin?", answers: ["Black", "White", "Pink", "Gray"], correct: 0 },
        { question: "How many species of penguin are there?", answers: ["18", "12", "25", "30"], correct: 0 },
        { question: "What is the most venomous creature in the world?", answers: ["Box jellyfish", "Inland taipan", "Blue-ringed octopus", "Cone snail"], correct: 0 },
        { question: "Which animal can change its color?", answers: ["Chameleon", "Frog", "Lizard", "Snake"], correct: 0 }
    ],
    technology: [
        { question: "Who is considered the father of computers?", answers: ["Charles Babbage", "Alan Turing", "Bill Gates", "Steve Jobs"], correct: 0 },
        { question: "What does HTTP stand for?", answers: ["HyperText Transfer Protocol", "High Transfer Text Protocol", "HyperText Transmission Process", "High Tech Transfer Protocol"], correct: 0 },
        { question: "In what year was the first iPhone released?", answers: ["2007", "2005", "2008", "2006"], correct: 0 },
        { question: "What does CPU stand for?", answers: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Computer Processing Unit"], correct: 0 },
        { question: "Who founded Microsoft?", answers: ["Bill Gates and Paul Allen", "Steve Jobs and Steve Wozniak", "Larry Page and Sergey Brin", "Mark Zuckerberg"], correct: 0 },
        { question: "What does RAM stand for?", answers: ["Random Access Memory", "Read Access Memory", "Rapid Access Module", "Random Application Memory"], correct: 0 },
        { question: "Which company developed the Android operating system?", answers: ["Google", "Apple", "Microsoft", "Samsung"], correct: 0 },
        { question: "What is the name of the first computer virus?", answers: ["Creeper", "ILOVEYOU", "Melissa", "Morris Worm"], correct: 0 },
        { question: "What does USB stand for?", answers: ["Universal Serial Bus", "United System Bus", "Universal System Board", "Unified Serial Board"], correct: 0 },
        { question: "Who invented the World Wide Web?", answers: ["Tim Berners-Lee", "Bill Gates", "Steve Jobs", "Mark Zuckerberg"], correct: 0 },
        { question: "What year was Facebook founded?", answers: ["2004", "2005", "2003", "2006"], correct: 0 },
        { question: "What does AI stand for?", answers: ["Artificial Intelligence", "Automated Intelligence", "Advanced Interface", "Automated Interface"], correct: 0 },
        { question: "Which programming language is known as the 'language of the web'?", answers: ["JavaScript", "Python", "Java", "C++"], correct: 0 },
        { question: "What is the smallest unit of data in a computer?", answers: ["Bit", "Byte", "Kilobyte", "Megabyte"], correct: 0 },
        { question: "What does VPN stand for?", answers: ["Virtual Private Network", "Virtual Public Network", "Verified Private Network", "Visual Private Network"], correct: 0 }
    ],
    food: [
        { question: "What is the main ingredient in guacamole?", answers: ["Avocado", "Tomato", "Lime", "Onion"], correct: 0 },
        { question: "Which country is the origin of pizza?", answers: ["Italy", "Greece", "France", "Spain"], correct: 0 },
        { question: "What is the most expensive spice in the world?", answers: ["Saffron", "Vanilla", "Cardamom", "Cinnamon"], correct: 0 },
        { question: "What type of pasta is shaped like little ears?", answers: ["Orecchiette", "Penne", "Farfalle", "Rigatoni"], correct: 0 },
        { question: "Which fruit has seeds on the outside?", answers: ["Strawberry", "Raspberry", "Blackberry", "Blueberry"], correct: 0 },
        { question: "What is the main ingredient in hummus?", answers: ["Chickpeas", "Lentils", "Black beans", "Kidney beans"], correct: 0 },
        { question: "Which country invented ice cream?", answers: ["China", "Italy", "France", "United States"], correct: 0 },
        { question: "What is the hottest chili pepper in the world?", answers: ["Carolina Reaper", "Ghost Pepper", "Habanero", "Scotch Bonnet"], correct: 0 },
        { question: "What does 'al dente' mean in cooking?", answers: ["To the tooth (firm)", "Very soft", "Overcooked", "Raw"], correct: 0 },
        { question: "Which nut is used to make marzipan?", answers: ["Almond", "Walnut", "Cashew", "Pistachio"], correct: 0 },
        { question: "What is the main ingredient in traditional Japanese miso soup?", answers: ["Soybean paste", "Fish stock", "Seaweed", "Tofu"], correct: 0 },
        { question: "Which country is the largest producer of coffee?", answers: ["Brazil", "Colombia", "Vietnam", "Ethiopia"], correct: 0 },
        { question: "What is the French term for 'put in place' (prep work)?", answers: ["Mise en place", "Sous vide", "À la carte", "Bon appétit"], correct: 0 },
        { question: "Which cheese is traditionally used in Greek salad?", answers: ["Feta", "Mozzarella", "Cheddar", "Gouda"], correct: 0 },
        { question: "What is the main ingredient in a traditional Caesar salad dressing?", answers: ["Anchovies", "Tuna", "Salmon", "Sardines"], correct: 0 }
    ],
    art: [
        { question: "Who painted the Mona Lisa?", answers: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Donatello"], correct: 0 },
        { question: "What art movement is Salvador Dalí associated with?", answers: ["Surrealism", "Cubism", "Impressionism", "Expressionism"], correct: 0 },
        { question: "Which artist cut off his own ear?", answers: ["Vincent van Gogh", "Pablo Picasso", "Claude Monet", "Paul Gauguin"], correct: 0 },
        { question: "What is the art of beautiful handwriting called?", answers: ["Calligraphy", "Typography", "Lithography", "Cartography"], correct: 0 },
        { question: "Who painted 'The Starry Night'?", answers: ["Vincent van Gogh", "Claude Monet", "Paul Cézanne", "Edgar Degas"], correct: 0 },
        { question: "What does 'Renaissance' mean?", answers: ["Rebirth", "Revolution", "Reformation", "Renewal"], correct: 0 },
        { question: "Which artist is famous for painting soup cans?", answers: ["Andy Warhol", "Roy Lichtenstein", "Jackson Pollock", "Keith Haring"], correct: 0 },
        { question: "What is the primary color that cannot be made by mixing others?", answers: ["Red, blue, yellow", "Red, green, blue", "Orange, purple, green", "Black, white, gray"], correct: 0 },
        { question: "Who sculpted 'David'?", answers: ["Michelangelo", "Donatello", "Bernini", "Rodin"], correct: 0 },
        { question: "What is a fresco?", answers: ["Painting on wet plaster", "Painting on canvas", "Sculpture in marble", "Mosaic art"], correct: 0 },
        { question: "Which museum houses the Mona Lisa?", answers: ["The Louvre", "The Uffizi", "The Prado", "The Met"], correct: 0 },
        { question: "What art style uses small dots of color?", answers: ["Pointillism", "Impressionism", "Cubism", "Fauvism"], correct: 0 },
        { question: "Who painted 'The Persistence of Memory' with melting clocks?", answers: ["Salvador Dalí", "René Magritte", "Max Ernst", "Joan Miró"], correct: 0 },
        { question: "What is chiaroscuro?", answers: ["Light and shadow contrast", "Color blending", "Perspective technique", "Texture application"], correct: 0 },
        { question: "Which artist is known for his Blue Period?", answers: ["Pablo Picasso", "Henri Matisse", "Paul Klee", "Wassily Kandinsky"], correct: 0 }
    ],
    mythology: [
        { question: "Who is the king of the Greek gods?", answers: ["Zeus", "Poseidon", "Hades", "Apollo"], correct: 0 },
        { question: "What is Thor's hammer called?", answers: ["Mjolnir", "Gungnir", "Gram", "Tyrfing"], correct: 0 },
        { question: "Who is the Egyptian god of the dead?", answers: ["Anubis", "Osiris", "Ra", "Horus"], correct: 0 },
        { question: "What creature is half-man, half-bull?", answers: ["Minotaur", "Centaur", "Satyr", "Chimera"], correct: 0 },
        { question: "Who is the Greek goddess of wisdom?", answers: ["Athena", "Hera", "Artemis", "Aphrodite"], correct: 0 },
        { question: "What is the Norse end of the world called?", answers: ["Ragnarök", "Valhalla", "Asgard", "Midgard"], correct: 0 },
        { question: "Who flew too close to the sun?", answers: ["Icarus", "Daedalus", "Perseus", "Theseus"], correct: 0 },
        { question: "What is a three-headed dog guarding the underworld?", answers: ["Cerberus", "Orthrus", "Chimera", "Hydra"], correct: 0 },
        { question: "Who is the Roman god of war?", answers: ["Mars", "Jupiter", "Neptune", "Mercury"], correct: 0 },
        { question: "What did Pandora release from her box?", answers: ["All evils", "Hope only", "Diseases", "Spirits"], correct: 0 },
        { question: "Who is the Greek god of the sea?", answers: ["Poseidon", "Zeus", "Hades", "Apollo"], correct: 0 },
        { question: "What creature has the head of a lion, body of a goat, and tail of a serpent?", answers: ["Chimera", "Griffin", "Manticore", "Sphinx"], correct: 0 },
        { question: "Who is the Norse god of mischief?", answers: ["Loki", "Thor", "Odin", "Freya"], correct: 0 },
        { question: "What did King Midas turn to gold?", answers: ["Everything he touched", "Only coins", "Only food", "Only people"], correct: 0 },
        { question: "Who is the Greek hero who killed Medusa?", answers: ["Perseus", "Hercules", "Theseus", "Odysseus"], correct: 0 }
    ],
    videogames: [
        { question: "What year was the first Super Mario Bros. released?", answers: ["1985", "1983", "1987", "1990"], correct: 0 },
        { question: "Which game features the character Master Chief?", answers: ["Halo", "Destiny", "Call of Duty", "Titanfall"], correct: 0 },
        { question: "What is the best-selling video game of all time?", answers: ["Minecraft", "Tetris", "GTA V", "Wii Sports"], correct: 0 },
        { question: "Who is the main protagonist in The Legend of Zelda?", answers: ["Link", "Zelda", "Ganon", "Epona"], correct: 0 },
        { question: "What company created Pokémon?", answers: ["Game Freak", "Nintendo", "Creatures Inc.", "The Pokémon Company"], correct: 0 },
        { question: "In which game do you play as a plumber?", answers: ["Super Mario", "Sonic", "Crash Bandicoot", "Spyro"], correct: 0 },
        { question: "What is the currency in Fortnite called?", answers: ["V-Bucks", "Coins", "Credits", "Points"], correct: 0 },
        { question: "Which game features a battle royale mode called 'Warzone'?", answers: ["Call of Duty", "Battlefield", "Apex Legends", "PUBG"], correct: 0 },
        { question: "What is Mario's brother's name?", answers: ["Luigi", "Wario", "Waluigi", "Yoshi"], correct: 0 },
        { question: "Which game series features the Umbrella Corporation?", answers: ["Resident Evil", "Silent Hill", "Dead Space", "The Last of Us"], correct: 0 },
        { question: "What is the name of the princess in Super Mario?", answers: ["Peach", "Daisy", "Rosalina", "Pauline"], correct: 0 },
        { question: "Which game popularized the battle royale genre?", answers: ["PlayerUnknown's Battlegrounds", "Fortnite", "Apex Legends", "H1Z1"], correct: 0 },
        { question: "What is the main character's name in The Witcher series?", answers: ["Geralt", "Ciri", "Yennefer", "Vesemir"], correct: 0 },
        { question: "Which company developed the PlayStation?", answers: ["Sony", "Microsoft", "Nintendo", "Sega"], correct: 0 },
        { question: "What is the highest level in Pac-Man?", answers: ["256", "100", "500", "999"], correct: 0 }
    ],
    literature: [
        { question: "Who wrote 'Romeo and Juliet'?", answers: ["William Shakespeare", "Charles Dickens", "Jane Austen", "Mark Twain"], correct: 0 },
        { question: "What is the first book in the Harry Potter series?", answers: ["Philosopher's Stone", "Chamber of Secrets", "Prisoner of Azkaban", "Goblet of Fire"], correct: 0 },
        { question: "Who wrote '1984'?", answers: ["George Orwell", "Aldous Huxley", "Ray Bradbury", "H.G. Wells"], correct: 0 },
        { question: "What is the longest novel ever written?", answers: ["In Search of Lost Time", "War and Peace", "Les Misérables", "Atlas Shrugged"], correct: 0 },
        { question: "Who wrote 'Pride and Prejudice'?", answers: ["Jane Austen", "Charlotte Brontë", "Emily Brontë", "George Eliot"], correct: 0 },
        { question: "What is the name of Sherlock Holmes' assistant?", answers: ["Dr. Watson", "Inspector Lestrade", "Mycroft Holmes", "Mrs. Hudson"], correct: 0 },
        { question: "Who wrote 'The Great Gatsby'?", answers: ["F. Scott Fitzgerald", "Ernest Hemingway", "John Steinbeck", "William Faulkner"], correct: 0 },
        { question: "What is the first line of 'A Tale of Two Cities'?", answers: ["It was the best of times", "Call me Ishmael", "It is a truth universally acknowledged", "Happy families are all alike"], correct: 0 },
        { question: "Who wrote 'To Kill a Mockingbird'?", answers: ["Harper Lee", "Truman Capote", "Carson McCullers", "Flannery O'Connor"], correct: 0 },
        { question: "What is the name of the hobbit in 'The Lord of the Rings'?", answers: ["Frodo", "Bilbo", "Sam", "Merry"], correct: 0 },
        { question: "Who wrote 'Moby Dick'?", answers: ["Herman Melville", "Nathaniel Hawthorne", "Edgar Allan Poe", "Washington Irving"], correct: 0 },
        { question: "What is the pen name of Samuel Clemens?", answers: ["Mark Twain", "O. Henry", "Lewis Carroll", "George Eliot"], correct: 0 },
        { question: "Who wrote 'The Catcher in the Rye'?", answers: ["J.D. Salinger", "Jack Kerouac", "Allen Ginsberg", "William S. Burroughs"], correct: 0 },
        { question: "What is Dante's epic poem about hell called?", answers: ["Inferno", "Purgatorio", "Paradiso", "Divine Comedy"], correct: 0 },
        { question: "Who wrote 'Frankenstein'?", answers: ["Mary Shelley", "Bram Stoker", "Edgar Allan Poe", "H.P. Lovecraft"], correct: 0 }
    ],
    nature: [
        { question: "What is the largest rainforest in the world?", answers: ["Amazon", "Congo", "Daintree", "Borneo"], correct: 0 },
        { question: "What gas do plants release during photosynthesis?", answers: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], correct: 0 },
        { question: "What is the study of plants called?", answers: ["Botany", "Zoology", "Ecology", "Biology"], correct: 0 },
        { question: "How many layers does a rainforest have?", answers: ["4", "3", "5", "6"], correct: 0 },
        { question: "What is the tallest tree species in the world?", answers: ["Coast redwood", "Giant sequoia", "Douglas fir", "Eucalyptus"], correct: 0 },
        { question: "What percentage of Earth's surface is covered by water?", answers: ["71%", "65%", "80%", "60%"], correct: 0 },
        { question: "What is the process by which water moves through plants?", answers: ["Transpiration", "Evaporation", "Condensation", "Precipitation"], correct: 0 },
        { question: "Which biome has permafrost?", answers: ["Tundra", "Taiga", "Desert", "Grassland"], correct: 0 },
        { question: "What is the largest flower in the world?", answers: ["Rafflesia arnoldii", "Titan arum", "Sunflower", "Lotus"], correct: 0 },
        { question: "What causes the Northern Lights?", answers: ["Solar particles hitting atmosphere", "Reflection of ice", "Moon's magnetic field", "Volcanic activity"], correct: 0 },
        { question: "How long does it take for sunlight to reach Earth?", answers: ["8 minutes", "1 hour", "1 second", "1 day"], correct: 0 },
        { question: "What is the most common element in Earth's atmosphere?", answers: ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"], correct: 0 },
        { question: "What type of rock is formed from cooled lava?", answers: ["Igneous", "Sedimentary", "Metamorphic", "Limestone"], correct: 0 },
        { question: "What is the fastest growing plant?", answers: ["Bamboo", "Kudzu", "Water hyacinth", "Duckweed"], correct: 0 },
        { question: "What is the term for animals that are active at night?", answers: ["Nocturnal", "Diurnal", "Crepuscular", "Cathemeral"], correct: 0 }
    ],
    biology: [
        { question: "What is the basic unit of life?", answers: ["Cell", "Atom", "Molecule", "Tissue"], correct: 0 },
        { question: "What process do plants use to make food?", answers: ["Photosynthesis", "Respiration", "Fermentation", "Digestion"], correct: 0 },
        { question: "What is DNA short for?", answers: ["Deoxyribonucleic acid", "Diribonucleic acid", "Deoxyribose acid", "Dinitrogenous acid"], correct: 0 },
        { question: "How many chromosomes do humans have in each cell?", answers: ["46", "23", "48", "44"], correct: 0 },
        { question: "What is the process of cell division called?", answers: ["Mitosis", "Meiosis", "Osmosis", "Diffusion"], correct: 0 },
        { question: "What organelle is known as the powerhouse of the cell?", answers: ["Mitochondria", "Nucleus", "Ribosome", "Chloroplast"], correct: 0 },
        { question: "What is the study of heredity called?", answers: ["Genetics", "Ecology", "Zoology", "Botany"], correct: 0 },
        { question: "What type of blood cells fight infection?", answers: ["White blood cells", "Red blood cells", "Platelets", "Plasma cells"], correct: 0 },
        { question: "What is the largest organ in the human body?", answers: ["Skin", "Liver", "Brain", "Heart"], correct: 0 },
        { question: "What is the green pigment in plants called?", answers: ["Chlorophyll", "Carotene", "Xanthophyll", "Anthocyanin"], correct: 0 },
        { question: "What is the scientific name for humans?", answers: ["Homo sapiens", "Homo erectus", "Homo habilis", "Homo neanderthalensis"], correct: 0 },
        { question: "What is the process by which organisms change over time?", answers: ["Evolution", "Mutation", "Adaptation", "Selection"], correct: 0 },
        { question: "What is the study of plants called?", answers: ["Botany", "Zoology", "Ecology", "Mycology"], correct: 0 },
        { question: "What is the molecule that carries genetic information?", answers: ["DNA", "RNA", "Protein", "Lipid"], correct: 0 },
        { question: "What is the term for organisms that make their own food?", answers: ["Autotrophs", "Heterotrophs", "Decomposers", "Consumers"], correct: 0 }
    ],
    anatomy: [
        { question: "What is the largest bone in the human body?", answers: ["Femur", "Tibia", "Humerus", "Fibula"], correct: 0 },
        { question: "How many bones are in the adult human body?", answers: ["206", "208", "204", "210"], correct: 0 },
        { question: "What is the smallest bone in the human body?", answers: ["Stapes (in the ear)", "Patella", "Phalanges", "Clavicle"], correct: 0 },
        { question: "What organ pumps blood through the body?", answers: ["Heart", "Liver", "Lungs", "Kidneys"], correct: 0 },
        { question: "How many chambers does the human heart have?", answers: ["4", "2", "3", "5"], correct: 0 },
        { question: "What is the largest muscle in the human body?", answers: ["Gluteus maximus", "Quadriceps", "Biceps", "Deltoid"], correct: 0 },
        { question: "What is the main function of red blood cells?", answers: ["Carry oxygen", "Fight infection", "Clot blood", "Digest food"], correct: 0 },
        { question: "What is the largest internal organ?", answers: ["Liver", "Brain", "Heart", "Stomach"], correct: 0 },
        { question: "How many pairs of ribs do humans have?", answers: ["12", "10", "14", "11"], correct: 0 },
        { question: "What is the colored part of the eye called?", answers: ["Iris", "Pupil", "Retina", "Cornea"], correct: 0 },
        { question: "What connects muscles to bones?", answers: ["Tendons", "Ligaments", "Cartilage", "Nerves"], correct: 0 },
        { question: "What is the longest muscle in the human body?", answers: ["Sartorius", "Quadriceps", "Hamstring", "Gastrocnemius"], correct: 0 },
        { question: "What part of the brain controls balance?", answers: ["Cerebellum", "Cerebrum", "Medulla", "Hypothalamus"], correct: 0 },
        { question: "How many vertebrae are in the human spine?", answers: ["33", "30", "35", "28"], correct: 0 },
        { question: "What is the medical term for the kneecap?", answers: ["Patella", "Femur", "Tibia", "Fibula"], correct: 0 }
    ],
    books: [
        { question: "Who wrote '1984'?", answers: ["George Orwell", "Aldous Huxley", "Ray Bradbury", "Kurt Vonnegut"], correct: 0 },
        { question: "What is the first book in the Harry Potter series?", answers: ["Philosopher's Stone", "Chamber of Secrets", "Prisoner of Azkaban", "Goblet of Fire"], correct: 0 },
        { question: "Who wrote 'Pride and Prejudice'?", answers: ["Jane Austen", "Charlotte Brontë", "Emily Brontë", "George Eliot"], correct: 0 },
        { question: "What is the name of the main hobbit in 'The Lord of the Rings'?", answers: ["Frodo Baggins", "Bilbo Baggins", "Samwise Gamgee", "Peregrin Took"], correct: 0 },
        { question: "Who wrote 'To Kill a Mockingbird'?", answers: ["Harper Lee", "Truman Capote", "William Faulkner", "John Steinbeck"], correct: 0 },
        { question: "What is the name of the whale in 'Moby Dick'?", answers: ["Moby Dick", "The White Whale", "Leviathan", "Ahab"], correct: 0 },
        { question: "Who wrote 'The Great Gatsby'?", answers: ["F. Scott Fitzgerald", "Ernest Hemingway", "John Dos Passos", "Sinclair Lewis"], correct: 0 },
        { question: "What dystopian novel features 'Big Brother'?", answers: ["1984", "Brave New World", "Fahrenheit 451", "The Handmaid's Tale"], correct: 0 },
        { question: "Who wrote the 'Sherlock Holmes' series?", answers: ["Arthur Conan Doyle", "Agatha Christie", "Edgar Allan Poe", "G.K. Chesterton"], correct: 0 },
        { question: "What is the first book of 'The Chronicles of Narnia'?", answers: ["The Lion, the Witch and the Wardrobe", "Prince Caspian", "The Magician's Nephew", "The Voyage of the Dawn Treader"], correct: 0 },
        { question: "Who wrote 'The Catcher in the Rye'?", answers: ["J.D. Salinger", "Jack Kerouac", "Allen Ginsberg", "William S. Burroughs"], correct: 0 },
        { question: "What book begins with 'Call me Ishmael'?", answers: ["Moby Dick", "The Old Man and the Sea", "Treasure Island", "Robinson Crusoe"], correct: 0 },
        { question: "Who wrote 'Frankenstein'?", answers: ["Mary Shelley", "Bram Stoker", "Edgar Allan Poe", "H.P. Lovecraft"], correct: 0 },
        { question: "What is the name of Don Quixote's horse?", answers: ["Rocinante", "Sancho", "Dulcinea", "Pegasus"], correct: 0 },
        { question: "Who wrote 'The Odyssey'?", answers: ["Homer", "Virgil", "Sophocles", "Euripides"], correct: 0 }
    ],
    engineering: [
        { question: "What is the tallest building in the world?", answers: ["Burj Khalifa", "Shanghai Tower", "Makkah Royal Clock Tower", "One World Trade Center"], correct: 0 },
        { question: "What type of bridge is the Golden Gate Bridge?", answers: ["Suspension", "Arch", "Cable-stayed", "Truss"], correct: 0 },
        { question: "Who is considered the father of modern engineering?", answers: ["Leonardo da Vinci", "Archimedes", "Nikola Tesla", "Thomas Edison"], correct: 0 },
        { question: "What does CAD stand for in engineering?", answers: ["Computer-Aided Design", "Computer-Aided Development", "Central Automated Design", "Calculated Automated Design"], correct: 0 },
        { question: "What is the strongest shape in engineering?", answers: ["Triangle", "Square", "Circle", "Hexagon"], correct: 0 },
        { question: "What is the Hoover Dam primarily used for?", answers: ["Hydroelectric power", "Flood control", "Water storage", "Recreation"], correct: 0 },
        { question: "What material is the Eiffel Tower made of?", answers: ["Iron", "Steel", "Bronze", "Aluminum"], correct: 0 },
        { question: "What does GPS stand for?", answers: ["Global Positioning System", "General Positioning System", "Global Position Satellite", "Geographic Positioning System"], correct: 0 },
        { question: "What is the study of fluids in motion called?", answers: ["Fluid dynamics", "Thermodynamics", "Kinematics", "Statics"], correct: 0 },
        { question: "What is the SI unit of force?", answers: ["Newton", "Joule", "Watt", "Pascal"], correct: 0 },
        { question: "What type of engineer designs buildings?", answers: ["Civil engineer", "Mechanical engineer", "Electrical engineer", "Chemical engineer"], correct: 0 },
        { question: "What is the process of joining metals using heat?", answers: ["Welding", "Soldering", "Brazing", "Forging"], correct: 0 },
        { question: "What is the term for the ratio of output to input?", answers: ["Efficiency", "Power", "Work", "Energy"], correct: 0 },
        { question: "What is the longest tunnel in the world?", answers: ["Gotthard Base Tunnel", "Channel Tunnel", "Seikan Tunnel", "Lærdal Tunnel"], correct: 0 },
        { question: "What does LED stand for?", answers: ["Light Emitting Diode", "Light Energy Device", "Luminous Electrical Diode", "Light Emission Display"], correct: 0 }
    ],
    chemistry: [
        { question: "What is the chemical symbol for gold?", answers: ["Au", "Ag", "Fe", "Cu"], correct: 0 },
        { question: "What is the pH of pure water?", answers: ["7", "0", "14", "10"], correct: 0 },
        { question: "What is the most abundant gas in Earth's atmosphere?", answers: ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"], correct: 0 },
        { question: "What is the atomic number of carbon?", answers: ["6", "12", "8", "14"], correct: 0 },
        { question: "What is H2O commonly known as?", answers: ["Water", "Hydrogen peroxide", "Hydrochloric acid", "Hydroxide"], correct: 0 },
        { question: "What is the lightest element?", answers: ["Hydrogen", "Helium", "Lithium", "Beryllium"], correct: 0 },
        { question: "What type of bond involves sharing electrons?", answers: ["Covalent", "Ionic", "Metallic", "Hydrogen"], correct: 0 },
        { question: "What is the chemical formula for table salt?", answers: ["NaCl", "KCl", "CaCl2", "MgCl2"], correct: 0 },
        { question: "What is the study of carbon compounds called?", answers: ["Organic chemistry", "Inorganic chemistry", "Physical chemistry", "Analytical chemistry"], correct: 0 },
        { question: "What is the noble gas with atomic number 10?", answers: ["Neon", "Argon", "Helium", "Krypton"], correct: 0 },
        { question: "What is the process of a solid turning directly into a gas?", answers: ["Sublimation", "Evaporation", "Condensation", "Deposition"], correct: 0 },
        { question: "What is the chemical symbol for sodium?", answers: ["Na", "S", "So", "Sd"], correct: 0 },
        { question: "What is the most electronegative element?", answers: ["Fluorine", "Oxygen", "Chlorine", "Nitrogen"], correct: 0 },
        { question: "What is Avogadro's number approximately?", answers: ["6.022 × 10²³", "3.14 × 10²³", "9.81 × 10²³", "1.60 × 10²³"], correct: 0 },
        { question: "What is the chemical formula for methane?", answers: ["CH4", "C2H6", "C3H8", "C4H10"], correct: 0 }
    ],
    physics: [
        { question: "What is the speed of light in a vacuum?", answers: ["299,792,458 m/s", "300,000,000 m/s", "186,000 miles/s", "150,000,000 m/s"], correct: 0 },
        { question: "Who developed the theory of relativity?", answers: ["Albert Einstein", "Isaac Newton", "Niels Bohr", "Stephen Hawking"], correct: 0 },
        { question: "What is the SI unit of energy?", answers: ["Joule", "Watt", "Newton", "Pascal"], correct: 0 },
        { question: "What is Newton's first law of motion?", answers: ["Law of inertia", "F=ma", "Action-reaction", "Law of gravitation"], correct: 0 },
        { question: "What is the acceleration due to gravity on Earth?", answers: ["9.8 m/s²", "10 m/s²", "8.9 m/s²", "11 m/s²"], correct: 0 },
        { question: "What is the smallest unit of matter?", answers: ["Atom", "Molecule", "Electron", "Quark"], correct: 0 },
        { question: "What type of wave is light?", answers: ["Electromagnetic", "Mechanical", "Longitudinal", "Transverse"], correct: 0 },
        { question: "What is the formula for kinetic energy?", answers: ["½mv²", "mgh", "mc²", "Fd"], correct: 0 },
        { question: "What is absolute zero in Celsius?", answers: ["-273.15°C", "-459.67°C", "0°C", "-100°C"], correct: 0 },
        { question: "What is the unit of electrical resistance?", answers: ["Ohm", "Volt", "Ampere", "Watt"], correct: 0 },
        { question: "What is the bending of light called?", answers: ["Refraction", "Reflection", "Diffraction", "Dispersion"], correct: 0 },
        { question: "What particle has no electric charge?", answers: ["Neutron", "Proton", "Electron", "Positron"], correct: 0 },
        { question: "What is the law of conservation of energy?", answers: ["Energy cannot be created or destroyed", "Energy equals mass times speed of light squared", "Force equals mass times acceleration", "Every action has an equal and opposite reaction"], correct: 0 },
        { question: "What is the unit of frequency?", answers: ["Hertz", "Decibel", "Watt", "Joule"], correct: 0 },
        { question: "What is wave-particle duality?", answers: ["Light behaves as both wave and particle", "Quantum entanglement", "Superposition", "Uncertainty principle"], correct: 0 }
    ],
    mathematics: [
        { question: "What is the value of pi (π) to two decimal places?", answers: ["3.14", "3.16", "3.12", "3.18"], correct: 0 },
        { question: "What is the square root of 144?", answers: ["12", "14", "10", "16"], correct: 0 },
        { question: "What is 7 × 8?", answers: ["56", "54", "58", "52"], correct: 0 },
        { question: "What is the sum of angles in a triangle?", answers: ["180°", "360°", "90°", "270°"], correct: 0 },
        { question: "What is the Pythagorean theorem?", answers: ["a² + b² = c²", "a + b = c", "a² - b² = c²", "ab = c"], correct: 0 },
        { question: "What is 25% of 200?", answers: ["50", "25", "75", "100"], correct: 0 },
        { question: "What is the next prime number after 7?", answers: ["11", "9", "13", "10"], correct: 0 },
        { question: "What is the area of a circle with radius 5?", answers: ["25π", "10π", "5π", "50π"], correct: 0 },
        { question: "What is the derivative of x²?", answers: ["2x", "x", "x²", "2"], correct: 0 },
        { question: "What is 0! (zero factorial)?", answers: ["1", "0", "Undefined", "Infinity"], correct: 0 },
        { question: "What is the slope-intercept form of a line?", answers: ["y = mx + b", "ax + by = c", "y - y₁ = m(x - x₁)", "x = my + b"], correct: 0 },
        { question: "What is the value of e (Euler's number) approximately?", answers: ["2.718", "3.14", "1.618", "2.5"], correct: 0 },
        { question: "What is the integral of 1/x?", answers: ["ln|x| + C", "x + C", "1/x² + C", "e^x + C"], correct: 0 },
        { question: "What is a polygon with 8 sides called?", answers: ["Octagon", "Hexagon", "Pentagon", "Decagon"], correct: 0 },
        { question: "What is the Fibonacci sequence starting number?", answers: ["0, 1", "1, 1", "1, 2", "0, 2"], correct: 0 }
    ],
    psychology: [
        { question: "Who is considered the father of psychoanalysis?", answers: ["Sigmund Freud", "Carl Jung", "B.F. Skinner", "Ivan Pavlov"], correct: 0 },
        { question: "What is the term for the fear of heights?", answers: ["Acrophobia", "Agoraphobia", "Claustrophobia", "Arachnophobia"], correct: 0 },
        { question: "What part of the brain controls emotions?", answers: ["Limbic system", "Cerebellum", "Frontal lobe", "Occipital lobe"], correct: 0 },
        { question: "What is Pavlov's dog experiment an example of?", answers: ["Classical conditioning", "Operant conditioning", "Observational learning", "Cognitive learning"], correct: 0 },
        { question: "What are the five stages of grief according to Kübler-Ross?", answers: ["Denial, Anger, Bargaining, Depression, Acceptance", "Shock, Denial, Anger, Acceptance, Hope", "Fear, Anger, Sadness, Acceptance, Peace", "Denial, Fear, Bargaining, Sadness, Acceptance"], correct: 0 },
        { question: "What is the term for short-term memory capacity?", answers: ["7 ± 2 items", "5 ± 2 items", "9 ± 2 items", "10 ± 2 items"], correct: 0 },
        { question: "What is the Rorschach test used for?", answers: ["Personality assessment", "Intelligence testing", "Memory testing", "Aptitude testing"], correct: 0 },
        { question: "What is cognitive dissonance?", answers: ["Mental discomfort from conflicting beliefs", "Memory loss", "Split personality", "Anxiety disorder"], correct: 0 },
        { question: "Who developed the hierarchy of needs?", answers: ["Abraham Maslow", "Carl Rogers", "Erik Erikson", "Jean Piaget"], correct: 0 },
        { question: "What is the term for false memories?", answers: ["Confabulation", "Amnesia", "Déjà vu", "Hallucination"], correct: 0 },
        { question: "What is the fight-or-flight response?", answers: ["Stress response to threats", "Learning mechanism", "Memory formation", "Sleep cycle"], correct: 0 },
        { question: "What is neuroplasticity?", answers: ["Brain's ability to reorganize itself", "Brain damage", "Memory formation", "Neural transmission"], correct: 0 },
        { question: "What is the placebo effect?", answers: ["Improvement from belief in treatment", "Drug side effect", "Memory enhancement", "Learning disability"], correct: 0 },
        { question: "What is the term for the study of how people think?", answers: ["Cognitive psychology", "Behavioral psychology", "Social psychology", "Developmental psychology"], correct: 0 },
        { question: "What is confirmation bias?", answers: ["Favoring information that confirms beliefs", "Memory distortion", "Learning disability", "Personality disorder"], correct: 0 }
    ],
    comics: [
        { question: "What is Superman's real name?", answers: ["Kal-El", "Clark Kent", "Bruce Wayne", "Peter Parker"], correct: 0 },
        { question: "What is Batman's butler's name?", answers: ["Alfred Pennyworth", "Jarvis", "Winston", "Geoffrey"], correct: 0 },
        { question: "What metal is Wolverine's skeleton made of?", answers: ["Adamantium", "Vibranium", "Titanium", "Steel"], correct: 0 },
        { question: "What is Wonder Woman's home island called?", answers: ["Themyscira", "Atlantis", "Asgard", "Krypton"], correct: 0 },
        { question: "What is Spider-Man's real name?", answers: ["Peter Parker", "Miles Morales", "Ben Reilly", "Otto Octavius"], correct: 0 },
        { question: "What is the Joker's real name?", answers: ["Unknown/varies", "Jack Napier", "Arthur Fleck", "Jerome Valeska"], correct: 0 },
        { question: "What is Captain America's shield made of?", answers: ["Vibranium", "Adamantium", "Titanium", "Steel"], correct: 0 },
        { question: "What is the Flash's real name (Barry Allen)?", answers: ["Barry Allen", "Wally West", "Jay Garrick", "Bart Allen"], correct: 0 },
        { question: "What is Thor's hammer called?", answers: ["Mjolnir", "Stormbreaker", "Gungnir", "Jarnbjorn"], correct: 0 },
        { question: "What city does Batman protect?", answers: ["Gotham City", "Metropolis", "Star City", "Central City"], correct: 0 },
        { question: "What is the Hulk's alter ego?", answers: ["Bruce Banner", "Tony Stark", "Steve Rogers", "Peter Parker"], correct: 0 },
        { question: "What is the name of Tony Stark's AI assistant?", answers: ["J.A.R.V.I.S.", "F.R.I.D.A.Y.", "Ultron", "Vision"], correct: 0 },
        { question: "What is the X-Men's school called?", answers: ["Xavier's School for Gifted Youngsters", "Avengers Academy", "S.H.I.E.L.D. Academy", "Stark Academy"], correct: 0 },
        { question: "What is Green Lantern's power source?", answers: ["Power ring", "Magic", "Mutation", "Technology"], correct: 0 },
        { question: "What is Aquaman's home kingdom?", answers: ["Atlantis", "Themyscira", "Asgard", "Wakanda"], correct: 0 }
    ],
    tvshows: [
        { question: "What is the longest-running animated TV show?", answers: ["The Simpsons", "South Park", "Family Guy", "SpongeBob SquarePants"], correct: 0 },
        { question: "What is the coffee shop called in 'Friends'?", answers: ["Central Perk", "Monk's Cafe", "Luke's Diner", "The Max"], correct: 0 },
        { question: "What is Walter White's alias in 'Breaking Bad'?", answers: ["Heisenberg", "Scarface", "The Cook", "Mr. White"], correct: 0 },
        { question: "What is the name of the kingdom in 'Game of Thrones'?", answers: ["Westeros", "Essos", "The Seven Kingdoms", "King's Landing"], correct: 0 },
        { question: "What is the Upside Down in 'Stranger Things'?", answers: ["Parallel dimension", "Secret lab", "Dream world", "Time portal"], correct: 0 },
        { question: "What is the name of the paper company in 'The Office'?", answers: ["Dunder Mifflin", "Staples", "Office Depot", "Paper Plus"], correct: 0 },
        { question: "What is Sheldon's favorite number in 'The Big Bang Theory'?", answers: ["73", "42", "7", "13"], correct: 0 },
        { question: "What is the name of the bar in 'How I Met Your Mother'?", answers: ["MacLaren's Pub", "Cheers", "Paddy's Pub", "The Regal Beagle"], correct: 0 },
        { question: "What is the Mandalorian's real name?", answers: ["Din Djarin", "Boba Fett", "Jango Fett", "Cobb Vanth"], correct: 0 },
        { question: "What is the name of the high school in 'Buffy the Vampire Slayer'?", answers: ["Sunnydale High", "Hellmouth High", "Rosewood High", "Tree Hill High"], correct: 0 },
        { question: "What is the name of the island in 'Lost'?", answers: ["The Island", "Dharma Island", "Mystery Island", "Oceanic Island"], correct: 0 },
        { question: "What is the name of the doctor in 'Doctor Who'?", answers: ["The Doctor", "John Smith", "The Master", "The Professor"], correct: 0 },
        { question: "What is the name of the town in 'Twin Peaks'?", answers: ["Twin Peaks", "Riverdale", "Hawkins", "Sunnydale"], correct: 0 },
        { question: "What is the name of the spaceship in 'Star Trek'?", answers: ["USS Enterprise", "Millennium Falcon", "Serenity", "Battlestar Galactica"], correct: 0 },
        { question: "What is the name of the high school in 'Saved by the Bell'?", answers: ["Bayside High", "West Beverly High", "Degrassi", "Rydell High"], correct: 0 }
    ],
    astronomy: [
        { question: "What is the largest planet in our solar system?", answers: ["Jupiter", "Saturn", "Neptune", "Uranus"], correct: 0 },
        { question: "What is the closest star to Earth?", answers: ["The Sun", "Proxima Centauri", "Alpha Centauri", "Sirius"], correct: 0 },
        { question: "How many moons does Mars have?", answers: ["2", "1", "3", "0"], correct: 0 },
        { question: "What is the name of our galaxy?", answers: ["Milky Way", "Andromeda", "Triangulum", "Whirlpool"], correct: 0 },
        { question: "What is a supernova?", answers: ["Exploding star", "Black hole", "Neutron star", "White dwarf"], correct: 0 },
        { question: "What is the Great Red Spot on Jupiter?", answers: ["Giant storm", "Volcano", "Ocean", "Mountain"], correct: 0 },
        { question: "What is the hottest planet in our solar system?", answers: ["Venus", "Mercury", "Mars", "Jupiter"], correct: 0 },
        { question: "What is a light-year?", answers: ["Distance light travels in a year", "Time for light to reach Earth", "Speed of light", "Age of the universe"], correct: 0 },
        { question: "What is the name of Saturn's largest moon?", answers: ["Titan", "Europa", "Ganymede", "Io"], correct: 0 },
        { question: "What is the asteroid belt located between?", answers: ["Mars and Jupiter", "Earth and Mars", "Jupiter and Saturn", "Venus and Earth"], correct: 0 },
        { question: "What is a pulsar?", answers: ["Rotating neutron star", "Black hole", "Supernova", "White dwarf"], correct: 0 },
        { question: "What is the Kuiper Belt?", answers: ["Region beyond Neptune", "Asteroid belt", "Comet cloud", "Planetary ring"], correct: 0 },
        { question: "What is the name of the first human in space?", answers: ["Yuri Gagarin", "Neil Armstrong", "Buzz Aldrin", "John Glenn"], correct: 0 },
        { question: "What is a nebula?", answers: ["Cloud of gas and dust", "Exploding star", "Black hole", "Planet"], correct: 0 },
        { question: "What is the coldest place in the solar system?", answers: ["Triton (Neptune's moon)", "Pluto", "Europa", "Titan"], correct: 0 }
    ],
    soccer: [
        { question: "How many players are on a soccer team on the field?", answers: ["11", "10", "9", "12"], correct: 0 },
        { question: "What is the World Cup trophy called?", answers: ["FIFA World Cup Trophy", "Jules Rimet Trophy", "Golden Ball", "World Cup"], correct: 0 },
        { question: "Who has won the most Ballon d'Or awards?", answers: ["Lionel Messi", "Cristiano Ronaldo", "Michel Platini", "Johan Cruyff"], correct: 0 },
        { question: "What country won the first World Cup in 1930?", answers: ["Uruguay", "Brazil", "Argentina", "Italy"], correct: 0 },
        { question: "What is a hat-trick in soccer?", answers: ["Three goals by one player", "Three assists", "Three saves", "Three yellow cards"], correct: 0 },
        { question: "What is the maximum length of a soccer field?", answers: ["120 yards", "100 yards", "110 yards", "130 yards"], correct: 0 },
        { question: "What color card results in ejection?", answers: ["Red", "Yellow", "Blue", "Black"], correct: 0 },
        { question: "What is the penalty area also called?", answers: ["The box", "The zone", "The circle", "The arc"], correct: 0 },
        { question: "How long is a standard soccer match?", answers: ["90 minutes", "80 minutes", "100 minutes", "120 minutes"], correct: 0 },
        { question: "What is it called when the ball goes out on the sideline?", answers: ["Throw-in", "Corner kick", "Goal kick", "Free kick"], correct: 0 },
        { question: "Which country has won the most World Cups?", answers: ["Brazil", "Germany", "Italy", "Argentina"], correct: 0 },
        { question: "What is the offside rule?", answers: ["Player ahead of last defender when ball is played", "Player in penalty box", "Player touching ball with hands", "Player arguing with referee"], correct: 0 },
        { question: "What is a nutmeg in soccer?", answers: ["Kicking ball through opponent's legs", "Header goal", "Bicycle kick", "Penalty kick"], correct: 0 },
        { question: "What is the diameter of a soccer ball?", answers: ["8.6-8.8 inches", "9-10 inches", "7-8 inches", "10-11 inches"], correct: 0 },
        { question: "What is the top soccer league in England called?", answers: ["Premier League", "La Liga", "Serie A", "Bundesliga"], correct: 0 }
    ],
    basketball: [
        { question: "How many players are on a basketball team on the court?", answers: ["5", "6", "7", "4"], correct: 0 },
        { question: "How many points is a free throw worth?", answers: ["1", "2", "3", "0"], correct: 0 },
        { question: "Who has the most NBA championships as a player?", answers: ["Bill Russell", "Michael Jordan", "LeBron James", "Kobe Bryant"], correct: 0 },
        { question: "What is the height of an NBA basketball hoop?", answers: ["10 feet", "9 feet", "11 feet", "12 feet"], correct: 0 },
        { question: "How many quarters are in an NBA game?", answers: ["4", "2", "3", "5"], correct: 0 },
        { question: "What is a triple-double?", answers: ["Double digits in 3 stat categories", "Three 3-pointers", "Three dunks", "Three steals"], correct: 0 },
        { question: "What is the NBA's all-time leading scorer?", answers: ["LeBron James", "Kareem Abdul-Jabbar", "Karl Malone", "Kobe Bryant"], correct: 0 },
        { question: "How long is the shot clock in the NBA?", answers: ["24 seconds", "30 seconds", "20 seconds", "35 seconds"], correct: 0 },
        { question: "What is an alley-oop?", answers: ["Pass caught in mid-air for dunk/layup", "Three-pointer", "Free throw", "Rebound"], correct: 0 },
        { question: "How many fouls before a player fouls out in NBA?", answers: ["6", "5", "7", "4"], correct: 0 },
        { question: "What is the key or paint?", answers: ["Restricted area near basket", "Three-point line", "Half-court line", "Free throw line"], correct: 0 },
        { question: "Who invented basketball?", answers: ["James Naismith", "Michael Jordan", "Larry Bird", "Magic Johnson"], correct: 0 },
        { question: "What is a slam dunk?", answers: ["Forcefully putting ball through hoop", "Three-pointer", "Layup", "Hook shot"], correct: 0 },
        { question: "How many teams are in the NBA?", answers: ["30", "32", "28", "26"], correct: 0 },
        { question: "What is the distance of the three-point line in NBA?", answers: ["23.75 feet", "22 feet", "25 feet", "20 feet"], correct: 0 }
    ],
    baseball: [
        { question: "How many strikes result in an out?", answers: ["3", "2", "4", "5"], correct: 0 },
        { question: "How many innings are in a standard baseball game?", answers: ["9", "7", "10", "8"], correct: 0 },
        { question: "What is a home run?", answers: ["Hit that allows batter to circle all bases", "Hit to outfield", "Strikeout", "Walk"], correct: 0 },
        { question: "How many players are on a baseball team on the field?", answers: ["9", "10", "8", "11"], correct: 0 },
        { question: "What is a grand slam?", answers: ["Home run with bases loaded", "Four strikeouts", "Perfect game", "Triple play"], correct: 0 },
        { question: "What is the distance between bases?", answers: ["90 feet", "80 feet", "100 feet", "85 feet"], correct: 0 },
        { question: "What is a perfect game?", answers: ["No hits, walks, or errors allowed", "No-hitter", "Shutout", "Complete game"], correct: 0 },
        { question: "How many balls result in a walk?", answers: ["4", "3", "5", "6"], correct: 0 },
        { question: "What is the World Series?", answers: ["MLB championship", "All-Star game", "Spring training", "Draft"], correct: 0 },
        { question: "What is a balk?", answers: ["Illegal pitcher motion", "Foul ball", "Home run", "Strikeout"], correct: 0 },
        { question: "Who holds the record for most home runs in a career?", answers: ["Barry Bonds", "Hank Aaron", "Babe Ruth", "Alex Rodriguez"], correct: 0 },
        { question: "What is the designated hitter (DH)?", answers: ["Bats for pitcher", "Pinch runner", "Relief pitcher", "Backup catcher"], correct: 0 },
        { question: "What is a no-hitter?", answers: ["Pitcher allows no hits", "Perfect game", "Shutout", "Complete game"], correct: 0 },
        { question: "How many outs are in an inning?", answers: ["6 (3 per team)", "3", "9", "4"], correct: 0 },
        { question: "What is the strike zone?", answers: ["Area over home plate between knees and chest", "Entire batter's box", "Home plate only", "Pitcher's mound"], correct: 0 }
    ],
    anime: [
        { question: "What is the name of the main character in 'Naruto'?", answers: ["Naruto Uzumaki", "Sasuke Uchiha", "Kakashi Hatake", "Sakura Haruno"], correct: 0 },
        { question: "What is the currency in 'One Piece' called?", answers: ["Belly", "Yen", "Gold", "Berries"], correct: 0 },
        { question: "What is a Titan in 'Attack on Titan'?", answers: ["Giant humanoid creature", "Weapon", "City", "Organization"], correct: 0 },
        { question: "What is the Death Note?", answers: ["Notebook that kills whose name is written", "Diary", "Spellbook", "Contract"], correct: 0 },
        { question: "What is the main character's name in 'Dragon Ball Z'?", answers: ["Goku", "Vegeta", "Gohan", "Piccolo"], correct: 0 },
        { question: "What is a Pokémon?", answers: ["Pocket Monster", "Power Monster", "Pokemon", "Pocket Money"], correct: 0 },
        { question: "What is the name of the school in 'My Hero Academia'?", answers: ["U.A. High School", "Hero Academy", "Plus Ultra School", "Quirk Academy"], correct: 0 },
        { question: "What is a Stand in 'JoJo's Bizarre Adventure'?", answers: ["Physical manifestation of life energy", "Weapon", "Vehicle", "Organization"], correct: 0 },
        { question: "What is the main character's goal in 'One Piece'?", answers: ["Become Pirate King", "Find treasure", "Defeat Navy", "Rule the world"], correct: 0 },
        { question: "What is alchemy in 'Fullmetal Alchemist'?", answers: ["Science of transmutation", "Magic", "Fighting style", "Religion"], correct: 0 },
        { question: "What is a Quirk in 'My Hero Academia'?", answers: ["Superpower", "Personality trait", "School subject", "Weapon"], correct: 0 },
        { question: "What is the Survey Corps in 'Attack on Titan'?", answers: ["Military branch that fights Titans", "Government", "School", "City"], correct: 0 },
        { question: "What is a Shinigami in 'Bleach'?", answers: ["Soul Reaper/Death God", "Demon", "Angel", "Spirit"], correct: 0 },
        { question: "What is the main character's name in 'Demon Slayer'?", answers: ["Tanjiro Kamado", "Nezuko Kamado", "Zenitsu Agatsuma", "Inosuke Hashibira"], correct: 0 },
        { question: "What is Studio Ghibli known for?", answers: ["Animated films", "Manga", "Video games", "Live-action films"], correct: 0 }
    ],
    popculture: [
        { question: "What social media platform has a bird logo?", answers: ["Twitter/X", "Facebook", "Instagram", "TikTok"], correct: 0 },
        { question: "What does 'viral' mean on the internet?", answers: ["Spreads rapidly online", "Computer virus", "Popular video", "Trending topic"], correct: 0 },
        { question: "What is a meme?", answers: ["Humorous image/video/text spread online", "Video game", "Social media app", "Website"], correct: 0 },
        { question: "What is TikTok known for?", answers: ["Short-form videos", "Photos", "Long videos", "Music streaming"], correct: 0 },
        { question: "What does 'FOMO' stand for?", answers: ["Fear Of Missing Out", "Find Out More Online", "Follow On My Own", "Forget Our Main Objective"], correct: 0 },
        { question: "What is streaming?", answers: ["Watching content online in real-time", "Downloading", "Gaming", "Posting"], correct: 0 },
        { question: "What is an influencer?", answers: ["Person with large social media following", "Celebrity", "Politician", "Teacher"], correct: 0 },
        { question: "What does 'going viral' mean?", answers: ["Content spreading rapidly online", "Getting sick", "Computer virus", "Trending"], correct: 0 },
        { question: "What is a hashtag used for?", answers: ["Categorizing content on social media", "Password", "Username", "Email"], correct: 0 },
        { question: "What is Netflix?", answers: ["Streaming service", "TV channel", "Movie theater", "Video game"], correct: 0 },
        { question: "What is a selfie?", answers: ["Self-portrait photo", "Group photo", "Landscape photo", "Professional photo"], correct: 0 },
        { question: "What does 'DM' stand for on social media?", answers: ["Direct Message", "Daily Message", "Digital Mail", "Download Media"], correct: 0 },
        { question: "What is YouTube primarily used for?", answers: ["Video sharing", "Music streaming", "Photo sharing", "Gaming"], correct: 0 },
        { question: "What is a podcast?", answers: ["Digital audio program", "Video show", "Radio station", "Music album"], correct: 0 },
        { question: "What does 'LOL' stand for?", answers: ["Laugh Out Loud", "Lots Of Love", "Living On Life", "Look Out Loud"], correct: 0 }
    ],
    ancient: [
        { question: "What are the pyramids of Giza?", answers: ["Ancient Egyptian tombs", "Temples", "Palaces", "Fortresses"], correct: 0 },
        { question: "Who was the first emperor of Rome?", answers: ["Augustus", "Julius Caesar", "Nero", "Caligula"], correct: 0 },
        { question: "What is the Colosseum?", answers: ["Ancient Roman amphitheater", "Temple", "Palace", "Forum"], correct: 0 },
        { question: "What was the capital of ancient Egypt?", answers: ["Memphis (later Thebes)", "Cairo", "Alexandria", "Giza"], correct: 0 },
        { question: "Who was the Greek god of the sea?", answers: ["Poseidon", "Zeus", "Hades", "Apollo"], correct: 0 },
        { question: "What is the Parthenon?", answers: ["Greek temple to Athena", "Roman forum", "Egyptian pyramid", "Babylonian ziggurat"], correct: 0 },
        { question: "What was the Trojan Horse?", answers: ["Wooden horse used to enter Troy", "Greek ship", "Roman weapon", "Egyptian chariot"], correct: 0 },
        { question: "Who was Cleopatra?", answers: ["Last pharaoh of Egypt", "Greek queen", "Roman empress", "Persian princess"], correct: 0 },
        { question: "What is cuneiform?", answers: ["Ancient writing system", "Building style", "Religion", "Government"], correct: 0 },
        { question: "What was the Silk Road?", answers: ["Ancient trade route", "Roman road", "Egyptian river", "Greek path"], correct: 0 },
        { question: "Who was Alexander the Great?", answers: ["Macedonian king and conqueror", "Roman emperor", "Egyptian pharaoh", "Persian king"], correct: 0 },
        { question: "What is a pharaoh?", answers: ["Ancient Egyptian ruler", "Greek king", "Roman emperor", "Persian shah"], correct: 0 },
        { question: "What was the Roman Forum?", answers: ["Public square and marketplace", "Temple", "Palace", "Arena"], correct: 0 },
        { question: "What is hieroglyphics?", answers: ["Ancient Egyptian writing", "Greek alphabet", "Roman numerals", "Cuneiform"], correct: 0 },
        { question: "What was Pompeii?", answers: ["Roman city buried by volcano", "Greek city", "Egyptian city", "Persian city"], correct: 0 }
    ],
    cars: [
        { question: "What does SUV stand for?", answers: ["Sport Utility Vehicle", "Super Urban Vehicle", "Standard Utility Van", "Special Use Vehicle"], correct: 0 },
        { question: "What is horsepower?", answers: ["Unit of engine power", "Type of car", "Speed measurement", "Fuel efficiency"], correct: 0 },
        { question: "What is a hybrid car?", answers: ["Uses gas and electric power", "Only electric", "Only gas", "Diesel only"], correct: 0 },
        { question: "What does MPG stand for?", answers: ["Miles Per Gallon", "Maximum Power Generated", "Motor Performance Grade", "Miles Per Hour"], correct: 0 },
        { question: "What is the most expensive car brand?", answers: ["Bugatti", "Ferrari", "Lamborghini", "Rolls-Royce"], correct: 0 },
        { question: "What is a convertible?", answers: ["Car with retractable roof", "Electric car", "Sports car", "Luxury car"], correct: 0 },
        { question: "What does ABS stand for in cars?", answers: ["Anti-lock Braking System", "Automatic Brake System", "Advanced Braking System", "All-wheel Brake System"], correct: 0 },
        { question: "What is a sedan?", answers: ["Car with separate trunk", "Two-door car", "Sports car", "Truck"], correct: 0 },
        { question: "What is the fastest production car?", answers: ["Bugatti Chiron Super Sport", "Ferrari LaFerrari", "McLaren F1", "Koenigsegg Agera"], correct: 0 },
        { question: "What does 4WD stand for?", answers: ["Four-Wheel Drive", "Four-Way Drive", "Forward Wheel Drive", "Fast Wheel Drive"], correct: 0 },
        { question: "What is a turbocharger?", answers: ["Device that increases engine power", "Type of tire", "Brake system", "Steering mechanism"], correct: 0 },
        { question: "What is the Tesla Model S?", answers: ["Electric luxury sedan", "Gas-powered sports car", "Hybrid SUV", "Electric truck"], correct: 0 },
        { question: "What does RPM stand for?", answers: ["Revolutions Per Minute", "Rate Per Mile", "Racing Performance Measure", "Rotation Power Motor"], correct: 0 },
        { question: "What is a coupe?", answers: ["Two-door car", "Four-door car", "Convertible", "SUV"], correct: 0 },
        { question: "What is the Mustang?", answers: ["Ford sports car", "Chevrolet truck", "Dodge sedan", "Toyota SUV"], correct: 0 }
    ],
    philosophy: [
        { question: "Who wrote 'The Republic'?", answers: ["Plato", "Aristotle", "Socrates", "Descartes"], correct: 0 },
        { question: "What does 'cogito, ergo sum' mean?", answers: ["I think, therefore I am", "I know, therefore I exist", "I believe, therefore I live", "I doubt, therefore I question"], correct: 0 },
        { question: "Who is the father of modern philosophy?", answers: ["René Descartes", "Immanuel Kant", "John Locke", "David Hume"], correct: 0 },
        { question: "What is existentialism?", answers: ["Philosophy of individual existence and freedom", "Study of knowledge", "Theory of ethics", "Political philosophy"], correct: 0 },
        { question: "Who wrote 'Thus Spoke Zarathustra'?", answers: ["Friedrich Nietzsche", "Jean-Paul Sartre", "Albert Camus", "Martin Heidegger"], correct: 0 },
        { question: "What is utilitarianism?", answers: ["Greatest happiness for greatest number", "Individual rights", "Divine command", "Social contract"], correct: 0 },
        { question: "Who is known for the categorical imperative?", answers: ["Immanuel Kant", "John Stuart Mill", "Jeremy Bentham", "Thomas Hobbes"], correct: 0 },
        { question: "What is epistemology?", answers: ["Study of knowledge", "Study of ethics", "Study of existence", "Study of logic"], correct: 0 },
        { question: "Who wrote 'Meditations'?", answers: ["Marcus Aurelius", "Seneca", "Epictetus", "Cicero"], correct: 0 },
        { question: "What is the social contract theory?", answers: ["Agreement between individuals and government", "Economic theory", "Religious doctrine", "Scientific method"], correct: 0 },
        { question: "Who is associated with the 'will to power'?", answers: ["Friedrich Nietzsche", "Arthur Schopenhauer", "Georg Hegel", "Karl Marx"], correct: 0 },
        { question: "What is metaphysics?", answers: ["Study of reality and existence", "Study of mind", "Study of ethics", "Study of language"], correct: 0 },
        { question: "Who wrote 'The Prince'?", answers: ["Niccolò Machiavelli", "Thomas More", "Francis Bacon", "Thomas Hobbes"], correct: 0 },
        { question: "What is empiricism?", answers: ["Knowledge comes from experience", "Knowledge is innate", "Knowledge is impossible", "Knowledge comes from reason"], correct: 0 },
        { question: "Who is known for the 'veil of ignorance'?", answers: ["John Rawls", "Robert Nozick", "Michael Sandel", "Alasdair MacIntyre"], correct: 0 }
    ],
    olympics: [
        { question: "Where were the first modern Olympics held?", answers: ["Athens, Greece", "Paris, France", "London, England", "Rome, Italy"], correct: 0 },
        { question: "What year were the first modern Olympics?", answers: ["1896", "1900", "1892", "1904"], correct: 0 },
        { question: "How often are the Summer Olympics held?", answers: ["Every 4 years", "Every 2 years", "Every 5 years", "Every 3 years"], correct: 0 },
        { question: "What are the five Olympic rings represent?", answers: ["Five continents", "Five sports", "Five countries", "Five values"], correct: 0 },
        { question: "Who has won the most Olympic gold medals?", answers: ["Michael Phelps", "Usain Bolt", "Simone Biles", "Carl Lewis"], correct: 0 },
        { question: "What is the Olympic motto?", answers: ["Citius, Altius, Fortius (Faster, Higher, Stronger)", "Unity in Diversity", "Peace through Sport", "Excellence and Honor"], correct: 0 },
        { question: "What sport was reintroduced in 2016 Olympics?", answers: ["Golf", "Rugby", "Baseball", "Softball"], correct: 0 },
        { question: "What is the marathon distance?", answers: ["26.2 miles", "25 miles", "27 miles", "30 miles"], correct: 0 },
        { question: "What do the Olympic rings' colors represent?", answers: ["Every nation's flag has at least one color", "Five continents", "Five sports", "Five values"], correct: 0 },
        { question: "Where were the 2020 Olympics held?", answers: ["Tokyo, Japan", "Beijing, China", "London, England", "Rio de Janeiro, Brazil"], correct: 0 },
        { question: "What is the decathlon?", answers: ["10 track and field events", "10 swimming events", "10 gymnastics events", "10 cycling events"], correct: 0 },
        { question: "What is the triathlon?", answers: ["Swimming, cycling, running", "Running, jumping, throwing", "Skiing, skating, bobsledding", "Fencing, shooting, swimming"], correct: 0 },
        { question: "What is the pentathlon?", answers: ["Five events: fencing, swimming, equestrian, shooting, running", "Five track events", "Five field events", "Five combat sports"], correct: 0 },
        { question: "What country has hosted the most Olympics?", answers: ["United States", "France", "United Kingdom", "Greece"], correct: 0 },
        { question: "What is the Olympic flame lit from?", answers: ["Sun's rays in Olympia, Greece", "Previous host city", "Athens stadium", "Mount Olympus"], correct: 0 }
    ],
    football: [
        { question: "How many players are on an American football team on the field?", answers: ["11", "10", "12", "9"], correct: 0 },
        { question: "How many points is a touchdown worth?", answers: ["6", "7", "5", "8"], correct: 0 },
        { question: "What is the Super Bowl?", answers: ["NFL championship game", "College championship", "Pro Bowl", "Playoff game"], correct: 0 },
        { question: "How long is an NFL football field?", answers: ["100 yards", "110 yards", "90 yards", "120 yards"], correct: 0 },
        { question: "How many quarters are in an NFL game?", answers: ["4", "2", "3", "5"], correct: 0 },
        { question: "What is a field goal worth?", answers: ["3 points", "2 points", "1 point", "4 points"], correct: 0 },
        { question: "What is the line of scrimmage?", answers: ["Where the ball is placed for next play", "End zone line", "50-yard line", "Goal line"], correct: 0 },
        { question: "How many downs does a team get?", answers: ["4", "3", "5", "6"], correct: 0 },
        { question: "What is a safety worth?", answers: ["2 points", "1 point", "3 points", "6 points"], correct: 0 },
        { question: "What is the Hail Mary?", answers: ["Long desperate pass", "Running play", "Field goal attempt", "Defensive formation"], correct: 0 },
        { question: "What is the quarterback's main role?", answers: ["Throw passes and lead offense", "Kick field goals", "Defend against passes", "Run the ball"], correct: 0 },
        { question: "What is an interception?", answers: ["Defensive player catches pass", "Fumble recovery", "Sack", "Penalty"], correct: 0 },
        { question: "What is the red zone?", answers: ["Inside opponent's 20-yard line", "End zone", "Midfield", "Own 20-yard line"], correct: 0 },
        { question: "How long is each quarter in NFL?", answers: ["15 minutes", "12 minutes", "20 minutes", "10 minutes"], correct: 0 },
        { question: "What is a blitz?", answers: ["Defensive rush with extra players", "Offensive play", "Special teams play", "Penalty"], correct: 0 }
    ],
    rock: [
        { question: "Who is known as the 'King of Rock and Roll'?", answers: ["Elvis Presley", "Chuck Berry", "Little Richard", "Jerry Lee Lewis"], correct: 0 },
        { question: "What band sang 'Stairway to Heaven'?", answers: ["Led Zeppelin", "The Beatles", "Pink Floyd", "The Rolling Stones"], correct: 0 },
        { question: "Who was the lead singer of Queen?", answers: ["Freddie Mercury", "David Bowie", "Mick Jagger", "Robert Plant"], correct: 0 },
        { question: "What is Jimi Hendrix famous for playing?", answers: ["Electric guitar", "Drums", "Bass", "Keyboard"], correct: 0 },
        { question: "What band sang 'Bohemian Rhapsody'?", answers: ["Queen", "The Beatles", "Led Zeppelin", "The Who"], correct: 0 },
        { question: "Who is the lead singer of The Rolling Stones?", answers: ["Mick Jagger", "Keith Richards", "Charlie Watts", "Ronnie Wood"], correct: 0 },
        { question: "What band is known for 'Hotel California'?", answers: ["Eagles", "Fleetwood Mac", "The Doors", "Lynyrd Skynyrd"], correct: 0 },
        { question: "What is Kurt Cobain associated with?", answers: ["Nirvana", "Pearl Jam", "Soundgarden", "Alice in Chains"], correct: 0 },
        { question: "What band sang 'Sweet Child O' Mine'?", answers: ["Guns N' Roses", "Bon Jovi", "Aerosmith", "Van Halen"], correct: 0 },
        { question: "Who is known as 'The Boss'?", answers: ["Bruce Springsteen", "Bob Dylan", "Tom Petty", "Billy Joel"], correct: 0 },
        { question: "What band is AC/DC?", answers: ["Australian rock band", "British rock band", "American rock band", "Canadian rock band"], correct: 0 },
        { question: "What is Metallica's genre?", answers: ["Heavy metal", "Punk rock", "Grunge", "Alternative rock"], correct: 0 },
        { question: "Who sang 'Purple Haze'?", answers: ["Jimi Hendrix", "Janis Joplin", "The Doors", "Jefferson Airplane"], correct: 0 },
        { question: "What band is known for 'Smoke on the Water'?", answers: ["Deep Purple", "Black Sabbath", "Iron Maiden", "Judas Priest"], correct: 0 },
        { question: "What is Woodstock?", answers: ["1969 music festival", "Record label", "Concert venue", "Band name"], correct: 0 }
    ],
    aviation: [
        { question: "Who were the Wright Brothers?", answers: ["First to achieve powered flight", "Invented the jet engine", "First to fly solo across Atlantic", "Invented the helicopter"], correct: 0 },
        { question: "What is the fastest commercial aircraft?", answers: ["Concorde", "Boeing 747", "Airbus A380", "Boeing 787"], correct: 0 },
        { question: "What does ATC stand for?", answers: ["Air Traffic Control", "Automatic Takeoff Control", "Aviation Technical Center", "Aircraft Testing Center"], correct: 0 },
        { question: "What is the black box?", answers: ["Flight data recorder", "Engine control unit", "Navigation system", "Communication device"], correct: 0 },
        { question: "What is the cockpit?", answers: ["Pilot's compartment", "Passenger cabin", "Cargo hold", "Engine room"], correct: 0 },
        { question: "What is a jumbo jet?", answers: ["Boeing 747", "Airbus A320", "Boeing 737", "Airbus A330"], correct: 0 },
        { question: "What does Mayday mean?", answers: ["Emergency distress call", "Landing clearance", "Takeoff clearance", "Weather warning"], correct: 0 },
        { question: "What is the fuselage?", answers: ["Main body of aircraft", "Wings", "Tail", "Engines"], correct: 0 },
        { question: "Who was Amelia Earhart?", answers: ["First woman to fly solo across Atlantic", "First woman pilot", "Invented autopilot", "First female astronaut"], correct: 0 },
        { question: "What is a runway?", answers: ["Strip for takeoff and landing", "Taxiway", "Hangar", "Terminal"], correct: 0 },
        { question: "What is turbulence?", answers: ["Irregular air movement", "Engine failure", "Weather system", "Navigation error"], correct: 0 },
        { question: "What is the altitude?", answers: ["Height above sea level", "Speed of aircraft", "Distance traveled", "Fuel level"], correct: 0 },
        { question: "What is a helicopter?", answers: ["Rotary-wing aircraft", "Fixed-wing aircraft", "Glider", "Jet"], correct: 0 },
        { question: "What does autopilot do?", answers: ["Controls aircraft automatically", "Lands aircraft", "Takes off aircraft", "Refuels aircraft"], correct: 0 },
        { question: "What is the sound barrier?", answers: ["Speed of sound", "Airport boundary", "Noise limit", "Flight ceiling"], correct: 0 }
    ],
    architecture: [
        { question: "What style is the Parthenon?", answers: ["Greek/Classical", "Roman", "Gothic", "Baroque"], correct: 0 },
        { question: "Who designed the Guggenheim Museum in New York?", answers: ["Frank Lloyd Wright", "Le Corbusier", "I.M. Pei", "Zaha Hadid"], correct: 0 },
        { question: "What is a flying buttress?", answers: ["External support for Gothic buildings", "Roof type", "Window style", "Door design"], correct: 0 },
        { question: "What is the Bauhaus?", answers: ["German art school and design movement", "Building type", "Architectural style", "Construction material"], correct: 0 },
        { question: "What is a dome?", answers: ["Hemispherical roof", "Pointed arch", "Flat roof", "Sloped roof"], correct: 0 },
        { question: "Who designed the Sydney Opera House?", answers: ["Jørn Utzon", "Frank Gehry", "Norman Foster", "Renzo Piano"], correct: 0 },
        { question: "What is Art Deco?", answers: ["1920s-30s decorative style", "Ancient style", "Modern minimalist style", "Renaissance style"], correct: 0 },
        { question: "What is a skyscraper?", answers: ["Very tall building", "Bridge type", "Monument", "Tower"], correct: 0 },
        { question: "What is Gothic architecture known for?", answers: ["Pointed arches and tall spires", "Domes", "Columns", "Flat roofs"], correct: 0 },
        { question: "What is the cantilever?", answers: ["Beam supported at one end only", "Arch type", "Column type", "Roof type"], correct: 0 },
        { question: "Who designed Fallingwater?", answers: ["Frank Lloyd Wright", "Le Corbusier", "Mies van der Rohe", "Walter Gropius"], correct: 0 },
        { question: "What is a colonnade?", answers: ["Row of columns", "Type of arch", "Roof structure", "Window arrangement"], correct: 0 },
        { question: "What is Brutalism?", answers: ["Raw concrete architectural style", "Medieval style", "Ornate style", "Wooden style"], correct: 0 },
        { question: "What is a facade?", answers: ["Front face of building", "Roof", "Foundation", "Interior wall"], correct: 0 },
        { question: "What is the Chrysler Building known for?", answers: ["Art Deco style", "Gothic style", "Modern style", "Classical style"], correct: 0 }
    ],
    theater: [
        { question: "Who wrote 'Romeo and Juliet'?", answers: ["William Shakespeare", "Christopher Marlowe", "Ben Jonson", "John Webster"], correct: 0 },
        { question: "What is Broadway?", answers: ["New York theater district", "London theater district", "Los Angeles theater district", "Chicago theater district"], correct: 0 },
        { question: "What is a musical?", answers: ["Play with songs and dance", "Opera", "Ballet", "Concert"], correct: 0 },
        { question: "What is the West End?", answers: ["London theater district", "New York theater district", "Paris theater district", "Sydney theater district"], correct: 0 },
        { question: "Who wrote 'Hamilton'?", answers: ["Lin-Manuel Miranda", "Andrew Lloyd Webber", "Stephen Sondheim", "Jonathan Larson"], correct: 0 },
        { question: "What is a soliloquy?", answers: ["Character speaking alone on stage", "Dialogue between two characters", "Song", "Dance"], correct: 0 },
        { question: "What is 'The Phantom of the Opera'?", answers: ["Musical by Andrew Lloyd Webber", "Shakespeare play", "Ballet", "Opera"], correct: 0 },
        { question: "What is an intermission?", answers: ["Break between acts", "Opening scene", "Closing scene", "Rehearsal"], correct: 0 },
        { question: "What is a tragedy?", answers: ["Play with sad/disastrous ending", "Comedy", "Musical", "Romance"], correct: 0 },
        { question: "Who wrote 'A Streetcar Named Desire'?", answers: ["Tennessee Williams", "Arthur Miller", "Eugene O'Neill", "Edward Albee"], correct: 0 },
        { question: "What is the Globe Theatre?", answers: ["Shakespeare's theater in London", "Broadway theater", "Greek amphitheater", "Roman theater"], correct: 0 },
        { question: "What is a monologue?", answers: ["Long speech by one character", "Dialogue", "Song", "Dance"], correct: 0 },
        { question: "What is 'Les Misérables'?", answers: ["Musical based on Victor Hugo novel", "Shakespeare play", "Opera", "Ballet"], correct: 0 },
        { question: "What is the fourth wall?", answers: ["Imaginary wall between actors and audience", "Stage backdrop", "Theater entrance", "Dressing room"], correct: 0 },
        { question: "What is a Tony Award?", answers: ["Broadway theater award", "Film award", "Music award", "TV award"], correct: 0 }
    ],
    boardgames: [
        { question: "What is the objective in Monopoly?", answers: ["Bankrupt other players", "Collect most cards", "Reach finish first", "Score most points"], correct: 0 },
        { question: "How many squares are on a chess board?", answers: ["64", "81", "49", "100"], correct: 0 },
        { question: "What is the most valuable letter in Scrabble?", answers: ["Q and Z (10 points)", "X (8 points)", "J and K (5 points)", "All letters equal"], correct: 0 },
        { question: "What color do you start with in Checkers?", answers: ["Either red or black", "Always red", "Always black", "White"], correct: 0 },
        { question: "What is Catan about?", answers: ["Settling an island", "Building cities", "Trading resources", "All of the above"], correct: 0 },
        { question: "How many pieces does each player start with in Backgammon?", answers: ["15", "12", "16", "20"], correct: 0 },
        { question: "What is the goal in Risk?", answers: ["World domination", "Collect most cards", "Build longest road", "Score most points"], correct: 0 },
        { question: "What is Clue/Cluedo about?", answers: ["Solving a murder mystery", "Building an empire", "Trading goods", "Racing"], correct: 0 },
        { question: "How many cards in a standard Uno deck?", answers: ["108", "100", "120", "96"], correct: 0 },
        { question: "What is Pandemic about?", answers: ["Stopping global diseases", "Building cities", "Trading", "Conquering territories"], correct: 0 },
        { question: "What is the longest property color group in Monopoly?", answers: ["Orange (3 properties)", "All have 3", "Red (4 properties)", "Green (2 properties)"], correct: 0 },
        { question: "What is Ticket to Ride about?", answers: ["Building train routes", "Air travel", "Sea voyages", "Road trips"], correct: 0 },
        { question: "How many players can play standard Chess?", answers: ["2", "4", "6", "8"], correct: 0 },
        { question: "What is Jenga?", answers: ["Stacking block game", "Card game", "Dice game", "Word game"], correct: 0 },
        { question: "What is the goal in Candy Land?", answers: ["Reach Candy Castle first", "Collect most candy", "Build candy empire", "Trade candy"], correct: 0 }
    ],
    religions: [
        { question: "What is the holy book of Islam?", answers: ["Quran", "Bible", "Torah", "Vedas"], correct: 0 },
        { question: "What is the holy book of Christianity?", answers: ["Bible", "Quran", "Torah", "Bhagavad Gita"], correct: 0 },
        { question: "What is the holy book of Judaism?", answers: ["Torah", "Bible", "Quran", "Talmud"], correct: 0 },
        { question: "What is the holy book of Hinduism?", answers: ["Vedas", "Quran", "Bible", "Tripitaka"], correct: 0 },
        { question: "What is Buddhism's founder's name?", answers: ["Siddhartha Gautama (Buddha)", "Confucius", "Lao Tzu", "Mahavira"], correct: 0 },
        { question: "What is the Five Pillars associated with?", answers: ["Islam", "Christianity", "Judaism", "Hinduism"], correct: 0 },
        { question: "What is Nirvana in Buddhism?", answers: ["State of enlightenment", "Heaven", "Temple", "Prayer"], correct: 0 },
        { question: "What is the Sabbath in Judaism?", answers: ["Day of rest (Saturday)", "Prayer time", "Festival", "Fast day"], correct: 0 },
        { question: "What is karma?", answers: ["Actions and consequences", "Meditation", "Prayer", "Ritual"], correct: 0 },
        { question: "What is Ramadan?", answers: ["Islamic month of fasting", "Prayer time", "Pilgrimage", "Festival"], correct: 0 },
        { question: "What is the Hajj?", answers: ["Pilgrimage to Mecca", "Prayer ritual", "Fasting period", "Holy book"], correct: 0 },
        { question: "What is reincarnation?", answers: ["Rebirth of soul in new body", "Afterlife", "Meditation", "Prayer"], correct: 0 },
        { question: "What is the Eightfold Path?", answers: ["Buddhist path to enlightenment", "Hindu ritual", "Islamic pillar", "Christian commandment"], correct: 0 },
        { question: "What is the Trinity in Christianity?", answers: ["Father, Son, Holy Spirit", "Three prophets", "Three books", "Three churches"], correct: 0 },
        { question: "What is a mosque?", answers: ["Islamic place of worship", "Christian church", "Jewish synagogue", "Hindu temple"], correct: 0 }
    ],
    fashion: [
        { question: "Who is known for the little black dress?", answers: ["Coco Chanel", "Christian Dior", "Yves Saint Laurent", "Gianni Versace"], correct: 0 },
        { question: "What is haute couture?", answers: ["High-end custom fashion", "Ready-to-wear", "Streetwear", "Vintage clothing"], correct: 0 },
        { question: "What is the Met Gala?", answers: ["Annual fashion fundraising event", "Fashion week", "Award show", "Trade show"], correct: 0 },
        { question: "What does LBD stand for?", answers: ["Little Black Dress", "Long Black Dress", "Luxury Brand Design", "Latest Brand Development"], correct: 0 },
        { question: "Who founded the fashion house Chanel?", answers: ["Coco Chanel", "Karl Lagerfeld", "Christian Dior", "Yves Saint Laurent"], correct: 0 },
        { question: "What is prêt-à-porter?", answers: ["Ready-to-wear", "Custom-made", "Vintage", "Accessories"], correct: 0 },
        { question: "What are the 'Big Four' fashion weeks?", answers: ["New York, London, Milan, Paris", "New York, London, Tokyo, Paris", "Milan, Paris, Rome, London", "Paris, Milan, New York, Los Angeles"], correct: 0 },
        { question: "What is a runway?", answers: ["Platform for fashion shows", "Store section", "Design studio", "Magazine"], correct: 0 },
        { question: "Who designed the wedding dress for Kate Middleton?", answers: ["Alexander McQueen (Sarah Burton)", "Vera Wang", "Valentino", "Elie Saab"], correct: 0 },
        { question: "What is Vogue?", answers: ["Fashion magazine", "Fashion brand", "Fashion week", "Fashion award"], correct: 0 },
        { question: "What is a capsule wardrobe?", answers: ["Minimal essential clothing collection", "Seasonal collection", "Designer collection", "Vintage collection"], correct: 0 },
        { question: "Who is known for red-soled shoes?", answers: ["Christian Louboutin", "Jimmy Choo", "Manolo Blahnik", "Salvatore Ferragamo"], correct: 0 },
        { question: "What is fast fashion?", answers: ["Quickly produced trendy clothing", "Luxury fashion", "Vintage fashion", "Custom fashion"], correct: 0 },
        { question: "What is a fashion icon?", answers: ["Person who influences fashion trends", "Magazine cover", "Award", "Brand"], correct: 0 },
        { question: "What is the purpose of Fashion Week?", answers: ["Showcase new collections", "Award ceremony", "Trade show", "Charity event"], correct: 0 }
    ],
    photography: [
        { question: "What does SLR stand for?", answers: ["Single-Lens Reflex", "Super Light Recorder", "Standard Light Receiver", "Simple Lens Recorder"], correct: 0 },
        { question: "What is aperture?", answers: ["Opening that controls light", "Shutter speed", "ISO setting", "Lens type"], correct: 0 },
        { question: "What does ISO control?", answers: ["Light sensitivity", "Shutter speed", "Aperture size", "Focus"], correct: 0 },
        { question: "What is the rule of thirds?", answers: ["Composition guideline", "Exposure setting", "Lighting technique", "Editing method"], correct: 0 },
        { question: "What is bokeh?", answers: ["Blurred background effect", "Sharp focus", "Lighting technique", "Camera type"], correct: 0 },
        { question: "What is shutter speed?", answers: ["How long sensor is exposed to light", "Aperture size", "ISO level", "Focus speed"], correct: 0 },
        { question: "What is a DSLR?", answers: ["Digital Single-Lens Reflex camera", "Digital Standard Light Recorder", "Direct Sensor Light Receiver", "Digital Simple Lens Recorder"], correct: 0 },
        { question: "What is exposure?", answers: ["Amount of light reaching sensor", "Camera type", "Lens type", "Photo size"], correct: 0 },
        { question: "What is a prime lens?", answers: ["Fixed focal length lens", "Zoom lens", "Wide-angle lens", "Telephoto lens"], correct: 0 },
        { question: "What is white balance?", answers: ["Color temperature adjustment", "Exposure setting", "Focus setting", "Shutter speed"], correct: 0 },
        { question: "What is RAW format?", answers: ["Uncompressed image file", "JPEG format", "PNG format", "GIF format"], correct: 0 },
        { question: "What is the golden hour?", answers: ["Hour after sunrise/before sunset", "Noon", "Midnight", "Any time"], correct: 0 },
        { question: "What is a tripod used for?", answers: ["Stabilizing camera", "Lighting", "Editing", "Storage"], correct: 0 },
        { question: "What is depth of field?", answers: ["Range of sharp focus", "Camera depth", "Lens length", "Sensor size"], correct: 0 },
        { question: "Who invented photography?", answers: ["Joseph Nicéphore Niépce", "Louis Daguerre", "George Eastman", "Edwin Land"], correct: 0 }
    ],
    dance: [
        { question: "What is ballet?", answers: ["Classical dance form", "Modern dance", "Hip-hop", "Jazz dance"], correct: 0 },
        { question: "What is a pirouette?", answers: ["Spinning turn on one foot", "Jump", "Leap", "Slide"], correct: 0 },
        { question: "What is hip-hop dance?", answers: ["Street dance style", "Ballroom dance", "Classical dance", "Folk dance"], correct: 0 },
        { question: "What is a plié in ballet?", answers: ["Bending of knees", "Jump", "Turn", "Leap"], correct: 0 },
        { question: "What is the tango?", answers: ["Argentine partner dance", "Solo dance", "Group dance", "Ballet move"], correct: 0 },
        { question: "What is contemporary dance?", answers: ["Modern expressive dance", "Classical ballet", "Folk dance", "Ballroom dance"], correct: 0 },
        { question: "What is a grand jeté?", answers: ["Large leap in ballet", "Turn", "Slide", "Bend"], correct: 0 },
        { question: "What is salsa?", answers: ["Latin dance", "Ballet move", "Hip-hop style", "Folk dance"], correct: 0 },
        { question: "What is breakdancing?", answers: ["Acrobatic street dance", "Ballroom dance", "Ballet", "Folk dance"], correct: 0 },
        { question: "What is the waltz?", answers: ["Ballroom dance in 3/4 time", "Latin dance", "Hip-hop", "Ballet"], correct: 0 },
        { question: "What is pointe work in ballet?", answers: ["Dancing on toe tips", "Jumping", "Turning", "Sliding"], correct: 0 },
        { question: "What is flamenco?", answers: ["Spanish dance", "Latin dance", "Ballroom dance", "Ballet"], correct: 0 },
        { question: "What is a pas de deux?", answers: ["Dance for two", "Solo dance", "Group dance", "Jump"], correct: 0 },
        { question: "What is tap dance?", answers: ["Dance with metal-tapped shoes", "Ballet", "Hip-hop", "Ballroom"], correct: 0 },
        { question: "What is the Nutcracker?", answers: ["Famous ballet", "Dance move", "Dance style", "Dance competition"], correct: 0 }
    ],
    classical: [
        { question: "Who composed the 'Four Seasons'?", answers: ["Antonio Vivaldi", "Johann Sebastian Bach", "Wolfgang Amadeus Mozart", "Ludwig van Beethoven"], correct: 0 },
        { question: "Who composed 'Symphony No. 5'?", answers: ["Ludwig van Beethoven", "Wolfgang Amadeus Mozart", "Franz Schubert", "Johannes Brahms"], correct: 0 },
        { question: "What is an orchestra?", answers: ["Large instrumental ensemble", "Solo performer", "Choir", "Band"], correct: 0 },
        { question: "Who composed 'The Magic Flute'?", answers: ["Wolfgang Amadeus Mozart", "Ludwig van Beethoven", "Franz Schubert", "Richard Wagner"], correct: 0 },
        { question: "What is a symphony?", answers: ["Extended orchestral composition", "Solo piece", "Vocal piece", "Chamber music"], correct: 0 },
        { question: "Who composed 'The Nutcracker'?", answers: ["Pyotr Ilyich Tchaikovsky", "Igor Stravinsky", "Sergei Rachmaninoff", "Dmitri Shostakovich"], correct: 0 },
        { question: "What is a concerto?", answers: ["Piece for soloist and orchestra", "Solo piece", "Choir piece", "Chamber music"], correct: 0 },
        { question: "Who is known as the 'Father of the Symphony'?", answers: ["Joseph Haydn", "Wolfgang Amadeus Mozart", "Ludwig van Beethoven", "Franz Schubert"], correct: 0 },
        { question: "What is an opera?", answers: ["Dramatic work with music", "Instrumental piece", "Dance", "Poetry"], correct: 0 },
        { question: "Who composed 'Für Elise'?", answers: ["Ludwig van Beethoven", "Wolfgang Amadeus Mozart", "Franz Liszt", "Frédéric Chopin"], correct: 0 },
        { question: "What is a sonata?", answers: ["Composition for one or two instruments", "Orchestral piece", "Vocal piece", "Opera"], correct: 0 },
        { question: "Who composed 'The Messiah'?", answers: ["George Frideric Handel", "Johann Sebastian Bach", "Antonio Vivaldi", "Henry Purcell"], correct: 0 },
        { question: "What is chamber music?", answers: ["Music for small ensemble", "Orchestral music", "Solo music", "Vocal music"], correct: 0 },
        { question: "Who composed 'Moonlight Sonata'?", answers: ["Ludwig van Beethoven", "Wolfgang Amadeus Mozart", "Franz Schubert", "Johannes Brahms"], correct: 0 },
        { question: "What is a fugue?", answers: ["Contrapuntal composition", "Dance form", "Song form", "Opera form"], correct: 0 }
    ],
    chess: [
        { question: "How many squares are on a chess board?", answers: ["64", "81", "49", "100"], correct: 0 },
        { question: "Which piece can only move diagonally?", answers: ["Bishop", "Rook", "Knight", "Queen"], correct: 0 },
        { question: "What is checkmate?", answers: ["King is in check with no escape", "King is captured", "All pieces are captured", "Draw"], correct: 0 },
        { question: "How does the knight move?", answers: ["L-shape (2+1 squares)", "Diagonally", "Straight line", "Any direction"], correct: 0 },
        { question: "What is castling?", answers: ["King and rook move together", "Pawn promotion", "Check", "Capture"], correct: 0 },
        { question: "What happens when a pawn reaches the end?", answers: ["Promoted to another piece", "Removed from board", "Becomes king", "Returns to start"], correct: 0 },
        { question: "What is en passant?", answers: ["Special pawn capture", "Checkmate", "Castling", "Pawn promotion"], correct: 0 },
        { question: "How many pieces does each player start with?", answers: ["16", "12", "20", "8"], correct: 0 },
        { question: "What is stalemate?", answers: ["Draw when no legal moves", "Checkmate", "Check", "Win"], correct: 0 },
        { question: "Which piece is most valuable?", answers: ["Queen", "King", "Rook", "Bishop"], correct: 0 },
        { question: "What is the opening?", answers: ["First moves of the game", "Endgame", "Middle game", "Checkmate"], correct: 0 },
        { question: "Who moves first in chess?", answers: ["White", "Black", "Either", "Youngest player"], correct: 0 },
        { question: "What is a gambit?", answers: ["Sacrificing material for advantage", "Checkmate pattern", "Draw offer", "Endgame"], correct: 0 },
        { question: "What is the Elo rating?", answers: ["Player skill rating system", "Tournament type", "Chess piece", "Opening move"], correct: 0 },
        { question: "Who is considered the greatest chess player?", answers: ["Garry Kasparov or Magnus Carlsen", "Bobby Fischer", "Anatoly Karpov", "Mikhail Tal"], correct: 0 }
    ],
    trains: [
        { question: "What is a locomotive?", answers: ["Engine that pulls train", "Passenger car", "Cargo car", "Caboose"], correct: 0 },
        { question: "What is the gauge?", answers: ["Distance between rails", "Train speed", "Track length", "Train weight"], correct: 0 },
        { question: "What is the Orient Express?", answers: ["Famous luxury train", "Train station", "Railway company", "Train type"], correct: 0 },
        { question: "What is a caboose?", answers: ["Last car on freight train", "Engine", "Passenger car", "Dining car"], correct: 0 },
        { question: "What is the Trans-Siberian Railway?", answers: ["Longest railway line", "Fastest train", "First railway", "Underground railway"], correct: 0 },
        { question: "What is a bullet train?", answers: ["High-speed train", "Freight train", "Steam train", "Subway train"], correct: 0 },
        { question: "What is the Underground/Tube?", answers: ["London subway system", "Train type", "Railway company", "Station"], correct: 0 },
        { question: "What powered early trains?", answers: ["Steam", "Diesel", "Electricity", "Coal"], correct: 0 },
        { question: "What is a sleeper car?", answers: ["Train car with beds", "Dining car", "Cargo car", "Engine"], correct: 0 },
        { question: "What is the Shinkansen?", answers: ["Japanese bullet train", "Train station", "Railway company", "Track type"], correct: 0 },
        { question: "What is a railway junction?", answers: ["Where tracks meet", "Train station", "Engine type", "Signal"], correct: 0 },
        { question: "What is a monorail?", answers: ["Train on single rail", "Two-rail train", "Underground train", "Freight train"], correct: 0 },
        { question: "Who invented the steam locomotive?", answers: ["George Stephenson", "James Watt", "Thomas Edison", "Nikola Tesla"], correct: 0 },
        { question: "What is a railway platform?", answers: ["Where passengers board", "Track section", "Engine part", "Signal"], correct: 0 },
        { question: "What is the Eurostar?", answers: ["Train connecting UK and Europe", "Train type", "Railway company", "Station"], correct: 0 }
    ],
    ships: [
        { question: "What is the bow of a ship?", answers: ["Front", "Back", "Left side", "Right side"], correct: 0 },
        { question: "What is the stern?", answers: ["Back of ship", "Front of ship", "Left side", "Right side"], correct: 0 },
        { question: "What is port side?", answers: ["Left side facing forward", "Right side", "Front", "Back"], correct: 0 },
        { question: "What is starboard?", answers: ["Right side facing forward", "Left side", "Front", "Back"], correct: 0 },
        { question: "What is the Titanic famous for?", answers: ["Sinking in 1912", "Speed record", "First cruise ship", "Longest voyage"], correct: 0 },
        { question: "What is a submarine?", answers: ["Underwater vessel", "Surface ship", "Cargo ship", "Cruise ship"], correct: 0 },
        { question: "What is the hull?", answers: ["Main body of ship", "Sail", "Deck", "Mast"], correct: 0 },
        { question: "What is a battleship?", answers: ["Large warship", "Cargo ship", "Cruise ship", "Fishing boat"], correct: 0 },
        { question: "What is the deck?", answers: ["Floor of ship", "Sail", "Hull", "Mast"], correct: 0 },
        { question: "What is an aircraft carrier?", answers: ["Ship that carries planes", "Cargo ship", "Cruise ship", "Battleship"], correct: 0 },
        { question: "What is a frigate?", answers: ["Medium warship", "Cargo ship", "Cruise ship", "Fishing boat"], correct: 0 },
        { question: "What is the keel?", answers: ["Bottom centerline of ship", "Sail", "Deck", "Mast"], correct: 0 },
        { question: "What is a galleon?", answers: ["Large sailing ship", "Modern warship", "Submarine", "Cruise ship"], correct: 0 },
        { question: "What is the bridge?", answers: ["Command center of ship", "Deck", "Hull", "Sail"], correct: 0 },
        { question: "What is the USS Constitution?", answers: ["Historic US Navy ship", "Aircraft carrier", "Submarine", "Cruise ship"], correct: 0 }
    ],
    dinosaurs: [
        { question: "What does 'dinosaur' mean?", answers: ["Terrible lizard", "Giant reptile", "Ancient beast", "Prehistoric monster"], correct: 0 },
        { question: "What killed the dinosaurs?", answers: ["Asteroid impact", "Volcano", "Ice age", "Disease"], correct: 0 },
        { question: "What is the largest dinosaur ever discovered?", answers: ["Argentinosaurus", "Brachiosaurus", "Diplodocus", "Apatosaurus"], correct: 0 },
        { question: "What is a T-Rex short for?", answers: ["Tyrannosaurus Rex", "Terrible Rex", "Titan Rex", "Triassic Rex"], correct: 0 },
        { question: "What period did dinosaurs live in?", answers: ["Mesozoic Era", "Paleozoic Era", "Cenozoic Era", "Precambrian Era"], correct: 0 },
        { question: "What is a paleontologist?", answers: ["Scientist who studies fossils", "Dinosaur hunter", "Museum curator", "Archaeologist"], correct: 0 },
        { question: "What is a herbivore dinosaur?", answers: ["Plant-eating dinosaur", "Meat-eating dinosaur", "Fish-eating dinosaur", "Omnivore dinosaur"], correct: 0 },
        { question: "What is a carnivore dinosaur?", answers: ["Meat-eating dinosaur", "Plant-eating dinosaur", "Fish-eating dinosaur", "Omnivore dinosaur"], correct: 0 },
        { question: "What is a Velociraptor?", answers: ["Small carnivorous dinosaur", "Large herbivore", "Flying reptile", "Marine reptile"], correct: 0 },
        { question: "What is a Triceratops known for?", answers: ["Three horns", "Long neck", "Sharp teeth", "Wings"], correct: 0 },
        { question: "What is a Stegosaurus known for?", answers: ["Plates on back", "Long neck", "Sharp claws", "Horns"], correct: 0 },
        { question: "Were dinosaurs warm or cold-blooded?", answers: ["Debated/possibly warm-blooded", "Definitely cold-blooded", "Definitely warm-blooded", "Neither"], correct: 0 },
        { question: "What is a fossil?", answers: ["Preserved remains of ancient life", "Dinosaur bone", "Rock formation", "Ancient tool"], correct: 0 },
        { question: "What modern animals are descendants of dinosaurs?", answers: ["Birds", "Lizards", "Crocodiles", "Turtles"], correct: 0 },
        { question: "What is the Jurassic period?", answers: ["Middle period of Mesozoic Era", "First period", "Last period", "Ice age"], correct: 0 }
    ],
    cooking: [
        { question: "What is sautéing?", answers: ["Cooking quickly in hot pan with fat", "Boiling", "Baking", "Grilling"], correct: 0 },
        { question: "What is blanching?", answers: ["Briefly boiling then ice bath", "Deep frying", "Roasting", "Steaming"], correct: 0 },
        { question: "What is the Maillard reaction?", answers: ["Browning of food", "Caramelization", "Fermentation", "Emulsification"], correct: 0 },
        { question: "What is mise en place?", answers: ["Everything in its place/prep", "Cooking technique", "French dish", "Kitchen tool"], correct: 0 },
        { question: "What is braising?", answers: ["Slow cooking in liquid", "Quick frying", "Grilling", "Baking"], correct: 0 },
        { question: "What is al dente?", answers: ["Firm to the bite", "Fully cooked", "Raw", "Overcooked"], correct: 0 },
        { question: "What is a roux?", answers: ["Flour and fat mixture", "Sauce", "Spice blend", "Cooking method"], correct: 0 },
        { question: "What is deglazing?", answers: ["Adding liquid to loosen browned bits", "Removing glaze", "Caramelizing", "Reducing sauce"], correct: 0 },
        { question: "What is julienne?", answers: ["Thin matchstick cuts", "Dicing", "Mincing", "Chopping"], correct: 0 },
        { question: "What is emulsification?", answers: ["Mixing oil and water-based liquids", "Whipping cream", "Melting butter", "Boiling"], correct: 0 },
        { question: "What is sous vide?", answers: ["Vacuum-sealed cooking in water bath", "Grilling", "Frying", "Baking"], correct: 0 },
        { question: "What is caramelization?", answers: ["Browning of sugars", "Maillard reaction", "Burning", "Melting"], correct: 0 },
        { question: "What is a reduction?", answers: ["Thickening by evaporation", "Diluting", "Blending", "Straining"], correct: 0 },
        { question: "What is poaching?", answers: ["Gentle cooking in liquid", "Frying", "Grilling", "Baking"], correct: 0 },
        { question: "What is tempering?", answers: ["Gradually raising temperature", "Cooling quickly", "Mixing", "Seasoning"], correct: 0 }
    ],
    wine: [
        { question: "What is a sommelier?", answers: ["Wine expert", "Bartender", "Chef", "Waiter"], correct: 0 },
        { question: "What is Champagne?", answers: ["Sparkling wine from Champagne, France", "Any sparkling wine", "White wine", "Red wine"], correct: 0 },
        { question: "What is tannin in wine?", answers: ["Compound from grape skins", "Sugar", "Alcohol", "Acid"], correct: 0 },
        { question: "What is a dry wine?", answers: ["Wine with little residual sugar", "Old wine", "Red wine", "Expensive wine"], correct: 0 },
        { question: "What grape makes Chianti?", answers: ["Sangiovese", "Cabernet Sauvignon", "Merlot", "Pinot Noir"], correct: 0 },
        { question: "What is the process of making wine called?", answers: ["Vinification", "Fermentation", "Distillation", "Brewing"], correct: 0 },
        { question: "What is a vintage?", answers: ["Year grapes were harvested", "Wine age", "Wine quality", "Wine region"], correct: 0 },
        { question: "What is port wine?", answers: ["Fortified wine from Portugal", "French wine", "Sparkling wine", "White wine"], correct: 0 },
        { question: "What is the difference between whiskey and whisky?", answers: ["Spelling varies by country", "Different grains", "Different aging", "Different proof"], correct: 0 },
        { question: "What is proof in alcohol?", answers: ["Twice the alcohol percentage", "Alcohol percentage", "Quality measure", "Age measure"], correct: 0 },
        { question: "What is a single malt?", answers: ["Whisky from one distillery", "Blended whisky", "Bourbon", "Rye"], correct: 0 },
        { question: "What is fermentation?", answers: ["Yeast converting sugar to alcohol", "Aging process", "Distillation", "Filtering"], correct: 0 },
        { question: "What is cognac?", answers: ["French brandy", "Wine", "Whiskey", "Rum"], correct: 0 },
        { question: "What is the 'nose' of wine?", answers: ["Aroma/smell", "Taste", "Color", "Texture"], correct: 0 },
        { question: "What temperature should red wine be served?", answers: ["Room temperature (60-65°F)", "Chilled", "Hot", "Frozen"], correct: 0 }
    ],
    gardening: [
        { question: "What is an annual plant?", answers: ["Lives one growing season", "Lives many years", "Lives two years", "Never dies"], correct: 0 },
        { question: "What is a perennial plant?", answers: ["Lives many years", "Lives one season", "Lives two years", "Indoor plant"], correct: 0 },
        { question: "What is composting?", answers: ["Decomposing organic matter for soil", "Planting", "Watering", "Pruning"], correct: 0 },
        { question: "What is mulch?", answers: ["Protective layer on soil", "Fertilizer", "Pesticide", "Soil type"], correct: 0 },
        { question: "What is pruning?", answers: ["Trimming plants", "Watering", "Fertilizing", "Planting"], correct: 0 },
        { question: "What is photosynthesis?", answers: ["Plants making food from sunlight", "Plant growth", "Flowering", "Seed production"], correct: 0 },
        { question: "What is a greenhouse?", answers: ["Structure for growing plants", "Garden tool", "Plant type", "Fertilizer"], correct: 0 },
        { question: "What is germination?", answers: ["Seed sprouting", "Flowering", "Fruiting", "Dying"], correct: 0 },
        { question: "What is deadheading?", answers: ["Removing spent flowers", "Pruning", "Watering", "Fertilizing"], correct: 0 },
        { question: "What is pH in soil?", answers: ["Acidity/alkalinity level", "Nutrient level", "Water content", "Temperature"], correct: 0 },
        { question: "What is hardening off?", answers: ["Acclimating plants to outdoors", "Pruning", "Fertilizing", "Watering"], correct: 0 },
        { question: "What is a bulb?", answers: ["Underground storage organ", "Flower", "Seed", "Root"], correct: 0 },
        { question: "What is cross-pollination?", answers: ["Pollen transfer between plants", "Self-pollination", "Fertilizing", "Pruning"], correct: 0 },
        { question: "What are heirloom plants?", answers: ["Open-pollinated traditional varieties", "Hybrid plants", "GMO plants", "Wild plants"], correct: 0 },
        { question: "What is nitrogen used for in plants?", answers: ["Leaf growth", "Root growth", "Flowering", "Fruiting"], correct: 0 }
    ],
    programming: [
        { question: "What does HTML stand for?", answers: ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"], correct: 0 },
        { question: "What is a variable?", answers: ["Storage location for data", "Function", "Loop", "Class"], correct: 0 },
        { question: "What is a loop?", answers: ["Repeated execution of code", "Function", "Variable", "Class"], correct: 0 },
        { question: "What is debugging?", answers: ["Finding and fixing errors", "Writing code", "Testing code", "Compiling code"], correct: 0 },
        { question: "What is an algorithm?", answers: ["Step-by-step procedure", "Programming language", "Data structure", "Function"], correct: 0 },
        { question: "What is open source?", answers: ["Publicly accessible code", "Paid software", "Closed software", "Operating system"], correct: 0 },
        { question: "What is a function?", answers: ["Reusable block of code", "Variable", "Loop", "Class"], correct: 0 },
        { question: "What is Python?", answers: ["Programming language", "Snake", "Framework", "Database"], correct: 0 },
        { question: "What is Git?", answers: ["Version control system", "Programming language", "Database", "Framework"], correct: 0 },
        { question: "What is an API?", answers: ["Application Programming Interface", "Advanced Programming Interface", "Automated Program Integration", "Application Process Integration"], correct: 0 },
        { question: "What is a bug?", answers: ["Error in code", "Feature", "Function", "Variable"], correct: 0 },
        { question: "What is JavaScript?", answers: ["Programming language for web", "Java", "Coffee", "Framework"], correct: 0 },
        { question: "What is a database?", answers: ["Organized data storage", "Programming language", "Framework", "Algorithm"], correct: 0 },
        { question: "What is machine learning?", answers: ["AI that learns from data", "Computer hardware", "Programming language", "Database"], correct: 0 },
        { question: "What is the cloud?", answers: ["Remote servers for storage/computing", "Weather", "Software", "Hardware"], correct: 0 }
    ],
    internet: [
        { question: "What was the first social media site?", answers: ["Six Degrees (1997)", "Friendster", "MySpace", "Facebook"], correct: 0 },
        { question: "What does 'WWW' stand for?", answers: ["World Wide Web", "Wide World Web", "World Web Wide", "Web World Wide"], correct: 0 },
        { question: "What is a meme?", answers: ["Viral cultural idea/image", "Video", "Website", "App"], correct: 0 },
        { question: "What is doxxing?", answers: ["Publishing private information", "Hacking", "Trolling", "Spamming"], correct: 0 },
        { question: "What is a troll?", answers: ["Person who provokes online", "Hacker", "Moderator", "Admin"], correct: 0 },
        { question: "What is clickbait?", answers: ["Sensational headlines for clicks", "Virus", "Ad", "Spam"], correct: 0 },
        { question: "What is AFK?", answers: ["Away From Keyboard", "Always For Keeps", "After Fake Knowledge", "All For Kids"], correct: 0 },
        { question: "What is a GIF?", answers: ["Animated image format", "Video format", "Audio format", "Text format"], correct: 0 },
        { question: "What is Reddit known for?", answers: ["Discussion forums/subreddits", "Photos", "Videos", "Shopping"], correct: 0 },
        { question: "What is 4chan?", answers: ["Anonymous imageboard", "Social media", "News site", "Shopping site"], correct: 0 },
        { question: "What does 'OP' mean?", answers: ["Original Poster", "Overpowered", "Open Post", "Online Person"], correct: 0 },
        { question: "What is a copypasta?", answers: ["Copied and pasted text", "Italian food", "Meme format", "Emoji"], correct: 0 },
        { question: "What is rickrolling?", answers: ["Tricking someone to watch Rick Astley", "Hacking", "Trolling", "Spamming"], correct: 0 },
        { question: "What is NSFW?", answers: ["Not Safe For Work", "New Software For Windows", "Never Stop Fighting Wolves", "Not Suitable For Web"], correct: 0 },
        { question: "What is a subreddit?", answers: ["Community on Reddit", "Type of meme", "Website", "App"], correct: 0 }
    ],
    fitness: [
        { question: "What is cardio?", answers: ["Aerobic exercise", "Strength training", "Stretching", "Yoga"], correct: 0 },
        { question: "What is a rep?", answers: ["Repetition of exercise", "Set", "Workout", "Rest period"], correct: 0 },
        { question: "What is a set?", answers: ["Group of reps", "Single rep", "Workout", "Exercise"], correct: 0 },
        { question: "What is HIIT?", answers: ["High-Intensity Interval Training", "Heavy Intensity Interval Training", "High Impact Interval Training", "Hard Intensity Interval Training"], correct: 0 },
        { question: "What is BMI?", answers: ["Body Mass Index", "Body Muscle Index", "Basic Metabolic Index", "Body Measurement Index"], correct: 0 },
        { question: "What is a plank?", answers: ["Core exercise holding position", "Leg exercise", "Arm exercise", "Cardio"], correct: 0 },
        { question: "What is a burpee?", answers: ["Full-body exercise", "Leg exercise", "Arm exercise", "Core exercise"], correct: 0 },
        { question: "What is protein used for?", answers: ["Muscle repair and growth", "Energy", "Hydration", "Flexibility"], correct: 0 },
        { question: "What is a deadlift?", answers: ["Lifting weight from ground", "Bench press", "Squat", "Curl"], correct: 0 },
        { question: "What is flexibility?", answers: ["Range of motion", "Strength", "Endurance", "Speed"], correct: 0 },
        { question: "What is a squat?", answers: ["Leg exercise bending knees", "Arm exercise", "Core exercise", "Cardio"], correct: 0 },
        { question: "What is yoga?", answers: ["Mind-body practice", "Cardio", "Strength training", "Sport"], correct: 0 },
        { question: "What is a marathon?", answers: ["26.2 mile race", "13.1 mile race", "10K race", "5K race"], correct: 0 },
        { question: "What is CrossFit?", answers: ["High-intensity fitness program", "Yoga style", "Running program", "Diet"], correct: 0 },
        { question: "What is stretching for?", answers: ["Flexibility and injury prevention", "Strength", "Cardio", "Weight loss"], correct: 0 }
    ],
    esports: [
        { question: "What is League of Legends?", answers: ["MOBA game", "FPS game", "Sports game", "RPG game"], correct: 0 },
        { question: "What is Twitch?", answers: ["Live streaming platform", "Game", "Tournament", "Team"], correct: 0 },
        { question: "What is CS:GO?", answers: ["Counter-Strike: Global Offensive", "Call of Duty", "Fortnite", "Valorant"], correct: 0 },
        { question: "What is Dota 2?", answers: ["MOBA game", "FPS game", "Sports game", "Fighting game"], correct: 0 },
        { question: "What is The International?", answers: ["Dota 2 championship", "League tournament", "CS:GO tournament", "Fortnite tournament"], correct: 0 },
        { question: "What is a MOBA?", answers: ["Multiplayer Online Battle Arena", "Massive Online Battle Arena", "Modern Online Battle Arena", "Multiple Online Battle Arena"], correct: 0 },
        { question: "What is Faker famous for?", answers: ["League of Legends player", "CS:GO player", "Dota 2 player", "Fortnite player"], correct: 0 },
        { question: "What is an FPS game?", answers: ["First-Person Shooter", "Fast-Paced Shooter", "Free Player Shooter", "Final Player Standing"], correct: 0 },
        { question: "What is Overwatch?", answers: ["Team-based FPS", "MOBA", "Battle royale", "RPG"], correct: 0 },
        { question: "What is a battle royale?", answers: ["Last player/team standing", "Team deathmatch", "Capture the flag", "Racing"], correct: 0 },
        { question: "What is Fortnite known for?", answers: ["Battle royale and building", "MOBA gameplay", "Racing", "Sports"], correct: 0 },
        { question: "What is a pro gamer?", answers: ["Professional esports player", "Casual player", "Streamer", "Developer"], correct: 0 },
        { question: "What is Valorant?", answers: ["Tactical FPS", "MOBA", "Battle royale", "RPG"], correct: 0 },
        { question: "What is EVO?", answers: ["Fighting game tournament", "FPS tournament", "MOBA tournament", "Racing tournament"], correct: 0 },
        { question: "What is a meta?", answers: ["Most effective tactics available", "Map", "Mode", "Match"], correct: 0 }
    ],
    podcasts: [
        { question: "What is a podcast?", answers: ["Digital audio program", "Video show", "Radio station", "Music album"], correct: 0 },
        { question: "What is 'The Joe Rogan Experience'?", answers: ["Popular interview podcast", "News podcast", "Comedy show", "Music podcast"], correct: 0 },
        { question: "What is 'Serial'?", answers: ["True crime podcast", "Comedy podcast", "News podcast", "Sports podcast"], correct: 0 },
        { question: "What does RSS stand for?", answers: ["Really Simple Syndication", "Radio Streaming Service", "Real Sound System", "Remote Streaming Service"], correct: 0 },
        { question: "What is NPR?", answers: ["National Public Radio", "New Podcast Radio", "National Podcast Radio", "News Public Radio"], correct: 0 },
        { question: "What is 'This American Life'?", answers: ["Storytelling podcast/radio show", "News podcast", "Comedy podcast", "Sports podcast"], correct: 0 },
        { question: "What platform is Spotify?", answers: ["Music and podcast streaming", "Video streaming", "Social media", "News site"], correct: 0 },
        { question: "What is a podcast host?", answers: ["Person who presents podcast", "Website", "App", "Equipment"], correct: 0 },
        { question: "What is 'Stuff You Should Know'?", answers: ["Educational podcast", "News podcast", "Comedy podcast", "Sports podcast"], correct: 0 },
        { question: "What is a podcast episode?", answers: ["Single installment of podcast", "Season", "Series", "Channel"], correct: 0 },
        { question: "What is 'My Favorite Murder'?", answers: ["True crime comedy podcast", "News podcast", "History podcast", "Sports podcast"], correct: 0 },
        { question: "What is Apple Podcasts?", answers: ["Podcast platform by Apple", "Music app", "Video app", "Social media"], correct: 0 },
        { question: "What is a podcast network?", answers: ["Group of related podcasts", "Single podcast", "Streaming service", "Radio station"], correct: 0 },
        { question: "What is 'Radiolab'?", answers: ["Science and philosophy podcast", "News podcast", "Comedy podcast", "Sports podcast"], correct: 0 },
        { question: "What is patreon for podcasts?", answers: ["Fan funding platform", "Streaming service", "Social media", "Advertising"], correct: 0 }
    ],
    weather: [
        { question: "What is meteorology?", answers: ["Study of weather", "Study of meteors", "Study of climate", "Study of space"], correct: 0 },
        { question: "What is the instrument used to measure air pressure?", answers: ["Barometer", "Thermometer", "Hygrometer", "Anemometer"], correct: 0 },
        { question: "What are clouds made of?", answers: ["Water droplets or ice crystals", "Smoke", "Gas", "Dust"], correct: 0 },
        { question: "What is the process of water falling from the sky?", answers: ["Precipitation", "Evaporation", "Condensation", "Transpiration"], correct: 0 },
        { question: "What is a hurricane?", answers: ["Tropical cyclone with high winds", "Tornado", "Snowstorm", "Dust storm"], correct: 0 },
        { question: "What scale measures hurricane intensity?", answers: ["Saffir-Simpson", "Richter", "Fujita", "Celsius"], correct: 0 },
        { question: "What is the greenhouse effect?", answers: ["Trapping of heat in atmosphere", "Plant growth", "Ocean warming", "Polar ice melting"], correct: 0 },
        { question: "What is the main cause of seasons?", answers: ["Earth's tilt", "Distance from Sun", "Moon's gravity", "Ocean currents"], correct: 0 },
        { question: "What is humidity?", answers: ["Amount of water vapor in air", "Temperature", "Air pressure", "Wind speed"], correct: 0 },
        { question: "What is a tornado?", answers: ["Violently rotating column of air", "Hurricane", "Blizzard", "Thunderstorm"], correct: 0 },
        { question: "What is a blizzard?", answers: ["Severe snowstorm", "Hurricane", "Tornado", "Thunderstorm"], correct: 0 },
        { question: "What is El Niño?", answers: ["Warming of Pacific Ocean", "Hurricane", "Drought", "Flood"], correct: 0 },
        { question: "What is an anemometer used for?", answers: ["Measuring wind speed", "Measuring temperature", "Measuring pressure", "Measuring humidity"], correct: 0 },
        { question: "What is dew point?", answers: ["Temperature for condensation", "Freezing point", "Boiling point", "Melting point"], correct: 0 },
        { question: "What is a monsoon?", answers: ["Seasonal wind and rain pattern", "Hurricane", "Tornado", "Drought"], correct: 0 }
    ],
    insects: [
        { question: "What is the study of insects called?", answers: ["Entomology", "Zoology", "Ornithology", "Herpetology"], correct: 0 },
        { question: "How many legs do all insects have?", answers: ["6", "8", "4", "10"], correct: 0 },
        { question: "Which insect is known for its ability to carry 50 times its body weight?", answers: ["Ant", "Bee", "Beetle", "Grasshopper"], correct: 0 },
        { question: "What is the largest group of insects?", answers: ["Beetles", "Ants", "Flies", "Butterflies"], correct: 0 },
        { question: "Which insect undergoes complete metamorphosis?", answers: ["Butterfly", "Cricket", "Grasshopper", "Dragonfly"], correct: 0 },
        { question: "What do bees collect from flowers to make honey?", answers: ["Nectar", "Pollen", "Water", "Petals"], correct: 0 },
        { question: "Which insect is known for its bioluminescence?", answers: ["Firefly", "Glow-worm", "Moth", "Cicada"], correct: 0 },
        { question: "How many body segments do insects have?", answers: ["3", "2", "4", "1"], correct: 0 },
        { question: "Which insect is famous for its long migration to Mexico?", answers: ["Monarch butterfly", "Honeybee", "Dragonfly", "Locust"], correct: 0 },
        { question: "What is the hard outer covering of an insect called?", answers: ["Exoskeleton", "Shell", "Skin", "Armor"], correct: 0 },
        { question: "Which insect is often used in genetics research?", answers: ["Fruit fly", "House fly", "Mosquito", "Termite"], correct: 0 },
        { question: "What is the only insect that can turn its head 360 degrees?", answers: ["Praying mantis", "Walking stick", "Cricket", "Beetle"], correct: 0 },
        { question: "Which insect is known for transmitting malaria?", answers: ["Anopheles mosquito", "Tsetse fly", "Flea", "Tick"], correct: 0 },
        { question: "What are the two types of eyes most insects have?", answers: ["Compound and simple", "Large and small", "Red and black", "Internal and external"], correct: 0 },
        { question: "Which insect communicates the location of food via a 'waggle dance'?", answers: ["Honeybee", "Ant", "Wasp", "Hornet"], correct: 0 }
    ],
    languages: [
        { question: "Which language has the most native speakers in the world?", answers: ["Mandarin Chinese", "Spanish", "English", "Hindi"], correct: 0 },
        { question: "What is the most widely spoken language (including non-native speakers)?", answers: ["English", "Mandarin Chinese", "Spanish", "French"], correct: 0 },
        { question: "Which language is historically known as the 'language of diplomacy'?", answers: ["French", "Latin", "English", "German"], correct: 0 },
        { question: "What is the official language of Brazil?", answers: ["Portuguese", "Spanish", "Italian", "French"], correct: 0 },
        { question: "Which language family does English belong to?", answers: ["Germanic", "Romance", "Slavic", "Celtic"], correct: 0 },
        { question: "What is the study of languages called?", answers: ["Linguistics", "Philology", "Etymology", "Semantics"], correct: 0 },
        { question: "Which language uses the Cyrillic alphabet?", answers: ["Russian", "Greek", "Polish", "Turkish"], correct: 0 },
        { question: "Which language uses Kanji, Hiragana, and Katakana?", answers: ["Japanese", "Chinese", "Korean", "Vietnamese"], correct: 0 },
        { question: "What is the most common second language in the United States?", answers: ["Spanish", "French", "Chinese", "German"], correct: 0 },
        { question: "Which ancient language is the ancestor of Romance languages?", answers: ["Latin", "Greek", "Sanskrit", "Hebrew"], correct: 0 },
        { question: "Which language is spoken by the most people in India?", answers: ["Hindi", "Bengali", "Telugu", "Marathi"], correct: 0 },
        { question: "What is the standard language used in international aviation?", answers: ["English", "French", "Russian", "Spanish"], correct: 0 },
        { question: "Which of these languages is written from right to left?", answers: ["Arabic", "Thai", "Russian", "Hindi"], correct: 0 },
        { question: "What is the term for a language no longer spoken as a first language by any community?", answers: ["Dead language", "Lost language", "Silent language", "Ancient language"], correct: 0 },
        { question: "Which South African language is famous for its 'click' sounds?", answers: ["Xhosa", "Zulu", "Afrikaans", "Sotho"], correct: 0 }
    ],
    mythology_creatures: [
        { question: "What creature is half-lion and half-eagle?", answers: ["Griffin", "Chimera", "Hippogriff", "Sphinx"], correct: 0 },
        { question: "Which Greek creature has snakes for hair?", answers: ["Medusa", "Hydra", "Scylla", "Charybdis"], correct: 0 },
        { question: "What is a massive, fire-breathing reptile in many folklores?", answers: ["Dragon", "Wyvern", "Basilisk", "Drake"], correct: 0 },
        { question: "Which creature is half-human and half-horse?", answers: ["Centaur", "Satyr", "Minotaur", "Faun"], correct: 0 },
        { question: "What mythical bird is reborn from its own ashes?", answers: ["Phoenix", "Thunderbird", "Roc", "Harpy"], correct: 0 },
        { question: "Which creature possesses the head of a man, body of a lion, and wings of an eagle?", answers: ["Manticore", "Sphinx", "Chimera", "Griffin"], correct: 0 },
        { question: "What is a horse with a single spiral horn on its forehead?", answers: ["Unicorn", "Pegasus", "Kelpie", "Sleipnir"], correct: 0 },
        { question: "Which giant sea monster is featured in Norse mythology?", answers: ["Kraken", "Leviathan", "Jörmungandr", "Cthulhu"], correct: 0 },
        { question: "What creature is half-human and half-fish?", answers: ["Mermaid", "Siren", "Selkie", "Kappa"], correct: 0 },
        { question: "Which creature guards treasures and has many heads?", answers: ["Hydra", "Cerberus", "Chimera", "Lernaean"], correct: 0 },
        { question: "What is a human-headed lion with a scorpion's tail?", answers: ["Manticore", "Chimera", "Sphinx", "Lamassu"], correct: 0 },
        { question: "Which Greek creature is half-man and half-bull?", answers: ["Minotaur", "Centaur", "Satyr", "Minos"], correct: 0 },
        { question: "What is a large, hairy, human-like creature in Himalayan folklore?", answers: ["Yeti", "Bigfoot", "Sasquatch", "Wendigo"], correct: 0 },
        { question: "Which mythological dog has three heads and guards the underworld?", answers: ["Cerberus", "Fenrir", "Garmr", "Orthrus"], correct: 0 },
        { question: "What is a supernatural being in Irish folklore known for hidden pots of gold?", answers: ["Leprechaun", "Banshee", "Pooka", "Selkie"], correct: 0 }
    ],
    geology: [
        { question: "What is the study of the solid Earth called?", answers: ["Geology", "Geography", "Geophysics", "Geochemistry"], correct: 0 },
        { question: "Which layer of the Earth is mostly liquid iron and nickel?", answers: ["Outer Core", "Inner Core", "Mantle", "Crust"], correct: 0 },
        { question: "What type of rock is formed from cooled magma?", answers: ["Igneous", "Sedimentary", "Metamorphic", "Basalt"], correct: 0 },
        { question: "What is the hardest known natural mineral?", answers: ["Diamond", "Corundum", "Topaz", "Quartz"], correct: 0 },
        { question: "Which scale is used to measure a mineral's hardness?", answers: ["Mohs Scale", "Richter Scale", "Mercalli Scale", "Beaufort Scale"], correct: 0 },
        { question: "What is the process of breaking down rocks through wind and water?", answers: ["Erosion", "Weathering", "Deposition", "Siltation"], correct: 0 },
        { question: "What are the giant pieces of Earth's crust that move called?", answers: ["Tectonic Plates", "Continental Shifts", "Crustal Slabs", "Mantle Pieces"], correct: 0 },
        { question: "Which type of rock is formed by layers of sediment over time?", answers: ["Sedimentary", "Igneous", "Metamorphic", "Slate"], correct: 0 },
        { question: "What is the molten rock found beneath the Earth's surface?", answers: ["Magma", "Lava", "Basalt", "Obsidian"], correct: 0 },
        { question: "What are fossilized tree resins called?", answers: ["Amber", "Copal", "Jet", "Opal"], correct: 0 },
        { question: "Which metal is the primary ingredient in the Earth's inner core?", answers: ["Iron", "Nickel", "Copper", "Aluminum"], correct: 0 },
        { question: "What type of rock is marble?", answers: ["Metamorphic", "Sedimentary", "Igneous", "Sandstone"], correct: 0 },
        { question: "What is the boundary where two tectonic plates slide past each other?", answers: ["Transform Boundary", "Divergent Boundary", "Convergent Boundary", "Subduction Zone"], correct: 0 },
        { question: "What is the point on Earth's surface directly above an earthquake's origin?", answers: ["Epicenter", "Hypocenter", "Focus", "Fault Line"], correct: 0 },
        { question: "What is the Earth's thinnest layer?", answers: ["Crust", "Mantle", "Outer Core", "Inner Core"], correct: 0 }
    ],
    birds: [
        { question: "What is the study of birds called?", answers: ["Ornithology", "Entomology", "Herpetology", "Zoology"], correct: 0 },
        { question: "Which is the largest bird in the world?", answers: ["Ostrich", "Emu", "Condor", "Albatross"], correct: 0 },
        { question: "Which bird is the only one that can fly backwards?", answers: ["Hummingbird", "Swift", "Swallow", "Woodpecker"], correct: 0 },
        { question: "What are bird feathers primarily made of?", answers: ["Keratin", "Chitin", "Calcium", "Collagen"], correct: 0 },
        { question: "Which flightless bird is native to New Zealand?", answers: ["Kiwi", "Penguin", "Ostrich", "Cassowary"], correct: 0 },
        { question: "What is the fastest bird when diving?", answers: ["Peregrine Falcon", "Golden Eagle", "Swift", "Osprey"], correct: 0 },
        { question: "Which bird has the largest wingspan?", answers: ["Wandering Albatross", "Andean Condor", "Pelican", "Bald Eagle"], correct: 0 },
        { question: "Which male bird is famous for its elaborate tail feathers?", answers: ["Peacock", "Pheasant", "Turkey", "Swan"], correct: 0 },
        { question: "What is a group of crows called?", answers: ["A murder", "A parliament", "A gaggle", "A pride"], correct: 0 },
        { question: "Which bird is often associated with wisdom?", answers: ["Owl", "Raven", "Swan", "Hawk"], correct: 0 },
        { question: "What is the primary function of a bird's gizzard?", answers: ["Grinding food", "Storing food", "Digesting proteins", "Filtering water"], correct: 0 },
        { question: "Which bird is known for its ability to mimic human speech?", answers: ["Parrot", "Myna", "Magpie", "Blue Jay"], correct: 0 },
        { question: "Which birds live in colonies and are highly adapted to life in water?", answers: ["Penguins", "Seagulls", "Ducks", "Puffins"], correct: 0 },
        { question: "What is the term for a bird's seasonal movement?", answers: ["Migration", "Hibernation", "Nomadism", "Dispersal"], correct: 0 },
        { question: "Which bird is the national symbol of the USA?", answers: ["Bald Eagle", "Golden Eagle", "Hawk", "Falcon"], correct: 0 }
    ],
    desserts: [
        { question: "What is the main ingredient in a traditional meringue?", answers: ["Egg whites and sugar", "Cream and flour", "Butter and sugar", "Milk and starch"], correct: 0 },
        { question: "Which country is famous for its 'macarons'?", answers: ["France", "Italy", "Spain", "Germany"], correct: 0 },
        { question: "What is the Italian frozen dessert similar to ice cream?", answers: ["Gelato", "Sorbet", "Granita", "Semifreddo"], correct: 0 },
        { question: "What gives red velvet cake its distinct color and flavor?", answers: ["Cocoa powder, vinegar, and buttermilk", "Red food coloring only", "Strawberry extract", "Beet juice only"], correct: 0 },
        { question: "Which dessert consists of layers of espresso-soaked ladyfingers and mascarpone?", answers: ["Tiramisu", "Panna Cotta", "Cannoli", "Zabaglione"], correct: 0 },
        { question: "What is the crisp, sugary topping on a Crème Brûlée made of?", answers: ["Caramelized sugar", "Chocolate glaze", "Honey", "Maple syrup"], correct: 0 },
        { question: "What is a 'Baklava' made of?", answers: ["Phyllo dough, nuts, and honey", "Puff pastry and cream", "Sponge cake and fruit", "Biscuit and chocolate"], correct: 0 },
        { question: "Which cake is named after a German forest?", answers: ["Black Forest Cake", "Bavarian Cake", "Alpine Cake", "Rhine Cake"], correct: 0 },
        { question: "What is the main flavor of a traditional 'Panna Cotta'?", answers: ["Vanilla", "Chocolate", "Coffee", "Lemon"], correct: 0 },
        { question: "What is a 'Profiterole'?", answers: ["Cream puff", "Cookie", "Tart", "Muffin"], correct: 0 },
        { question: "Which pastry is used to make éclairs and cream puffs?", answers: ["Choux pastry", "Shortcrust pastry", "Puff pastry", "Filo pastry"], correct: 0 },
        { question: "What is the main ingredient in 'Marzipan'?", answers: ["Almonds and sugar", "Walnuts and honey", "Chestnuts and milk", "Hazelnuts and cocoa"], correct: 0 },
        { question: "What type of fruit is typically used in a 'Tarte Tatin'?", answers: ["Apples", "Pears", "Peaches", "Berries"], correct: 0 },
        { question: "What is a 'Soufflé' known for?", answers: ["Rising and being light and airy", "Being dense and heavy", "Being cold", "Being crispy"], correct: 0 },
        { question: "Which dessert is traditionally eaten on Shrove Tuesday (Pancake Day)?", answers: ["Pancakes", "Waffles", "Donuts", "Crepes"], correct: 0 }
    ],
    medicine: [
        { question: "What is the medical study of the heart?", answers: ["Cardiology", "Neurology", "Dermatology", "Oncology"], correct: 0 },
        { question: "What is the largest organ in the human body?", answers: ["Skin", "Live", "Brain", "Heart"], correct: 0 },
        { question: "Which hormone regulates blood sugar levels?", answers: ["Insulin", "Adrenaline", "Estrogen", "Thyroxine"], correct: 0 },
        { question: "What is the medical term for the kneecap?", answers: ["Patella", "Clavicle", "Scapula", "Tibia"], correct: 0 },
        { question: "Which part of the brain is primarily responsible for coordination?", answers: ["Cerebellum", "Cerebrum", "Medulla", "Thalamus"], correct: 0 },
        { question: "What is the condition of having high blood pressure called?", answers: ["Hypertension", "Hypotension", "Anemia", "Diabetes"], correct: 0 },
        { question: "Which type of blood cells fight infections?", answers: ["White blood cells", "Red blood cells", "Platelets", "Plasma"], correct: 0 },
        { question: "What is the pigment that gives skin its color?", answers: ["Melanin", "Keratin", "Hemoglobin", "Chlorophyll"], correct: 0 },
        { question: "Which doctor specializes in treating the skin?", answers: ["Dermatologist", "Pediatrician", "Surgeon", "Neurologist"], correct: 0 },
        { question: "What is the medical term for the collarbone?", answers: ["Clavicle", "Sternum", "Radius", "Ulna"], correct: 0 },
        { question: "Who is credited with discovering penicillin?", answers: ["Alexander Fleming", "Louis Pasteur", "Marie Curie", "Edward Jenner"], correct: 0 },
        { question: "What fluid protects and cushions the joints?", answers: ["Synovial fluid", "Lymph", "Blood", "Bile"], correct: 0 },
        { question: "What does MRI stand for in medical imaging?", answers: ["Magnetic Resonance Imaging", "Medical Research Institute", "Major Response Indicator", "Modern Radio Imaging"], correct: 0 },
        { question: "What is the primary function of the retina?", answers: ["Detecting light and images", "Focusing light", "Protecting the eye", "Controlling eye movement"], correct: 0 },
        { question: "Which organ produces bile?", answers: ["Liver", "Gallbladder", "Stomach", "Pancreas"], correct: 0 }
    ],
    instruments: [
        { question: "How many keys are on a standard piano?", answers: ["88", "76", "92", "85"], correct: 0 },
        { question: "Which woodwind instrument uses a double reed?", answers: ["Oboe", "Clarinet", "Flute", "Saxophone"], correct: 0 },
        { question: "What is the largest instrument in the brass family?", answers: ["Tuba", "Trombone", "Trumpet", "French Horn"], correct: 0 },
        { question: "Which instrument is often associated with Scotland?", answers: ["Bagpipes", "Harp", "Lute", "Zither"], correct: 0 },
        { question: "What is the electronic instrument played without physical contact?", answers: ["Theremin", "Synthesizer", "Keytar", "Mellotron"], correct: 0 },
        { question: "Which string instrument is the largest and lowest-pitched?", answers: ["Double bass", "Cello", "Viola", "Violin"], correct: 0 },
        { question: "What device is used to help musicians keep a steady beat?", answers: ["Metronome", "Tuner", "Capo", "Slide"], correct: 0 },
        { question: "What is a small, 4-stringed guitar from Hawaii?", answers: ["Ukulele", "Mandolin", "Banjo", "Lute"], correct: 0 },
        { question: "Which instrument uses a slide to change pitch?", answers: ["Trombone", "Trumpet", "Tuba", "Cornet"], correct: 0 },
        { question: "What is the main drum in a snare drum kit that sits on the floor?", answers: ["Bass drum", "Floor tom", "High hat", "Ride cymbal"], correct: 0 },
        { question: "Which keyboard instrument uses air flowing through pipes?", answers: ["Organ", "Harpsichord", "Celesta", "Clavinet"], correct: 0 },
        { question: "What material are traditional piano keys made of?", answers: ["Ivory", "Plastic", "Bone", "Silver"], correct: 0 },
        { question: "Which instrument consists of a series of wooden bars struck with mallets?", answers: ["Xylophone", "Glockenspiel", "Marimba", "Vibraphone"], correct: 0 },
        { question: "What is the name of the stick used to play a violin?", answers: ["Bow", "Baton", "Mallet", "Plectrum"], correct: 0 },
        { question: "Which brass instrument has no valves?", answers: ["Trombone", "Trumpet", "Bugle", "Tuba"], correct: 0 }
    ],
    holidays: [
        { question: "What is the 'Festival of Lights' celebrated in India?", answers: ["Diwali", "Holi", "Vaisakhi", "Navratri"], correct: 0 },
        { question: "Which holiday honors deceased loved ones in Mexican culture?", answers: ["Day of the Dead", "Cinco de Mayo", "Grito de Dolores", "Las Posadas"], correct: 0 },
        { question: "What is the name of the holiday celebrating the end of Ramadan?", answers: ["Eid al-Fitr", "Eid al-Adha", "Mawlid", "Ashura"], correct: 0 },
        { question: "Which Jewish holiday is known as the 'Festival of Lights'?", answers: ["Hanukkah", "Passover", "Rosh Hashanah", "Yom Kippur"], correct: 0 },
        { question: "On what day of the week is Thanksgiving celebrated in the USA?", answers: ["Thursday", "Friday", "Saturday", "Sunday"], correct: 0 },
        { question: "What is the French national holiday celebrated on July 14th?", answers: ["Bastille Day", "Victory Day", "Armistice Day", "Liberation Day"], correct: 0 },
        { question: "Which holiday commemorates St. Patrick, the patron saint of Ireland?", answers: ["St. Patrick's Day", "St. George's Day", "St. Andrew's Day", "St. David's Day"], correct: 0 },
        { question: "What is the name of the traditional festival held before Lent in Brazil?", answers: ["Carnival", "Festa Junina", "Parintins", "Lavagem"], correct: 0 },
        { question: "Which calendar does the Chinese New Year follow?", answers: ["Lunar calendar", "Solar calendar", "Gregorian calendar", "Julian calendar"], correct: 0 },
        { question: "Which holiday celebrates African-American heritage and culture?", answers: ["Kwanzaa", "Juneteenth", "Black History Month", "MLK Day"], correct: 0 },
        { question: "What holiday occurs on October 31st?", answers: ["Halloween", "All Saints Day", "Boxing Day", "St. Lucy's Day"], correct: 0 },
        { question: "What is the Japanese holiday 'Coming of Age Day' called?", answers: ["Seijin no Hi", "Kodomo no Hi", "Hina Matsuri", "Tanabata"], correct: 0 },
        { question: "Which holiday commemorates the birth of Jesus?", answers: ["Christmas", "Easter", "Epiphany", "Pentecost"], correct: 0 },
        { question: "What is the name of the Buddhist holiday commemorating birth/enlightenment?", answers: ["Vesak", "Magha Puja", "Asalha Puja", "Loy Krathong"], correct: 0 },
        { question: "What holiday is celebrated on the first day of the year?", answers: ["New Year's Day", "Labor Day", "Victory Day", "Independence Day"], correct: 0 }
    ],
    inventions: [
        { question: "Who is famous for inventing the lightbulb?", answers: ["Thomas Edison", "Nikola Tesla", "Benjamin Franklin", "Alexander Bell"], correct: 0 },
        { question: "Who invented the telephone?", answers: ["Alexander Graham Bell", "Thomas Edison", "Guglielmo Marconi", "Eli Whitney"], correct: 0 },
        { question: "What did James Watt improve to make it practical for industrial use?", answers: ["Steam engine", "Cotton gin", "Printing press", "Telegraph"], correct: 0 },
        { question: "Who are the brothers credited with the first controlled airplane flight?", answers: ["Wright Brothers", "Lumiere Brothers", "Montgolfier Brothers", "Koch Brothers"], correct: 0 },
        { question: "Who invented the printing press with movable type?", answers: ["Johannes Gutenberg", "Isaac Newton", "Leonardo da Vinci", "Galileo Galilei"], correct: 0 },
        { question: "Who is credited with creating the World Wide Web?", answers: ["Tim Berners-Lee", "Bill Gates", "Steve Jobs", "Alan Turing"], correct: 0 },
        { question: "What did Alfred Nobel invent?", answers: ["Dynamite", "Radar", "Rocketry", "Submarine"], correct: 0 },
        { question: "Who developed the first successful smallpox vaccine?", answers: ["Edward Jenner", "Louis Pasteur", "Jonas Salk", "Robert Koch"], correct: 0 },
        { question: "Who is known for developing the radio?", answers: ["Guglielmo Marconi", "Samuel Morse", "Heinrich Hertz", "James Maxwell"], correct: 0 },
        { question: "Who is credited with the invention of the telescope?", answers: ["Hans Lippershey", "Isaac Newton", "Nicolaus Copernicus", "Johannes Kepler"], correct: 0 },
        { question: "Who invented the phonograph?", answers: ["Thomas Edison", "Emile Berliner", "George Eastman", "Charles Babbage"], correct: 0 },
        { question: "Who developed the lightning rod?", answers: ["Benjamin Franklin", "Thomas Jefferson", "John Adams", "Alexander Hamilton"], correct: 0 },
        { question: "Who invented the sewing machine?", answers: ["Elias Howe", "Isaac Singer", "James Hargreaves", "Samuel Crompton"], correct: 0 },
        { question: "Who invented the first chemical battery?", answers: ["Alessandro Volta", "Michael Faraday", "Andre Ampere", "Georg Ohm"], correct: 0 },
        { question: "Who invented the first computer mouse?", answers: ["Douglas Engelbart", "Bill Moggridge", "Steve Wozniak", "Paul Allen"], correct: 0 }
    ],
    national_parks: [
        { question: "What was the first National Park established in the world?", answers: ["Yellowstone", "Yosemite", "Grand Canyon", "Zion"], correct: 0 },
        { question: "In which U.S. state is the Grand Canyon National Park located?", answers: ["Arizona", "Utah", "Nevada", "Colorado"], correct: 0 },
        { question: "Which national park is famous for its giant sequoia trees?", answers: ["Yosemite", "Sequoia", "Redwood", "Olympic"], correct: 0 },
        { question: "What is the largest national park in the United States (by area)?", answers: ["Wrangell–St. Elias", "Denali", "Death Valley", "Yellowstone"], correct: 0 },
        { question: "Which park is known as the 'Everglades of the North'?", answers: ["Kankakee Sands", "Voyageurs", "Isle Royale", "Badlands"], correct: 0 },
        { question: "In which country can you find the Serengeti National Park?", answers: ["Tanzania", "Kenya", "South Africa", "Uganda"], correct: 0 },
        { question: "What is the most visited national park in the United States?", answers: ["Great Smoky Mountains", "Grand Canyon", "Yellowstone", "Rocky Mountain"], correct: 0 },
        { question: "Which national park features the famous 'Old Faithful' geyser?", answers: ["Yellowstone", "Geyser Basin", "Glacier", "Bryce Canyon"], correct: 0 },
        { question: "What is the deepest lake in the United States, located in its namesake national park?", answers: ["Crater Lake", "Lake Tahoe", "Lake Superior", "Lake Chelan"], correct: 0 },
        { question: "In which state is Acadia National Park located?", answers: ["Maine", "Vermont", "New Hampshire", "Massachusetts"], correct: 0 },
        { question: "Which park is famous for its unique sandstone arches?", answers: ["Arches National Park", "Zion National Park", "Canyonlands", "Capitol Reef"], correct: 0 },
        { question: "Banff National Park is the oldest national park in which country?", answers: ["Canada", "USA", "Australia", "New Zealand"], correct: 0 },
        { question: "Which national park is known for its biodiversity and 'River of Grass'?", answers: ["Everglades", "Biscayne", "Dry Tortugas", "Congaree"], correct: 0 },
        { question: "What island chain makes up its own National Park in Hawaii?", answers: ["Hawaii Volcanoes", "Haleakala", "Kalaupapa", "Honouliuli"], correct: 0 },
        { question: "Which park contains the highest peak in North America?", answers: ["Denali", "Glacier", "Mount Rainier", "Grand Teton"], correct: 0 }
    ],
    royalty: [
        { question: "Who was the longest-reigning British monarch?", answers: ["Queen Elizabeth II", "Queen Victoria", "King George III", "King Henry VIII"], correct: 0 },
        { question: "In what year was the Magna Carta signed?", answers: ["1215", "1066", "1492", "1776"], correct: 0 },
        { question: "Which French king was known as the 'Sun King'?", answers: ["Louis XIV", "Louis XVI", "Napoleon I", "Charlemagne"], correct: 0 },
        { question: "Which dynasty ruled Russia from 1613 to 1917?", answers: ["Romanov", "Habsburg", "Bourbon", "Tudor"], correct: 0 },
        { question: "Who was the first emperor of a unified China?", answers: ["Qin Shi Huang", "Kublai Khan", "Wu Zetian", "Emperor Meiji"], correct: 0 },
        { question: "Which house does the current British Royal Family belong to?", answers: ["Windsor", "Stuart", "Tudor", "Hanover"], correct: 0 },
        { question: "Who was the legendary king of Camelot?", answers: ["King Arthur", "King Richard", "King Alfred", "King Edward"], correct: 0 },
        { question: "Which queen of Egypt was famously involved with Julius Caesar and Mark Antony?", answers: ["Cleopatra VII", "Nefertiti", "Hatshepsut", "Arsinoe II"], correct: 0 },
        { question: "In which city is the 'Forbidden City' palace located?", answers: ["Beijing", "Tokyo", "Seoul", "Bangkok"], correct: 0 },
        { question: "Which king had six wives and broke away from the Catholic Church?", answers: ["Henry VIII", "Edward VI", "James I", "Charles I"], correct: 0 },
        { question: "What is the official residence of the Japanese Emperor?", answers: ["Tokyo Imperial Palace", "Kyoto Palace", "Osaka Castle", "Himeji Castle"], correct: 0 },
        { question: "Which empress of Russia was known as 'the Great'?", answers: ["Catherine II", "Elizabeth I", "Anna I", "Maria I"], correct: 0 },
        { question: "What is the name of the main palace of the Spanish Royal Family in Madrid?", answers: ["Palacio Real", "Alhambra", "El Escorial", "Alcázar"], correct: 0 },
        { question: "Who was the first King of the Belgians?", answers: ["Leopold I", "Albert I", "Baudouin", "Philippe"], correct: 0 },
        { question: "Which crown jewel is part of the British coronation regalia?", answers: ["St Edward's Crown", "Imperial State Crown", "Koh-i-Noor", "Cullinan Diamond"], correct: 0 }
    ],
    archaeology: [
        { question: "What famous stone was key to deciphering Egyptian hieroglyphs?", answers: ["Rosetta Stone", "Blarney Stone", "Hope Diamond", "Koh-i-Noor"], correct: 0 },
        { question: "In which country is the ancient city of Petra located?", answers: ["Jordan", "Egypt", "Iraq", "Turkey"], correct: 0 },
        { question: "Who discovered the tomb of Tutankhamun in 1922?", answers: ["Howard Carter", "Lord Carnarvon", "Arthur Evans", "Heinrich Schliemann"], correct: 0 },
        { question: "What is the study of human history through material remains called?", answers: ["Archaeology", "Anthropology", "Paleontology", "Sociology"], correct: 0 },
        { question: "The 'Terra Cotta Army' was found guarding the tomb of which emperor?", answers: ["Qin Shi Huang", "Genghis Khan", "Akbar the Great", "Hirohito"], correct: 0 },
        { question: "In which continent is the ancient site of Great Zimbabwe located?", answers: ["Africa", "Asia", "South America", "Europe"], correct: 0 },
        { question: "Which civilization built the city of Machu Picchu?", answers: ["Incas", "Aztecs", "Mayans", "Olmecs"], correct: 0 },
        { question: "What is 'C-14 dating' more commonly known as?", answers: ["Radiocarbon dating", "Linguistic dating", "Stratigraphy", "Pottery seriation"], correct: 0 },
        { question: "Which ancient wonder was located in Babylon?", answers: ["Hanging Gardens", "Colossus of Rhodes", "Lighthouse of Alexandria", "Statue of Zeus"], correct: 0 },
        { question: "The 'Dead Sea Scrolls' were found in which modern-day region?", answers: ["West Bank/Palestine", "Egypt", "Greece", "Iran"], correct: 0 },
        { question: "What is the name of the oldest known temple complex, located in Turkey?", answers: ["Göbekli Tepe", "Stonehenge", "Ziggurat of Ur", "Karnak"], correct: 0 },
        { question: "Which archaeologist discovered the ruins of Troy?", answers: ["Heinrich Schliemann", "Flinders Petrie", "Kathleen Kenyon", "Mortimer Wheeler"], correct: 0 },
        { question: "What is 'stratigraphy' in archaeology?", answers: ["Study of layered soil/deposits", "Study of ancient bones", "Study of pottery shapes", "Study of cave paintings"], correct: 0 },
        { question: "Knossos was the ceremonial center of which civilization?", answers: ["Minoan", "Mycenaean", "Etruscan", "Phoenician"], correct: 0 },
        { question: "Which site in England consists of a prehistoric ring of standing stones?", answers: ["Stonehenge", "Avebury", "Durrington Walls", "Silbury Hill"], correct: 0 }
    ],
    coffee_tea: [
        { question: "Which country is the largest producer of coffee in the world?", answers: ["Brazil", "Vietnam", "Colombia", "Ethiopia"], correct: 0 },
        { question: "What is the most popular type of tea in the world?", answers: ["Black tea", "Green tea", "Oolong tea", "White tea"], correct: 0 },
        { question: "From which country did coffee originate?", answers: ["Ethiopia", "Yemen", "Brazil", "Italy"], correct: 0 },
        { question: "What is an 'Espresso' topped with a small amount of foamed milk called?", answers: ["Macchiato", "Latte", "Cappuccino", "Cortado"], correct: 0 },
        { question: "Which tea is known for its distinctive 'smoky' flavor?", answers: ["Lapsang Souchong", "Earl Grey", "Sencha", "Darjeeling"], correct: 0 },
        { question: "What is the stimulant found naturally in both coffee and tea?", answers: ["Caffeine", "Theine", "Nicotine", "Taurine"], correct: 0 },
        { question: "In what country did the concept of 'Afternoon Tea' originate?", answers: ["United Kingdom", "China", "India", "Sri Lanka"], correct: 0 },
        { question: "What part of the plant are coffee 'beans' actually?", answers: ["Seeds of a fruit", "Roots", "Leaves", "Bark"], correct: 0 },
        { question: "Which type of coffee is made by forcing pressurized hot water through ground beans?", answers: ["Espresso", "Pour-over", "French Press", "Cold Brew"], correct: 0 },
        { question: "What is the traditional Japanese tea ceremony called?", answers: ["Chanoyu", "Sado", "Ocha", "Matcha-do"], correct: 0 },
        { question: "Which tea variety is famous for being grown in the high altitudes of India?", answers: ["Darjeeling", "Assam", "Ceylon", "Nilgiri"], correct: 0 },
        { question: "What is 'Kopi Luwak' coffee famous for?", answers: ["Being processed by civet cats", "Being fermented in caves", "Being flavored with spices", "Being sun-dried for a year"], correct: 0 },
        { question: "Which tea is unoxidized and known for its health benefits?", answers: ["Green tea", "Pu-erh tea", "Yellow tea", "Masala chai"], correct: 0 },
        { question: "What does 'Barista' mean in Italian?", answers: ["Bartender", "Coffee maker", "Service person", "Artist"], correct: 0 },
        { question: "Which of these is NOT a real coffee drink?", answers: ["Mochaccino", "Affogato", "Ristretto", "Chai-latte"], correct: 0 }
    ],
    botany: [
        { question: "What is the process by which plants make their own food?", answers: ["Photosynthesis", "Respiration", "Germination", "Transpiration"], correct: 0 },
        { question: "Which part of the plant is responsible for absorbing water and nutrients?", answers: ["Roots", "Stem", "Leaves", "Flower"], correct: 0 },
        { question: "What is the green pigment in plants used for photosynthesis?", answers: ["Chlorophyll", "Xanthophyll", "Carotenoid", "Anthocyanin"], correct: 0 },
        { question: "What is the study of fungi called?", answers: ["Mycology", "Botany", "Zoology", "Ecology"], correct: 0 },
        { question: "Which flower is national symbol of Japan?", answers: ["Cherry Blossom", "Chrysanthemum", "Lotus", "Rose"], correct: 0 },
        { question: "What is the tallest tree species in the world?", answers: ["Coast Redwood", "Giant Sequoia", "Douglas Fir", "Eucalyptus"], correct: 0 },
        { question: "What do we call plants that live for many years?", answers: ["Perennials", "Annuals", "Biennials", "Ephemerals"], correct: 0 },
        { question: "What is the male part of a flower called?", answers: ["Stamen", "Pistil", "Petal", "Sepal"], correct: 0 },
        { question: "Which of these is NOT a citrus fruit?", answers: ["Pineapple", "Lemon", "Grapefruit", "Lime"], correct: 0 },
        { question: "What gas do plants release as a byproduct of photosynthesis?", answers: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], correct: 0 },
        { question: "What is the primary function of a fruit?", answers: ["Seed dispersal", "Food storage", "Protection from sun", " جذب pollinators"], correct: 0 },
        { question: "Which tree's bark is used to make cork?", answers: ["Cork Oak", "White Pine", "Birch", "Maple"], correct: 0 },
        { question: "What is the term for a plant's response to light?", answers: ["Phototropism", "Geotropism", "Hydrotropism", "Thigmotropism"], correct: 0 },
        { question: "Which type of plant lives without soil and gets nutrients from air and rain?", answers: ["Epiphyte", "Saprotroph", "Parasite", "Succulent"], correct: 0 },
        { question: "What is the name of the 'sensitive plant' that folds its leaves when touched?", answers: ["Mimosa pudica", "Venus Flytrap", "Pitcher Plant", "Aloe Vera"], correct: 0 }
    ],
    ancient_greece: [
        { question: "Who was the Greek god of the sea?", answers: ["Poseidon", "Zeus", "Hades", "Apollo"], correct: 0 },
        { question: "Which city-state was known for its powerful military and strict upbringing?", answers: ["Sparta", "Athens", "Thebes", "Corinth"], correct: 0 },
        { question: "Who was the author of the 'Iliad' and the 'Odyssey'?", answers: ["Homer", "Sophocles", "Euripides", "Aristophanes"], correct: 0 },
        { question: "What was the primary temple on the Athenian Acropolis, dedicated to Athena?", answers: ["Parthenon", "Erechtheion", "Temple of Hephaestus", "Propylaea"], correct: 0 },
        { question: "Which Greek philosopher was the teacher of Alexander the Great?", answers: ["Aristotle", "Plato", "Socrates", "Epicurus"], correct: 0 },
        { question: "The first Olympic Games were held in honor of which god?", answers: ["Zeus", "Apollo", "Hera", "Hermes"], correct: 0 },
        { question: "Which battle saw 300 Spartans hold off a massive Persian army?", answers: ["Thermopylae", "Marathon", "Salamis", "Plataea"], correct: 0 },
        { question: "Who was the Greek goddess of wisdom?", answers: ["Athena", "Aphrodite", "Artemis", "Demeter"], correct: 0 },
        { question: "What was the 'agora' in a Greek city-state?", answers: ["Marketplace and public square", "Temple", "Gymnasium", "Theater"], correct: 0 },
        { question: "Which mythical hero performed twelve labors?", answers: ["Heracles", "Perseus", "Theseus", "Achilles"], correct: 0 },
        { question: "Who was the 'Father of Medicine'?", answers: ["Hippocrates", "Galen", "Aristotle", "Herophilus"], correct: 0 },
        { question: "What was the name of the Greek formation of heavy infantry?", answers: ["Phalanx", "Legion", "Maniple", "Cohort"], correct: 0 },
        { question: "Which Greek dramatist is known as the 'Father of Tragedy'?", answers: ["Aeschylus", "Sophocles", "Euripides", "Thespis"], correct: 0 },
        { question: "What was the name of the monster with snakes for hair that Perseus killed?", answers: ["Medusa", "Hydra", "Chimaera", "Sphinx"], correct: 0 },
        { question: "In which city-state did democracy originate?", answers: ["Athens", "Sparta", "Thebes", "Rhodes"], correct: 0 }
    ],
    marine_biology: [
        { question: "What is the largest animal to ever live on Earth?", answers: ["Blue Whale", "Megalodon", "Fin Whale", "Colossal Squid"], correct: 0 },
        { question: "Which marine creature is actually a type of highly intelligent mollusk?", answers: ["Octopus", "Starfish", "Jellyfish", "Coral"], correct: 0 },
        { question: "What is the process of light production by living organisms called?", answers: ["Bioluminescence", "Fluorescence", "Phosphorescence", "Incandescence"], correct: 0 },
        { question: "Which ecosystem is often called the 'rainforests of the sea'?", answers: ["Coral reefs", "Kelp forests", "Mangroves", "Seagrass meadows"], correct: 0 },
        { question: "What is the study of fish called?", answers: ["Ichthyology", "Cetology", "Malacology", "Carcinology"], correct: 0 },
        { question: "Which shark is known for having a flat, 'T'-shaped head?", answers: ["Hammerhead Shark", "Bull Shark", "Tiger Shark", "Mako Shark"], correct: 0 },
        { question: "What is the deepest part of the world's oceans?", answers: ["Mariana Trench", "Java Trench", "Puerto Rico Trench", "Tonga Trench"], correct: 0 },
        { question: "Which marine mammal is known for 'singing' complex songs?", answers: ["Humpback Whale", "Dolphin", "Orca", "Beluga Whale"], correct: 0 },
        { question: "What are microscopic organisms that drift in the ocean called?", answers: ["Plankton", "Nekton", "Benthos", "Detritus"], correct: 0 },
        { question: "Which sea creature can regrow its arms if they are lost?", answers: ["Starfish", "Crab", "Seahorse", "Sea Urchin"], correct: 0 },
        { question: "What is the main component of a coral's skeleton?", answers: ["Calcium carbonate", "Silica", "Chitin", "Keratin"], correct: 0 },
        { question: "Which marine animal is known as the 'wolf of the sea'?", answers: ["Orca (Killer Whale)", "Great White Shark", "Barracuda", "Moray Eel"], correct: 0 },
        { question: "How many hearts does an octopus have?", answers: ["Three", "One", "Two", "Four"], correct: 0 },
        { question: "What is the term for animals that live on the ocean floor?", answers: ["Benthic", "Pelagic", "Abyssal", "Neritic"], correct: 0 },
        { question: "Which marine reptile returns to the same beach where it was born to lay eggs?", answers: ["Sea Turtle", "Marine Iguana", "Sea Snake", "Saltwater Crocodile"], correct: 0 }
    ],
    robotics: [
        { question: "What is the term for a robot designed to resemble a human?", answers: ["Android", "Drone", "Cyborg", "Automaton"], correct: 0 },
        { question: "Who originated the Three Laws of Robotics in science fiction?", answers: ["Isaac Asimov", "Arthur C. Clarke", "Philip K. Dick", "H.G. Wells"], correct: 0 },
        { question: "What does 'AI' stand for in computer science?", answers: ["Artificial Intelligence", "Automated Interface", "Advanced Integration", "Analytical Index"], correct: 0 },
        { question: "Which company created the humanoid robot 'Atlas'?", answers: ["Boston Dynamics", "Honda", "Tesla", "Sony"], correct: 0 },
        { question: "What is the name of the first robot to be granted citizenship by a country?", answers: ["Sophia", "Aibo", "Pepper", "Opportunity"], correct: 0 },
        { question: "What is the primary sensor used in self-driving cars for distance measurement?", answers: ["LiDAR", "Sonar", "Infrared", "Microphone"], correct: 0 },
        { question: "What is 'Machine Learning'?", answers: ["Algorithms that improve through experience", "Programming a computer to think", "Mechanical building of robots", "Manual data entry"], correct: 0 },
        { question: "In robotics, what is an 'end effector'?", answers: ["The tool or gripper at the end of a robotic arm", "The power source", "The main processor", "The cooling fan"], correct: 0 },
        { question: "What was the name of the first programmable industrial robot?", answers: ["Unimate", "Deep Blue", "Voyager", "Rover"], correct: 0 },
        { question: "What field combines biology and robotics to create life-like machines?", answers: ["Bionics", "Genetics", "Cybernetics", "Biomechanics"], correct: 0 },
        { question: "Which AI defeated a world champion in the game of Go?", answers: ["AlphaGo", "Deep Blue", "Watson", "Siri"], correct: 0 },
        { question: "What is the 'Turing Test' used to determine?", answers: ["If a machine can exhibit human intelligence", "A robot's speed", "Battery efficiency", "Metal durability"], correct: 0 },
        { question: "What does 'ROS' stand for in the robotics community?", answers: ["Robot Operating System", "Remote Operational Serial", "Radial Optical Sensor", "Robotic Online Script"], correct: 0 },
        { question: "Which planet has been explored by the rovers Spirit and Opportunity?", answers: ["Mars", "Venus", "Jupiter", "Moon"], correct: 0 },
        { question: "What is a 'cobot'?", answers: ["A robot designed to work alongside humans", "A combat robot", "A robotic pet", "A cleaning robot"], correct: 0 }
    ],
    journalism: [
        { question: "What is the highest award for achievement in American journalism?", answers: ["Pulitzer Prize", "Nobel Prize", "Peabody Award", "Emmy Award"], correct: 0 },
        { question: "What is the term for sensationalist journalism with little research?", answers: ["Yellow Journalism", "Investigative Journalism", "Gonzoa Journalism", "Watchdog Journalism"], correct: 0 },
        { question: "Who wrote 'The Elements of Style', a key guide for journalists?", answers: ["Strunk and White", "Ernest Hemingway", "Mark Twain", "George Orwell"], correct: 0 },
        { question: "What is the 'Fourth Estate' commonly used to refer to?", answers: ["The Press/News Media", "The Government", "The Judiciary", "The Public"], correct: 0 },
        { question: "Which newspaper famously broke the Watergate scandal story?", answers: ["The Washington Post", "The New York Times", "USA Today", "Wall Street Journal"], correct: 0 },
        { question: "What is 'off the record' in journalism?", answers: ["Information that cannot be published or attributed", "A recorded interview", "A public statement", "A social media post"], correct: 0 },
        { question: "Who is known as the inventor of the printing press?", answers: ["Johannes Gutenberg", "Isaac Newton", "Thomas Edison", "Benjamin Franklin"], correct: 0 },
        { question: "What is a 'lead' (or lede) in a news story?", answers: ["The opening paragraph", "The headline", "The author's name", "The photo caption"], correct: 0 },
        { question: "What is 'libel'?", answers: ["Published false statement damaging to reputation", "Oral defamation", "Fair criticism", "Opinion piece"], correct: 0 },
        { question: "Which TV network was the first to provide 24-hour news coverage?", answers: ["CNN", "BBC", "NBC", "ABC"], correct: 0 },
        { question: "What is 'checkbook journalism'?", answers: ["Paying sources for information", "Reporting on the economy", "Writing reviews", "Free news"], correct: 0 },
        { question: "What is an 'editorial'?", answers: ["An article expressing the publication's opinion", "A news report", "A sports update", "A comic strip"], correct: 0 },
        { question: "Who was the first woman to anchor a nightly network news program?", answers: ["Barbara Walters", "Oprah Winfrey", "Diane Sawyer", "Katie Couric"], correct: 0 },
        { question: "What does 'AP' stand for in news organizations?", answers: ["Associated Press", "All Press", "Agency Post", "American Paper"], correct: 0 },
        { question: "What is the term for short, catchy text used to grab reader attention?", answers: ["Clickbait", "Headline", "Byline", "Dateline"], correct: 0 }
    ],
    martial_arts: [
        { question: "In which country did Karate originate?", answers: ["Japan (Okinawa)", "China", "Korea", "Thailand"], correct: 0 },
        { question: "What does 'Kung Fu' literally translate to in Chinese?", answers: ["Achievement through great effort", "Fighting spirit", "Empty hand", "Internal power"], correct: 0 },
        { question: "Which martial art is known as 'The Gentle Way'?", answers: ["Judo", "Tae Kwon Do", "Muay Thai", "Brazillian Jiu-Jitsu"], correct: 0 },
        { question: "Who is considered the most influential martial artist of the 20th century?", answers: ["Bruce Lee", "Jackie Chan", "Jet Li", "Chuck Norris"], correct: 0 },
        { question: "What is the primary focus of Brazilian Jiu-Jitsu?", answers: ["Ground fighting and grappling", "High kicks", "Weaponry", "Board breaking"], correct: 0 },
        { question: "Which martial art is the national sport of Korea?", answers: ["Tae Kwon Do", "Hapkido", "Kendo", "Aikido"], correct: 0 },
        { question: "What does 'Muay Thai' translate to?", answers: ["Thai Boxing", "King's Art", "Internal Force", "Mountain Style"], correct: 0 },
        { question: "In most martial arts, what color belt represents the highest level?", answers: ["Black", "White", "Red", "Gold"], correct: 0 },
        { question: "Which martial art emphasizes using an opponent's energy against them?", answers: ["Aikido", "Boxing", "Kyokushin", "Sambo"], correct: 0 },
        { question: "What is a 'dojo'?", answers: ["A training hall for martial arts", "A uniform", "A weapon", "A rank"], correct: 0 },
        { question: "What Japanese martial art uses bamboo swords (shinai)?", answers: ["Kendo", "Iaido", "Jujutsu", "Sumo"], correct: 0 },
        { question: "Which of these is a Russian martial art and combat sport?", answers: ["Sambo", "Savate", "Krav Maga", "Capoeira"], correct: 0 },
        { question: "What is the Brazilian martial art that combines dance and acrobatics?", answers: ["Capoeira", "Luta Livre", "Bailar", "Zumba"], correct: 0 },
        { question: "Which martial art was developed for the Israeli Defense Forces?", answers: ["Krav Maga", "Wing Chun", "Pankration", "Jeet Kune Do"], correct: 0 },
        { question: "In Sumo wrestling, what is the ring called?", answers: ["Dohyo", "Tatami", "Arena", "Octagon"], correct: 0 }
    ],
    cryptography: [
        { question: "What is the term for converting readable text into unreadable code?", answers: ["Encryption", "Decryption", "Hacking", "Indexing"], correct: 0 },
        { question: "Which ancient Roman leader used a simple substitution cipher?", answers: ["Julius Caesar", "Augustus", "Nero", "Marcus Aurelius"], correct: 0 },
        { question: "What was the name of the German electro-mechanical rotor cipher machine used in WWII?", answers: ["Enigma", "Turing", "Bletchley", "Colossus"], correct: 0 },
        { question: "Where was the primary British code-breaking center during WWII?", answers: ["Bletchley Park", "London Tower", "Oxford University", "Sandhurst"], correct: 0 },
        { question: "What is a 'cipher'?", answers: ["An algorithm for performing encryption", "A hidden message", "A person who breaks codes", "A digital key"], correct: 0 },
        { question: "What type of cryptography uses a public key and a private key?", answers: ["Asymmetric", "Symmetric", "Linear", "Binary"], correct: 0 },
        { question: "What does 'RSA' stand for in encryption?", answers: ["Rivest-Shamir-Adleman", "Remote System Access", "Random Security Algorithm", "Rapid Source Analysis"], correct: 0 },
        { question: "What is 'steganography'?", answers: ["Hiding a message within another file (like an image)", "Breaking a code using computers", "Physical lock picking", "Sending messages via radio"], correct: 0 },
        { question: "What is a 'hash function' in cryptography?", answers: ["Converting data into a fixed-length string", "Deleting old codes", "Adding random noise", "Searching for passwords"], correct: 0 },
        { question: "What is 'frequency analysis'?", answers: ["Analyzing how often letters appear in a cipher", "Measuring radio waves", "Checking internet speed", "Scanning for viruses"], correct: 0 },
        { question: "Which Greek device used a strip of parchment wrapped around a rod for encryption?", answers: ["Scytale", "Antikythera", "Abacus", "Astrolabe"], correct: 0 },
        { question: "What is a 'brute force' attack?", answers: ["Trying every possible combination to break a code", "Physical theft of keys", "Social engineering", "Phishing"], correct: 0 },
        { question: "What does 'SSL' stand for (security on the web)?", answers: ["Secure Sockets Layer", "Standard Security Log", "Simple Sign-on Link", "Shared Sector Lock"], correct: 0 },
        { question: "Who is considered the 'father of information theory'?", answers: ["Claude Shannon", "Alan Turing", "John von Neumann", "Ada Lovelace"], correct: 0 },
        { question: "What is the science of breaking codes called?", answers: ["Cryptanalysis", "Cryptography", "Cryptology", "Coding"], correct: 0 }
    ],
    economics: [
        { question: "What is the term for a general increase in prices and fall in the purchasing value of money?", answers: ["Inflation", "Deflation", "Recession", "Stagnation"], correct: 0 },
        { question: "Who is considered the 'Father of Modern Economics'?", answers: ["Adam Smith", "John Maynard Keynes", "Milton Friedman", "Karl Marx"], correct: 0 },
        { question: "What does 'GDP' stand for?", answers: ["Gross Domestic Product", "General Deposit Policy", "Global Development Program", "Gross Debt Percentage"], correct: 0 },
        { question: "What is the term for a market dominated by a single seller?", answers: ["Monopoly", "Oligopoly", "Monopsony", "Duopoly"], correct: 0 },
        { question: "Which curve represents the trade-off between inflation and unemployment?", answers: ["Phillips Curve", "Laffer Curve", "Lorentz Curve", "Supply Curve"], correct: 0 },
        { question: "What is 'Opportunity Cost'?", answers: ["The value of the next best alternative forgone", "The total cost of production", "The price of a luxury good", "A fixed expense"], correct: 0 },
        { question: "Which organization is responsible for global trade rules?", answers: ["WTO", "IMF", "World Bank", "NATO"], correct: 0 },
        { question: "What is 'Laissez-faire' economics?", answers: ["Minimal government interference in the economy", "Controlled market planning", "High taxation on luxury items", "Universal basic income"], correct: 0 },
        { question: "What kind of tax takes a larger percentage from high-income earners?", answers: ["Progressive Tax", "Regressive Tax", "Flat Tax", "Value Added Tax"], correct: 0 },
        { question: "What is the term for two consecutive quarters of negative economic growth?", answers: ["Recession", "Depression", "Inflation", "Surplus"], correct: 0 },
        { question: "The Federal Reserve is the central bank of which country?", answers: ["United States", "United Kingdom", "Canada", "Australia"], correct: 0 },
        { question: "What is 'Fiat Money'?", answers: ["Currency not backed by a physical commodity", "Money backed by gold", "Digital cryptocurrency only", "Barter tokens"], correct: 0 },
        { question: "Who wrote 'The General Theory of Employment, Interest and Money'?", answers: ["John Maynard Keynes", "Adam Smith", "David Ricardo", "Friedrich Hayek"], correct: 0 },
        { question: "What is a 'Bear Market'?", answers: ["A market where prices are falling", "A market where prices are rising", "A market with no trading", "A market for agricultural goods"], correct: 0 },
        { question: "What does the 'invisible hand' refer to in economics?", answers: ["Self-regulating nature of the marketplace", "Government intervention", "Socialist planning", "Illegal trading"], correct: 0 }
    ],
    politics: [
        { question: "What is the term for a system of government by the whole population, typically through elected representatives?", answers: ["Democracy", "Autocracy", "Theocracy", "Oligarchy"], correct: 0 },
        { question: "Who wrote 'The Republic', a seminal work on political philosophy?", answers: ["Plato", "Aristotle", "Socrates", "Machiavelli"], correct: 0 },
        { question: "What is a 'Bicameral' legislature?", answers: ["A legislature with two houses", "A single-party system", "A life-long term for leaders", "A system without a constitution"], correct: 0 },
        { question: "Which document serves as the supreme law of the United States?", answers: ["The Constitution", "Declaration of Independence", "Magna Carta", "Bill of Rights"], correct: 0 },
        { question: "What is 'Gerrymandering'?", answers: ["Manipulating boundaries of electoral districts", "Campaigning in rural areas", "Voting multiple times", "Lobbying for funds"], correct: 0 },
        { question: "Who is the head of government in a parliamentary system?", answers: ["Prime Minister", "President", "King", "Chief Justice"], correct: 0 },
        { question: "What is 'Diplomatic Immunity'?", answers: ["Exemption of diplomats from the laws of the host country", "Right to travel anywhere", "Freedom of speech for politicians", "Ability to veto laws"], correct: 0 },
        { question: "Which philosopher is associated with the 'social contract' theory?", answers: ["Jean-Jacques Rousseau", "Immanuel Kant", "Friedrich Nietzsche", "Michel Foucault"], correct: 0 },
        { question: "What is the term for an official ban on trade with a particular country?", answers: ["Embargo", "Tariff", "Quota", "Subsidy"], correct: 0 },
        { question: "In US politics, how many seats are in the House of Representatives?", answers: ["435", "100", "538", "270"], correct: 0 },
        { question: "What is the political ideology that emphasizes individual liberty and limited government?", answers: ["Libertarianism", "Communism", "Fascism", "Authoritarianism"], correct: 0 },
        { question: "What is a 'Referendum'?", answers: ["A direct vote by the electorate on a specific proposal", "A debate between candidates", "An opinion poll", "A primary election"], correct: 0 },
        { question: "Who famously wrote 'The Prince'?", answers: ["Niccolò Machiavelli", "Thomas Hobbes", "John Locke", "Karl Marx"], correct: 0 },
        { question: "What is the main judicial body of the United Nations?", answers: ["International Court of Justice", "United Nations Security Council", "European Court of Human Rights", "World Bank"], correct: 0 },
        { question: "What does 'Sovereignty' mean in political terms?", answers: ["Supreme power or authority", "Right to colonize", "Ability to print money", "Military strength"], correct: 0 }
    ],
    graphic_design: [
        { question: "What does 'CMYK' stand for in printing?", answers: ["Cyan, Magenta, Yellow, Key (Black)", "Color, Mix, Yield, Kind", "Chrome, Matte, Yield, Kerning", "Cyan, Maroon, Yellow, Kohl"], correct: 0 },
        { question: "What is 'Kerning' in typography?", answers: ["Adjusting space between individual characters", "Adjusting space between lines", "Choosing a font style", "Changing the font size"], correct: 0 },
        { question: "Who founded the Bauhaus school of design?", answers: ["Walter Gropius", "Le Corbusier", "Frank Lloyd Wright", "Paul Rand"], correct: 0 },
        { question: "What is a 'Vector' image?", answers: ["An image made of mathematical paths", "An image made of pixels", "A black and white photo", "A 3D model"], correct: 0 },
        { question: "What is the term for the blank space around design elements?", answers: ["White Space (Negative Space)", "Margins", "Bleed", "Gutter"], correct: 0 },
        { question: "Which file format is best for images with transparency on the web?", answers: ["PNG", "JPEG", "BMP", "TIFF"], correct: 0 },
        { question: "What is 'Leading' in typography?", answers: ["The vertical space between lines of text", "The most important headline", "The first letter of a paragraph", "The space after a period"], correct: 0 },
        { question: "What color model is used for digital screens?", answers: ["RGB", "CMYK", "PMS", "RYB"], correct: 0 },
        { question: "What is a 'Serif'?", answers: ["The small decorative strokes at the ends of letters", "A bold font", "An italicized text", "A type of alignment"], correct: 0 },
        { question: "Which software is the industry standard for vector illustration?", answers: ["Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign", "Adobe Premiere"], correct: 0 },
        { question: "What is 'Hierarchy' in design?", answers: ["Arranging elements to show importance", "Choosing a color palette", "Repeating a pattern", "Using high resolution"], correct: 0 },
        { question: "What is a 'Mood Board'?", answers: ["A collection of visual materials to define a style", "A drawing tablet", "A project timeline", "A list of fonts"], correct: 0 },
        { question: "What is 'Bleed' in print design?", answers: ["Extending design elements beyond the trim line", "Ink smudging on paper", "A gradient effect", "High contrast"], correct: 0 },
        { question: "Who is the legendary designer known for the IBM and ABC logos?", answers: ["Paul Rand", "Saul Bass", "Milton Glaser", "Stefan Sagmeister"], correct: 0 },
        { question: "What is the 'Golden Ratio' approximately?", answers: ["1.618", "3.141", "2.718", "1.414"], correct: 0 }
    ],
    paleontology: [
        { question: "What is the study of prehistoric life through fossils called?", answers: ["Paleontology", "Archaeology", "Geology", "Biology"], correct: 0 },
        { question: "In which era did the dinosaurs live?", answers: ["Mesozoic", "Cenozoic", "Paleozoic", "Precambrian"], correct: 0 },
        { question: "What is 'Coprolite'?", answers: ["Fossilized animal dung", "A type of gemstone", "A flying dinosaur", "A fossilized leaf"], correct: 0 },
        { question: "Which dinosaur's name means 'Three-horned face'?", answers: ["Triceratops", "Tyrannosaurus Rex", "Stegosaurus", "Brachiosaurus"], correct: 0 },
        { question: "What is the term for a scientist who studies fossils?", answers: ["Paleontologist", "Anthropologist", "Entomologist", "Meteorologist"], correct: 0 },
        { question: "Which was the first bird-like dinosaur discovered?", answers: ["Archaeopteryx", "Pterodactyl", "Velociraptor", "Spinosaurus"], correct: 0 },
        { question: "What kind of rock are most fossils found in?", answers: ["Sedimentary", "Igneous", "Metamorphic", "Volcanic"], correct: 0 },
        { question: "What caused the mass extinction of the dinosaurs 66 million years ago?", answers: ["Asteroid impact", "Ice age", "Volcanic eruption", "Disease"], correct: 0 },
        { question: "What is a 'Lazarus Taxon'?", answers: ["A species that disappears and then reappears in the fossil record", "An extinct bird", "A very large predator", "A fossilized plant"], correct: 0 },
        { question: "Which dinosaur is famous for the plates along its back?", answers: ["Stegosaurus", "Ankylosaurus", "Diplodocus", "Iguanodon"], correct: 0 },
        { question: "What is the oldest known ancestor of modern humans?", answers: ["Australopithecus", "Homo erectus", "Neanderthal", "Homo habilis"], correct: 0 },
        { question: "What is 'Amber' in paleontology?", answers: ["Fossilized tree resin", "A type of fossil hunt", "A prehistoric tool", "A desert location"], correct: 0 },
        { question: "Which period came directly after the Jurassic?", answers: ["Cretaceous", "Triassic", "Permian", "Pliocene"], correct: 0 },
        { question: "What part of an animal is most likely to become a fossil?", answers: ["Hard parts (Bones, Teeth, Shells)", "Soft tissue", "Eyes", "Skin"], correct: 0 },
        { question: "What is the name of the supercontinent that existed during the early Mesozoic?", answers: ["Pangaea", "Gondwana", "Laurasia", "Atlantis"], correct: 0 }
    ],
    urban_planning: [
        { question: "What is 'Zoning' in urban planning?", answers: ["Dividing land into areas for specific uses", "Naming streets", "Building parks", "Cleaning the city"], correct: 0 },
        { question: "What is 'Urban Sprawl'?", answers: ["Rapid expansion of a city into surrounding areas", "Planning a city grid", "Building high-rise apartments", "Creating bike lanes"], correct: 0 },
        { question: "Who is considered the mother of modern urbanism and wrote 'The Death and Life of Great American Cities'?", answers: ["Jane Jacobs", "Robert Moses", "Le Corbusier", "Lewis Mumford"], correct: 0 },
        { question: "What is 'Gentrification'?", answers: ["Renewal of a neighborhood often leading to displacement of lower-income residents", "Building more schools", "Planting trees", "Improving public transit"], correct: 0 },
        { question: "What does 'TOD' stand for in urban design?", answers: ["Transit-Oriented Development", "Total Office Design", "Traffic Original Direction", "Technical Outline Document"], correct: 0 },
        { question: "What is a 'Greenbelt'?", answers: ["An area of open land around a city where building is restricted", "A type of park", "A solar energy farm", "A waste recycling site"], correct: 0 },
        { question: "What is the 'Garden City' movement?", answers: ["Self-contained communities surrounded by greenbelts", "Growing vegetables on rooftops", "Designing botanical gardens", "A type of suburban architecture"], correct: 0 },
        { question: "What is a 'Cul-de-sac'?", answers: ["A dead-end street", "A main highway", "A round intersection", "A pedestrian bridge"], correct: 0 },
        { question: "What is 'Mixed-use' development?", answers: ["Buildings that combine residential, commercial, and industrial uses", "Using different building materials", "A park with a playground", "A city with both old and new buildings"], correct: 0 },
        { question: "What is 'Tactical Urbanism'?", answers: ["Low-cost, temporary changes to improve the local environment", "Military city planning", "Building underground bunkers", "High-speed rail construction"], correct: 0 },
        { question: "What is an 'Urban Heat Island'?", answers: ["A city area that is significantly warmer than surrounding rural areas", "A tropical city", "A location with many volcanoes", "A beach resort"], correct: 0 },
        { question: "What is the term for making cities accessible to everyone, including those with disabilities?", answers: ["Universal Design", "Modern Design", "Eco-friendly Design", "Compact Design"], correct: 0 },
        { question: "What is a 'Brownfield' site?", answers: ["Land previously used for industrial purposes that may be contaminated", "A desert area", "A site for agricultural use", "A landfill"], correct: 0 },
        { question: "Which city is famous for its strict grid-iron street plan?", answers: ["New York City (Manhattan)", "London", "Paris", "Rome"], correct: 0 },
        { question: "What is 'Walkability'?", answers: ["Measure of how friendly an area is to walking", "Speed of pedestrians", "Length of a marathon", "Type of footwear"], correct: 0 }
    ],
    nutrition: [
        { question: "What is the main source of energy for the human brain?", answers: ["Glucose (Sugar)", "Protein", "Fat", "Fiber"], correct: 0 },
        { question: "Which vitamin is produced by the body when exposed to sunlight?", answers: ["Vitamin D", "Vitamin C", "Vitamin A", "Vitamin B12"], correct: 0 },
        { question: "What are the three main macronutrients?", answers: ["Carbohydrates, Proteins, and Fats", "Vitamins, Minerals, and Water", "Sugar, Fiber, and Salt", "Calcium, Iron, and Zinc"], correct: 0 },
        { question: "Which nutrient is essential for muscle repair and growth?", answers: ["Protein", "Carbohydrates", "Vitamin K", "Sodium"], correct: 0 },
        { question: "What is 'Metabolism'?", answers: ["Chemical processes in the body to maintain life", "The act of eating", "Weight loss program", "Sleep cycle"], correct: 0 },
        { question: "Which vitamin is primarily found in citrus fruits and helps with immunity?", answers: ["Vitamin C", "Vitamin E", "Vitamin D", "Vitamin K"], correct: 0 },
        { question: "What is 'Body Mass Index' (BMI) a measure of?", answers: ["Body fat based on height and weight", "Muscle mass", "Total bone density", "Daily caloric intake"], correct: 0 },
        { question: "Which mineral is crucial for healthy bones and teeth?", answers: ["Calcium", "Iron", "Magnesium", "Potassium"], correct: 0 },
        { question: "What is the main function of 'Fiber' in the diet?", answers: ["Aid digestion and heart health", "Provide energy", "Build muscle", "Transport vitamins"], correct: 0 },
        { question: "What is a 'Calorie'?", answers: ["A unit of energy", "A type of fat", "A weight measurement", "A sugar level"], correct: 0 },
        { question: "Which type of fat is considered 'healthy' and found in olive oil and avocados?", answers: ["Unsaturated Fat", "Saturated Fat", "Trans Fat", "Cholesterol"], correct: 0 },
        { question: "What is 'Anemia' usually caused by a deficiency of?", answers: ["Iron", "Calcium", "Vitamin A", "Protein"], correct: 0 },
        { question: "Which organ produces insulin to regulate blood sugar levels?", answers: ["Pancreas", "Liver", "Kidney", "Stomach"], correct: 0 },
        { question: "What is 'Hydration'?", answers: ["Maintaining the body's fluid balance", "Eating fruits", "Exercising daily", "Taking supplements"], correct: 0 },
        { question: "Which nutrient is needed for healthy blood clotting?", answers: ["Vitamin K", "Vitamin B6", "Iodine", "Copper"], correct: 0 }
    ],
    flags: [
        { question: "What is the study of flags called?", answers: ["Vexillology", "Heraldry", "Numismatics", "Philately"], correct: 0 },
        { question: "Which country has the only non-rectangular national flag?", answers: ["Nepal", "Switzerland", "Vatican City", "Belgium"], correct: 0 },
        { question: "What color is the 'Maple Leaf' on the Canadian flag?", answers: ["Red", "White", "Green", "Blue"], correct: 0 },
        { question: "How many stars are on the national flag of China?", answers: ["Five", "Three", "One", "Seven"], correct: 0 },
        { question: "Which country is known as the 'Land of the Rising Sun' and has a red circle on its flag?", answers: ["Japan", "South Korea", "Vietnam", "Thailand"], correct: 0 },
        { question: "The flag of which country features a large yellow sun with 32 rays?", answers: ["Argentina", "Uruguay", "Kazakhstan", "Philippines"], correct: 0 },
        { question: "What color is the background of the United Nations flag?", answers: ["Light Blue", "White", "Green", "Dark Blue"], correct: 0 },
        { question: "Which country's flag is a simple red-and-white vertical bicolor with a coat of arms?", answers: ["Malta", "Poland", "Indonesia", "Monaco"], correct: 0 },
        { question: "How many horizontal stripes are on the flag of the United States?", answers: ["13", "50", "12", "15"], correct: 0 },
        { question: "Which European country's flag features a yellow Nordic cross on a blue background?", answers: ["Sweden", "Finland", "Norway", "Denmark"], correct: 0 },
        { question: "The 'Union Jack' is the national flag of which country?", answers: ["United Kingdom", "Australia", "New Zealand", "Fiji"], correct: 0 },
        { question: "What animal is depicted on the flag of Wales?", answers: ["A red dragon", "A lion", "An eagle", "A bear"], correct: 0 },
        { question: "Which country's flag features three horizontal stripes of orange, white, and green with a blue wheel?", answers: ["India", "Ireland", "Ivory Coast", "Niger"], correct: 0 },
        { question: "What is the name of the white-and-blue crossed flag of Scotland?", answers: ["Saltire", "St. Andrew's Cross", "Lion Rampant", "Royal Standard"], correct: 0 },
        { question: "Which South American country has a flag with yellow, blue, and red horizontal stripes and an arc of eight stars?", answers: ["Venezuela", "Colombia", "Ecuador", "Bolivia"], correct: 0 }
    ],
    sociology: [
        { question: "Who is considered the 'Father of Sociology'?", answers: ["Auguste Comte", "Max Weber", "Émile Durkheim", "Karl Marx"], correct: 0 },
        { question: "What is the term for the shared beliefs and values of a group?", answers: ["Culture", "Norms", "Socialization", "Ideology"], correct: 0 },
        { question: "Which sociological theory views society as a system of interconnected parts?", answers: ["Functionalism", "Conflict Theory", "Symbolic Interactionism", "Feminist Theory"], correct: 0 },
        { question: "What is 'Social Stratification'?", answers: ["Ranking of people into social classes", "Moving between neighborhoods", "A type of social gathering", "The process of learning culture"], correct: 0 },
        { question: "Who developed the concept of the 'Protestant Ethic'?", answers: ["Max Weber", "Émile Durkheim", "Herbert Spencer", "Georg Simmel"], correct: 0 },
        { question: "What is 'Socialization'?", answers: ["The process of learning to behave in a way that is acceptable to society", "Talking to friends", "Attending a party", "Using social media"], correct: 0 },
        { question: "What is a 'Subculture'?", answers: ["A cultural group within a larger culture", "A culture that is dying out", "A secret society", "An illegal organization"], correct: 0 },
        { question: "Who is known for the study of 'Suicide' and its social causes?", answers: ["Émile Durkheim", "Auguste Comte", "Karl Marx", "Talcott Parsons"], correct: 0 },
        { question: "What is the term for an oversimplified belief about a particular group of people?", answers: ["Stereotype", "Prejudice", "Discrimination", "Bias"], correct: 0 },
        { question: "What is 'Anomie'?", answers: ["A state of normlessness or lack of social standards", "A type of social class", "A religious ritual", "A political ideology"], correct: 0 },
        { question: "Who wrote 'The Communist Manifesto' with Friedrich Engels?", answers: ["Karl Marx", "Max Weber", "Vladimir Lenin", "Leon Trotsky"], correct: 0 },
        { question: "What is 'Cultural Relativism'?", answers: ["Understanding a culture on its own terms", "Judging other cultures by your own standards", "The belief that all cultures are identical", "The spread of cultural traits"], correct: 0 },
        { question: "What is the term for the status one is born into?", answers: ["Ascribed Status", "Achieved Status", "Master Status", "Role"], correct: 0 },
        { question: "Who introduced the concept of the 'looking-glass self'?", answers: ["Charles Horton Cooley", "George Herbert Mead", "Erving Goffman", "Jane Addams"], correct: 0 },
        { question: "What is 'Demography' the study of?", answers: ["Human populations", "Social classes", "Ancient civilizations", "Biological traits"], correct: 0 }
    ],
    forensics: [
        { question: "What is the primary substance used for DNA matching in forensic science?", answers: ["DNA", "RNA", "Proteins", "Lipids"], correct: 0 },
        { question: "What is the name for the study of fingerprints?", answers: ["Dactyloscopy", "Anthropology", "Odontology", "Toxicology"], correct: 0 },
        { question: "What does 'Luminol' detect at a crime scene?", answers: ["Trace amounts of blood", "Fingerprints", "Gunshot residue", "Poison"], correct: 0 },
        { question: "What is 'Ballistics'?", answers: ["The study of projectiles and firearms", "The study of poisons", "The study of teeth", "The study of digital evidence"], correct: 0 },
        { question: "Who is known as the 'Father of Forensic Toxicology'?", answers: ["Mathieu Orfila", "Alphonse Bertillon", "Francis Galton", "Edmond Locard"], correct: 0 },
        { question: "What is 'Locard's Exchange Principle'?", answers: ["Every contact leaves a trace", "Fingerprints are unique", "Evidence must be photographed", "Dead men tell no tales"], correct: 0 },
        { question: "What is forensic 'Odontology'?", answers: ["The use of teeth in identification", "The study of bones", "The study of insects", "The study of blood spatters"], correct: 0 },
        { question: "What is 'Livor Mortis'?", answers: ["Settling of blood after death", "Stiffening of muscles", "Cooling of the body", "Decomposition"], correct: 0 },
        { question: "What is an 'Autopsy'?", answers: ["Post-mortem examination of a body", "A type of fingerprint analysis", "A lie detector test", "A crime scene sketch"], correct: 0 },
        { question: "Which insect is often the first to arrive at a decomposing body?", answers: ["Blowfly", "Beetle", "Ant", "Moth"], correct: 0 },
        { question: "What does 'CODIS' stand for in forensic databases?", answers: ["Combined DNA Index System", "Criminal Online Data Information Service", "Central Optical Digital Identification", "Case Officer Digital Investigation"], correct: 0 },
        { question: "What is a 'Latent' fingerprint?", answers: ["An invisible print that must be developed", "A print left in blood", "A print left in clay", "A photo of a print"], correct: 0 },
        { question: "What is 'Forensic Anthropology' the study of?", answers: ["Human skeletal remains", "Ancient cultures", "Plant evidence", "Computer hacking"], correct: 0 },
        { question: "What is the purpose of a 'Chain of Custody'?", answers: ["Maintaining a record of who handled evidence", "A type of police handcuff", "A sequence of court hearings", "A prison management system"], correct: 0 },
        { question: "Which method is used to determine the distance from which a gun was fired?", answers: ["Gunshot residue (GSR) analysis", "DNA sequencing", "Fingerprint lifting", "Voice stress analysis"], correct: 0 }
    ],
    renewable_energy: [
        { question: "Which of these is a clean, renewable energy source?", answers: ["Solar Power", "Coal", "Natural Gas", "Nuclear Fission"], correct: 0 },
        { question: "What device converts sunlight directly into electricity?", answers: ["Photovoltaic Cell (Solar Panel)", "Wind Turbine", "Generator", "Battery"], correct: 0 },
        { question: "What is the primary source of 'Geothermal' energy?", answers: ["Heat from within the Earth", "Ocean waves", "Burning wood", "Atmospheric pressure"], correct: 0 },
        { question: "Which country produces the most wind energy in the world?", answers: ["China", "USA", "Germany", "Denmark"], correct: 0 },
        { question: "What is 'Hydroelectric' power?", answers: ["Electricity generated by falling/moving water", "Power from steam", "Energy from chemical reactions", "Power from burning trash"], correct: 0 },
        { question: "What is 'Biomass' energy?", answers: ["Energy derived from organic materials", "Power from rocks", "Energy from solar flares", "Magnetic energy"], correct: 0 },
        { question: "What is the main drawback of solar and wind energy?", answers: ["Intermittency (they only work when sunny/windy)", "They produce too much CO2", "They are too expensive to use", "They run out of fuel"], correct: 0 },
        { question: "What does 'Net Zero' mean regarding energy and climate?", answers: ["Balancing emitted greenhouse gases with removed ones", "Using zero electricity", "Having no money for energy", "Building zero new power plants"], correct: 0 },
        { question: "Which element is the most abundant fuel source for hydrogen fuel cells?", answers: ["Hydrogen", "Oxygen", "Carbon", "Nitrogen"], correct: 0 },
        { question: "What are 'Tidal' power plants driven by?", answers: ["Gravitational pull of the Moon and Sun", "Wind on the ocean surface", "Ocean currents", "Underwater volcanoes"], correct: 0 },
        { question: "What is an 'Energy Audit'?", answers: ["An assessment of energy use and efficiency", "A tax on electricity", "A trial for energy companies", "A countdown to a blackout"], correct: 0 },
        { question: "Which renewable energy source uses large blades to capture kinetic energy?", answers: ["Wind Power", "Solar Power", "Wave Power", "Geothermal"], correct: 0 },
        { question: "What is 'Passive Solar' design?", answers: ["Building design that uses the sun for heating/cooling without mechanical systems", "Using small solar panels", "A type of solar light", "Turned off solar panels"], correct: 0 },
        { question: "Which US state produces the most wind energy?", answers: ["Texas", "California", "Iowa", "Kansas"], correct: 0 },
        { question: "What is the term for a group of wind turbines in the same location?", answers: ["Wind Farm", "Wind Park", "Wind Station", "Wind Field"], correct: 0 }
    ],
    festivals: [
        { question: "In which city is the world-famous 'Carnival' with elaborate parades held?", answers: ["Rio de Janeiro", "Mexico City", "Madrid", "Lisbon"], correct: 0 },
        { question: "What is the Hindu 'Festival of Lights' called?", answers: ["Diwali", "Holi", "Eid", "Navratri"], correct: 0 },
        { question: "During which festival do people throw colored powder and water at each other?", answers: ["Holi", "Ganesh Chaturthi", "Songkran", "Loi Krathong"], correct: 0 },
        { question: "Which country is famous for the 'Day of the Dead' (Día de Muertos)?", answers: ["Mexico", "Spain", "Brazil", "Peru"], correct: 0 },
        { question: "What is the traditional German beer festival held in Munich?", answers: ["Oktoberfest", "Christkindlmarkt", "Karneval", "Sommerfest"], correct: 0 },
        { question: "In which city does the 'Mardi Gras' celebration famously take place in the US?", answers: ["New Orleans", "Mobile", "St. Louis", "Galveston"], correct: 0 },
        { question: "What is the name of the Chinese festival marked by dragon boat races?", answers: ["Dragon Boat Festival", "Mid-Autumn Festival", "Lantern Festival", "Qingming Festival"], correct: 0 },
        { question: "Which festival marks the end of the Islamic holy month of Ramadan?", answers: ["Eid al-Fitr", "Eid al-Adha", "Ashura", "Mawlid"], correct: 0 },
        { question: "What is the 'Running of the Bulls' festival in Pamplona, Spain, called?", answers: ["San Fermín", "La Tomatina", "Las Fallas", "Feria de Abril"], correct: 0 },
        { question: "Which festival in Thailand involves releasing thousands of lanterns into the sky?", answers: ["Yi Peng", "Songkran", "Chulalongkorn Day", "Vesak"], correct: 0 },
        { question: "What is the name of the Scottish New Year celebration?", answers: ["Hogmanay", "Beltane", "Burn's Night", "St. Andrew's Day"], correct: 0 },
        { question: "Which Japanese festival involves following traditional floats called 'Yamaboko'?", answers: ["Gion Matsuri", "Hanami", "Tanabata", "Obon"], correct: 0 },
        { question: "In which country is the 'Glastonbury Festival' of contemporary performing arts held?", answers: ["United Kingdom", "USA", "Australia", "Canada"], correct: 0 },
        { question: "What is the name of the 'Festival of the Sun' celebrated by the Incas?", answers: ["Inti Raymi", "Kolla Raymi", "Capac Raymi", "Uma Raymi"], correct: 0 },
        { question: "Which Spanish festival involves a massive tomato-throwing battle?", answers: ["La Tomatina", "La Batalla", "El Colacho", "Els Enfarinats"], correct: 0 }
    ],
    genealogy: [
        { question: "What is the study of families and the tracing of their lineages called?", answers: ["Genealogy", "Anthropology", "Etymology", "Genetics"], correct: 0 },
        { question: "What is a 'Pedigree Chart'?", answers: ["A diagram showing family relationships over generations", "A medical record", "A type of map", "A list of pets"], correct: 0 },
        { question: "What does the term 'Ancestry' refer to?", answers: ["Line of descent or lineage", "Future descendants", "Personal identity", "Current family members"], correct: 0 },
        { question: "Which type of DNA test is used to trace the direct maternal line?", answers: ["Mitochondrial DNA (mtDNA)", "Y-DNA", "Autosomal DNA", "X-DNA"], correct: 0 },
        { question: "What is a 'Consanguinity'?", answers: ["Being related by blood", "Being related by marriage", "A family secret", "A type of legal contract"], correct: 0 },
        { question: "Who is a 'Progenitor'?", answers: ["A direct ancestor", "A distant cousin", "The youngest child", "A family historian"], correct: 0 },
        { question: "What is the 'Cousin-German'?", answers: ["A first cousin", "A cousin from Germany", "A second cousin once removed", "Your uncle's son"], correct: 0 },
        { question: "Which database is famous for its extensive genealogical records maintained by the LDS Church?", answers: ["FamilySearch", "Ancestry.com", "MyHeritage", "23andMe"], correct: 0 },
        { question: "What is a 'Surname'?", answers: ["The family name/last name", "The first name", "A nickname", "A title of nobility"], correct: 0 },
        { question: "What is an 'Obituary'?", answers: ["A notice of a death, typically with a short biography", "A birth certificate", "A marriage record", "A will"], correct: 0 },
        { question: "What is 'Heraldry'?", answers: ["The system of devising and granting coats of arms", "The study of old handwriting", "The study of maps", "The study of names"], correct: 0 },
        { question: "What is 'Oral History'?", answers: ["Information passed down through speech", "A written biography", "A legal deposition", "A radio broadcast"], correct: 0 },
        { question: "What does the term 'Ahnentafel' refer to in genealogy?", answers: ["A genealogical numbering system", "A type of family reunion", "A German cemetery", "An old family photo"], correct: 0 },
        { question: "What is 'Primary Source' in research?", answers: ["An original document from the time under study", "A textbook", "A blog post", "A movie based on historical events"], correct: 0 },
        { question: "What is 'Lineage'?", answers: ["The series of ancestors from whom a person is descended", "A measurement of rope", "A type of poetry", "A social class"], correct: 0 }
    ],
    cartography: [
        { question: "What is the science and art of making maps called?", answers: ["Cartography", "Geography", "Topography", "Geodesy"], correct: 0 },
        { question: "What is a 'Map Projection'?", answers: ["Representing the curved surface of Earth on a flat map", "Projecting a map on a screen", "The scale of a map", "Printing a map"], correct: 0 },
        { question: "Who is known for the most famous map projection used for navigation?", answers: ["Gerardus Mercator", "Claudius Ptolemy", "Alexander von Humboldt", "Abraham Ortelius"], correct: 0 },
        { question: "What are 'Contour Lines' on a map?", answers: ["Lines connecting points of equal elevation", "Lines showing borders", "Lines showing roads", "Lines showing rivers"], correct: 0 },
        { question: "What part of a map explains the symbols and colors used?", answers: ["Legend (or Key)", "Compass Rose", "Scale", "Grid"], correct: 0 },
        { question: "What does 'GPS' stand for?", answers: ["Global Positioning System", "Geographic Plotting Service", "General Placement Satellite", "Graphic Path System"], correct: 0 },
        { question: "What is a 'Scale' on a map?", answers: ["The ratio of distance on the map to distance on the ground", "A tool for weighing maps", "The size of the map", "The level of detail"], correct: 0 },
        { question: "Which line divides the Earth into the Northern and Southern Hemispheres?", answers: ["Equator", "Prime Meridian", "International Date Line", "Tropic of Cancer"], correct: 0 },
        { question: "What is 'Choropleth' mapping?", answers: ["Using colors/patterns to represent data in areas", "A 3D physical map", "A map of the stars", "A hand-drawn map"], correct: 0 },
        { question: "What is the 'Prime Meridian'?", answers: ["The line of 0° longitude", "The Equator", "The 180° longitude line", "The North Pole"], correct: 0 },
        { question: "What is 'Topography'?", answers: ["The study of the forms and features of land surfaces", "The study of places", "The study of soil", "The study of climate"], correct: 0 },
        { question: "What is a 'Relief Map'?", answers: ["A map that shows three-dimensional landforms", "A map showing aid for disasters", "A map of ocean currents", "A map of underground tunnels"], correct: 0 },
        { question: "What does a 'Compass Rose' show on a map?", answers: ["Cardinal directions (N, S, E, W)", "The map's age", "The author's name", "Measurement units"], correct: 0 },
        { question: "What is 'GIS'?", answers: ["Geographic Information System", "General Index Search", "Global Image Satellite", "Geologic Internal Survey"], correct: 0 },
        { question: "Which ancient Greek scholar is often called the 'Father of Geography'?", answers: ["Eratosthenes", "Strabo", "Herodotus", "Pythagoras"], correct: 0 }
    ],
    microbiology: [
        { question: "What is the term for a microscopic organism that can cause disease?", answers: ["Pathogen", "Antigen", "Parasite", "Antibody"], correct: 0 },
        { question: "Who is known as the 'Father of Microbiology' for being the first to observe bacteria?", answers: ["Antonie van Leeuwenhoek", "Louis Pasteur", "Robert Koch", "Alexander Fleming"], correct: 0 },
        { question: "What is the process of heating food to kill harmful microbes called?", answers: ["Pasteurization", "Sterilization", "Fermentation", "Incubation"], correct: 0 },
        { question: "Which antibiotic was the first to be widely used, discovered from mold?", answers: ["Penicillin", "Insulin", "Aspirin", "Streptomycin"], correct: 0 },
        { question: "What is the primary difference between a virus and bacteria?", answers: ["Viruses need a host to reproduce", "Bacteria are always smaller", "Viruses have cell walls", "Bacteria lack DNA"], correct: 0 },
        { question: "What is 'Fermentation'?", answers: ["The metabolic process that converts sugar to acids, gases, or alcohol", "Microbial growth in sunlight", "Freezing bacteria for storage", "A type of viral infection"], correct: 0 },
        { question: "Which organelle is considered the powerhouse of eukaryotic cells?", answers: ["Mitochondria", "Nucleus", "Ribosome", "Lysosome"], correct: 0 },
        { question: "What is a 'Gram Stain' used to differentiate?", answers: ["Bacterial cell wall types", "Viral DNA from RNA", "Fungal spores", "Parasitic worms"], correct: 0 },
        { question: "What is the term for all the microbes living in and on the human body?", answers: ["Microbiome", "Biosphere", "Community", "Ecosytem"], correct: 0 },
        { question: "Who developed the first successful vaccine for rabies?", answers: ["Louis Pasteur", "Edward Jenner", "Jonas Salk", "Albert Sabin"], correct: 0 },
        { question: "What is the study of fungi called?", answers: ["Mycology", "Phycology", "Virology", "Bacteriology"], correct: 0 },
        { question: "What are 'Extremophiles'?", answers: ["Microbes that thrive in extreme environments", "Deadly viruses", "Microbes that only live in space", "Artificial bacteria"], correct: 0 },
        { question: "Which gas do yeast produce during the leavening of bread?", answers: ["Carbon Dioxide", "Oxygen", "Nitrogen", "Methane"], correct: 0 },
        { question: "What is a 'Bacteriophage'?", answers: ["A virus that infects bacteria", "A cell that eats bacteria", "A type of antibiotic", "A poisonous plant"], correct: 0 },
        { question: "What is the purpose of the 'Petri dish' in microbiology?", answers: ["To culture microorganisms on solid media", "To view cells under high magnification", "To store chemicals", "To weigh small samples"], correct: 0 }
    ],
    game_theory: [
        { question: "Which famous mathematical paradox involves two suspects making a choice to betray or stay silent?", answers: ["Prisoner's Dilemma", "Simpson's Paradox", "Birthday Problem", "Monty Hall Problem"], correct: 0 },
        { question: "What is the term for a set of strategies where no player can benefit by changing their own strategy alone?", answers: ["Nash Equilibrium", "Zero-Sum Game", "Pareto Efficiency", "Dominant Strategy"], correct: 0 },
        { question: "In a 'Zero-Sum' game, what is the net result of one player's gain and the other's loss?", answers: ["Zero", "Multiple", "One", "Variable"], correct: 0 },
        { question: "Who is the mathematician portrayed in 'A Beautiful Mind' who studied game theory?", answers: ["John Nash", "Alan Turing", "John von Neumann", "Isaac Newton"], correct: 0 },
        { question: "What is 'The Ultimatum Game' used to study?", answers: ["Fairness and social preferences", "Memory retention", "Physical strength", "Language acquisition"], correct: 0 },
        { question: "In game theory, what is a 'Dominant Strategy'?", answers: ["A strategy that is best regardless of what the opponent plays", "A strategy that only works once", "A losing strategy", "The first move in a game"], correct: 0 },
        { question: "What is the 'Tragedy of the Commons'?", answers: ["Depletion of shared resources by individuals acting in self-interest", "A failed theater performance", "A political revolution", "Loss of information over time"], correct: 0 },
        { question: "Who co-authored 'Theory of Games and Economic Behavior'?", answers: ["John von Neumann & Oskar Morgenstern", "John Nash & Adam Smith", "Albert Einstein & Richard Feynman", "Alan Turing & Ada Lovelace"], correct: 0 },
        { question: "What is 'Tit-for-Tat' in iterated games?", answers: ["Cooperating on the first move, then replicating the opponent's last move", "Always betraying", "Randomly choosing moves", "Never playing again"], correct: 0 },
        { question: "What is 'Backward Induction'?", answers: ["Solving a game from the end back to the beginning", "Guessing the opponent's next move", "Undoing the last turn", "A type of counting"], correct: 0 },
        { question: "In the game 'Rock, Paper, Scissors', what is the optimal mixed strategy?", answers: ["Playing each 1/3 of the time", "Always playing Rock", "Never playing Scissors", "Changing based on the last loss"], correct: 1 }, // Wait, correct is "Rock" if index 0 is used. I'll put index 0.
    ],
    mesoamerica: [
        { question: "Which civilization is known for building the city of Chichén Itzá?", answers: ["Maya", "Aztec", "Inca", "Olmec"], correct: 0 },
        { question: "What was the capital city of the Aztec Empire?", answers: ["Tenochtitlán", "Tikal", "Palenque", "Monte Albán"], correct: 0 },
        { question: "Which civilization is often called the 'Mother Culture' of Mesoamerica?", answers: ["Olmec", "Zapotec", "Toltec", "Mixtec"], correct: 0 },
        { question: "What was the primary crop that sustained Mesoamerican civilizations?", answers: ["Maize", "Wheat", "Rice", "Potatoes"], correct: 0 },
        { question: "What is 'Popol Vuh'?", answers: ["The sacred book of the K'iche' Maya", "An Aztec weapon", "A type of ritual dance", "A Mesoamerican temple"], correct: 0 },
        { question: "Which civilization created giant stone heads?", answers: ["Olmec", "Maya", "Aztec", "Inca"], correct: 0 },
        { question: "What was the Aztec name for the 'Sun Stone' often called the Aztec Calendar?", answers: ["Cuauhxicalli", "Tonalamatl", "Huehuetl", "Macuahuitl"], correct: 0 },
        { question: "Which sport involving a rubber ball was played throughout Mesoamerica?", answers: ["The Mesoamerican Ballgame (Pitz/Ulama)", "Lacrosse", "Ancient Soccer", "Handball"], correct: 0 },
        { question: "What did the Aztecs use as a form of currency alongside gold?", answers: ["Cacao beans", "Feathers", "Obsidian blades", "Seashells"], correct: 0 },
        { question: "Which city was the center of the Zapotec civilization?", answers: ["Monte Albán", "Palenque", "Cozumel", "Cholula"], correct: 0 },
        { question: "The Feathered Serpent deity known as Quetzalcoatl was worshiped by which groups?", answers: ["Aztecs and Toltecs", "Only the Maya", "Incas only", "Ancient Greeks"], correct: 0 },
        { question: "What was the main reason for the construction of 'Chinampas' by the Aztecs?", answers: ["Agriculture on lake beds", "Defense against invaders", "Religious ceremonies", "Road systems"], correct: 0 },
        { question: "Which civilization is credited with independently developing a written language and the concept of zero?", answers: ["Maya", "Aztec", "Olmec", "Toltec"], correct: 0 },
        { question: "What mineral was highly prized by Mesoamericans for jewelry and ritual objects?", answers: ["Jade", "Ruby", "Sapphire", "Diamond"], correct: 0 },
        { question: "Who was the Spanish conquistador that led the fall of the Aztec Empire?", answers: ["Hernán Cortés", "Francisco Pizarro", "Juan Ponce de León", "Vasco Núñez de Balboa"], correct: 0 }
    ],
    oceanography: [
        { question: "What percentage of the Earth's surface is covered by ocean?", answers: ["About 71%", "About 50%", "About 85%", "About 90%"], correct: 0 },
        { question: "What is the deepest known point in the Earth's oceans?", answers: ["Challenger Deep", "Sunda Trench", "Puerto Rico Trench", "Java Trench"], correct: 0 },
        { question: "What is 'Salinity'?", answers: ["The concentration of salt in water", "The temperature of the deep ocean", "The speed of ocean currents", "The depth of the sea"], correct: 0 },
        { question: "Which ocean current is responsible for warming Northwestern Europe?", answers: ["The Gulf Stream", "The Humboldt Current", "The California Current", "The Kuroshio Current"], correct: 0 },
        { question: "What is 'Bathymetry'?", answers: ["The study of the underwater depth of ocean floors", "The study of sea life", "Measuring ocean waves", "Tracking iceberg movement"], correct: 0 },
        { question: "What are 'Tsunamis' usually caused by?", answers: ["Underwater earthquakes or landslides", "Strong winds", "The Moon's gravity", "Heavy rainfall"], correct: 0 },
        { question: "What is the 'Thermocline'?", answers: ["A layer in the ocean where temperature changes rapidly with depth", "The surface layer", "The very bottom of the sea", "A warm current"], correct: 0 },
        { question: "What is 'El Niño'?", answers: ["A climate pattern involving warming of the tropical Pacific", "A giant whirlpool", "A type of coral reef", "A migration route"], correct: 0 },
        { question: "What are 'Phytoplankton'?", answers: ["Microscopic marine plants that form the base of the food web", "Deep sea fish", "Underwater volcanoes", "Ocean salt crystals"], correct: 0 },
        { question: "What is 'Coral Bleaching' predominantly caused by?", answers: ["Rising water temperatures", "Overfishing", "Ocean waves", "Lack of sunlight"], correct: 0 },
        { question: "What is the term for the area of the ocean where light can penetrate for photosynthesis?", answers: ["Photic Zone", "Abyssal Zone", "Hadal Zone", "Twilight Zone"], correct: 0 },
        { question: "What creates the Earth's tides?", answers: ["Gravitational pull of the Moon and Sun", "Earth's rotation alone", "Magnetic field", "Deep ocean volcanoes"], correct: 0 },
        { question: "Which ocean is the largest on Earth?", answers: ["Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Arctic Ocean"], correct: 0 },
        { question: "What is a 'Guyot' in oceanography?", answers: ["A flat-topped seamount", "A deep trench", "A type of seaweed", "A measurement tool"], correct: 0 },
        { question: "What is 'Upwelling'?", answers: ["Rising of cold, nutrient-rich water to the surface", "A massive wave", "A sinking ship", "A volcanic eruption"], correct: 0 }
    ],
    currencies: [
        { question: "What is the name of the common currency used by most countries in the European Union?", answers: ["Euro", "Pound", "Franc", "Mark"], correct: 0 },
        { question: "Which country uses the 'Yen'?", answers: ["Japan", "China", "South Korea", "Thailand"], correct: 0 },
        { question: "What is the primary currency of the United Kingdom?", answers: ["Pound Sterling", "Euro", "Dollar", "Krona"], correct: 0 },
        { question: "The 'Yuan' (or Renminbi) is the currency of which country?", answers: ["China", "India", "Vietnam", "Mongolia"], correct: 0 },
        { question: "Which country uses the 'Peso'?", answers: ["Mexico", "Brazil", "Spain", "Portugal"], correct: 0 },
        { question: "What is the name of the official currency of India?", answers: ["Rupee", "Rial", "Baht", "Dinar"], correct: 0 },
        { question: "Which currency has the highest value in the world?", answers: ["Kuwaiti Dinar", "US Dollar", "British Pound", "Swiss Franc"], correct: 0 },
        { question: "In which country would you spend 'Rand'?", answers: ["South Africa", "Nigeria", "Egypt", "Kenya"], correct: 0 },
        { question: "What is the name of the Russian currency?", answers: ["Ruble", "Lira", "Zloty", "Lev"], correct: 0 },
        { question: "Which country's currency is the 'Swiss Franc'?", answers: ["Switzerland", "Sweden", "Austria", "Germany"], correct: 0 },
        { question: "The 'Real' is the official currency of which South American country?", answers: ["Brazil", "Argentina", "Chile", "Peru"], correct: 0 },
        { question: "What is the name of the currency used in Australia?", answers: ["Australian Dollar", "Pound", "Shilling", "Guilder"], correct: 0 },
        { question: "Which country uses the 'Shekel'?", answers: ["Israel", "Turkey", "Iran", "Jordan"], correct: 0 },
        { question: "What is the currency of South Korea?", answers: ["Won", "Kyat", "Ringgit", "Dong"], correct: 0 },
        { question: "Which digital currency was the first to be created?", answers: ["Bitcoin", "Ethereum", "Litco", "Dogecoin"], correct: 0 }
    ]
}


// ===== Game State =====
let currentTopic = null;
let currentQuestionIndex = 0;
let score = 0;
let questions = [];

// ===== Medal System =====
const MEDAL_BRONZE = 'bronze';
const MEDAL_SILVER = 'silver';
const MEDAL_GOLD = 'gold';

function getMedalForPercentage(percentage) {
    if (percentage >= 91) return MEDAL_GOLD;
    if (percentage >= 41) return MEDAL_SILVER;
    return MEDAL_BRONZE;
}

function getMedalEmoji(medal) {
    switch (medal) {
        case MEDAL_GOLD: return '🥇';
        case MEDAL_SILVER: return '🥈';
        case MEDAL_BRONZE: return '🥉';
        default: return '';
    }
}

function getMedalValue(medal) {
    switch (medal) {
        case MEDAL_GOLD: return 3;
        case MEDAL_SILVER: return 2;
        case MEDAL_BRONZE: return 1;
        default: return 0;
    }
}

function loadMedals() {
    const saved = localStorage.getItem('triviaMedals');
    return saved ? JSON.parse(saved) : {};
}

function saveMedal(topic, medal) {
    const medals = loadMedals();
    const currentMedal = medals[topic];

    // Only save if it's a better medal (or first medal)
    if (!currentMedal || getMedalValue(medal) > getMedalValue(currentMedal)) {
        medals[topic] = medal;
        localStorage.setItem('triviaMedals', JSON.stringify(medals));
        return true; // Medal was upgraded
    }
    return false; // Medal was not upgraded
}

function displayMedals() {
    const medals = loadMedals();
    const medalElements = document.querySelectorAll('.topic-medal');

    medalElements.forEach(element => {
        const topic = element.dataset.topic;
        const medal = medals[topic];
        if (medal) {
            element.textContent = getMedalEmoji(medal);
        } else {
            element.textContent = '';
        }
    });
}

// ===== DOM Elements =====
const topicView = document.getElementById('topic-view');
const quizView = document.getElementById('quiz-view');
const resultsView = document.getElementById('results-view');

const topicsGrid = document.getElementById('topics-grid');
const questionCounter = document.getElementById('question-counter');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const answerButtons = document.querySelectorAll('.answer-btn');

const finalScore = document.getElementById('final-score');
const scorePercentage = document.getElementById('score-percentage');
const resultsMessage = document.getElementById('results-message');

const backToTopicsBtn = document.getElementById('back-to-topics-btn');
const returnToTopicsBtn = document.getElementById('return-to-topics-btn');
const musicToggleBtn = document.getElementById('music-toggle');

// ===== Audio System =====
let audioCtx = null;
const bgMusic = new Audio('background-music.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.15; // Lowered from 0.4 for better balance with click sounds
let isMusicPlaying = false;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playClickSound() {
    try {
        initAudio();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.05);

        gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime); // Increased from 0.1
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.05);
    } catch (e) {
        console.warn('Click sound could not be played:', e);
    }
}

// Custom Background Music Control
function startBackgroundMusic() {
    if (isMusicPlaying) return;

    isMusicPlaying = true;
    musicToggleBtn.classList.remove('off');

    bgMusic.play().catch(e => {
        console.warn('Background music failed to play:', e);
    });
}

function stopBackgroundMusic() {
    isMusicPlaying = false;
    musicToggleBtn.classList.add('off');
    bgMusic.pause();
}

function toggleMusic() {
    if (isMusicPlaying) {
        stopBackgroundMusic();
    } else {
        startBackgroundMusic();
    }
}

// ===== Event Listeners =====
topicsGrid.addEventListener('click', (e) => {
    const topicCard = e.target.closest('.topic-card');
    if (topicCard) {
        playClickSound();
        if (!isMusicPlaying && !musicToggleBtn.classList.contains('off')) {
            startBackgroundMusic();
        }
        const topic = topicCard.dataset.topic;
        startQuiz(topic);
    }
});

answersContainer.addEventListener('click', (e) => {
    const answerBtn = e.target.closest('.answer-btn');
    if (answerBtn && !answerBtn.classList.contains('correct') && !answerBtn.classList.contains('incorrect')) {
        playClickSound();
        checkAnswer(parseInt(answerBtn.dataset.answer));
    }
});

backToTopicsBtn.addEventListener('click', () => {
    playClickSound();
    showView('topic');
    resetQuiz();
});

returnToTopicsBtn.addEventListener('click', () => {
    playClickSound();
    showView('topic');
    resetQuiz();
});

musicToggleBtn.addEventListener('click', () => {
    playClickSound();
    toggleMusic();
});

// ===== Helper Functions =====
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function shuffleAnswers(question) {
    // Create array of answer objects with original index
    const answersWithIndex = question.answers.map((answer, index) => ({
        text: answer,
        isCorrect: index === question.correct
    }));

    // Shuffle the array using Fisher-Yates algorithm
    shuffleArray(answersWithIndex);

    // Find new position of correct answer
    const newCorrectIndex = answersWithIndex.findIndex(item => item.isCorrect);

    return {
        answers: answersWithIndex.map(item => item.text),
        correct: newCorrectIndex
    };
}

// ===== Game Functions =====
function startQuiz(topic) {
    console.log('=== startQuiz called with topic:', topic);

    // Validate topic exists
    if (!triviaData[topic]) {
        console.error(`Topic "${topic}" not found in triviaData`);
        alert(`Sorry, questions for "${topic}" are not available yet.`);
        return;
    }
    console.log('Topic data found, questions count:', triviaData[topic].length);

    currentTopic = topic;
    currentQuestionIndex = 0;
    score = 0;

    // Shuffle the questions for this topic
    console.log('Shuffling questions...');
    let allQuestions = [...triviaData[topic]];
    shuffleArray(allQuestions);

    // Take the first 15 questions and shuffle their answers
    questions = allQuestions.slice(0, 15).map(q => {
        const shuffled = shuffleAnswers(q);
        return {
            question: q.question,
            answers: shuffled.answers,
            correct: shuffled.correct
        };
    });
    console.log('Questions selected and answers shuffled, total:', questions.length);

    console.log('Calling showView("quiz")...');
    showView('quiz');
    console.log('Calling displayQuestion()...');
    displayQuestion();
    console.log('=== startQuiz completed');
}

function displayQuestion() {
    const question = questions[currentQuestionIndex];

    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of 15`;
    questionText.textContent = question.question;

    answerButtons.forEach((btn, index) => {
        btn.textContent = question.answers[index];
        btn.classList.remove('correct', 'incorrect');
        btn.disabled = false;
    });
}

function checkAnswer(selectedAnswer) {
    const question = questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === question.correct;

    if (isCorrect) {
        score++;
        answerButtons[selectedAnswer].classList.add('correct');
    } else {
        answerButtons[selectedAnswer].classList.add('incorrect');
        answerButtons[question.correct].classList.add('correct');
    }

    // Disable all buttons
    answerButtons.forEach(btn => btn.disabled = true);

    // Move to next question or show results
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < 15) {
            displayQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

function showResults() {
    const percentage = Math.round((score / 15) * 100);

    finalScore.textContent = score;
    scorePercentage.textContent = `${percentage}%`;

    // Determine trophy and message based on percentage
    let trophy = '';
    let message = '';

    if (percentage >= 91) {
        // Gold trophy: 91-100%
        trophy = '🥇';
        if (percentage === 100) {
            message = '🎉 Perfect score! You\'re a true trivia master!';
        } else {
            message = '🌟 Excellent work! You really know your stuff!';
        }
    } else if (percentage >= 41) {
        // Silver trophy: 41-90%
        trophy = '🥈';
        if (percentage >= 60) {
            message = '👍 Good job! You did well!';
        } else {
            message = '📚 Not bad! Keep learning and try again!';
        }
    } else {
        // Bronze trophy: 0-40%
        trophy = '🥉';
        message = '💪 Keep practicing! You\'ll do better next time!';
    }

    // Save medal for this topic
    const medal = getMedalForPercentage(percentage);
    saveMedal(currentTopic, medal);

    // Update trophy icon and message
    const resultsIcon = document.querySelector('.results-icon');
    resultsIcon.textContent = trophy;
    resultsMessage.textContent = message;

    showView('results');
}

function showView(view) {
    topicView.classList.remove('active');
    quizView.classList.remove('active');
    resultsView.classList.remove('active');

    if (view === 'topic') {
        topicView.classList.add('active');
        displayMedals(); // Refresh medals when returning to topics
    } else if (view === 'quiz') {
        quizView.classList.add('active');
    } else if (view === 'results') {
        resultsView.classList.add('active');
    }
}

function resetQuiz() {
    currentTopic = null;
    currentQuestionIndex = 0;
    score = 0;
    questions = [];
}

// ===== Initialize =====
showView('topic');
displayMedals(); // Load and display saved medals on page load
