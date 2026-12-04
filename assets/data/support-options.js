window.STA_SUPPORT_OPTIONS = {
  "version": 1,
  "koFiUrl": "https://ko-fi.com/thomasschoenegger",
  "koFiMessageMaxLength": 280,
  "applications": [
    {
      "id": "STA",
      "name": "General STA development",
      "nameDe": "Allgemeine STA-Entwicklung",
      "shortName": "STA",
      "logo": "assets/img/sta-mark.png",
      "description": "Support independent development across the STA portfolio.",
      "descriptionDe": "Unterstütze die unabhängige Entwicklung im gesamten STA-Portfolio.",
      "order": 1,
      "enabled": true,
      "platformStatuses": {}
    },
    {
      "id": "BIKETA",
      "name": "BikeTA",
      "nameDe": "BikeTA",
      "shortName": "BikeTA",
      "logo": "assets/img/biketa/icon.png",
      "description": "Indoor cycling, smart-trainer workouts and virtual routes.",
      "descriptionDe": "Indoor-Cycling, Smart-Trainer-Workouts und virtuelle Strecken.",
      "order": 2,
      "enabled": true,
      "platformStatuses": { "ANDROID": "IN_DEVELOPMENT", "WINDOWS": "PLANNED" }
    },
    {
      "id": "FITTA",
      "name": "FitTA",
      "nameDe": "FitTA",
      "shortName": "FitTA",
      "logo": "assets/img/favicon.png",
      "description": "A focused companion for exercise and movement.",
      "descriptionDe": "Ein fokussierter Begleiter für Training und Bewegung.",
      "order": 3,
      "enabled": true,
      "platformStatuses": {}
    },
    {
      "id": "DARTTA",
      "name": "DartTA",
      "nameDe": "DartTA",
      "shortName": "DartTA",
      "logo": "assets/img/dartta/icon.png",
      "description": "An offline darts scorer for matches and practice.",
      "descriptionDe": "Ein Offline-Darts-Zähler für Spiele und Training.",
      "order": 4,
      "enabled": true,
      "platformStatuses": { "ANDROID": "IN_DEVELOPMENT", "WINDOWS": "PLANNED" }
    },
    {
      "id": "FUTURE",
      "name": "Future STA projects",
      "nameDe": "Zukünftige STA-Projekte",
      "shortName": "Future projects",
      "logo": "assets/img/sta-mark.png",
      "description": "Support new ideas and future STA applications.",
      "descriptionDe": "Unterstütze neue Ideen und zukünftige STA-Anwendungen.",
      "order": 5,
      "enabled": true,
      "platformStatuses": {}
    }
  ],
  "platforms": [
    { "id": "ANDROID", "name": "Android", "nameDe": "Android", "icon": "A", "order": 1, "enabled": true },
    { "id": "WINDOWS", "name": "Windows", "nameDe": "Windows", "icon": "W", "order": 2, "enabled": true },
    { "id": "MACOS", "name": "macOS", "nameDe": "macOS", "icon": "M", "order": 3, "enabled": true }
  ],
  "statuses": {
    "AVAILABLE": { "label": "Available", "labelDe": "Verfügbar", "tone": "available" },
    "IN_DEVELOPMENT": { "label": "In development", "labelDe": "In Entwicklung", "tone": "development" },
    "PLANNED": { "label": "Planned", "labelDe": "Geplant", "tone": "planned" },
    "UNDER_CONSIDERATION": { "label": "Under consideration", "labelDe": "In Prüfung", "tone": "consideration" }
  },
  "featureCategories": [
    { "id": "CORE", "name": "Core priorities", "nameDe": "Zentrale Prioritäten", "description": "The main ways you would like STA to improve.", "descriptionDe": "Die wichtigsten Bereiche, in denen sich STA verbessern soll.", "order": 1, "enabled": true },
    { "id": "QUALITY", "name": "Quality and experience", "nameDe": "Qualität und Nutzung", "description": "Performance and usability improvements.", "descriptionDe": "Verbesserungen bei Leistung und Bedienbarkeit.", "order": 2, "enabled": true },
    { "id": "APP_SPECIFIC", "name": "Application priorities", "nameDe": "Anwendungsprioritäten", "description": "A few focused options for the selected application.", "descriptionDe": "Einige gezielte Optionen für die gewählte Anwendung.", "order": 3, "enabled": true }
  ],
  "features": [
    { "id": "MULTIPLAYER", "name": "Multiplayer", "nameDe": "Mehrspieler", "description": "Support shared and competitive experiences.", "descriptionDe": "Unterstütze gemeinsame und wettbewerbsorientierte Erlebnisse.", "category": "CORE", "order": 1, "enabled": true },
    { "id": "DATASYNC", "name": "Data synchronization", "nameDe": "Datensynchronisierung", "description": "Keep application data synchronized.", "descriptionDe": "Halte Anwendungsdaten synchron.", "category": "CORE", "order": 2, "enabled": true },
    { "id": "CONTENT", "name": "More content", "nameDe": "Mehr Inhalte", "description": "Expand routes, exercises, modes or other content.", "descriptionDe": "Erweitere Strecken, Übungen, Modi oder andere Inhalte.", "category": "CORE", "order": 3, "enabled": true },
    { "id": "NEWFEATURES", "name": "New features", "nameDe": "Neue Funktionen", "description": "Support new capabilities in general.", "descriptionDe": "Unterstütze allgemein neue Möglichkeiten.", "category": "CORE", "order": 4, "enabled": true },
    { "id": "PERFORMANCE", "name": "Performance", "nameDe": "Leistung", "description": "Improve speed, efficiency and reliability.", "descriptionDe": "Verbessere Geschwindigkeit, Effizienz und Zuverlässigkeit.", "category": "QUALITY", "order": 1, "enabled": true },
    { "id": "UI", "name": "User interface", "nameDe": "Bedienoberfläche", "description": "Make the application clearer and easier to use.", "descriptionDe": "Mache die Anwendung klarer und einfacher bedienbar.", "category": "QUALITY", "order": 2, "enabled": true }
  ],
  "applicationFeatures": {
    "BIKETA": [
      { "id": "BIKE_ROUTES", "name": "More routes and countries", "nameDe": "Mehr Strecken und Länder", "description": "Expand the available cycling routes.", "descriptionDe": "Erweitere die verfügbaren Radstrecken.", "category": "APP_SPECIFIC", "order": 1, "enabled": true },
      { "id": "BIKE_TERRAIN", "name": "Better 3D environments", "nameDe": "Bessere 3D-Umgebungen", "description": "Improve terrain, scenery and virtual worlds.", "descriptionDe": "Verbessere Gelände, Landschaften und virtuelle Welten.", "category": "APP_SPECIFIC", "order": 2, "enabled": true },
      { "id": "SMARTTRAINER", "name": "Smart trainer support", "nameDe": "Smart-Trainer-Unterstützung", "description": "Broaden device compatibility.", "descriptionDe": "Erweitere die Gerätekompatibilität.", "category": "APP_SPECIFIC", "order": 3, "enabled": true },
      { "id": "TRAININGPLANS", "name": "Training plans", "nameDe": "Trainingspläne", "description": "Support structured multi-session training.", "descriptionDe": "Unterstütze strukturierte Trainings über mehrere Einheiten.", "category": "APP_SPECIFIC", "order": 4, "enabled": true }
    ],
    "FITTA": [
      { "id": "EXERCISES", "name": "More exercises", "nameDe": "Mehr Übungen", "description": "Expand the exercise library.", "descriptionDe": "Erweitere die Übungsbibliothek.", "category": "APP_SPECIFIC", "order": 1, "enabled": true },
      { "id": "WORKOUTPLANS", "name": "Personal workout plans", "nameDe": "Persönliche Trainingspläne", "description": "Support training tailored to individual goals.", "descriptionDe": "Unterstütze Training für individuelle Ziele.", "category": "APP_SPECIFIC", "order": 2, "enabled": true },
      { "id": "FIT_ANALYTICS", "name": "Fitness analytics", "nameDe": "Fitnessanalysen", "description": "Provide clearer progress insights.", "descriptionDe": "Zeige Fortschritte verständlicher.", "category": "APP_SPECIFIC", "order": 3, "enabled": true },
      { "id": "WEARABLES", "name": "Wearable integration", "nameDe": "Wearable-Anbindung", "description": "Connect relevant wearable devices.", "descriptionDe": "Verbinde geeignete Wearable-Geräte.", "category": "APP_SPECIFIC", "order": 4, "enabled": true }
    ],
    "DARTTA": [
      { "id": "DART_MODES", "name": "More game modes", "nameDe": "Mehr Spielmodi", "description": "Expand the selection of darts games.", "descriptionDe": "Erweitere die Auswahl an Dartspielen.", "category": "APP_SPECIFIC", "order": 1, "enabled": true },
      { "id": "DART_STATS", "name": "Player statistics", "nameDe": "Spielerstatistiken", "description": "Provide deeper match and progress statistics.", "descriptionDe": "Biete detailliertere Spiel- und Fortschrittsstatistiken.", "category": "APP_SPECIFIC", "order": 2, "enabled": true },
      { "id": "DART_TRAINING", "name": "Training modes", "nameDe": "Trainingsmodi", "description": "Expand focused darts practice.", "descriptionDe": "Erweitere das gezielte Darttraining.", "category": "APP_SPECIFIC", "order": 3, "enabled": true },
      { "id": "CAMERA_SCORING", "name": "Camera scoring", "nameDe": "Kamera-Auswertung", "description": "Explore automatic score detection by camera.", "descriptionDe": "Erkunde automatische Punkteerkennung per Kamera.", "category": "APP_SPECIFIC", "order": 4, "enabled": true }
    ]
  },
  "platformFeatures": {}
};
