const questions = [
  {
    "id": "upi",
    "topic": "Tech",
    "question": "How does UPI work when I scan a QR code and pay?",
    "answer": "abracadabra"
  },
  {
    "id": "remote",
    "topic": "Tech",
    "question": "How does a remote tell my TV what to do?",
    "answer": "interest ing"
  },
  {
    "id": "webb",
    "topic": "Space",
    "question": "What makes the James Webb Space Telescope different from other telescopes?",
    "answer": ""
  },
  {
    "id": "toe-rings",
    "topic": "Traditions",
    "question": "Why do women wear toe rings?",
    "answer": ""
  },
  {
    "id": "nails",
    "topic": "Traditions",
    "question": "Why do elders say we shouldn’t cut our nails at night?",
    "answer": ""
  },
  {
    "id": "evil-eye",
    "topic": "Traditions",
    "question": "Why do people use salt and lemon to ward off the evil eye?",
    "answer": ""
  },
  {
    "id": "internet",
    "topic": "Tech",
    "question": "How does the internet work?",
    "answer": ""
  },
  {
    "id": "screens",
    "topic": "Tech",
    "question": "How does information turn into an image on a screen?",
    "answer": ""
  },
  {
    "id": "engines",
    "topic": "Machines",
    "question": "Does a 350 cc engine always generate more power? What decides it?",
    "answer": ""
  },
  {
    "id": "signals",
    "topic": "Tech",
    "question": "How does a call find my phone, and how does a TV find the channel I choose?",
    "answer": ""
  },
  {
    "id": "irctc",
    "topic": "Travel",
    "question": "How does IRCTC decide which berth I get?",
    "answer": ""
  },
  {
    "id": "learning-art",
    "topic": "Body",
    "question": "What changes in my brain when I learn a new art form?",
    "answer": ""
  },
  {
    "id": "camera",
    "topic": "Tech",
    "question": "What makes a camera professional, and how does it compare with the human eye?",
    "answer": ""
  },
  {
    "id": "learning",
    "topic": "Tech",
    "question": "How similar is reinforcement learning to human learning? What makes us different?",
    "answer": ""
  },
  {
    "id": "launch",
    "topic": "Space",
    "question": "What are those huge clouds around a rocket at launch?",
    "answer": ""
  },
  {
    "id": "paint",
    "topic": "Materials",
    "question": "What gives paint its colour, and why do some paints last longer?",
    "answer": ""
  },
  {
    "id": "perception",
    "topic": "Body",
    "question": "How do we make sense of what we see and hear?",
    "answer": ""
  },
  {
    "id": "jet-fuel",
    "topic": "Travel",
    "question": "Why do aeroplanes use different fuel from cars?",
    "answer": ""
  },
  {
    "id": "colours",
    "topic": "Nature",
    "question": "Why are leaves green, stems often brown, blood red, and skin so many shades?",
    "answer": ""
  },
  {
    "id": "signal-colours",
    "topic": "Traditions",
    "question": "Why does red mean danger and green mean safe?",
    "answer": ""
  },
  {
    "id": "tiles",
    "topic": "Materials",
    "question": "How are tiles made?",
    "answer": ""
  },
  {
    "id": "ink",
    "topic": "Materials",
    "question": "What is ink made of, and why do some pens write more smoothly?",
    "answer": ""
  },
  {
    "id": "inverter",
    "topic": "Machines",
    "question": "How does an inverter work?",
    "answer": "When the mains power goes out, a home inverter can run appliances from a battery. The battery supplies direct current (DC), which flows in one direction. Appliances designed for mains electricity expect alternating current (AC), which reverses direction repeatedly.\n\nInside the inverter, electronic switches rapidly change the direction in which the battery drives current through a circuit. Other components shape the output and bring it to the voltage the appliances need. The energy comes from the battery, so connecting more appliances usually means a shorter backup time."
  },
  {
    "id": "petrol",
    "topic": "Travel",
    "question": "How does petrol reach the bunks where we fill up?",
    "answer": ""
  },
  {
    "id": "electric-vehicles",
    "topic": "Machines",
    "question": "What hazards are people talking about when they discuss electric vehicles?",
    "answer": ""
  },
  {
    "id": "nail-polish",
    "topic": "Traditions",
    "question": "Why did people invent nail polish?",
    "answer": ""
  },
  {
    "id": "black-holes",
    "topic": "Space",
    "question": "What makes a black hole?",
    "answer": ""
  },
  {
    "id": "immunity",
    "topic": "Body",
    "question": "If our immune system can fight viruses, how can cancer escape it?",
    "answer": ""
  },
  {
    "id": "rubber",
    "topic": "Materials",
    "question": "How is rubber made?",
    "answer": ""
  },
  {
    "id": "expansion",
    "topic": "Space",
    "question": "How can the universe keep expanding? Does it need a container?",
    "answer": ""
  },
  {
    "id": "vision",
    "topic": "Body",
    "question": "Why does an upside-down image form in our eyes, and what does that mean for how we see?",
    "answer": ""
  },
  {
    "id": "goosebumps",
    "topic": "Body",
    "question": "What causes goosebumps, and what purpose do they serve?",
    "answer": ""
  },
  {
    "id": "meditation",
    "topic": "Traditions",
    "question": "Why do some meditation practices focus attention between the eyebrows?",
    "answer": ""
  },
  {
    "id": "chakras",
    "topic": "Traditions",
    "question": "What are chakras?",
    "answer": ""
  },
  {
    "id": "alcohol",
    "topic": "Body",
    "question": "Does drinking alcohol actually keep us warm?",
    "answer": ""
  },
  {
    "id": "insulation",
    "topic": "Body",
    "question": "How does fat keep us warm, and how do we sense the cold around us?",
    "answer": ""
  },
  {
    "id": "floaters",
    "topic": "Body",
    "question": "What are the floaters that drift across my vision?",
    "answer": ""
  },
  {
    "id": "imax",
    "topic": "Tech",
    "question": "What makes an IMAX screen different from a regular cinema screen?",
    "answer": ""
  },
  {
    "id": "nuclear",
    "topic": "Machines",
    "question": "What makes it difficult to expand nuclear power capacity?",
    "answer": ""
  },
  {
    "id": "geyser",
    "topic": "Machines",
    "question": "How does a geyser heat the water in my bathroom?",
    "answer": ""
  },
  {
    "id": "sleep-direction",
    "topic": "Traditions",
    "question": "Why do elders say not to sleep with your head pointing north? Does Earth’s magnetic field play a role?",
    "answer": ""
  },
  {
    "id": "traffic",
    "topic": "Tech",
    "question": "How does Google Maps know there’s a traffic jam ahead?",
    "answer": ""
  },
  {
    "id": "animal-senses",
    "topic": "Nature",
    "question": "Why can dogs smell things we can’t and eagles see farther than us?",
    "answer": ""
  },
  {
    "id": "tulasi",
    "topic": "Traditions",
    "question": "Why do people say every home should have a tulasi plant?",
    "answer": ""
  },
  {
    "id": "blackout",
    "topic": "Machines",
    "question": "How can a whole city lose power when the grid is so sophisticated?",
    "answer": ""
  },
  {
    "id": "panchangam",
    "topic": "Traditions",
    "question": "How did the Panchangam predict festival dates before telescopes?",
    "answer": ""
  },
  {
    "id": "yawning",
    "topic": "Body",
    "question": "Why do I yawn when someone else yawns?",
    "answer": ""
  },
  {
    "id": "gps",
    "topic": "Tech",
    "question": "How does GPS know where I am?",
    "answer": ""
  },
  {
    "id": "stainless-steel",
    "topic": "Materials",
    "question": "If stainless steel is mostly iron, why does it resist rust?",
    "answer": ""
  },
  {
    "id": "temperature",
    "topic": "Body",
    "question": "Does body temperature always stay at 37°C? How is it regulated?",
    "answer": ""
  },
  {
    "id": "tides",
    "topic": "Space",
    "question": "How does the Moon create tides?",
    "answer": ""
  },
  {
    "id": "time",
    "topic": "Body",
    "question": "Why does time drag in a boring lecture or when I’m sad, and fly when I’m having fun?",
    "answer": ""
  },
  {
    "id": "propellers",
    "topic": "Travel",
    "question": "How do propellers help a plane stay airborne, and what’s the maths behind it?",
    "answer": ""
  },
  {
    "id": "noise-cancellation",
    "topic": "Tech",
    "question": "How does noise cancellation work?",
    "answer": ""
  },
  {
    "id": "sleep",
    "topic": "Body",
    "question": "Why do we need sleep, and what does the brain do during deep sleep?",
    "answer": ""
  },
  {
    "id": "earthquakes",
    "topic": "Nature",
    "question": "What makes the ground move during an earthquake?",
    "answer": ""
  },
  {
    "id": "thunderstorms",
    "topic": "Nature",
    "question": "How do ordinary-looking clouds turn into powerful thunderstorms?",
    "answer": ""
  },
  {
    "id": "swarms",
    "topic": "Nature",
    "question": "How do bees, ants, and birds coordinate in large groups without a leader?",
    "answer": ""
  },
  {
    "id": "desalination",
    "topic": "Nature",
    "question": "How do Arab countries manage waste when they rely on the same sea for desalination?",
    "answer": ""
  },
  {
    "id": "metabolism",
    "topic": "Body",
    "question": "Why can two people eat similar meals and gain different amounts of weight?",
    "answer": ""
  },
  {
    "id": "howrah",
    "topic": "Travel",
    "question": "How does Howrah Bridge span the river without pillars in the water?",
    "answer": ""
  },
  {
    "id": "handover",
    "topic": "Tech",
    "question": "How does my phone stay connected as a high-speed train passes from tower to tower?",
    "answer": ""
  },
  {
    "id": "grey-hair",
    "topic": "Body",
    "question": "Why do individual hairs turn grey at different times?",
    "answer": ""
  },
  {
    "id": "hairline",
    "topic": "Body",
    "question": "Why does hair loss often start at the temples?",
    "answer": ""
  },
  {
    "id": "sweat",
    "topic": "Body",
    "question": "Why does sweat develop an odour, and does it serve a purpose?",
    "answer": ""
  },
  {
    "id": "rivers",
    "topic": "Nature",
    "question": "Where do South Indian rivers begin?",
    "answer": ""
  },
  {
    "id": "pattilu",
    "topic": "Traditions",
    "question": "Why do women wear pattilu (anklets)?",
    "answer": ""
  },
  {
    "id": "bindi",
    "topic": "Traditions",
    "question": "Why is a bindi traditionally placed between the eyebrows?",
    "answer": ""
  },
  {
    "id": "gorintaku",
    "topic": "Traditions",
    "question": "Why do we apply gorintaku (henna)? What’s behind the custom?",
    "answer": ""
  }
];
