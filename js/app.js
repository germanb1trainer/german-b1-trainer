"use strict";

/* =====================================================================
   I18N — interface language. Exercises, audio and model texts always stay
   in German; only the interface and explanations change.
   Missing keys fall back to English. Add a language by copying "en".
   ===================================================================== */
const LANGS = [
  { code: "en", name: "English", english: "English" },
  { code: "es", name: "Español", english: "Spanish" },
  { code: "it", name: "Italiano", english: "Italian" },
  { code: "fr", name: "Français", english: "French" },
  { code: "pt", name: "Português", english: "Portuguese" }
];
const I18N = {
  en: {
    "nav.grammar": "Grammar & Vocabulary", "nav.listening": "Listening", "nav.writing": "Writing", "nav.resources": "Resources & Videos", "nav.progress": "Progress", "nav.settings": "Settings",
    "top.overall": "Overall", "top.overallTip": "Overall progress: grammar and declension exercises currently correct + listening and reading tasks completed + writing tasks within the word range + speaking tasks practised", "menu.open": "Open menu",
    "diff.easy": "easy", "diff.medium": "medium", "diff.hard": "hard", "diff.all": "All levels",
    "type.gap": "Fill in the gap", "type.decl": "Declension", "type.mc": "Multiple choice", "type.order": "Word order",
    "instr.gap": "Type the missing word(s). Press Enter to check.",
    "instr.decl": "Write the correctly declined form of the word in brackets. Press Enter to check.",
    "instr.mc": "Choose the correct option (keys 1–4 work too).",
    "instr.order": "Click or drag the words to build a correct sentence. Drag chips in the sentence to reorder them. Commas and final punctuation are ignored.",
    "g.filters": "Filters", "g.topic": "Topic", "g.allTopics": "All topics", "g.difficulty": "Difficulty", "g.status": "Status", "g.statusAll": "All",
    "status.new": "Not attempted", "status.missed": "Missed", "status.missedLong": "Missed (last attempt wrong)", "status.correct": "Correct",
    "g.retry": "↻ Retry missed only", "g.shuffle": "⇄ Shuffle order", "g.original": "Original order",
    "g.counts": "All exercises: {c} correct · {m} missed · {n} new", "g.allExercises": "All exercises", "g.shuffled": "Shuffled", "g.clear": "Clear", "g.removeFilter": "Remove this filter",
    "g.session": "Session: {c}/{n} correct", "g.map": "Exercise map", "g.mapHint": "(click a square to jump)",
    "g.noMissed": "No missed exercises with these filters. Great job! 🎉", "g.noMatch": "No exercises match these filters.", "g.clearFilters": "Clear filters",
    "g.attempts": "Attempts: {a} · correct: {c}", "g.answerPh": "Your answer…", "g.clearSentence": "Clear sentence",
    "g.prev": "← Previous", "g.check": "Check", "g.next": "Next →", "g.enterHint": "Enter = check / next",
    "g.dropHere": "Click or drag the words below here, in the right order…", "g.allUsed": "All words used.",
    "g.endOfSet": "End of this set. Try “Retry missed only” or shuffle.",
    "g.correct": "✓ Correct!", "g.notQuite": "✗ Not quite.", "g.correctAnswer": "Correct answer:", "g.alsoPossible": "also possible:", "g.yourAnswer": "Your answer:", "g.why": "Why:", "g.withPunct": "Written with German punctuation:",
    "g.punctNote": "Commas are not tiles in this exercise, but you must write them: German always puts a comma between a main clause and a subordinate clause (weil, dass, obwohl, wenn, relative pronouns…) and to separate um/ohne/anstatt … zu groups.",
    "g.typeFirst": "Type an answer first.", "g.buildFirst": "Build the sentence first.", "g.useAll": "Use all the words ({n} left).",
    "g.retrying": "Retrying {n} missed exercise(s)", "g.noMissedToast": "No missed exercises with these filters 🎉", "g.shuffledToast": "Order shuffled",
    "note.case": "Accepted, but check capitalization: the expected form is “{a}”. In German, capitalization matters (nouns are always capitalized).",
    "note.umlaut": "Accepted, but write it with umlauts/ß: “{a}”. Use the ä ö ü ß buttons.",
    "char.label": "Insert special characters", "char.focus": "Click into a text field first.",
    "l.intro": "German audio (neural voices) from the audio/ folder. Answer first, then check the transcript.",
    "l.play": "▶ Play", "l.resume": "▶ Resume", "l.pause": "❚❚ Pause", "l.stop": "■ Stop", "l.back5": "⟲ Back 5 s", "l.back5Tip": "Jump back 5 seconds", "l.speed": "Speed",
    "l.ready": "Ready", "l.readyTap": "Ready – tap Play", "l.stopped": "Stopped", "l.loading": "Looking for recorded audio…",
    "l.recorded": "Recorded audio · {src}", "l.embedded": "embedded (Base64)", "l.noAudio": "No audio available",
    "l.noAudioText": "This exercise has no recorded audio. Load an audio file below, or just answer the questions and read the transcript.", "l.fileMissing": "Audio file not found: {src}. Put the MP3 files in the audio/ folder next to this page, or load a file below. You can still answer and read the transcript.",
    "l.loadFile": "📂 Load audio file…", "l.questions": "Questions", "l.checkAnswers": "Check answers", "l.tryAgain": "Try again",
    "l.showTranscript": "Show transcript", "l.hideTranscript": "Hide transcript", "l.transcriptTip": "Available after checking your answers", "l.transcript": "Transcript",
    "l.score": "Score: {s} / {n}", "l.answerAll": "Answer all questions first ({n} left).", "l.true": "True (richtig)", "l.false": "False (falsch)",
    "l.best": "Best: {b}/{n}", "l.notDone": "Not done", "l.attemptsBest": "Attempts: {a} · best {b}/{n}", "l.tapPlay": "Tap the play button of the audio bar to start.",
    "l.realTitle": "Practice with real human audio", "l.realText": "Load any .mp3 or .wav from your device (for example the official Goethe Modellsatz audio) and play it here. The file stays on your device and is not saved.",
    "l.noFile": "No file loaded", "l.ytTitle": "Real recordings on YouTube (search links):", "l.none": "No listening items yet.",
    "kind.dialogue": "dialogue", "kind.monologue": "monologue",
    "w.intro": "Write, check the automatic B1 indicators, then copy a ready-made correction prompt for Claude.",
    "w.difficulty": "Difficulty: {d}", "reg.informal": "informal register", "reg.formal": "formal register", "reg.neutral": "neutral register",
    "w.target": "Target: {a}–{b} words", "w.copy": "📋 Copy for Claude correction", "w.showModel": "Show model answer", "w.hideModel": "Hide model answer", "w.clear": "Clear text",
    "w.modelTitle": "Model answer", "w.words": "({n} words)", "w.modelNote": "This is one possible answer – use it to compare structure, connectors and register, not to memorize.",
    "w.saving": "Saving…", "w.saved": "Saved", "w.confirmClear": "Delete your text for this task?",
    "w.wordCount": "Word count", "w.more": "{n} more word(s) needed", "w.over": "{n} word(s) over the target", "w.inRange": "In range ✓", "w.sentences": "{n} sentence(s)",
    "w.connectors": "Connectors ({f}/{t}, aim for {m}+)", "w.missing": "Missing: try adding", "w.structure": "Structure indicators", "w.subs": "Subordinating conjunctions (approx.):",
    "w.greeting": "Greeting:", "w.closing": "Closing:", "w.found": "found", "w.notFound": "not found", "w.repeated": "Repeated words:", "w.vary": "– vary your vocabulary",
    "w.duFormal": "You used du-forms in a formal text (use Sie / Ihnen / Ihr).", "w.sieInformal": "Capitalized Ihnen/Ihr found in an informal email – did you mean du / dir / dein?",
    "w.checklist": "B1 checklist", "w.autoOk": "auto ✓", "w.autoNo": "auto ✗", "w.autoNote": "“auto” tags are a rough JavaScript check. Tick items yourself after re-reading.",
    "w.writeFirst": "Write your text first.", "w.copied": "Prompt copied – paste it into your Claude project.", "w.clipBlocked": "Clipboard blocked – the prompt opened in a new tab to copy manually.", "w.none": "No writing tasks yet.",
    "r.intro": "Key B1 topics with rules, examples and YouTube search links (no direct video links, so nothing breaks).", "r.filter": "Filter topics… (e.g. Dativ, Passiv)",
    "r.channels": "Recommended channels", "r.searchOn": "▶ Search on YouTube: “{q}”", "r.videoSearches": "Video searches", "r.practice": "✎ Practice this topic ({n} exercises)", "r.noMatch": "No topics match.",
    "p.intro": "Saved automatically in this browser. Backup, import and reset are in Settings.",
    "p.gCorrect": "Grammar correct", "p.toReview": "{n} to review", "p.accuracy": "Grammar accuracy (all attempts)", "p.attempts": "{n} attempts",
    "p.lDone": "Listening completed", "p.avgBest": "Average best score: {v}", "p.wDone": "Writing tasks in word range", "p.drafts": "Drafts are saved per task",
    "p.byTopic": "Grammar by topic", "p.retry": "↻ Retry my {n} missed exercise(s)", "p.draft": "Draft", "p.notStarted": "Not started",
    "th.topic": "Topic", "th.items": "Items", "th.correct": "Correct", "th.missed": "Missed", "th.accuracy": "Accuracy", "th.mastery": "Mastery",
    "th.title": "Title", "th.attempts": "Attempts", "th.best": "Best", "th.last": "Last", "th.task": "Task", "th.words": "Words", "th.target": "Target", "th.status": "Status",
    "s.intro": "Language, appearance and your saved data.", "s.lang": "Language of the interface and explanations",
    "s.langNote": "Exercises, audio and model texts always stay in German. Explanations appear in your language when the database has a translation; otherwise they are shown in English.",
    "s.theme": "Appearance", "s.light": "Light", "s.dark": "Dark", "s.system": "System",
    "s.data": "Your data", "s.dataNote": "Progress is saved automatically in this browser. Export a backup regularly: it contains grammar and declension stats, listening and reading scores, writing drafts, speaking notes, mock exam results and checklist ticks. Voice recordings are not included.",
    "s.export": "⤓ Export progress (JSON)", "s.import": "⤒ Import progress (JSON)", "s.resetG": "Reset grammar stats only", "s.resetAll": "↺ Reset all statistics",
    "s.db": "Database: {g} grammar items · {d} declensions · {l} listening · {rd} reading · {w} writing · {sp} speaking · mock exams: {m} · {r} resource topics.", "s.langSaved": "Language saved.",
    "s.legal": "Legal & Privacy", "s.privacyShort": "No account, no tracking, no analytics, no ads. Your progress is saved only on this device; nobody else can see it.", "s.lp.privacy": "Privacy Policy", "s.lp.terms": "Terms of Use", "s.lp.imprint": "Legal Notice", "s.lp.notices": "Trademarks & content", "s.lp.licenses": "Third-party licences", "s.lp.langNote": "The legal documents are available in English and Spanish.", "s.legalText": "Independent study tool. It is not affiliated with, sponsored or endorsed by the Goethe-Institut, telc, ÖSD, the Escuelas Oficiales de Idiomas (EOI) or any of the YouTube channels linked. Exam and channel names are used only to describe the exam format and public YouTube searches. No official logos, exam papers or videos are used or copied: all exercises, dialogues and model texts were written for this app, and the listening audio uses synthetic voices. Using the app does not guarantee passing any exam.",
    "app.dataMissing": "The exercises could not be loaded. Keep the data/ folder (data/exercises.js) next to this HTML file and reload the page.",
    "topic.subordinate-clauses": "Grammar: Subordinate clauses & connectors", "topic.adjective-endings": "Grammar: Adjective endings & articles", "topic.prepositions-cases": "Grammar: Prepositions & cases",
    "topic.perfekt-praeteritum": "Grammar: Perfekt vs. Präteritum", "topic.konjunktiv-ii": "Grammar: Konjunktiv II", "topic.relative-clauses": "Grammar: Relative clauses",
    "topic.infinitive-zu": "Grammar: Infinitive with zu", "topic.passive": "Grammar: Passive voice", "topic.genitive": "Grammar: Genitive",
    "topic.two-part-connectors": "Grammar: Two-part connectors", "topic.plusquamperfekt": "Grammar: Plusquamperfekt", "topic.verbs-prepositions": "Grammar: Verbs with prepositions",
    "topic.vocab-work": "Vocabulary: Work & jobs", "topic.vocab-housing": "Vocabulary: Housing", "topic.vocab-health": "Vocabulary: Health",
    "topic.vocab-travel": "Vocabulary: Travel & transport", "topic.vocab-environment-media": "Vocabulary: Environment & media", "topic.vocab-everyday": "Vocabulary: Everyday life",
    "topic.home": "Home", "topic.free-time": "Free time", "topic.health": "Health",
    "topic.shopping": "Shopping", "topic.travel": "Travel", "topic.mobility": "Mobility",
    "topic.work": "Work",
    "nav.reading": "Reading",
    "rd.intro": "Original B1 reading texts. Read, answer every question, then check: each answer comes with a short explanation and the key words.",
    "rd.questions": "Questions",
    "rd.check": "Check answers",
    "rd.tryAgain": "Try again",
    "rd.score": "Score: {s} / {n}",
    "rd.answerAll": "Answer all questions first ({n} left).",
    "rd.best": "Best: {b}/{n}",
    "rd.notDone": "Not done",
    "rd.attemptsBest": "Attempts: {a} · best {b}/{n}",
    "rd.none": "No reading items yet.",
    "rd.words": "≈ {n} words",
    "rd.glossary": "Key words",
    "rd.yes": "Yes (ja)",
    "rd.no": "No (nein)",
    "rd.noMatch": "0 – no ad fits",
    "rd.shortPh": "Short answer in German…",
    "rd.task.tf": "Read the text. Are the statements true (richtig) or false (falsch)?",
    "rd.task.yn": "Read the opinions. Choose yes (ja) or no (nein) for each statement.",
    "rd.task.mc": "Read the text and choose the right answer for each question.",
    "rd.task.match": "Read the ads. Which ad fits each person? Use each ad only once. If no ad fits, choose 0.",
    "rd.task.short": "Answer in German with one word or a short phrase. Small slips with capital letters or umlauts are accepted.",
    "rtype.blog": "Blog post",
    "rtype.news": "Local news",
    "rtype.ads": "Classified ads",
    "rtype.rules": "Rules",
    "rtype.email": "Email",
    "rtype.brochure": "Brochure",
    "rtype.forum": "Forum",
    "rtype.instructions": "Instructions",
    "rtype.programme": "Programme",
    "rtype.review": "Review",
    "rtype.article": "Article",
    "rtype.letter": "Letter to the editor",
    "rtype.notice": "Notice",
    "rtype.diary": "Diary",
    "rtype.info": "Information",
    "topic.studies": "Studies & courses",
    "topic.culture": "Culture",
    "topic.environment": "Environment",
    "topic.neighbours": "Neighbours",
    "topic.family": "Family",
    "topic.technology": "Technology",
    "topic.sport": "Sport",
    "p.rDone": "Reading completed",
    "nav.declensions": "Declensions",
    "g.translation": "Translation:",
    "type.case": "Identify the case",
    "type.table": "Complete the table",
    "instr.case": "Which case is the highlighted part in? (Keys 1–4 work too.)",
    "instr.table": "Fill in the empty cells. Enter jumps to the next empty cell and then checks.",
    "case.nom": "Nominativ (nominative)",
    "case.akk": "Akkusativ (accusative)",
    "case.dat": "Dativ (dative)",
    "case.gen": "Genitiv (genitive)",
    "gender.m": "masc.",
    "gender.f": "fem.",
    "gender.n": "neut.",
    "gender.pl": "plural",
    "dc.block": "Block",
    "dc.allBlocks": "All blocks",
    "dc.case": "Case",
    "dc.allCases": "All cases",
    "dc.tables": "Declension tables",
    "dc.tablesHint": "by case, with highlighted endings",
    "dc.form": "Form",
    "dc.pronouns": "Personal pronouns:",
    "dc.reflexive": "Reflexive pronouns:",
    "dc.example": "Example:",
    "dc.cells": "{c} of {n} cells correct",
    "dc.fillAll": "Fill in all the cells first ({n} left).",
    "topic.dc-definite": "1. Definite article: der, die, das",
    "topic.dc-indefinite": "2. Indefinite article and negation: ein, kein",
    "topic.dc-possessive": "3. Possessives: mein, dein, sein…",
    "topic.dc-demonstrative": "4. Demonstratives and similar: dieser, jeder, welcher…",
    "topic.dc-pronouns": "5. Personal and reflexive pronouns",
    "topic.dc-relative": "6. Relative and question pronouns",
    "topic.dc-adjectives": "7. Adjectives: weak, mixed, strong",
    "topic.dc-nouns": "8. Nouns: n-Deklination, genitive, dative plural",
    "topic.dc-nominalised": "9. Adjectives as nouns: der Bekannte, etwas Neues",
    "topic.dc-mixed": "10. Mixed review: determiner + adjective + noun",
    "p.dCorrect": "Declensions correct",
    "p.dByBlock": "Declensions by block",
    "s.resetD": "Reset declension stats only",
    "d.confirmResetD": "Reset declension statistics only?",
    "d.resetDDone": "Declension statistics reset.",
    "d.exported": "Progress exported.", "d.confirmReset": "Reset ALL statistics, listening and reading scores, writing drafts, speaking notes, mock exams and voice recordings? This cannot be undone (export first if unsure).",
    "d.resetDone": "All statistics reset.", "d.confirmResetG": "Reset grammar statistics only?", "d.resetGDone": "Grammar statistics reset.",
    "d.tooLarge": "The file is too large (max. 2 MB).", "d.badFile": "This file does not look like a German B1 Trainer export.", "d.confirmImport": "Replace your current progress with the imported file?",
    "d.imported": "Progress imported.", "d.importFailed": "Import failed: {e}", "d.readFail": "Could not read the file.",
    "d.storageWarn": "Warning: progress could not be saved (localStorage unavailable)."
  },
  es: {
    "nav.grammar": "Gramática y vocabulario", "nav.listening": "Comprensión auditiva", "nav.writing": "Expresión escrita", "nav.resources": "Recursos y vídeos", "nav.progress": "Progreso", "nav.settings": "Ajustes",
    "top.overall": "Total", "top.overallTip": "Progreso total: ejercicios de gramática y declinaciones correctos + audios y lecturas completados + redacciones dentro del rango de palabras + tareas orales practicadas", "menu.open": "Abrir menú",
    "diff.easy": "fácil", "diff.medium": "medio", "diff.hard": "difícil", "diff.all": "Todos los niveles",
    "type.gap": "Rellenar el hueco", "type.decl": "Declinación", "type.mc": "Opción múltiple", "type.order": "Orden de palabras",
    "instr.gap": "Escribe la(s) palabra(s) que faltan. Pulsa Enter para comprobar.",
    "instr.decl": "Escribe la forma declinada correcta de la palabra entre paréntesis. Pulsa Enter para comprobar.",
    "instr.mc": "Elige la opción correcta (también funcionan las teclas 1–4).",
    "instr.order": "Haz clic o arrastra las palabras para formar una frase correcta. Arrastra las fichas de la frase para reordenarlas. Se ignoran las comas y la puntuación final.",
    "g.filters": "Filtros", "g.topic": "Tema", "g.allTopics": "Todos los temas", "g.difficulty": "Dificultad", "g.status": "Estado", "g.statusAll": "Todos",
    "status.new": "Sin intentar", "status.missed": "Fallados", "status.missedLong": "Fallados (último intento incorrecto)", "status.correct": "Correctos",
    "g.retry": "↻ Repetir solo los fallados", "g.shuffle": "⇄ Orden aleatorio", "g.original": "Orden original",
    "g.counts": "Todos los ejercicios: {c} correctos · {m} fallados · {n} nuevos", "g.allExercises": "Todos los ejercicios", "g.shuffled": "Aleatorio", "g.clear": "Quitar", "g.removeFilter": "Quitar este filtro",
    "g.session": "Sesión: {c}/{n} correctas", "g.map": "Mapa de ejercicios", "g.mapHint": "(haz clic en un cuadro para ir)",
    "g.noMissed": "No hay ejercicios fallados con estos filtros. ¡Muy bien! 🎉", "g.noMatch": "Ningún ejercicio coincide con estos filtros.", "g.clearFilters": "Quitar filtros",
    "g.attempts": "Intentos: {a} · correctos: {c}", "g.answerPh": "Tu respuesta…", "g.clearSentence": "Borrar frase",
    "g.prev": "← Anterior", "g.check": "Comprobar", "g.next": "Siguiente →", "g.enterHint": "Enter = comprobar / siguiente",
    "g.dropHere": "Haz clic o arrastra aquí las palabras de abajo, en el orden correcto…", "g.allUsed": "Todas las palabras usadas.",
    "g.endOfSet": "Fin de esta serie. Prueba «Repetir solo los fallados» o el orden aleatorio.",
    "g.correct": "✓ ¡Correcto!", "g.notQuite": "✗ No del todo.", "g.correctAnswer": "Respuesta correcta:", "g.alsoPossible": "también posible:", "g.yourAnswer": "Tu respuesta:", "g.why": "Por qué:", "g.withPunct": "Escrita con la puntuación alemana:",
    "g.punctNote": "En este ejercicio las comas no son fichas, pero al escribir son obligatorias: en alemán siempre va coma entre la oración principal y la subordinada (weil, dass, obwohl, wenn, pronombres relativos…) y para separar los grupos um/ohne/anstatt … zu.",
    "g.typeFirst": "Escribe primero una respuesta.", "g.buildFirst": "Forma primero la frase.", "g.useAll": "Usa todas las palabras (quedan {n}).",
    "g.retrying": "Repitiendo {n} ejercicio(s) fallado(s)", "g.noMissedToast": "No hay ejercicios fallados con estos filtros 🎉", "g.shuffledToast": "Orden mezclado",
    "note.case": "Aceptado, pero revisa las mayúsculas: la forma esperada es «{a}». En alemán las mayúsculas importan (los sustantivos siempre van en mayúscula).",
    "note.umlaut": "Aceptado, pero escríbelo con diéresis/ß: «{a}». Usa los botones ä ö ü ß.",
    "char.label": "Insertar caracteres especiales", "char.focus": "Haz clic primero en un campo de texto.",
    "l.intro": "Audio en alemán (voces neuronales) de la carpeta audio/. Responde primero y luego revisa la transcripción.",
    "l.play": "▶ Reproducir", "l.resume": "▶ Continuar", "l.pause": "❚❚ Pausa", "l.stop": "■ Detener", "l.back5": "⟲ Atrás 5 s", "l.back5Tip": "Retroceder 5 segundos", "l.speed": "Velocidad",
    "l.ready": "Listo", "l.readyTap": "Listo – pulsa Reproducir", "l.stopped": "Detenido", "l.loading": "Buscando el audio grabado…",
    "l.recorded": "Audio grabado · {src}", "l.embedded": "incrustado (Base64)", "l.noAudio": "No hay audio disponible",
    "l.noAudioText": "Este ejercicio no tiene audio grabado. Carga un archivo de audio abajo o simplemente responde a las preguntas y lee la transcripción.", "l.fileMissing": "No se encuentra el archivo de audio: {src}. Pon los MP3 en la carpeta audio/ junto a esta página o carga un archivo abajo. Puedes responder y leer la transcripción igualmente.",
    "l.loadFile": "📂 Cargar archivo de audio…", "l.questions": "Preguntas", "l.checkAnswers": "Comprobar respuestas", "l.tryAgain": "Intentar de nuevo",
    "l.showTranscript": "Mostrar transcripción", "l.hideTranscript": "Ocultar transcripción", "l.transcriptTip": "Disponible después de comprobar tus respuestas", "l.transcript": "Transcripción",
    "l.score": "Puntuación: {s} / {n}", "l.answerAll": "Responde primero a todas las preguntas (quedan {n}).", "l.true": "Verdadero (richtig)", "l.false": "Falso (falsch)",
    "l.best": "Mejor: {b}/{n}", "l.notDone": "Sin hacer", "l.attemptsBest": "Intentos: {a} · mejor {b}/{n}", "l.tapPlay": "Pulsa el botón de reproducir de la barra de audio para empezar.",
    "l.realTitle": "Practica con audio real", "l.realText": "Carga cualquier .mp3 o .wav de tu dispositivo (por ejemplo, el audio oficial del Modellsatz de Goethe) y reprodúcelo aquí. El archivo se queda en tu dispositivo y no se guarda.",
    "l.noFile": "Ningún archivo cargado", "l.ytTitle": "Grabaciones reales en YouTube (enlaces de búsqueda):", "l.none": "Todavía no hay audios.",
    "kind.dialogue": "diálogo", "kind.monologue": "monólogo",
    "w.intro": "Escribe, revisa los indicadores automáticos de B1 y copia un prompt de corrección listo para Claude.",
    "w.difficulty": "Dificultad: {d}", "reg.informal": "registro informal", "reg.formal": "registro formal", "reg.neutral": "registro neutro",
    "w.target": "Objetivo: {a}–{b} palabras", "w.copy": "📋 Copiar para corregir con Claude", "w.showModel": "Ver texto modelo", "w.hideModel": "Ocultar texto modelo", "w.clear": "Borrar texto",
    "w.modelTitle": "Texto modelo", "w.words": "({n} palabras)", "w.modelNote": "Es una respuesta posible: úsala para comparar estructura, conectores y registro, no para memorizarla.",
    "w.saving": "Guardando…", "w.saved": "Guardado", "w.confirmClear": "¿Borrar tu texto de esta tarea?",
    "w.wordCount": "Palabras", "w.more": "Faltan {n} palabra(s)", "w.over": "{n} palabra(s) por encima del objetivo", "w.inRange": "Dentro del rango ✓", "w.sentences": "{n} frase(s)",
    "w.connectors": "Conectores ({f}/{t}, objetivo {m}+)", "w.missing": "Faltan: prueba a añadir", "w.structure": "Indicadores de estructura", "w.subs": "Conjunciones subordinantes (aprox.):",
    "w.greeting": "Saludo:", "w.closing": "Despedida:", "w.found": "encontrado", "w.notFound": "no encontrado", "w.repeated": "Palabras repetidas:", "w.vary": "– varía tu vocabulario",
    "w.duFormal": "Has usado formas de «du» en un texto formal (usa Sie / Ihnen / Ihr).", "w.sieInformal": "Hay Ihnen/Ihr en mayúscula en un correo informal: ¿querías decir du / dir / dein?",
    "w.checklist": "Lista de control B1", "w.autoOk": "auto ✓", "w.autoNo": "auto ✗", "w.autoNote": "Las etiquetas «auto» son una comprobación aproximada. Marca tú los puntos después de releer.",
    "w.writeFirst": "Escribe primero tu texto.", "w.copied": "Prompt copiado: pégalo en tu proyecto de Claude.", "w.clipBlocked": "Portapapeles bloqueado: el prompt se ha abierto en una pestaña nueva para copiarlo a mano.", "w.none": "Todavía no hay tareas de escritura.",
    "r.intro": "Temas clave de B1 con reglas, ejemplos y enlaces de búsqueda de YouTube (sin enlaces directos a vídeos, así nada se rompe).", "r.filter": "Filtrar temas… (p. ej. Dativ, Passiv)",
    "r.channels": "Canales recomendados", "r.searchOn": "▶ Buscar en YouTube: «{q}»", "r.videoSearches": "Búsquedas de vídeos", "r.practice": "✎ Practicar este tema ({n} ejercicios)", "r.noMatch": "Ningún tema coincide.",
    "p.intro": "Se guarda automáticamente en este navegador. La copia de seguridad, la importación y el reinicio están en Ajustes.",
    "p.gCorrect": "Gramática correcta", "p.toReview": "{n} por repasar", "p.accuracy": "Precisión en gramática (todos los intentos)", "p.attempts": "{n} intentos",
    "p.lDone": "Audios completados", "p.avgBest": "Media de mejores puntuaciones: {v}", "p.wDone": "Redacciones dentro del rango", "p.drafts": "Los borradores se guardan por tarea",
    "p.byTopic": "Gramática por tema", "p.retry": "↻ Repetir mis {n} ejercicio(s) fallado(s)", "p.draft": "Borrador", "p.notStarted": "Sin empezar",
    "th.topic": "Tema", "th.items": "Ítems", "th.correct": "Correctos", "th.missed": "Fallados", "th.accuracy": "Precisión", "th.mastery": "Dominio",
    "th.title": "Título", "th.attempts": "Intentos", "th.best": "Mejor", "th.last": "Último", "th.task": "Tarea", "th.words": "Palabras", "th.target": "Objetivo", "th.status": "Estado",
    "s.intro": "Idioma, apariencia y tus datos guardados.", "s.lang": "Idioma de la interfaz y de las explicaciones",
    "s.langNote": "Los ejercicios, los audios y los textos modelo siempre están en alemán. Las explicaciones aparecen en tu idioma cuando la base de datos tiene traducción; si no, se muestran en inglés.",
    "s.theme": "Apariencia", "s.light": "Claro", "s.dark": "Oscuro", "s.system": "Sistema",
    "s.data": "Tus datos", "s.dataNote": "El progreso se guarda automáticamente en este navegador. Exporta una copia de seguridad con regularidad: incluye estadísticas de gramática y declinaciones, puntuaciones de audios y lecturas, borradores, notas de expresión oral, resultados de simulacros y marcas de las listas. Las grabaciones de voz no se incluyen.",
    "s.export": "⤓ Exportar progreso (JSON)", "s.import": "⤒ Importar progreso (JSON)", "s.resetG": "Reiniciar solo gramática", "s.resetAll": "↺ Reiniciar todas las estadísticas",
    "s.db": "Base de datos: {g} ejercicios de gramática · {d} de declinaciones · {l} audios · {rd} lecturas · {w} redacciones · {sp} orales · simulacros: {m} · {r} temas de recursos.", "s.langSaved": "Idioma guardado.",
    "s.legal": "Legal y privacidad", "s.privacyShort": "Sin cuenta, sin seguimiento, sin analítica, sin anuncios. Tu progreso se guarda solo en este dispositivo; nadie más puede verlo.", "s.lp.privacy": "Política de Privacidad", "s.lp.terms": "Términos de Uso", "s.lp.imprint": "Aviso legal", "s.lp.notices": "Marcas y contenido", "s.lp.licenses": "Licencias de terceros", "s.lp.langNote": "Los documentos legales están disponibles en inglés y en español.", "s.legalText": "Herramienta de estudio independiente. No está afiliada, patrocinada ni avalada por el Goethe-Institut, telc, ÖSD, las Escuelas Oficiales de Idiomas (EOI) ni ninguno de los canales de YouTube enlazados. Los nombres de exámenes y canales solo se usan para describir el formato del examen y búsquedas públicas de YouTube. No se usan ni se copian logotipos oficiales, exámenes ni vídeos: todos los ejercicios, diálogos y textos modelo se han escrito para esta app, y los audios usan voces sintéticas. Usar la app no garantiza aprobar ningún examen.",
    "app.dataMissing": "No se han podido cargar los ejercicios. Deja la carpeta data/ (data/exercises.js) junto a este archivo HTML y recarga la página.",
    "topic.subordinate-clauses": "Gramática: Oraciones subordinadas y conectores", "topic.adjective-endings": "Gramática: Terminaciones de adjetivos y artículos", "topic.prepositions-cases": "Gramática: Preposiciones y casos",
    "topic.perfekt-praeteritum": "Gramática: Perfekt vs. Präteritum", "topic.konjunktiv-ii": "Gramática: Konjunktiv II", "topic.relative-clauses": "Gramática: Oraciones de relativo",
    "topic.infinitive-zu": "Gramática: Infinitivo con zu", "topic.passive": "Gramática: Voz pasiva", "topic.genitive": "Gramática: Genitivo",
    "topic.two-part-connectors": "Gramática: Conectores dobles", "topic.plusquamperfekt": "Gramática: Plusquamperfekt", "topic.verbs-prepositions": "Gramática: Verbos con preposición",
    "topic.vocab-work": "Vocabulario: Trabajo y profesiones", "topic.vocab-housing": "Vocabulario: Vivienda", "topic.vocab-health": "Vocabulario: Salud",
    "topic.vocab-travel": "Vocabulario: Viajes y transporte", "topic.vocab-environment-media": "Vocabulario: Medio ambiente y medios", "topic.vocab-everyday": "Vocabulario: Vida cotidiana",
    "topic.home": "Casa", "topic.free-time": "Tiempo libre", "topic.health": "Salud",
    "topic.shopping": "Compras", "topic.travel": "Viajes", "topic.mobility": "Movilidad",
    "topic.work": "Trabajo",
    "nav.reading": "Comprensión lectora",
    "rd.intro": "Textos de lectura B1 originales. Lee, responde a todas las preguntas y corrige: cada respuesta incluye una breve explicación y las palabras clave.",
    "rd.questions": "Preguntas",
    "rd.check": "Corregir respuestas",
    "rd.tryAgain": "Volver a intentarlo",
    "rd.score": "Puntuación: {s} / {n}",
    "rd.answerAll": "Responde primero a todas las preguntas (faltan {n}).",
    "rd.best": "Mejor: {b}/{n}",
    "rd.notDone": "Sin hacer",
    "rd.attemptsBest": "Intentos: {a} · mejor {b}/{n}",
    "rd.none": "Todavía no hay textos de lectura.",
    "rd.words": "≈ {n} palabras",
    "rd.glossary": "Palabras clave",
    "rd.yes": "Sí (ja)",
    "rd.no": "No (nein)",
    "rd.noMatch": "0 – ningún anuncio",
    "rd.shortPh": "Respuesta corta en alemán…",
    "rd.task.tf": "Lee el texto. ¿Las afirmaciones son verdaderas (richtig) o falsas (falsch)?",
    "rd.task.yn": "Lee las opiniones. Elige sí (ja) o no (nein) para cada afirmación.",
    "rd.task.mc": "Lee el texto y elige la respuesta correcta para cada pregunta.",
    "rd.task.match": "Lee los anuncios. ¿Qué anuncio corresponde a cada persona? Usa cada anuncio una sola vez. Si ninguno encaja, elige 0.",
    "rd.task.short": "Responde en alemán con una palabra o una frase corta. Se aceptan pequeños fallos de mayúsculas o diéresis.",
    "rtype.blog": "Entrada de blog",
    "rtype.news": "Noticia local",
    "rtype.ads": "Anuncios",
    "rtype.rules": "Normas",
    "rtype.email": "Email",
    "rtype.brochure": "Folleto",
    "rtype.forum": "Foro",
    "rtype.instructions": "Instrucciones",
    "rtype.programme": "Programa",
    "rtype.review": "Reseña",
    "rtype.article": "Artículo",
    "rtype.letter": "Carta al director",
    "rtype.notice": "Aviso",
    "rtype.diary": "Diario",
    "rtype.info": "Información",
    "topic.studies": "Estudios y cursos",
    "topic.culture": "Cultura",
    "topic.environment": "Medio ambiente",
    "topic.neighbours": "Vecinos",
    "topic.family": "Familia",
    "topic.technology": "Tecnología",
    "topic.sport": "Deporte",
    "p.rDone": "Lecturas completadas",
    "nav.declensions": "Declinaciones",
    "g.translation": "Traducción:",
    "type.case": "Identificar el caso",
    "type.table": "Completar la tabla",
    "instr.case": "¿En qué caso está la parte destacada? (También funcionan las teclas 1–4.)",
    "instr.table": "Rellena las celdas vacías. Enter pasa a la siguiente celda vacía y, al final, comprueba.",
    "case.nom": "Nominativ (nominativo)",
    "case.akk": "Akkusativ (acusativo)",
    "case.dat": "Dativ (dativo)",
    "case.gen": "Genitiv (genitivo)",
    "gender.m": "masc.",
    "gender.f": "fem.",
    "gender.n": "neut.",
    "gender.pl": "plural",
    "dc.block": "Bloque",
    "dc.allBlocks": "Todos los bloques",
    "dc.case": "Caso",
    "dc.allCases": "Todos los casos",
    "dc.tables": "Tablas de declinación",
    "dc.tablesHint": "por caso, con las terminaciones resaltadas",
    "dc.form": "Forma",
    "dc.pronouns": "Pronombres personales:",
    "dc.reflexive": "Pronombres reflexivos:",
    "dc.example": "Ejemplo:",
    "dc.cells": "{c} de {n} celdas correctas",
    "dc.fillAll": "Rellena primero todas las celdas (faltan {n}).",
    "topic.dc-definite": "1. Artículo determinado: der, die, das",
    "topic.dc-indefinite": "2. Artículo indeterminado y negación: ein, kein",
    "topic.dc-possessive": "3. Posesivos: mein, dein, sein…",
    "topic.dc-demonstrative": "4. Demostrativos y similares: dieser, jeder, welcher…",
    "topic.dc-pronouns": "5. Pronombres personales y reflexivos",
    "topic.dc-relative": "6. Pronombres relativos e interrogativos",
    "topic.dc-adjectives": "7. Adjetivos: débil, mixta y fuerte",
    "topic.dc-nouns": "8. Sustantivos: n-Deklination, genitivo, dativo plural",
    "topic.dc-nominalised": "9. Adjetivos sustantivados: der Bekannte, etwas Neues",
    "topic.dc-mixed": "10. Repaso mixto: determinante + adjetivo + sustantivo",
    "p.dCorrect": "Declinaciones correctas",
    "p.dByBlock": "Declinaciones por bloque",
    "s.resetD": "Reiniciar solo declinaciones",
    "d.confirmResetD": "¿Reiniciar solo las estadísticas de declinaciones?",
    "d.resetDDone": "Estadísticas de declinaciones reiniciadas.",
    "d.exported": "Progreso exportado.", "d.confirmReset": "¿Reiniciar TODAS las estadísticas, puntuaciones, borradores, simulacros y grabaciones de voz? No se puede deshacer (exporta antes si tienes dudas).",
    "d.resetDone": "Estadísticas reiniciadas.", "d.confirmResetG": "¿Reiniciar solo las estadísticas de gramática?", "d.resetGDone": "Estadísticas de gramática reiniciadas.",
    "d.tooLarge": "El archivo es demasiado grande (máx. 2 MB).", "d.badFile": "Este archivo no parece una exportación de German B1 Trainer.", "d.confirmImport": "¿Sustituir tu progreso actual por el archivo importado?",
    "d.imported": "Progreso importado.", "d.importFailed": "Error al importar: {e}", "d.readFail": "No se pudo leer el archivo.",
    "d.storageWarn": "Aviso: no se pudo guardar el progreso (localStorage no disponible)."
  },
  it: {
    "nav.grammar": "Grammatica e lessico", "nav.listening": "Ascolto", "nav.writing": "Scrittura", "nav.resources": "Risorse e video", "nav.progress": "Progressi", "nav.settings": "Impostazioni",
    "top.overall": "Totale", "top.overallTip": "Progresso totale: esercizi di grammatica e declinazioni corretti + ascolti e letture completati + testi nel numero di parole richiesto + compiti orali fatti", "menu.open": "Apri menu",
    "diff.easy": "facile", "diff.medium": "medio", "diff.hard": "difficile", "diff.all": "Tutti i livelli",
    "type.gap": "Completa lo spazio", "type.decl": "Declinazione", "type.mc": "Scelta multipla", "type.order": "Ordine delle parole",
    "instr.gap": "Scrivi la/e parola/e mancante/i. Premi Invio per controllare.",
    "instr.decl": "Scrivi la forma declinata corretta della parola tra parentesi. Premi Invio per controllare.",
    "instr.mc": "Scegli l'opzione corretta (funzionano anche i tasti 1–4).",
    "instr.order": "Clicca o trascina le parole per formare una frase corretta. Trascina le parole nella frase per riordinarle. Virgole e punteggiatura finale vengono ignorate.",
    "g.filters": "Filtri", "g.topic": "Argomento", "g.allTopics": "Tutti gli argomenti", "g.difficulty": "Difficoltà", "g.status": "Stato", "g.statusAll": "Tutti",
    "status.new": "Non svolti", "status.missed": "Sbagliati", "status.missedLong": "Sbagliati (ultimo tentativo errato)", "status.correct": "Corretti",
    "g.retry": "↻ Ripeti solo gli sbagliati", "g.shuffle": "⇄ Ordine casuale", "g.original": "Ordine originale",
    "g.counts": "Tutti gli esercizi: {c} corretti · {m} sbagliati · {n} nuovi", "g.allExercises": "Tutti gli esercizi", "g.shuffled": "Casuale", "g.clear": "Azzera", "g.removeFilter": "Rimuovi questo filtro",
    "g.session": "Sessione: {c}/{n} corrette", "g.map": "Mappa degli esercizi", "g.mapHint": "(clicca un quadrato per andarci)",
    "g.noMissed": "Nessun esercizio sbagliato con questi filtri. Ottimo lavoro! 🎉", "g.noMatch": "Nessun esercizio corrisponde a questi filtri.", "g.clearFilters": "Azzera filtri",
    "g.attempts": "Tentativi: {a} · corretti: {c}", "g.answerPh": "La tua risposta…", "g.clearSentence": "Cancella frase",
    "g.prev": "← Precedente", "g.check": "Controlla", "g.next": "Avanti →", "g.enterHint": "Invio = controlla / avanti",
    "g.dropHere": "Clicca o trascina qui le parole qui sotto, nell'ordine giusto…", "g.allUsed": "Tutte le parole usate.",
    "g.endOfSet": "Fine di questa serie. Prova «Ripeti solo gli sbagliati» o l'ordine casuale.",
    "g.correct": "✓ Corretto!", "g.notQuite": "✗ Non proprio.", "g.correctAnswer": "Risposta corretta:", "g.alsoPossible": "possibile anche:", "g.yourAnswer": "La tua risposta:", "g.why": "Perché:", "g.withPunct": "Scritta con la punteggiatura tedesca:",
    "g.punctNote": "In questo esercizio le virgole non sono tessere, ma quando scrivi sono obbligatorie: in tedesco c'è sempre una virgola tra la frase principale e la secondaria (weil, dass, obwohl, wenn, pronomi relativi…) e per separare i gruppi um/ohne/anstatt … zu.",
    "g.typeFirst": "Scrivi prima una risposta.", "g.buildFirst": "Forma prima la frase.", "g.useAll": "Usa tutte le parole (ne mancano {n}).",
    "g.retrying": "Ripeti {n} esercizio/i sbagliato/i", "g.noMissedToast": "Nessun esercizio sbagliato con questi filtri 🎉", "g.shuffledToast": "Ordine mescolato",
    "note.case": "Accettato, ma controlla le maiuscole: la forma attesa è «{a}». In tedesco le maiuscole contano (i sostantivi hanno sempre la maiuscola).",
    "note.umlaut": "Accettato, ma scrivilo con l'Umlaut/ß: «{a}». Usa i pulsanti ä ö ü ß.",
    "char.label": "Inserisci caratteri speciali", "char.focus": "Clicca prima in un campo di testo.",
    "l.intro": "Audio in tedesco (voci neurali) dalla cartella audio/. Rispondi prima, poi controlla la trascrizione.",
    "l.play": "▶ Riproduci", "l.resume": "▶ Riprendi", "l.pause": "❚❚ Pausa", "l.stop": "■ Stop", "l.back5": "⟲ Indietro 5 s", "l.back5Tip": "Torna indietro di 5 secondi", "l.speed": "Velocità",
    "l.ready": "Pronto", "l.readyTap": "Pronto – premi Riproduci", "l.stopped": "Fermato", "l.loading": "Cerco l'audio registrato…",
    "l.recorded": "Audio registrato · {src}", "l.embedded": "incorporato (Base64)", "l.noAudio": "Nessun audio disponibile",
    "l.noAudioText": "Questo esercizio non ha un audio registrato. Carica un file audio qui sotto oppure rispondi alle domande e leggi la trascrizione.", "l.fileMissing": "File audio non trovato: {src}. Metti gli MP3 nella cartella audio/ accanto a questa pagina oppure carica un file qui sotto. Puoi comunque rispondere e leggere la trascrizione.",
    "l.loadFile": "📂 Carica file audio…", "l.questions": "Domande", "l.checkAnswers": "Controlla le risposte", "l.tryAgain": "Riprova",
    "l.showTranscript": "Mostra trascrizione", "l.hideTranscript": "Nascondi trascrizione", "l.transcriptTip": "Disponibile dopo aver controllato le risposte", "l.transcript": "Trascrizione",
    "l.score": "Punteggio: {s} / {n}", "l.answerAll": "Rispondi prima a tutte le domande (ne mancano {n}).", "l.true": "Vero (richtig)", "l.false": "Falso (falsch)",
    "l.best": "Migliore: {b}/{n}", "l.notDone": "Da fare", "l.attemptsBest": "Tentativi: {a} · migliore {b}/{n}", "l.tapPlay": "Premi il pulsante play della barra audio per iniziare.",
    "l.realTitle": "Esercitati con audio reale", "l.realText": "Carica un .mp3 o .wav dal tuo dispositivo (per esempio l'audio ufficiale del Modellsatz Goethe) e ascoltalo qui. Il file resta sul tuo dispositivo e non viene salvato.",
    "l.noFile": "Nessun file caricato", "l.ytTitle": "Registrazioni reali su YouTube (link di ricerca):", "l.none": "Ancora nessun ascolto.",
    "kind.dialogue": "dialogo", "kind.monologue": "monologo",
    "w.intro": "Scrivi, controlla gli indicatori automatici B1 e copia un prompt di correzione pronto per Claude.",
    "w.difficulty": "Difficoltà: {d}", "reg.informal": "registro informale", "reg.formal": "registro formale", "reg.neutral": "registro neutro",
    "w.target": "Obiettivo: {a}–{b} parole", "w.copy": "📋 Copia per la correzione con Claude", "w.showModel": "Mostra testo modello", "w.hideModel": "Nascondi testo modello", "w.clear": "Cancella testo",
    "w.modelTitle": "Testo modello", "w.words": "({n} parole)", "w.modelNote": "È una risposta possibile: usala per confrontare struttura, connettivi e registro, non per impararla a memoria.",
    "w.saving": "Salvataggio…", "w.saved": "Salvato", "w.confirmClear": "Eliminare il tuo testo per questo compito?",
    "w.wordCount": "Parole", "w.more": "Mancano {n} parola/e", "w.over": "{n} parola/e oltre l'obiettivo", "w.inRange": "Nell'intervallo ✓", "w.sentences": "{n} frase/i",
    "w.connectors": "Connettivi ({f}/{t}, obiettivo {m}+)", "w.missing": "Mancano: prova ad aggiungere", "w.structure": "Indicatori di struttura", "w.subs": "Congiunzioni subordinanti (circa):",
    "w.greeting": "Saluto iniziale:", "w.closing": "Saluto finale:", "w.found": "trovato", "w.notFound": "non trovato", "w.repeated": "Parole ripetute:", "w.vary": "– varia il lessico",
    "w.duFormal": "Hai usato forme con «du» in un testo formale (usa Sie / Ihnen / Ihr).", "w.sieInformal": "Ihnen/Ihr con la maiuscola in un'email informale: intendevi du / dir / dein?",
    "w.checklist": "Checklist B1", "w.autoOk": "auto ✓", "w.autoNo": "auto ✗", "w.autoNote": "Le etichette «auto» sono un controllo approssimativo. Spunta tu i punti dopo aver riletto.",
    "w.writeFirst": "Scrivi prima il tuo testo.", "w.copied": "Prompt copiato: incollalo nel tuo progetto Claude.", "w.clipBlocked": "Appunti bloccati: il prompt si è aperto in una nuova scheda da copiare a mano.", "w.none": "Ancora nessun compito di scrittura.",
    "r.intro": "Argomenti chiave B1 con regole, esempi e link di ricerca su YouTube (nessun link diretto ai video, così niente si rompe).", "r.filter": "Filtra argomenti… (es. Dativ, Passiv)",
    "r.channels": "Canali consigliati", "r.searchOn": "▶ Cerca su YouTube: «{q}»", "r.videoSearches": "Ricerche video", "r.practice": "✎ Esercitati su questo argomento ({n} esercizi)", "r.noMatch": "Nessun argomento corrisponde.",
    "p.intro": "Salvato automaticamente in questo browser. Backup, importazione e reset sono nelle Impostazioni.",
    "p.gCorrect": "Grammatica corretta", "p.toReview": "{n} da ripassare", "p.accuracy": "Precisione in grammatica (tutti i tentativi)", "p.attempts": "{n} tentativi",
    "p.lDone": "Ascolti completati", "p.avgBest": "Media dei punteggi migliori: {v}", "p.wDone": "Testi nell'intervallo di parole", "p.drafts": "Le bozze sono salvate per compito",
    "p.byTopic": "Grammatica per argomento", "p.retry": "↻ Ripeti i miei {n} esercizi sbagliati", "p.draft": "Bozza", "p.notStarted": "Non iniziato",
    "th.topic": "Argomento", "th.items": "Esercizi", "th.correct": "Corretti", "th.missed": "Sbagliati", "th.accuracy": "Precisione", "th.mastery": "Padronanza",
    "th.title": "Titolo", "th.attempts": "Tentativi", "th.best": "Migliore", "th.last": "Ultimo", "th.task": "Compito", "th.words": "Parole", "th.target": "Obiettivo", "th.status": "Stato",
    "s.intro": "Lingua, aspetto e dati salvati.", "s.lang": "Lingua dell'interfaccia e delle spiegazioni",
    "s.langNote": "Esercizi, audio e testi modello restano sempre in tedesco. Le spiegazioni compaiono nella tua lingua se il database ha una traduzione; altrimenti in inglese.",
    "s.theme": "Aspetto", "s.light": "Chiaro", "s.dark": "Scuro", "s.system": "Sistema",
    "s.data": "I tuoi dati", "s.dataNote": "I progressi vengono salvati automaticamente in questo browser. Esporta regolarmente un backup: contiene statistiche di grammatica e declinazioni, punteggi di ascolto e lettura, bozze, appunti per l'orale, risultati delle simulazioni e spunte delle checklist. Le registrazioni vocali non sono incluse.",
    "s.export": "⤓ Esporta progressi (JSON)", "s.import": "⤒ Importa progressi (JSON)", "s.resetG": "Azzera solo la grammatica", "s.resetAll": "↺ Azzera tutte le statistiche",
    "s.db": "Database: {g} esercizi di grammatica · {d} di declinazione · {l} ascolti · {rd} letture · {w} compiti di scrittura · {sp} orali · simulazioni: {m} · {r} risorse.", "s.langSaved": "Lingua salvata.",
    "s.legal": "Note legali e privacy", "s.privacyShort": "Nessun account, nessun tracciamento, nessuna analisi, nessuna pubblicità. I tuoi progressi sono salvati solo su questo dispositivo; nessun altro può vederli.", "s.lp.privacy": "Informativa sulla privacy", "s.lp.terms": "Condizioni d'uso", "s.lp.imprint": "Note legali", "s.lp.notices": "Marchi e contenuti", "s.lp.licenses": "Licenze di terze parti", "s.lp.langNote": "I documenti legali sono disponibili in inglese e in spagnolo.", "s.legalText": "Strumento di studio indipendente. Non è affiliato, sponsorizzato né approvato dal Goethe-Institut, da telc, dall'ÖSD, dalle Escuelas Oficiales de Idiomas (EOI) né da alcuno dei canali YouTube collegati. I nomi degli esami e dei canali servono solo a descrivere il formato dell'esame e ricerche pubbliche su YouTube. Non vengono usati né copiati loghi ufficiali, prove d'esame o video: tutti gli esercizi, i dialoghi e i testi modello sono stati scritti per questa app e gli audio usano voci sintetiche. Usare l'app non garantisce il superamento di alcun esame.",
    "app.dataMissing": "Impossibile caricare gli esercizi. Tieni la cartella data/ (data/exercises.js) accanto a questo file HTML e ricarica la pagina.",
    "topic.subordinate-clauses": "Grammatica: Frasi secondarie e connettivi", "topic.adjective-endings": "Grammatica: Desinenze degli aggettivi e articoli", "topic.prepositions-cases": "Grammatica: Preposizioni e casi",
    "topic.perfekt-praeteritum": "Grammatica: Perfekt vs. Präteritum", "topic.konjunktiv-ii": "Grammatica: Konjunktiv II", "topic.relative-clauses": "Grammatica: Frasi relative",
    "topic.infinitive-zu": "Grammatica: Infinito con zu", "topic.passive": "Grammatica: Forma passiva", "topic.genitive": "Grammatica: Genitivo",
    "topic.two-part-connectors": "Grammatica: Connettivi doppi", "topic.plusquamperfekt": "Grammatica: Plusquamperfekt", "topic.verbs-prepositions": "Grammatica: Verbi con preposizione",
    "topic.vocab-work": "Lessico: Lavoro e professioni", "topic.vocab-housing": "Lessico: Casa e abitazione", "topic.vocab-health": "Lessico: Salute",
    "topic.vocab-travel": "Lessico: Viaggi e trasporti", "topic.vocab-environment-media": "Lessico: Ambiente e media", "topic.vocab-everyday": "Lessico: Vita quotidiana",
    "topic.home": "Casa", "topic.free-time": "Tempo libero", "topic.health": "Salute",
    "topic.shopping": "Acquisti", "topic.travel": "Viaggi", "topic.mobility": "Mobilità",
    "topic.work": "Lavoro",
    "nav.reading": "Lettura",
    "rd.intro": "Testi di lettura B1 originali. Leggi, rispondi a tutte le domande e verifica: ogni risposta ha una breve spiegazione e le parole chiave.",
    "rd.questions": "Domande",
    "rd.check": "Verifica le risposte",
    "rd.tryAgain": "Riprova",
    "rd.score": "Punteggio: {s} / {n}",
    "rd.answerAll": "Rispondi prima a tutte le domande (ne mancano {n}).",
    "rd.best": "Migliore: {b}/{n}",
    "rd.notDone": "Da fare",
    "rd.attemptsBest": "Tentativi: {a} · migliore {b}/{n}",
    "rd.none": "Ancora nessun testo di lettura.",
    "rd.words": "≈ {n} parole",
    "rd.glossary": "Parole chiave",
    "rd.yes": "Sì (ja)",
    "rd.no": "No (nein)",
    "rd.noMatch": "0 – nessun annuncio",
    "rd.shortPh": "Risposta breve in tedesco…",
    "rd.task.tf": "Leggi il testo. Le affermazioni sono vere (richtig) o false (falsch)?",
    "rd.task.yn": "Leggi le opinioni. Scegli sì (ja) o no (nein) per ogni affermazione.",
    "rd.task.mc": "Leggi il testo e scegli la risposta giusta per ogni domanda.",
    "rd.task.match": "Leggi gli annunci. Quale annuncio va bene per ogni persona? Usa ogni annuncio una sola volta. Se nessuno va bene, scegli 0.",
    "rd.task.short": "Rispondi in tedesco con una parola o una frase breve. Piccoli errori di maiuscole o dieresi sono accettati.",
    "rtype.blog": "Post di blog",
    "rtype.news": "Notizia locale",
    "rtype.ads": "Annunci",
    "rtype.rules": "Regolamento",
    "rtype.email": "E-mail",
    "rtype.brochure": "Opuscolo",
    "rtype.forum": "Forum",
    "rtype.instructions": "Istruzioni",
    "rtype.programme": "Programma",
    "rtype.review": "Recensione",
    "rtype.article": "Articolo",
    "rtype.letter": "Lettera al giornale",
    "rtype.notice": "Avviso",
    "rtype.diary": "Diario",
    "rtype.info": "Informazioni",
    "topic.studies": "Studio e corsi",
    "topic.culture": "Cultura",
    "topic.environment": "Ambiente",
    "topic.neighbours": "Vicini",
    "topic.family": "Famiglia",
    "topic.technology": "Tecnologia",
    "topic.sport": "Sport",
    "p.rDone": "Letture completate",
    "nav.declensions": "Declinazioni",
    "g.translation": "Traduzione:",
    "type.case": "Riconoscere il caso",
    "type.table": "Completare la tabella",
    "instr.case": "In quale caso è la parte evidenziata? (Funzionano anche i tasti 1–4.)",
    "instr.table": "Completa le celle vuote. Invio passa alla cella vuota successiva e alla fine controlla.",
    "case.nom": "Nominativ (nominativo)",
    "case.akk": "Akkusativ (accusativo)",
    "case.dat": "Dativ (dativo)",
    "case.gen": "Genitiv (genitivo)",
    "gender.m": "masch.",
    "gender.f": "femm.",
    "gender.n": "neut.",
    "gender.pl": "plur.",
    "dc.block": "Blocco",
    "dc.allBlocks": "Tutti i blocchi",
    "dc.case": "Caso",
    "dc.allCases": "Tutti i casi",
    "dc.tables": "Tabelle di declinazione",
    "dc.tablesHint": "per caso, con le desinenze evidenziate",
    "dc.form": "Forma",
    "dc.pronouns": "Pronomi personali:",
    "dc.reflexive": "Pronomi riflessivi:",
    "dc.example": "Esempio:",
    "dc.cells": "{c} celle corrette su {n}",
    "dc.fillAll": "Completa prima tutte le celle (ne mancano {n}).",
    "topic.dc-definite": "1. Articolo determinativo: der, die, das",
    "topic.dc-indefinite": "2. Articolo indeterminativo e negazione: ein, kein",
    "topic.dc-possessive": "3. Possessivi: mein, dein, sein…",
    "topic.dc-demonstrative": "4. Dimostrativi e simili: dieser, jeder, welcher…",
    "topic.dc-pronouns": "5. Pronomi personali e riflessivi",
    "topic.dc-relative": "6. Pronomi relativi e interrogativi",
    "topic.dc-adjectives": "7. Aggettivi: debole, mista, forte",
    "topic.dc-nouns": "8. Nomi: n-Deklination, genitivo, dativo plurale",
    "topic.dc-nominalised": "9. Aggettivi sostantivati: der Bekannte, etwas Neues",
    "topic.dc-mixed": "10. Ripasso misto: determinante + aggettivo + nome",
    "p.dCorrect": "Declinazioni corrette",
    "p.dByBlock": "Declinazioni per blocco",
    "s.resetD": "Azzera solo le declinazioni",
    "d.confirmResetD": "Azzerare solo le statistiche delle declinazioni?",
    "d.resetDDone": "Statistiche delle declinazioni azzerate.",
    "d.exported": "Progressi esportati.", "d.confirmReset": "Azzerare TUTTE le statistiche, i punteggi, le bozze, le simulazioni e le registrazioni vocali? Non si può annullare (esporta prima se hai dubbi).",
    "d.resetDone": "Statistiche azzerate.", "d.confirmResetG": "Azzerare solo le statistiche di grammatica?", "d.resetGDone": "Statistiche di grammatica azzerate.",
    "d.tooLarge": "Il file è troppo grande (max. 2 MB).", "d.badFile": "Questo file non sembra un'esportazione di German B1 Trainer.", "d.confirmImport": "Sostituire i progressi attuali con il file importato?",
    "d.imported": "Progressi importati.", "d.importFailed": "Importazione non riuscita: {e}", "d.readFail": "Impossibile leggere il file.",
    "d.storageWarn": "Attenzione: impossibile salvare i progressi (localStorage non disponibile)."
  },
  fr: {
    "nav.grammar": "Grammaire et vocabulaire", "nav.listening": "Compréhension orale", "nav.writing": "Expression écrite", "nav.resources": "Ressources et vidéos", "nav.progress": "Progrès", "nav.settings": "Paramètres",
    "top.overall": "Total", "top.overallTip": "Progrès total : exercices de grammaire et de déclinaison réussis + écoutes et lectures terminées + rédactions dans la bonne longueur + tâches orales pratiquées", "menu.open": "Ouvrir le menu",
    "diff.easy": "facile", "diff.medium": "moyen", "diff.hard": "difficile", "diff.all": "Tous les niveaux",
    "type.gap": "Texte à trous", "type.decl": "Déclinaison", "type.mc": "Choix multiple", "type.order": "Ordre des mots",
    "instr.gap": "Écris le ou les mots manquants. Appuie sur Entrée pour vérifier.",
    "instr.decl": "Écris la forme correctement déclinée du mot entre parenthèses. Appuie sur Entrée pour vérifier.",
    "instr.mc": "Choisis la bonne réponse (les touches 1–4 fonctionnent aussi).",
    "instr.order": "Clique ou fais glisser les mots pour former une phrase correcte. Fais glisser les mots de la phrase pour les réordonner. Les virgules et la ponctuation finale sont ignorées.",
    "g.filters": "Filtres", "g.topic": "Thème", "g.allTopics": "Tous les thèmes", "g.difficulty": "Difficulté", "g.status": "Statut", "g.statusAll": "Tous",
    "status.new": "Non tentés", "status.missed": "Ratés", "status.missedLong": "Ratés (dernière tentative fausse)", "status.correct": "Réussis",
    "g.retry": "↻ Refaire seulement les ratés", "g.shuffle": "⇄ Ordre aléatoire", "g.original": "Ordre d'origine",
    "g.counts": "Tous les exercices : {c} réussis · {m} ratés · {n} nouveaux", "g.allExercises": "Tous les exercices", "g.shuffled": "Aléatoire", "g.clear": "Effacer", "g.removeFilter": "Retirer ce filtre",
    "g.session": "Session : {c}/{n} réussis", "g.map": "Carte des exercices", "g.mapHint": "(clique sur une case pour y aller)",
    "g.noMissed": "Aucun exercice raté avec ces filtres. Bravo ! 🎉", "g.noMatch": "Aucun exercice ne correspond à ces filtres.", "g.clearFilters": "Effacer les filtres",
    "g.attempts": "Tentatives : {a} · réussies : {c}", "g.answerPh": "Ta réponse…", "g.clearSentence": "Effacer la phrase",
    "g.prev": "← Précédent", "g.check": "Vérifier", "g.next": "Suivant →", "g.enterHint": "Entrée = vérifier / suivant",
    "g.dropHere": "Clique ou fais glisser ici les mots ci-dessous, dans le bon ordre…", "g.allUsed": "Tous les mots sont utilisés.",
    "g.endOfSet": "Fin de cette série. Essaie « Refaire seulement les ratés » ou l'ordre aléatoire.",
    "g.correct": "✓ Correct !", "g.notQuite": "✗ Pas tout à fait.", "g.correctAnswer": "Bonne réponse :", "g.alsoPossible": "aussi possible :", "g.yourAnswer": "Ta réponse :", "g.why": "Pourquoi :", "g.withPunct": "Avec la ponctuation allemande :",
    "g.punctNote": "Ici, les virgules ne sont pas des étiquettes, mais à l'écrit elles sont obligatoires : en allemand, on met toujours une virgule entre la principale et la subordonnée (weil, dass, obwohl, wenn, pronoms relatifs…) et pour séparer les groupes um/ohne/anstatt … zu.",
    "g.typeFirst": "Écris d'abord une réponse.", "g.buildFirst": "Forme d'abord la phrase.", "g.useAll": "Utilise tous les mots (il en reste {n}).",
    "g.retrying": "{n} exercice(s) raté(s) à refaire", "g.noMissedToast": "Aucun exercice raté avec ces filtres 🎉", "g.shuffledToast": "Ordre mélangé",
    "note.case": "Accepté, mais vérifie les majuscules : la forme attendue est « {a} ». En allemand, les majuscules comptent (les noms prennent toujours une majuscule).",
    "note.umlaut": "Accepté, mais écris-le avec l'Umlaut/ß : « {a} ». Utilise les boutons ä ö ü ß.",
    "char.label": "Insérer des caractères spéciaux", "char.focus": "Clique d'abord dans un champ de texte.",
    "l.intro": "Audio en allemand (voix neuronales) du dossier audio/. Réponds d'abord, puis consulte la transcription.",
    "l.play": "▶ Lecture", "l.resume": "▶ Reprendre", "l.pause": "❚❚ Pause", "l.stop": "■ Stop", "l.back5": "⟲ Reculer 5 s", "l.back5Tip": "Revenir 5 secondes en arrière", "l.speed": "Vitesse",
    "l.ready": "Prêt", "l.readyTap": "Prêt – appuie sur Lecture", "l.stopped": "Arrêté", "l.loading": "Recherche de l'audio enregistré…",
    "l.recorded": "Audio enregistré · {src}", "l.embedded": "intégré (Base64)", "l.noAudio": "Aucun audio disponible",
    "l.noAudioText": "Cet exercice n'a pas d'audio enregistré. Charge un fichier audio ci-dessous, ou réponds simplement aux questions et lis la transcription.", "l.fileMissing": "Fichier audio introuvable : {src}. Place les MP3 dans le dossier audio/ à côté de cette page, ou charge un fichier ci-dessous. Tu peux quand même répondre et lire la transcription.",
    "l.loadFile": "📂 Charger un fichier audio…", "l.questions": "Questions", "l.checkAnswers": "Vérifier les réponses", "l.tryAgain": "Réessayer",
    "l.showTranscript": "Afficher la transcription", "l.hideTranscript": "Masquer la transcription", "l.transcriptTip": "Disponible après avoir vérifié tes réponses", "l.transcript": "Transcription",
    "l.score": "Score : {s} / {n}", "l.answerAll": "Réponds d'abord à toutes les questions (il en reste {n}).", "l.true": "Vrai (richtig)", "l.false": "Faux (falsch)",
    "l.best": "Meilleur : {b}/{n}", "l.notDone": "À faire", "l.attemptsBest": "Tentatives : {a} · meilleur {b}/{n}", "l.tapPlay": "Appuie sur le bouton lecture de la barre audio pour commencer.",
    "l.realTitle": "S'entraîner avec un vrai audio", "l.realText": "Charge un .mp3 ou .wav de ton appareil (par exemple l'audio officiel du Modellsatz Goethe) et écoute-le ici. Le fichier reste sur ton appareil et n'est pas enregistré.",
    "l.noFile": "Aucun fichier chargé", "l.ytTitle": "Enregistrements réels sur YouTube (liens de recherche) :", "l.none": "Pas encore d'écoutes.",
    "kind.dialogue": "dialogue", "kind.monologue": "monologue",
    "w.intro": "Écris, vérifie les indicateurs automatiques B1, puis copie un prompt de correction prêt pour Claude.",
    "w.difficulty": "Difficulté : {d}", "reg.informal": "registre informel", "reg.formal": "registre formel", "reg.neutral": "registre neutre",
    "w.target": "Objectif : {a}–{b} mots", "w.copy": "📋 Copier pour la correction par Claude", "w.showModel": "Voir le texte modèle", "w.hideModel": "Masquer le texte modèle", "w.clear": "Effacer le texte",
    "w.modelTitle": "Texte modèle", "w.words": "({n} mots)", "w.modelNote": "C'est une réponse possible : utilise-la pour comparer la structure, les connecteurs et le registre, pas pour l'apprendre par cœur.",
    "w.saving": "Enregistrement…", "w.saved": "Enregistré", "w.confirmClear": "Supprimer ton texte pour cette tâche ?",
    "w.wordCount": "Nombre de mots", "w.more": "Encore {n} mot(s)", "w.over": "{n} mot(s) au-dessus de l'objectif", "w.inRange": "Dans la fourchette ✓", "w.sentences": "{n} phrase(s)",
    "w.connectors": "Connecteurs ({f}/{t}, objectif {m}+)", "w.missing": "Manquants : essaie d'ajouter", "w.structure": "Indicateurs de structure", "w.subs": "Conjonctions de subordination (approx.) :",
    "w.greeting": "Formule d'appel :", "w.closing": "Formule finale :", "w.found": "trouvée", "w.notFound": "absente", "w.repeated": "Mots répétés :", "w.vary": "– varie ton vocabulaire",
    "w.duFormal": "Tu as utilisé des formes en « du » dans un texte formel (utilise Sie / Ihnen / Ihr).", "w.sieInformal": "Ihnen/Ihr avec majuscule dans un e-mail informel : voulais-tu dire du / dir / dein ?",
    "w.checklist": "Liste de contrôle B1", "w.autoOk": "auto ✓", "w.autoNo": "auto ✗", "w.autoNote": "Les étiquettes « auto » sont une vérification approximative. Coche toi-même après relecture.",
    "w.writeFirst": "Écris d'abord ton texte.", "w.copied": "Prompt copié : colle-le dans ton projet Claude.", "w.clipBlocked": "Presse-papiers bloqué : le prompt s'est ouvert dans un nouvel onglet pour le copier à la main.", "w.none": "Pas encore de tâches d'écriture.",
    "r.intro": "Thèmes clés du B1 avec règles, exemples et liens de recherche YouTube (pas de liens directs vers des vidéos, donc rien ne se casse).", "r.filter": "Filtrer les thèmes… (ex. Dativ, Passiv)",
    "r.channels": "Chaînes recommandées", "r.searchOn": "▶ Rechercher sur YouTube : « {q} »", "r.videoSearches": "Recherches vidéo", "r.practice": "✎ S'entraîner sur ce thème ({n} exercices)", "r.noMatch": "Aucun thème ne correspond.",
    "p.intro": "Enregistré automatiquement dans ce navigateur. Sauvegarde, import et réinitialisation se trouvent dans les Paramètres.",
    "p.gCorrect": "Grammaire réussie", "p.toReview": "{n} à revoir", "p.accuracy": "Précision en grammaire (toutes tentatives)", "p.attempts": "{n} tentatives",
    "p.lDone": "Écoutes terminées", "p.avgBest": "Moyenne des meilleurs scores : {v}", "p.wDone": "Rédactions dans la fourchette", "p.drafts": "Les brouillons sont enregistrés par tâche",
    "p.byTopic": "Grammaire par thème", "p.retry": "↻ Refaire mes {n} exercice(s) raté(s)", "p.draft": "Brouillon", "p.notStarted": "Pas commencé",
    "th.topic": "Thème", "th.items": "Exercices", "th.correct": "Réussis", "th.missed": "Ratés", "th.accuracy": "Précision", "th.mastery": "Maîtrise",
    "th.title": "Titre", "th.attempts": "Tentatives", "th.best": "Meilleur", "th.last": "Dernier", "th.task": "Tâche", "th.words": "Mots", "th.target": "Objectif", "th.status": "Statut",
    "s.intro": "Langue, apparence et données enregistrées.", "s.lang": "Langue de l'interface et des explications",
    "s.langNote": "Les exercices, les audios et les textes modèles restent toujours en allemand. Les explications s'affichent dans ta langue quand la base de données contient une traduction ; sinon en anglais.",
    "s.theme": "Apparence", "s.light": "Clair", "s.dark": "Sombre", "s.system": "Système",
    "s.data": "Tes données", "s.dataNote": "Les progrès sont enregistrés automatiquement dans ce navigateur. Exporte régulièrement une sauvegarde : elle contient les statistiques de grammaire et de déclinaisons, les scores d'écoute et de lecture, les brouillons, les notes pour l'oral, les résultats des examens blancs et les cases cochées. Les enregistrements vocaux ne sont pas inclus.",
    "s.export": "⤓ Exporter les progrès (JSON)", "s.import": "⤒ Importer les progrès (JSON)", "s.resetG": "Réinitialiser seulement la grammaire", "s.resetAll": "↺ Réinitialiser toutes les statistiques",
    "s.db": "Base de données : {g} exercices de grammaire · {d} de déclinaison · {l} écoutes · {rd} lectures · {w} rédactions · {sp} oraux · examens blancs : {m} · {r} fiches de ressources.", "s.langSaved": "Langue enregistrée.",
    "s.legal": "Mentions légales et confidentialité", "s.privacyShort": "Pas de compte, pas de suivi, pas de statistiques, pas de publicité. Ta progression est enregistrée uniquement sur cet appareil ; personne d'autre ne peut la voir.", "s.lp.privacy": "Politique de confidentialité", "s.lp.terms": "Conditions d'utilisation", "s.lp.imprint": "Mentions légales", "s.lp.notices": "Marques et contenu", "s.lp.licenses": "Licences tierces", "s.lp.langNote": "Les documents juridiques sont disponibles en anglais et en espagnol.", "s.legalText": "Outil d'étude indépendant. Il n'est ni affilié au Goethe-Institut, à telc, à l'ÖSD, aux Escuelas Oficiales de Idiomas (EOI) ou aux chaînes YouTube liées, ni parrainé ou approuvé par eux. Les noms des examens et des chaînes servent uniquement à décrire le format de l'examen et des recherches publiques sur YouTube. Aucun logo officiel, sujet d'examen ou vidéo n'est utilisé ni copié : tous les exercices, dialogues et textes modèles ont été écrits pour cette application, et les audios utilisent des voix de synthèse. Utiliser l'application ne garantit la réussite d'aucun examen.",
    "app.dataMissing": "Impossible de charger les exercices. Garde le dossier data/ (data/exercises.js) à côté de ce fichier HTML et recharge la page.",
    "topic.subordinate-clauses": "Grammaire : Subordonnées et connecteurs", "topic.adjective-endings": "Grammaire : Terminaisons des adjectifs et articles", "topic.prepositions-cases": "Grammaire : Prépositions et cas",
    "topic.perfekt-praeteritum": "Grammaire : Perfekt ou Präteritum", "topic.konjunktiv-ii": "Grammaire : Konjunktiv II", "topic.relative-clauses": "Grammaire : Propositions relatives",
    "topic.infinitive-zu": "Grammaire : Infinitif avec zu", "topic.passive": "Grammaire : Voix passive", "topic.genitive": "Grammaire : Génitif",
    "topic.two-part-connectors": "Grammaire : Connecteurs doubles", "topic.plusquamperfekt": "Grammaire : Plusquamperfekt", "topic.verbs-prepositions": "Grammaire : Verbes à préposition",
    "topic.vocab-work": "Vocabulaire : Travail et métiers", "topic.vocab-housing": "Vocabulaire : Logement", "topic.vocab-health": "Vocabulaire : Santé",
    "topic.vocab-travel": "Vocabulaire : Voyages et transports", "topic.vocab-environment-media": "Vocabulaire : Environnement et médias", "topic.vocab-everyday": "Vocabulaire : Vie quotidienne",
    "topic.home": "Maison", "topic.free-time": "Loisirs", "topic.health": "Santé",
    "topic.shopping": "Achats", "topic.travel": "Voyages", "topic.mobility": "Mobilité",
    "topic.work": "Travail",
    "nav.reading": "Compréhension écrite",
    "rd.intro": "Textes de lecture B1 originaux. Lis, réponds à toutes les questions, puis vérifie : chaque réponse a une courte explication et les mots clés.",
    "rd.questions": "Questions",
    "rd.check": "Vérifier les réponses",
    "rd.tryAgain": "Réessayer",
    "rd.score": "Score : {s} / {n}",
    "rd.answerAll": "Réponds d'abord à toutes les questions (il en reste {n}).",
    "rd.best": "Meilleur : {b}/{n}",
    "rd.notDone": "À faire",
    "rd.attemptsBest": "Essais : {a} · meilleur {b}/{n}",
    "rd.none": "Pas encore de textes de lecture.",
    "rd.words": "≈ {n} mots",
    "rd.glossary": "Mots clés",
    "rd.yes": "Oui (ja)",
    "rd.no": "Non (nein)",
    "rd.noMatch": "0 – aucune annonce",
    "rd.shortPh": "Réponse courte en allemand…",
    "rd.task.tf": "Lis le texte. Les affirmations sont-elles vraies (richtig) ou fausses (falsch) ?",
    "rd.task.yn": "Lis les opinions. Choisis oui (ja) ou non (nein) pour chaque affirmation.",
    "rd.task.mc": "Lis le texte et choisis la bonne réponse à chaque question.",
    "rd.task.match": "Lis les annonces. Quelle annonce convient à chaque personne ? Utilise chaque annonce une seule fois. Si aucune ne convient, choisis 0.",
    "rd.task.short": "Réponds en allemand par un mot ou une courte expression. Les petites erreurs de majuscules ou de trémas sont acceptées.",
    "rtype.blog": "Article de blog",
    "rtype.news": "Info locale",
    "rtype.ads": "Petites annonces",
    "rtype.rules": "Règlement",
    "rtype.email": "E-mail",
    "rtype.brochure": "Dépliant",
    "rtype.forum": "Forum",
    "rtype.instructions": "Mode d'emploi",
    "rtype.programme": "Programme",
    "rtype.review": "Critique",
    "rtype.article": "Article",
    "rtype.letter": "Courrier des lecteurs",
    "rtype.notice": "Avis",
    "rtype.diary": "Journal intime",
    "rtype.info": "Informations",
    "topic.studies": "Études et cours",
    "topic.culture": "Culture",
    "topic.environment": "Environnement",
    "topic.neighbours": "Voisins",
    "topic.family": "Famille",
    "topic.technology": "Technologie",
    "topic.sport": "Sport",
    "p.rDone": "Lectures terminées",
    "nav.declensions": "Déclinaisons",
    "g.translation": "Traduction :",
    "type.case": "Identifier le cas",
    "type.table": "Compléter le tableau",
    "instr.case": "À quel cas est la partie mise en évidence ? (Les touches 1–4 fonctionnent aussi.)",
    "instr.table": "Remplis les cases vides. Entrée passe à la case vide suivante, puis vérifie.",
    "case.nom": "Nominativ (nominatif)",
    "case.akk": "Akkusativ (accusatif)",
    "case.dat": "Dativ (datif)",
    "case.gen": "Genitiv (génitif)",
    "gender.m": "masc.",
    "gender.f": "fém.",
    "gender.n": "neut.",
    "gender.pl": "pluriel",
    "dc.block": "Bloc",
    "dc.allBlocks": "Tous les blocs",
    "dc.case": "Cas",
    "dc.allCases": "Tous les cas",
    "dc.tables": "Tableaux de déclinaison",
    "dc.tablesHint": "par cas, avec les terminaisons en évidence",
    "dc.form": "Forme",
    "dc.pronouns": "Pronoms personnels :",
    "dc.reflexive": "Pronoms réfléchis :",
    "dc.example": "Exemple :",
    "dc.cells": "{c} cases correctes sur {n}",
    "dc.fillAll": "Remplis d'abord toutes les cases (il en reste {n}).",
    "topic.dc-definite": "1. Article défini : der, die, das",
    "topic.dc-indefinite": "2. Article indéfini et négation : ein, kein",
    "topic.dc-possessive": "3. Possessifs : mein, dein, sein…",
    "topic.dc-demonstrative": "4. Démonstratifs et similaires : dieser, jeder, welcher…",
    "topic.dc-pronouns": "5. Pronoms personnels et réfléchis",
    "topic.dc-relative": "6. Pronoms relatifs et interrogatifs",
    "topic.dc-adjectives": "7. Adjectifs : faible, mixte, forte",
    "topic.dc-nouns": "8. Noms : n-Deklination, génitif, datif pluriel",
    "topic.dc-nominalised": "9. Adjectifs substantivés : der Bekannte, etwas Neues",
    "topic.dc-mixed": "10. Révision mixte : déterminant + adjectif + nom",
    "p.dCorrect": "Déclinaisons réussies",
    "p.dByBlock": "Déclinaisons par bloc",
    "s.resetD": "Réinitialiser seulement les déclinaisons",
    "d.confirmResetD": "Réinitialiser seulement les statistiques de déclinaisons ?",
    "d.resetDDone": "Statistiques de déclinaisons réinitialisées.",
    "d.exported": "Progrès exportés.", "d.confirmReset": "Réinitialiser TOUTES les statistiques, scores, brouillons, examens blancs et enregistrements vocaux ? C'est irréversible (exporte d'abord en cas de doute).",
    "d.resetDone": "Statistiques réinitialisées.", "d.confirmResetG": "Réinitialiser seulement les statistiques de grammaire ?", "d.resetGDone": "Statistiques de grammaire réinitialisées.",
    "d.tooLarge": "Le fichier est trop volumineux (max. 2 Mo).", "d.badFile": "Ce fichier ne ressemble pas à une exportation de German B1 Trainer.", "d.confirmImport": "Remplacer tes progrès actuels par le fichier importé ?",
    "d.imported": "Progrès importés.", "d.importFailed": "Échec de l'import : {e}", "d.readFail": "Impossible de lire le fichier.",
    "d.storageWarn": "Attention : impossible d'enregistrer les progrès (localStorage indisponible)."
  },
  pt: {
    "nav.grammar": "Gramática e vocabulário", "nav.listening": "Compreensão auditiva", "nav.writing": "Produção escrita", "nav.resources": "Recursos e vídeos", "nav.progress": "Progresso", "nav.settings": "Definições",
    "top.overall": "Total", "top.overallTip": "Progresso total: exercícios de gramática e declinações certos + áudios e leituras concluídos + textos dentro do número de palavras + tarefas orais praticadas", "menu.open": "Abrir menu",
    "diff.easy": "fácil", "diff.medium": "médio", "diff.hard": "difícil", "diff.all": "Todos os níveis",
    "type.gap": "Preencher a lacuna", "type.decl": "Declinação", "type.mc": "Escolha múltipla", "type.order": "Ordem das palavras",
    "instr.gap": "Escreve a(s) palavra(s) em falta. Carrega em Enter para verificar.",
    "instr.decl": "Escreve a forma declinada correta da palavra entre parênteses. Carrega em Enter para verificar.",
    "instr.mc": "Escolhe a opção correta (as teclas 1–4 também funcionam).",
    "instr.order": "Clica ou arrasta as palavras para formar uma frase correta. Arrasta as palavras da frase para as reordenar. As vírgulas e a pontuação final são ignoradas.",
    "g.filters": "Filtros", "g.topic": "Tema", "g.allTopics": "Todos os temas", "g.difficulty": "Dificuldade", "g.status": "Estado", "g.statusAll": "Todos",
    "status.new": "Por fazer", "status.missed": "Errados", "status.missedLong": "Errados (última tentativa errada)", "status.correct": "Certos",
    "g.retry": "↻ Repetir só os errados", "g.shuffle": "⇄ Ordem aleatória", "g.original": "Ordem original",
    "g.counts": "Todos os exercícios: {c} certos · {m} errados · {n} novos", "g.allExercises": "Todos os exercícios", "g.shuffled": "Aleatório", "g.clear": "Limpar", "g.removeFilter": "Remover este filtro",
    "g.session": "Sessão: {c}/{n} certas", "g.map": "Mapa de exercícios", "g.mapHint": "(clica num quadrado para saltar)",
    "g.noMissed": "Não há exercícios errados com estes filtros. Muito bem! 🎉", "g.noMatch": "Nenhum exercício corresponde a estes filtros.", "g.clearFilters": "Limpar filtros",
    "g.attempts": "Tentativas: {a} · certas: {c}", "g.answerPh": "A tua resposta…", "g.clearSentence": "Apagar frase",
    "g.prev": "← Anterior", "g.check": "Verificar", "g.next": "Seguinte →", "g.enterHint": "Enter = verificar / seguinte",
    "g.dropHere": "Clica ou arrasta para aqui as palavras de baixo, pela ordem certa…", "g.allUsed": "Todas as palavras usadas.",
    "g.endOfSet": "Fim desta série. Experimenta «Repetir só os errados» ou a ordem aleatória.",
    "g.correct": "✓ Certo!", "g.notQuite": "✗ Não é bem isso.", "g.correctAnswer": "Resposta certa:", "g.alsoPossible": "também possível:", "g.yourAnswer": "A tua resposta:", "g.why": "Porquê:", "g.withPunct": "Escrita com a pontuação alemã:",
    "g.punctNote": "Neste exercício as vírgulas não são peças, mas na escrita são obrigatórias: em alemão há sempre vírgula entre a oração principal e a subordinada (weil, dass, obwohl, wenn, pronomes relativos…) e para separar os grupos um/ohne/anstatt … zu.",
    "g.typeFirst": "Escreve primeiro uma resposta.", "g.buildFirst": "Forma primeiro a frase.", "g.useAll": "Usa todas as palavras (faltam {n}).",
    "g.retrying": "A repetir {n} exercício(s) errado(s)", "g.noMissedToast": "Não há exercícios errados com estes filtros 🎉", "g.shuffledToast": "Ordem baralhada",
    "note.case": "Aceite, mas verifica as maiúsculas: a forma esperada é «{a}». Em alemão as maiúsculas contam (os substantivos levam sempre maiúscula).",
    "note.umlaut": "Aceite, mas escreve com trema/ß: «{a}». Usa os botões ä ö ü ß.",
    "char.label": "Inserir caracteres especiais", "char.focus": "Clica primeiro num campo de texto.",
    "l.intro": "Áudio em alemão (vozes neuronais) da pasta audio/. Responde primeiro e depois consulta a transcrição.",
    "l.play": "▶ Reproduzir", "l.resume": "▶ Continuar", "l.pause": "❚❚ Pausa", "l.stop": "■ Parar", "l.back5": "⟲ Recuar 5 s", "l.back5Tip": "Recuar 5 segundos", "l.speed": "Velocidade",
    "l.ready": "Pronto", "l.readyTap": "Pronto – carrega em Reproduzir", "l.stopped": "Parado", "l.loading": "A procurar o áudio gravado…",
    "l.recorded": "Áudio gravado · {src}", "l.embedded": "incorporado (Base64)", "l.noAudio": "Sem áudio disponível",
    "l.noAudioText": "Este exercício não tem áudio gravado. Carrega um ficheiro de áudio abaixo ou responde simplesmente às perguntas e lê a transcrição.", "l.fileMissing": "Ficheiro de áudio não encontrado: {src}. Coloca os MP3 na pasta audio/ junto desta página ou carrega um ficheiro abaixo. Podes responder e ler a transcrição na mesma.",
    "l.loadFile": "📂 Carregar ficheiro de áudio…", "l.questions": "Perguntas", "l.checkAnswers": "Verificar respostas", "l.tryAgain": "Tentar de novo",
    "l.showTranscript": "Mostrar transcrição", "l.hideTranscript": "Ocultar transcrição", "l.transcriptTip": "Disponível depois de verificares as respostas", "l.transcript": "Transcrição",
    "l.score": "Pontuação: {s} / {n}", "l.answerAll": "Responde primeiro a todas as perguntas (faltam {n}).", "l.true": "Verdadeiro (richtig)", "l.false": "Falso (falsch)",
    "l.best": "Melhor: {b}/{n}", "l.notDone": "Por fazer", "l.attemptsBest": "Tentativas: {a} · melhor {b}/{n}", "l.tapPlay": "Carrega no botão play da barra de áudio para começar.",
    "l.realTitle": "Pratica com áudio real", "l.realText": "Carrega um .mp3 ou .wav do teu dispositivo (por exemplo o áudio oficial do Modellsatz Goethe) e ouve-o aqui. O ficheiro fica no teu dispositivo e não é guardado.",
    "l.noFile": "Nenhum ficheiro carregado", "l.ytTitle": "Gravações reais no YouTube (links de pesquisa):", "l.none": "Ainda não há áudios.",
    "kind.dialogue": "diálogo", "kind.monologue": "monólogo",
    "w.intro": "Escreve, verifica os indicadores automáticos B1 e copia um prompt de correção pronto para o Claude.",
    "w.difficulty": "Dificuldade: {d}", "reg.informal": "registo informal", "reg.formal": "registo formal", "reg.neutral": "registo neutro",
    "w.target": "Objetivo: {a}–{b} palavras", "w.copy": "📋 Copiar para correção com o Claude", "w.showModel": "Ver texto modelo", "w.hideModel": "Ocultar texto modelo", "w.clear": "Apagar texto",
    "w.modelTitle": "Texto modelo", "w.words": "({n} palavras)", "w.modelNote": "É uma resposta possível: usa-a para comparar estrutura, conectores e registo, não para decorar.",
    "w.saving": "A guardar…", "w.saved": "Guardado", "w.confirmClear": "Apagar o teu texto desta tarefa?",
    "w.wordCount": "Palavras", "w.more": "Faltam {n} palavra(s)", "w.over": "{n} palavra(s) acima do objetivo", "w.inRange": "Dentro do intervalo ✓", "w.sentences": "{n} frase(s)",
    "w.connectors": "Conectores ({f}/{t}, objetivo {m}+)", "w.missing": "Em falta: experimenta acrescentar", "w.structure": "Indicadores de estrutura", "w.subs": "Conjunções subordinativas (aprox.):",
    "w.greeting": "Saudação:", "w.closing": "Despedida:", "w.found": "encontrada", "w.notFound": "não encontrada", "w.repeated": "Palavras repetidas:", "w.vary": "– varia o vocabulário",
    "w.duFormal": "Usaste formas com «du» num texto formal (usa Sie / Ihnen / Ihr).", "w.sieInformal": "Ihnen/Ihr com maiúscula num e-mail informal: querias dizer du / dir / dein?",
    "w.checklist": "Lista de verificação B1", "w.autoOk": "auto ✓", "w.autoNo": "auto ✗", "w.autoNote": "As etiquetas «auto» são uma verificação aproximada. Marca tu os pontos depois de releres.",
    "w.writeFirst": "Escreve primeiro o teu texto.", "w.copied": "Prompt copiado: cola-o no teu projeto do Claude.", "w.clipBlocked": "Área de transferência bloqueada: o prompt abriu num novo separador para copiares à mão.", "w.none": "Ainda não há tarefas de escrita.",
    "r.intro": "Temas-chave do B1 com regras, exemplos e links de pesquisa do YouTube (sem links diretos para vídeos, por isso nada se estraga).", "r.filter": "Filtrar temas… (ex. Dativ, Passiv)",
    "r.channels": "Canais recomendados", "r.searchOn": "▶ Pesquisar no YouTube: «{q}»", "r.videoSearches": "Pesquisas de vídeo", "r.practice": "✎ Praticar este tema ({n} exercícios)", "r.noMatch": "Nenhum tema corresponde.",
    "p.intro": "Guardado automaticamente neste navegador. A cópia de segurança, a importação e a reposição estão nas Definições.",
    "p.gCorrect": "Gramática certa", "p.toReview": "{n} para rever", "p.accuracy": "Precisão em gramática (todas as tentativas)", "p.attempts": "{n} tentativas",
    "p.lDone": "Áudios concluídos", "p.avgBest": "Média das melhores pontuações: {v}", "p.wDone": "Textos dentro do intervalo", "p.drafts": "Os rascunhos são guardados por tarefa",
    "p.byTopic": "Gramática por tema", "p.retry": "↻ Repetir os meus {n} exercício(s) errado(s)", "p.draft": "Rascunho", "p.notStarted": "Por começar",
    "th.topic": "Tema", "th.items": "Exercícios", "th.correct": "Certos", "th.missed": "Errados", "th.accuracy": "Precisão", "th.mastery": "Domínio",
    "th.title": "Título", "th.attempts": "Tentativas", "th.best": "Melhor", "th.last": "Última", "th.task": "Tarefa", "th.words": "Palavras", "th.target": "Objetivo", "th.status": "Estado",
    "s.intro": "Idioma, aparência e os teus dados guardados.", "s.lang": "Idioma da interface e das explicações",
    "s.langNote": "Os exercícios, os áudios e os textos modelo ficam sempre em alemão. As explicações aparecem no teu idioma quando a base de dados tem tradução; caso contrário, em inglês.",
    "s.theme": "Aparência", "s.light": "Claro", "s.dark": "Escuro", "s.system": "Sistema",
    "s.data": "Os teus dados", "s.dataNote": "O progresso é guardado automaticamente neste navegador. Exporta uma cópia de segurança com regularidade: inclui estatísticas de gramática e declinações, pontuações dos áudios e das leituras, rascunhos, notas para a oral, resultados das simulações e marcas das listas. As gravações de voz não estão incluídas.",
    "s.export": "⤓ Exportar progresso (JSON)", "s.import": "⤒ Importar progresso (JSON)", "s.resetG": "Repor só a gramática", "s.resetAll": "↺ Repor todas as estatísticas",
    "s.db": "Base de dados: {g} exercícios de gramática · {d} de declinações · {l} áudios · {rd} leituras · {w} tarefas de escrita · {sp} orais · simulações: {m} · {r} temas de recursos.", "s.langSaved": "Idioma guardado.",
    "s.legal": "Informação legal e privacidade", "s.privacyShort": "Sem conta, sem rastreio, sem estatísticas, sem anúncios. O teu progresso é guardado apenas neste dispositivo; mais ninguém o pode ver.", "s.lp.privacy": "Política de Privacidade", "s.lp.terms": "Termos de Utilização", "s.lp.imprint": "Aviso legal", "s.lp.notices": "Marcas e conteúdo", "s.lp.licenses": "Licenças de terceiros", "s.lp.langNote": "Os documentos legais estão disponíveis em inglês e em espanhol.", "s.legalText": "Ferramenta de estudo independente. Não está afiliada, patrocinada nem apoiada pelo Goethe-Institut, pela telc, pelo ÖSD, pelas Escuelas Oficiales de Idiomas (EOI) nem por nenhum dos canais de YouTube indicados. Os nomes dos exames e dos canais são usados apenas para descrever o formato do exame e pesquisas públicas no YouTube. Não são usados nem copiados logótipos oficiais, provas de exame ou vídeos: todos os exercícios, diálogos e textos-modelo foram escritos para esta app, e os áudios usam vozes sintéticas. Usar a app não garante a aprovação em nenhum exame.",
    "app.dataMissing": "Não foi possível carregar os exercícios. Mantém a pasta data/ (data/exercises.js) junto deste ficheiro HTML e recarrega a página.",
    "topic.subordinate-clauses": "Gramática: Orações subordinadas e conectores", "topic.adjective-endings": "Gramática: Terminações dos adjetivos e artigos", "topic.prepositions-cases": "Gramática: Preposições e casos",
    "topic.perfekt-praeteritum": "Gramática: Perfekt vs. Präteritum", "topic.konjunktiv-ii": "Gramática: Konjunktiv II", "topic.relative-clauses": "Gramática: Orações relativas",
    "topic.infinitive-zu": "Gramática: Infinitivo com zu", "topic.passive": "Gramática: Voz passiva", "topic.genitive": "Gramática: Genitivo",
    "topic.two-part-connectors": "Gramática: Conectores duplos", "topic.plusquamperfekt": "Gramática: Plusquamperfekt", "topic.verbs-prepositions": "Gramática: Verbos com preposição",
    "topic.vocab-work": "Vocabulário: Trabalho e profissões", "topic.vocab-housing": "Vocabulário: Habitação", "topic.vocab-health": "Vocabulário: Saúde",
    "topic.vocab-travel": "Vocabulário: Viagens e transportes", "topic.vocab-environment-media": "Vocabulário: Ambiente e media", "topic.vocab-everyday": "Vocabulário: Vida quotidiana",
    "topic.home": "Casa", "topic.free-time": "Tempos livres", "topic.health": "Saúde",
    "topic.shopping": "Compras", "topic.travel": "Viagens", "topic.mobility": "Mobilidade",
    "topic.work": "Trabalho",
    "nav.reading": "Compreensão escrita",
    "rd.intro": "Textos de leitura B1 originais. Lê, responde a todas as perguntas e corrige: cada resposta tem uma breve explicação e as palavras-chave.",
    "rd.questions": "Perguntas",
    "rd.check": "Corrigir respostas",
    "rd.tryAgain": "Tentar de novo",
    "rd.score": "Pontuação: {s} / {n}",
    "rd.answerAll": "Responde primeiro a todas as perguntas (faltam {n}).",
    "rd.best": "Melhor: {b}/{n}",
    "rd.notDone": "Por fazer",
    "rd.attemptsBest": "Tentativas: {a} · melhor {b}/{n}",
    "rd.none": "Ainda não há textos de leitura.",
    "rd.words": "≈ {n} palavras",
    "rd.glossary": "Palavras-chave",
    "rd.yes": "Sim (ja)",
    "rd.no": "Não (nein)",
    "rd.noMatch": "0 – nenhum anúncio",
    "rd.shortPh": "Resposta curta em alemão…",
    "rd.task.tf": "Lê o texto. As afirmações são verdadeiras (richtig) ou falsas (falsch)?",
    "rd.task.yn": "Lê as opiniões. Escolhe sim (ja) ou não (nein) para cada afirmação.",
    "rd.task.mc": "Lê o texto e escolhe a resposta certa para cada pergunta.",
    "rd.task.match": "Lê os anúncios. Que anúncio serve a cada pessoa? Usa cada anúncio só uma vez. Se nenhum servir, escolhe 0.",
    "rd.task.short": "Responde em alemão com uma palavra ou uma frase curta. Pequenos erros de maiúsculas ou tremas são aceites.",
    "rtype.blog": "Publicação de blogue",
    "rtype.news": "Notícia local",
    "rtype.ads": "Anúncios",
    "rtype.rules": "Regras",
    "rtype.email": "E-mail",
    "rtype.brochure": "Folheto",
    "rtype.forum": "Fórum",
    "rtype.instructions": "Instruções",
    "rtype.programme": "Programa",
    "rtype.review": "Crítica",
    "rtype.article": "Artigo",
    "rtype.letter": "Carta ao diretor",
    "rtype.notice": "Aviso",
    "rtype.diary": "Diário",
    "rtype.info": "Informação",
    "topic.studies": "Estudos e cursos",
    "topic.culture": "Cultura",
    "topic.environment": "Ambiente",
    "topic.neighbours": "Vizinhos",
    "topic.family": "Família",
    "topic.technology": "Tecnologia",
    "topic.sport": "Desporto",
    "p.rDone": "Leituras concluídas",
    "nav.declensions": "Declinações",
    "g.translation": "Tradução:",
    "type.case": "Identificar o caso",
    "type.table": "Completar a tabela",
    "instr.case": "Em que caso está a parte destacada? (As teclas 1–4 também funcionam.)",
    "instr.table": "Preenche as células vazias. Enter passa à célula vazia seguinte e, no fim, verifica.",
    "case.nom": "Nominativ (nominativo)",
    "case.akk": "Akkusativ (acusativo)",
    "case.dat": "Dativ (dativo)",
    "case.gen": "Genitiv (genitivo)",
    "gender.m": "masc.",
    "gender.f": "fem.",
    "gender.n": "neut.",
    "gender.pl": "plural",
    "dc.block": "Bloco",
    "dc.allBlocks": "Todos os blocos",
    "dc.case": "Caso",
    "dc.allCases": "Todos os casos",
    "dc.tables": "Tabelas de declinação",
    "dc.tablesHint": "por caso, com as terminações destacadas",
    "dc.form": "Forma",
    "dc.pronouns": "Pronomes pessoais:",
    "dc.reflexive": "Pronomes reflexivos:",
    "dc.example": "Exemplo:",
    "dc.cells": "{c} de {n} células certas",
    "dc.fillAll": "Preenche primeiro todas as células (faltam {n}).",
    "topic.dc-definite": "1. Artigo definido: der, die, das",
    "topic.dc-indefinite": "2. Artigo indefinido e negação: ein, kein",
    "topic.dc-possessive": "3. Possessivos: mein, dein, sein…",
    "topic.dc-demonstrative": "4. Demonstrativos e semelhantes: dieser, jeder, welcher…",
    "topic.dc-pronouns": "5. Pronomes pessoais e reflexivos",
    "topic.dc-relative": "6. Pronomes relativos e interrogativos",
    "topic.dc-adjectives": "7. Adjetivos: fraca, mista e forte",
    "topic.dc-nouns": "8. Substantivos: n-Deklination, genitivo, dativo plural",
    "topic.dc-nominalised": "9. Adjetivos substantivados: der Bekannte, etwas Neues",
    "topic.dc-mixed": "10. Revisão mista: determinante + adjetivo + substantivo",
    "p.dCorrect": "Declinações certas",
    "p.dByBlock": "Declinações por bloco",
    "s.resetD": "Repor só as declinações",
    "d.confirmResetD": "Repor só as estatísticas de declinações?",
    "d.resetDDone": "Estatísticas de declinações repostas.",
    "d.exported": "Progresso exportado.", "d.confirmReset": "Repor TODAS as estatísticas, pontuações, rascunhos, simulações e gravações de voz? Não é possível desfazer (exporta primeiro se tiveres dúvidas).",
    "d.resetDone": "Estatísticas repostas.", "d.confirmResetG": "Repor só as estatísticas de gramática?", "d.resetGDone": "Estatísticas de gramática repostas.",
    "d.tooLarge": "O ficheiro é demasiado grande (máx. 2 MB).", "d.badFile": "Este ficheiro não parece uma exportação do German B1 Trainer.", "d.confirmImport": "Substituir o teu progresso atual pelo ficheiro importado?",
    "d.imported": "Progresso importado.", "d.importFailed": "Falha na importação: {e}", "d.readFail": "Não foi possível ler o ficheiro.",
    "d.storageWarn": "Aviso: não foi possível guardar o progresso (localStorage indisponível)."
  }
};
/* Texts of the Speaking and Mock exams tabs live next to their code (js/speaking.js and js/mock.js, loaded first) */
Object.keys(I18N).forEach(l => Object.assign(I18N[l], SPEAKING_I18N[l], MOCK_I18N[l]));
const UI_LANG_KEY = "germanB1Trainer.uiLang";   // own key: the progress data keeps its structure
let LANG = (function () {
  try { const v = localStorage.getItem(UI_LANG_KEY); if (I18N[v]) return v; } catch (e) { /* ignore */ }
  return "en";
})();
/* t("g.useAll", { n: 3 }) → interface text in the current language (English fallback). */
function t(key, vars) {
  let s = (I18N[LANG] && I18N[LANG][key]) || I18N.en[key] || key;
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
  return s;
}
/* Database text: a plain string (English, old format) or { en, es, it, fr, pt }. */
function loc(v) {
  if (v == null) return "";
  if (typeof v !== "object") return String(v);
  return v[LANG] || v.en || Object.values(v).find(x => typeof x === "string") || "";
}
/* Topic id ("subordinate-clauses", "home", …) → label in the current language via I18N "topic.<id>".
   Unknown topics (free text in an older batch) are shown as written. */
function topicLabel(id) {
  if (id == null || id === "") return "";
  if (typeof id === "object") return loc(id);
  const k = "topic." + id;
  return (I18N[LANG] && I18N[LANG][k]) || I18N.en[k] || String(id);
}
/* Which language a database text is actually shown in (for the small EN/ES tag). */
function locLang(v) { return v && typeof v === "object" && v[LANG] ? LANG : "en"; }

/* =====================================================================
   APP LOGIC — no need to edit below when adding exercises
   ===================================================================== */
const STORAGE_KEY = "germanB1Trainer.v1";
const PLAYER_PREFS_KEY = "germanB1Trainer.voicePrefs";   // historical name; now only stores the playback speed
const EXERCISE_TYPES = ["gap", "decl", "mc", "order"];
const DECLENSION_TYPES = ["gap", "decl", "mc", "case", "table"];
const CASES = ["nom", "akk", "dat", "gen"];
const READING_Q_TYPES = ["tf", "yn", "mc", "match", "short"];
const DIFFICULTIES = ["easy", "medium", "hard"];
const SPEED_OPTIONS = [0.8, 0.95, 1, 1.15];
const SUBORDINATORS = ["weil", "dass", "obwohl", "wenn", "ob", "damit", "nachdem", "bevor", "während", "falls", "sodass", "seitdem", "als ob"];
const STOPWORDS = new Set(("aber auch dass dann denn eine einen einem einer eines haben habe hast hat hatte nicht noch sehr sich sind wenn weil wird werden mein meine meinen meinem meiner dein deine deinen deinem ihre ihren ihrem ihrer mich mir dich dir euch oder schon nach mit für über diese dieser dieses diesen sein bin bist ist war waren wir sie ich du er es das der die den dem des und ein kann können möchte würde wäre hätte viel viele gern gerne bitte leider liebe lieber grüße einfach also immer jetzt hier dort mehr nur ganz alle aus bei von zum zur auf vom ins").split(" "));

/* ---------- Utilities ---------- */
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
/* SECURITY: numbers from saved progress or data are forced to finite integers before they go into HTML */
function num(v) { const n = Number(v); return Number.isFinite(n) ? String(Math.round(n)) : "0"; }
/* Progress bars: width set through CSSOM (allowed by CSP), not inline style="" attributes */
function applyBars(root) { $$("[data-w]", root).forEach(el => { el.style.width = Math.min(Math.max(Number(el.dataset.w) || 0, 0), 100) + "%"; }); }
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
/* Escape + **bold** / *italic* / line breaks. Accepts multilingual objects. */
function fmt(s) {
  return esc(loc(s))
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/\n/g, "<br>");
}
function shuffleArr(a) {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const tmp = b[i]; b[i] = b[j]; b[j] = tmp; }
  return b;
}
function escRegex(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
function phraseRegex(phrase, flags) {
  const body = escRegex(phrase.trim()).replace(/\s+/g, "\\s+");
  return new RegExp("(^|[^\\p{L}])(" + body + ")(?=[^\\p{L}]|$)", flags);
}
function hasPhrase(text, phrase) { return phraseRegex(phrase, "iu").test(text); }
function countPhrase(text, phrase) { const m = text.match(phraseRegex(phrase, "giu")); return m ? m.length : 0; }
function countWords(text) { const m = String(text).match(/[\p{L}\p{N}][\p{L}\p{N}'’\-]*/gu); return m ? m.length : 0; }
function ytSearch(q) { return "https://www.youtube.com/results?search_query=" + encodeURIComponent(q); }
function ytLinksHTML(list) {
  return '<div class="yt-links">' + list.map(s => '<a href="' + esc(ytSearch(s.query)) + '" target="_blank" rel="noopener noreferrer">▶ ' + esc(loc(s.label)) + ' <code>' + esc(s.query) + '</code></a>').join("") + '</div>';
}
function diffLabel(d) { return t("diff." + d); }
let toastTimer = null;
function toast(msg) {
  const el = $("#toast"); el.textContent = msg; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

/* ---------- Answer normalization ---------- */
function normalizeAnswer(s) {
  return String(s == null ? "" : s).normalize("NFC")
    .replace(/[\u2018\u2019\u201A\u00B4`]/g, "'").replace(/[\u201C\u201D\u201E\u00AB\u00BB]/g, '"')
    .replace(/\s+/g, " ").trim().replace(/[.!?;:,]+$/, "").trim();
}
function stripPunct(s) { return normalizeAnswer(s).replace(/[.,!?;:"–\-]/g, " ").replace(/\s+/g, " ").trim(); }
function translit(s) { return s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss"); }
function compareText(input, answers) {
  const inp = normalizeAnswer(input);
  if (!inp) return { status: "empty" };
  for (const a of answers) if (inp === normalizeAnswer(a)) return { status: "correct" };
  for (const a of answers) if (inp.toLowerCase() === normalizeAnswer(a).toLowerCase()) return { status: "correct", note: t("note.case", { a: a }) };
  for (const a of answers) if (translit(inp) === translit(normalizeAnswer(a))) return { status: "correct", note: t("note.umlaut", { a: a }) };
  return { status: "wrong" };
}

/* ---------- State & persistence (structure unchanged since v1) ---------- */
const TABS = ["grammar", "declensions", "listening", "reading", "writing", "speaking", "mock", "resources", "progress", "settings"];
function defaultState() {
  return { version: 1, theme: null, lastTab: "grammar", grammar: {}, declensions: {}, listening: {}, reading: {}, writing: {}, speaking: {}, mocks: { run: null, history: [] }, resume: {} };
}
/* ---------- Progress schema (SECURITY) ----------
   Everything read from localStorage or from an imported file goes through
   sanitizeState(): unknown keys are dropped, every value is type-checked and
   clamped, and "__proto__" / "constructor" / "prototype" are never copied
   (prototype pollution). Only primitives that the UI expects survive. */
const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const ID_RE = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,63}$/;
const MAX_ENTRIES = 5000;               // per section
const MAX_TEXT = 20000;                 // characters per writing draft
const MAX_IMPORT_BYTES = 2 * 1024 * 1024;
const isObj = v => v !== null && typeof v === "object" && !Array.isArray(v);
const safeKey = k => typeof k === "string" && !FORBIDDEN_KEYS.has(k) && ID_RE.test(k);
const int = (v, max) => (Number.isFinite(v) ? Math.min(Math.max(Math.round(v), 0), max) : 0);
const ts = v => (Number.isFinite(v) && v > 0 && v < 8.64e15 ? Math.round(v) : undefined);
function cleanMap(src, cleanRecord) {
  const out = {};
  if (!isObj(src)) return out;
  let n = 0;
  for (const k of Object.keys(src)) {
    if (n >= MAX_ENTRIES) break;
    if (!safeKey(k) || !isObj(src[k])) continue;
    const r = cleanRecord(src[k]);
    if (r) { out[k] = r; n++; }
  }
  return out;
}
function cleanGrammar(r) {
  const o = { attempts: int(r.attempts, 1e6) };
  o.correct = Math.min(int(r.correct, 1e6), o.attempts);
  if (typeof r.last === "boolean") o.last = r.last;
  const t0 = ts(r.ts); if (t0) o.ts = t0;
  return o;
}
function cleanListening(r) {
  const o = { attempts: int(r.attempts, 1e6), best: int(r.best, 1000) };
  if (Number.isFinite(r.last)) o.last = int(r.last, 1000);
  if (r.completed === true) o.completed = true;
  const t0 = ts(r.ts); if (t0) o.ts = t0;
  return o;
}
function cleanWriting(r) {
  const o = { text: typeof r.text === "string" ? r.text.slice(0, MAX_TEXT) : "", checks: {} };
  if (isObj(r.checks)) Object.keys(r.checks).forEach(k => { if (/^\d{1,3}$/.test(k) && typeof r.checks[k] === "boolean") o.checks[k] = r.checks[k]; });
  const t0 = ts(r.ts); if (t0) o.ts = t0;
  return o;
}
/* Where each tab was left: { grammar: { id, done, topic, difficulty, status, seed }, declensions: { …, case }, listening: { id }, … } */
const RESUME_TABS = ["grammar", "declensions", "listening", "reading", "writing", "speaking"];
function cleanResume(src) {
  const out = {};
  if (!isObj(src)) return out;
  RESUME_TABS.forEach(tab => {
    const r = src[tab];
    if (!isObj(r) || !safeKey(r.id)) return;
    const o = { id: r.id };
    if (r.done === true) o.done = true;
    ["topic", "case", "difficulty", "status"].forEach(k => { if (typeof r[k] === "string" && r[k].length <= 80) o[k] = r[k]; });
    if (int(r.seed, 2147483647)) o.seed = int(r.seed, 2147483647);
    out[tab] = o;
  });
  return out;
}
function sanitizeState(p) {
  const s = defaultState();
  if (!isObj(p)) return s;
  if (p.theme === "dark" || p.theme === "light") s.theme = p.theme;
  if (typeof p.lastTab === "string" && TABS.indexOf(p.lastTab) >= 0) s.lastTab = p.lastTab;
  s.grammar = cleanMap(p.grammar, cleanGrammar);
  s.declensions = cleanMap(p.declensions, cleanGrammar);   // same record shape as grammar
  s.listening = cleanMap(p.listening, cleanListening);
  s.reading = cleanMap(p.reading, cleanListening);   // same record shape as listening
  s.writing = cleanMap(p.writing, cleanWriting);
  s.speaking = cleanMap(p.speaking, cleanSpeaking);
  s.mocks = cleanMocks(p.mocks);
  s.resume = cleanResume(p.resume);
  return s;
}
/* JSON.parse reviver: drops dangerous keys at every depth */
function safeJSONParse(text) {
  return JSON.parse(text, (k, v) => (FORBIDDEN_KEYS.has(k) ? undefined : v));
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? sanitizeState(safeJSONParse(raw)) : defaultState();
  } catch (e) { console.warn("Could not load progress:", e); return defaultState(); }
}
let state = loadState();
let storageOk = true;
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (e) { if (storageOk) { storageOk = false; toast(t("d.storageWarn")); } }
  updateGlobalProgress();
}

/* ---------- Data indexes & validation ---------- */
/* Listening and writing are shown from easiest to hardest (stable: same level keeps the file order). */
const DIFF_RANK = { easy: 0, medium: 1, hard: 2 };
function byDifficulty(arr) {
  return arr.map((x, i) => [x, i])
    .sort((p, q) => ((DIFF_RANK[p[0].difficulty] ?? 1) - (DIFF_RANK[q[0].difficulty] ?? 1)) || (p[1] - q[1]))
    .map(p => p[0]);
}
const arr = v => (Array.isArray(v) ? v : []);
/* The exercise data lives in data/exercises.js (window.EXERCISE_DB), loaded before this script. */
const SOURCE_DB = window.EXERCISE_DB && typeof window.EXERCISE_DB === "object" ? window.EXERCISE_DB : null;
const SRC = SOURCE_DB || {};
const DB = {
  grammar: arr(SRC.grammar),
  declensions: arr(SRC.declensions),
  declensionTables: arr(SRC.declensionTables).filter(d => d && CASES.indexOf(d.case) >= 0 && Array.isArray(d.rows)),
  listening: byDifficulty(arr(SRC.listening)),
  reading: byDifficulty(arr(SRC.reading)),
  writing: byDifficulty(arr(SRC.writing)),
  speaking: byDifficulty(arr(SRC.speaking).filter(speakingItemOk)),
  speakingPhrases: arr(SRC.speakingPhrases),
  resources: arr(SRC.resources),
  channels: arr(SRC.channels)
};
/* 4) Old free-text topic names (batches 1-10) → topic ids, so older pasted batches still group correctly. */
const TOPIC_ALIASES = {"Subordinate clauses & connectors": "subordinate-clauses", "Adjective endings & articles": "adjective-endings", "Prepositions & cases": "prepositions-cases", "Perfekt vs. Präteritum": "perfekt-praeteritum", "Konjunktiv II": "konjunktiv-ii", "Relative clauses": "relative-clauses", "Infinitive with zu": "infinitive-zu", "Passive voice": "passive", "Genitive": "genitive", "Two-part connectors": "two-part-connectors", "Plusquamperfekt": "plusquamperfekt", "Verbs with prepositions": "verbs-prepositions", "Vocabulary: Beruf & Arbeit": "vocab-work", "Vocabulary: Wohnen": "vocab-housing", "Vocabulary: Gesundheit": "vocab-health", "Vocabulary: Reisen & Verkehr": "vocab-travel", "Vocabulary: Umwelt & Medien": "vocab-environment-media", "Vocabulary: everyday life & work": "vocab-everyday", "Home": "home", "Free time": "free-time", "Health": "health", "Shopping": "shopping", "Travel": "travel", "Mobility": "mobility", "Work": "work"};
const topicId = v => (typeof v === "string" && TOPIC_ALIASES[v]) || v;
DB.grammar.forEach(ex => { if (ex) ex.topic = topicId(ex.topic); });
DB.listening.forEach(it => { if (it) it.topic = topicId(it.topic); });
DB.reading.forEach(it => { if (it) it.topic = topicId(it.topic); });
DB.resources.forEach(r => { if (r && r.practiceTopic) r.practiceTopic = topicId(r.practiceTopic); });
/* "case" may be one id or a list (tables cover several cases) */
function declensionCases(ex) { return Array.isArray(ex.case) ? ex.case : ex.case ? [ex.case] : []; }
/* Cells to fill in, in reading order. A cell is a string (given) or { pre, answers } (blank). */
function declensionBlanks(ex) { return arr(ex.table && ex.table.rows).flatMap(r => arr(r && r.cells)).filter(isObj); }
(function validateDB() {
  const seen = new Set();
  DB.grammar = DB.grammar.filter((ex, i) => {
    const problems = [];
    if (!ex || !ex.id) problems.push("missing id");
    else if (seen.has(ex.id)) problems.push("duplicate id " + ex.id);
    if (!ex || EXERCISE_TYPES.indexOf(ex.type) < 0) problems.push("unknown type");
    else if (ex.type === "mc" && (!Array.isArray(ex.options) || typeof ex.correct !== "number" || !ex.options[ex.correct])) problems.push("mc needs options + valid correct index");
    else if ((ex.type === "gap" || ex.type === "decl") && (!Array.isArray(ex.answers) || !ex.answers.length)) problems.push("needs answers[]");
    else if (ex.type === "order" && (!Array.isArray(ex.words) || !Array.isArray(ex.answers) || !ex.answers.length)) problems.push("order needs words[] + answers[]");
    if (problems.length) { console.warn("EXERCISE_DB.grammar[" + i + "] skipped:", problems.join(", "), ex); return false; }
    seen.add(ex.id); return true;
  });
  // declension items: same rules as grammar, plus "case" (identify the case) and "table" (fill in the cells)
  DB.declensions = DB.declensions.filter((ex, i) => {
    const problems = [];
    if (!ex || !ex.id) problems.push("missing id");
    if (!ex || DECLENSION_TYPES.indexOf(ex.type) < 0) problems.push("unknown type");
    else if (!declensionCases(ex).length || declensionCases(ex).some(c => CASES.indexOf(c) < 0)) problems.push("case must be nom, akk, dat or gen (or a list of them)");
    else if (ex.type === "mc" && (!Array.isArray(ex.options) || typeof ex.correct !== "number" || !ex.options[ex.correct])) problems.push("mc needs options + valid correct index");
    else if ((ex.type === "gap" || ex.type === "decl") && (!Array.isArray(ex.answers) || !ex.answers.length)) problems.push("needs answers[]");
    else if (ex.type === "case" && CASES.indexOf(ex.correct) < 0) problems.push("correct must be nom, akk, dat or gen");
    else if (ex.type === "table" && !(isObj(ex.table) && Array.isArray(ex.table.columns) && Array.isArray(ex.table.rows) && declensionBlanks(ex).length &&
      declensionBlanks(ex).every(c => Array.isArray(c.answers) && c.answers.length))) problems.push("table needs columns[], rows[] and cells with answers[]");
    if (problems.length) { console.warn("EXERCISE_DB.declensions[" + i + "] skipped:", problems.join(", "), ex); return false; }
    return true;
  });
  // reading items need texts[] and valid questions; a broken item is skipped, not fatal
  DB.reading = DB.reading.filter((it, i) => {
    const problems = [];
    if (!it || !Array.isArray(it.texts) || !it.texts.length) problems.push("needs texts[]");
    else if (!Array.isArray(it.questions) || !it.questions.length) problems.push("needs questions[]");
    else it.questions.forEach((q, qi) => {
      if (!q || READING_Q_TYPES.indexOf(q.type) < 0) problems.push("q" + qi + ": unknown type");
      else if ((q.type === "tf" || q.type === "yn") && typeof q.correct !== "boolean") problems.push("q" + qi + ": correct must be true/false");
      else if (q.type === "mc" && (!Array.isArray(q.options) || typeof q.correct !== "number" || !q.options[q.correct])) problems.push("q" + qi + ": mc needs options + valid correct index");
      else if (q.type === "match" && readingMatchLabels(it).indexOf(String(q.correct)) < 0) problems.push("q" + qi + ": match correct must be a text label (or 0 with matchNone)");
      else if (q.type === "short" && (!Array.isArray(q.answers) || !q.answers.length)) problems.push("q" + qi + ": short needs answers[]");
    });
    if (problems.length) { console.warn("EXERCISE_DB.reading[" + i + "] skipped:", problems.join(", "), it); return false; }
    return true;
  });
  // ids must also be unique inside declensions, listening, reading, writing and resources (progress is stored by id)
  ["declensions", "listening", "reading", "writing", "speaking", "resources"].forEach(key => {
    const ids = new Set();
    DB[key] = DB[key].filter((item, i) => {
      if (!item || !item.id || ids.has(item.id)) { console.warn("EXERCISE_DB." + key + "[" + i + "] skipped: missing or duplicate id", item); return false; }
      ids.add(item.id); return true;
    });
  });
})();

/* ---------- Continue where you left off (Grammar and Declensions) ----------
   m is the module object (G or DC). The open card and its filters are saved in
   state.resume, so the next visit opens there instead of at exercise 1.
   Shuffled sets are ordered by a hash of seed + id: the same seed gives the same
   order again, also when the status filter has removed some exercises. */
function seededOrder(list, seed) {
  const key = id => { let h = seed >>> 0; for (const c of id) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0; h ^= h >>> 15; return Math.imul(h, 2246822519) >>> 0; };
  return list.map(e => [key(e.id), e]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
}
const newSeed = () => 1 + Math.floor(Math.random() * 2147483646);
/* Position in the queue of exercise "id", or of the next one after it if it is done or no longer in the queue; -1 = unknown id.
   "all" is the set in the same order, before the status filter. */
function findPos(all, queue, id, done) {
  const i = all.indexOf(id), inQueue = new Set(queue);
  if (i < 0) return -1;
  for (let k = done ? i + 1 : i; k < all.length; k++) if (inQueue.has(all[k])) return queue.indexOf(all[k]);
  return queue.indexOf(id);
}
function saveResume(tab, m) {
  if (!m.cs) return;
  state.resume[tab] = Object.assign({ id: m.cs.id }, m.cs.checked ? { done: true } : {}, m.filters, m.shuffled ? { seed: m.seed } : {});
}
/* Saved place of a tab. Progress from before this feature has none: continue after the last exercise answered. */
function savedPlace(tab, index) {
  const r = state.resume[tab];
  if (r && index[r.id]) return r;
  let last = null;
  Object.keys(state[tab]).forEach(id => { const x = state[tab][id]; if (index[id] && x.ts && (!last || x.ts > last.ts)) last = { id: id, ts: x.ts }; });
  return last ? { id: last.id, done: true } : null;
}
/* Fills m.queue from the exercises that match (all = without the status filter) and picks the card to open.
   place: { id, done } to look for; "first" = start of the set; nothing = stay on the open exercise. */
function fillQueue(m, list, statusOf, place) {
  if (m.shuffled) list = seededOrder(list, m.seed);
  const all = list.map(e => e.id), st = m.filters.status;
  m.queue = st === "all" ? all : all.filter(id => statusOf(id) === st);
  if (!place && st === "all" && m.cs) place = { id: m.cs.id, done: m.cs.checked };
  let pos = place && place !== "first" ? findPos(all, m.queue, place.id, place.done) : -1;
  if (pos < 0 && place !== "first" && !m.shuffled) pos = m.queue.findIndex(id => statusOf(id) === "new");
  m.pos = Math.max(pos, 0);
}
/* Restores filters and order of the saved place; an unknown value (for example a renamed topic) becomes "all". */
function restoreFilters(m, place, allowed) {
  Object.keys(m.filters).forEach(k => { m.filters[k] = allowed[k].indexOf(place[k]) >= 0 ? place[k] : "all"; });
  m.shuffled = !!place.seed; m.seed = place.seed || 0;
}
/* Last opened item of Listening / Reading / Writing, if it still exists */
function resumeId(tab) { const r = state.resume[tab]; return r && DB[tab].some(x => x.id === r.id) ? r.id : null; }
const STATUSES = ["new", "missed", "correct"];
const byId = {};
DB.grammar.forEach(ex => { byId[ex.id] = ex; });
const dcById = {};
DB.declensions.forEach(ex => { dcById[ex.id] = ex; });
const declensionTopics = Array.from(new Set(DB.declensions.map(e => e.topic || "Other")));
// grammar topics first, then vocabulary (stable sort keeps the database order inside each group)
const grammarTopics = Array.from(new Set(DB.grammar.map(e => e.topic || "Other")))
  .sort((a, b) => Number(String(a).startsWith("vocab-")) - Number(String(b).startsWith("vocab-")));

function grammarStatus(id) {
  const r = state.grammar[id];
  if (!r) return "new";
  return r.last ? "correct" : "missed";
}
function grammarCount(status, list) { return (list || DB.grammar).filter(e => grammarStatus(e.id) === status).length; }
function declensionStatus(id) {
  const r = state.declensions[id];
  if (!r) return "new";
  return r.last ? "correct" : "missed";
}
function declensionCount(status, list) { return (list || DB.declensions).filter(e => declensionStatus(e.id) === status).length; }
function writingInRange(task) {
  const rec = state.writing[task.id];
  if (!rec || !rec.text) return false;
  const wc = countWords(rec.text);
  return wc >= task.wordRange[0] && wc <= task.wordRange[1];
}
function updateGlobalProgress() {
  const total = DB.grammar.length + DB.declensions.length + DB.listening.length + DB.reading.length + DB.writing.length + DB.speaking.length;
  const done = grammarCount("correct") + declensionCount("correct") +
    DB.listening.filter(l => state.listening[l.id] && state.listening[l.id].completed).length +
    DB.reading.filter(r => state.reading[r.id] && state.reading[r.id].completed).length +
    DB.writing.filter(writingInRange).length + DB.speaking.filter(speakingCompleted).length;
  const pct = total ? Math.round(done / total * 100) : 0;
  $("#globalBar").style.width = pct + "%";
  $("#globalPct").textContent = pct + "% (" + done + "/" + total + ")";
}

/* ---------- Theme (state.theme: "light" | "dark" | null = follow the system) ---------- */
function applyTheme() {
  const theme = state.theme || ((window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);
}

/* ---------- Static interface text (sidebar, top bar) ---------- */
function applyStaticI18n() {
  document.documentElement.lang = LANG;
  $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-title]").forEach(el => { el.title = t(el.dataset.i18nTitle); });
  $$("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  $("#pageTitle").textContent = t("nav." + (currentTab || "grammar"));
}

/* ---------- Special characters (shared) ---------- */
let lastTextField = null;
document.addEventListener("focusin", e => {
  const el = e.target;
  if (el && (el.tagName === "TEXTAREA" || (el.tagName === "INPUT" && el.type === "text"))) lastTextField = el;
});
function charBarHTML() {
  return '<div class="charbar" aria-label="' + esc(t("char.label")) + '">' +
    ["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map(c => '<button type="button" class="btn sm" data-char="' + c + '" tabindex="-1">' + c + '</button>').join("") + '</div>';
}
document.addEventListener("mousedown", e => { if (e.target.closest("[data-char]")) e.preventDefault(); }); // keep focus in the field
document.addEventListener("click", e => {
  const b = e.target.closest("[data-char]");
  if (!b) return;
  const field = lastTextField && document.body.contains(lastTextField) ? lastTextField : null;
  if (!field || field.disabled || field.readOnly) { toast(t("char.focus")); return; }
  const ch = b.getAttribute("data-char");
  const start = field.selectionStart != null ? field.selectionStart : field.value.length;
  const end = field.selectionEnd != null ? field.selectionEnd : field.value.length;
  field.value = field.value.slice(0, start) + ch + field.value.slice(end);
  field.focus();
  field.selectionStart = field.selectionEnd = start + ch.length;
  field.dispatchEvent(new Event("input", { bubbles: true }));
});

/* =====================================================================
   NAVIGATION
   ===================================================================== */
const tabRendered = {};
let currentTab = null;
const TOUCH = window.matchMedia("(pointer: coarse)");
let openingTab = false;   // true while showTab() renders: on touch screens that must not open the keyboard
function showTab(tab) {
  if (TABS.indexOf(tab) < 0) tab = "grammar";
  if (tab !== "listening") stopListeningAudio();
  if (tab !== "speaking" && !(tab === "mock" && currentTab === "mock")) stopSpeaking();   // microphone off
  currentTab = tab;
  $$(".tab").forEach(s => s.classList.add("hidden"));
  $("#tab-" + tab).classList.remove("hidden");
  $$(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  $("#pageTitle").textContent = t("nav." + tab);
  openingTab = true;
  document.body.classList.toggle("mk-tab", tab === "mock");
  if (tab === "progress" || tab === "settings") RENDERERS[tab]();      // always fresh
  else if (!tabRendered[tab]) { RENDERERS[tab](); tabRendered[tab] = true; }
  openingTab = false;
  state.lastTab = tab; saveState();
  window.scrollTo(0, 0);
}
$$(".nav-btn").forEach(b => b.addEventListener("click", () => showTab(b.dataset.tab)));
/* Re-render every tab the next time it is opened (after a language change, import or reset). */
function invalidateTabs() { Object.keys(tabRendered).forEach(k => { tabRendered[k] = false; }); }

/* =====================================================================
   GRAMMAR MODULE
   ===================================================================== */
const ALL_FILTERS = () => ({ topic: "all", difficulty: "all", status: "all" });
const G = {
  filters: ALL_FILTERS(),
  shuffled: false, seed: 0, queue: [], pos: 0,
  session: { answered: 0, correct: 0 },
  cs: null   // current card state
};

function renderGrammar() {
  const root = $("#tab-grammar");
  root.innerHTML =
    // One thin line: Filters button · active filters · Clear · session score
    '<div class="g-bar">' +
      '<button type="button" class="btn sm g-filter-btn" id="gFilterBtn" aria-expanded="false" aria-controls="gFilterPanel">' + esc(t("g.filters")) + '<span id="gFilterCount"></span><span class="caret" aria-hidden="true">▾</span></button>' +
      '<span class="g-active" id="gActive"></span>' +
      '<span class="spacer"></span>' +
      '<span class="session-stats" id="gSession"></span>' +
    '</div>' +
    // Compact panel, closed by default
    '<div class="g-panel hidden" id="gFilterPanel">' +
      '<div class="g-panel-grid">' +
        '<label class="field">' + esc(t("g.topic")) + '<select id="gTopic"><option value="all">' + esc(t("g.allTopics")) + '</option>' +
          grammarTopics.map(tp => '<option value="' + esc(tp) + '">' + esc(topicLabel(tp)) + '</option>').join("") + '</select></label>' +
        '<label class="field">' + esc(t("g.difficulty")) + '<select id="gDiff"><option value="all">' + esc(t("diff.all")) + '</option>' +
          DIFFICULTIES.map(d => '<option value="' + d + '">' + esc(diffLabel(d)) + '</option>').join("") + '</select></label>' +
        '<label class="field">' + esc(t("g.status")) + '<select id="gStatus"><option value="all">' + esc(t("g.statusAll")) + '</option><option value="new">' + esc(t("status.new")) + '</option>' +
          '<option value="missed">' + esc(t("status.missedLong")) + '</option><option value="correct">' + esc(t("status.correct")) + '</option></select></label>' +
      '</div>' +
      '<div class="g-panel-actions">' +
        '<button class="btn sm" id="gRetry" type="button">' + esc(t("g.retry")) + '</button>' +
        '<button class="btn sm" id="gShuffle" type="button">' + esc(t("g.shuffle")) + '</button>' +
        '<button class="btn sm ghost" id="gOrig" type="button">' + esc(t("g.original")) + '</button>' +
        '<span class="spacer"></span><span class="small muted" id="gCounts"></span>' +
      '</div>' +
    '</div>' +
    '<div id="gCard"></div>' +
    '<div class="card"><div class="row"><strong class="small">' + esc(t("g.map")) + '</strong><span class="small muted">' + esc(t("g.mapHint")) + '</span></div>' +
    '<div class="dots" id="gDots"></div>' +
    '<div class="legend"><span><i class="lg-new"></i>' + esc(t("status.new")) + '</span><span><i class="lg-correct"></i>' + esc(t("status.correct")) + '</span><span><i class="lg-missed"></i>' + esc(t("status.missed")) + '</span></div></div>';

  syncFilterSelects();
  $("#gTopic").addEventListener("change", e => { G.filters.topic = e.target.value; buildQueue(); });
  $("#gDiff").addEventListener("change", e => { G.filters.difficulty = e.target.value; buildQueue(); });
  $("#gStatus").addEventListener("change", e => { G.filters.status = e.target.value; buildQueue(); });
  $("#gRetry").addEventListener("click", () => {
    G.filters.status = "missed"; syncFilterSelects(); buildQueue("first"); setFilterPanel(false);
    toast(G.queue.length ? t("g.retrying", { n: G.queue.length }) : t("g.noMissedToast"));
  });
  $("#gShuffle").addEventListener("click", () => { G.shuffled = true; G.seed = newSeed(); buildQueue("first"); setFilterPanel(false); toast(t("g.shuffledToast")); });
  $("#gOrig").addEventListener("click", () => { G.shuffled = false; buildQueue(); setFilterPanel(false); });
  $("#gFilterBtn").addEventListener("click", () => setFilterPanel($("#gFilterPanel").classList.contains("hidden")));
  $("#gActive").addEventListener("click", e => {
    if (e.target.closest("#gClearF")) clearGrammarFilters();
    const x = e.target.closest("[data-unfilter]");
    if (x) { const k = x.dataset.unfilter; if (k === "shuffle") G.shuffled = false; else G.filters[k] = "all"; syncFilterSelects(); buildQueue(); }
  });
  $("#gDots").addEventListener("click", e => {
    const d = e.target.closest(".dot"); if (!d) return;
    G.pos = Number(d.dataset.i); loadCard();
  });
  if (G.queue.length) { updateFilterSummary(); loadCard(); }   // re-render (e.g. new language): keep the current set
  else resumeGrammar();
}
/* First time the tab is opened: same filters and exercise as last time. */
function resumeGrammar() {
  const place = savedPlace("grammar", byId);
  if (place) restoreFilters(G, place, { topic: grammarTopics, difficulty: DIFFICULTIES, status: STATUSES });
  syncFilterSelects(); buildQueue(place);
  if (place && !G.queue.length) { G.filters.status = "all"; syncFilterSelects(); buildQueue(place); }   // e.g. no missed exercises left
}
function setFilterPanel(open) {
  const p = $("#gFilterPanel"), b = $("#gFilterBtn"); if (!p || !b) return;
  p.classList.toggle("hidden", !open);
  b.setAttribute("aria-expanded", String(open));
}
function syncFilterSelects() {
  if (!$("#gTopic")) return;
  $("#gTopic").value = G.filters.topic; $("#gDiff").value = G.filters.difficulty; $("#gStatus").value = G.filters.status;
}
function clearGrammarFilters() {
  G.filters = ALL_FILTERS(); G.shuffled = false;
  syncFilterSelects(); buildQueue();
}
/* Open the Grammar tab with the given filters (used by Resources and Progress). */
function practiceGrammar(filters) {
  showTab("grammar");   // first: opening the tab restores the saved filters
  G.filters = Object.assign(ALL_FILTERS(), filters); G.shuffled = false;
  syncFilterSelects(); buildQueue();
}
function updateFilterSummary() {
  const box = $("#gActive"), cnt = $("#gFilterCount"); if (!box || !cnt) return;
  const f = G.filters, chips = [];
  if (f.topic !== "all") chips.push(["topic", topicLabel(f.topic)]);
  if (f.difficulty !== "all") chips.push(["difficulty", diffLabel(f.difficulty)]);
  if (f.status !== "all") chips.push(["status", t("status." + f.status)]);
  cnt.textContent = chips.length ? " (" + chips.length + ")" : "";
  $("#gFilterBtn").classList.toggle("has-filters", chips.length > 0);
  if (G.shuffled) chips.push(["shuffle", t("g.shuffled")]);
  box.innerHTML = (chips.length
    ? chips.map(c => '<button type="button" class="g-chip" data-unfilter="' + c[0] + '" title="' + esc(t("g.removeFilter")) + '">' + esc(c[1]) + ' <span aria-hidden="true">×</span></button>').join("") +
      '<button type="button" class="btn ghost sm g-clear" id="gClearF">' + esc(t("g.clear")) + '</button>'
    : '<span class="muted">' + esc(t("g.allExercises")) + '</span>') +
    '<span class="muted g-n">· ' + G.queue.length + '</span>';
}
// Close the filter panel when clicking outside it or pressing Esc
document.addEventListener("click", e => {
  const p = $("#gFilterPanel");
  if (!p || p.classList.contains("hidden") || e.target.closest("#gFilterPanel, #gFilterBtn")) return;
  setFilterPanel(false);
});

function buildQueue(place) {
  const f = G.filters;
  const list = DB.grammar.filter(ex =>
    (f.topic === "all" || (ex.topic || "Other") === f.topic) &&
    (f.difficulty === "all" || ex.difficulty === f.difficulty));
  fillQueue(G, list, grammarStatus, place);
  updateFilterSummary();
  loadCard();
}

function loadCard() {
  const id = G.queue[G.pos];
  const ex = byId[id];
  G.cs = ex ? { id: id, checked: false, mcOrder: null, pool: null, answer: [] } : null;
  if (ex && ex.type === "mc") G.cs.mcOrder = shuffleArr(ex.options.map((_, i) => i));
  if (ex && ex.type === "order") {
    let order = shuffleArr(ex.words.map((_, i) => i));
    const joined = a => a.map(i => ex.words[i]).join(" ");
    for (let k = 0; k < 5 && ex.words.length > 2 && joined(order) === ex.words.join(" "); k++) order = shuffleArr(order);
    G.cs.pool = order;
  }
  saveResume("grammar", G); saveState();
  renderCard();
  renderDots();
  renderGrammarCounts();
}

function renderGrammarCounts() {
  const s = G.session;
  $("#gSession").textContent = s.answered ? t("g.session", { c: s.correct, n: s.answered }) : "";
  const correct = grammarCount("correct"), missed = grammarCount("missed");
  $("#gCounts").textContent = t("g.counts", { c: correct, m: missed, n: DB.grammar.length - correct - missed });
}

function renderDots() {
  $("#gDots").innerHTML = G.queue.map((id, i) =>
    '<button type="button" class="dot s-' + grammarStatus(id) + (i === G.pos ? " current" : "") + '" data-i="' + i + '" title="' + (i + 1) + ". " + esc(topicLabel(byId[id].topic)) + '"></button>').join("");
}

function questionHTML(ex) {
  return esc(ex.question).replace(/_{3,}/g, '<span class="gap">&nbsp;?&nbsp;</span>');
}

function renderCard() {
  const box = $("#gCard");
  const ex = G.cs ? byId[G.cs.id] : null;
  if (!ex) {
    box.innerHTML = '<div class="card"><p>' + esc(G.filters.status === "missed" ? t("g.noMissed") : t("g.noMatch")) + '</p><button class="btn" type="button" id="gClear">' + esc(t("g.clearFilters")) + '</button></div>';
    $("#gClear").addEventListener("click", clearGrammarFilters);
    return;
  }
  const rec = state.grammar[ex.id];
  let inputHTML = "";
  if (ex.type === "gap" || ex.type === "decl") {
    inputHTML = '<div class="row"><input type="text" class="gap-input" id="gInput" lang="de" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(t("g.answerPh")) + '"></div>' +
      '<div class="charbar-wrap">' + charBarHTML() + '</div>';
  } else if (ex.type === "mc") {
    inputHTML = '<div class="mc-options" id="gMc">' + G.cs.mcOrder.map((oi, k) =>
      '<button type="button" class="btn mc-opt" data-oi="' + oi + '" lang="de"><span class="key">' + (k + 1) + '</span>' + esc(ex.options[oi]) + '</button>').join("") + '</div>';
  } else if (ex.type === "order") {
    inputHTML = '<div class="order-zone answer" id="gAns"></div><div class="order-zone" id="gPool"></div>' +
      '<button type="button" class="btn sm ghost" id="gOrderClear">' + esc(t("g.clearSentence")) + '</button>';
  }
  box.innerHTML =
    '<div class="card">' +
      '<div class="ex-meta"><span class="badge accent">' + esc(topicLabel(ex.topic)) + '</span><span class="badge ' + esc(ex.difficulty) + '">' + esc(diffLabel(ex.difficulty)) + '</span>' +
      '<span class="small muted">' + esc(t("type." + ex.type)) + '</span><span class="spacer"></span>' +
      (rec ? '<span class="small muted">' + esc(t("g.attempts", { a: rec.attempts, c: rec.correct })) + '</span>' : '') +
      '<span class="small muted">' + (G.pos + 1) + ' / ' + G.queue.length + '</span></div>' +
      '<p class="instruction">' + esc(ex.instruction ? loc(ex.instruction) : t("instr." + ex.type)) + '</p>' +
      '<div class="ex-question" lang="de">' + questionHTML(ex) + '</div>' +
      inputHTML +
      '<div class="ex-actions">' +
        '<button type="button" class="btn" id="gPrev"' + (G.pos === 0 ? " disabled" : "") + '>' + esc(t("g.prev")) + '</button>' +
        (ex.type === "mc" ? "" : '<button type="button" class="btn primary" id="gCheck">' + esc(t("g.check")) + '</button>') +
        '<button type="button" class="btn" id="gNext"' + (G.pos >= G.queue.length - 1 ? " disabled" : "") + '>' + esc(t("g.next")) + '</button>' +
        '<span class="spacer"></span><span class="small muted key-hint">' + esc(t("g.enterHint")) + '</span>' +
      '</div>' +
      '<div id="gFeedback"></div>' +
    '</div>';

  $("#gPrev").addEventListener("click", () => { if (G.pos > 0) { G.pos--; loadCard(); } });
  $("#gNext").addEventListener("click", gotoNext);
  const chk = $("#gCheck"); if (chk) chk.addEventListener("click", checkCurrent);
  if (ex.type === "gap" || ex.type === "decl") { const inp = $("#gInput"); lastTextField = inp; if (!openingTab || !TOUCH.matches) inp.focus({ preventScroll: openingTab }); }
  if (ex.type === "mc") $("#gMc").addEventListener("click", e => { const b = e.target.closest(".mc-opt"); if (b) checkMC(Number(b.dataset.oi)); });
  if (ex.type === "order") {
    renderOrder();
    $("#gPool").addEventListener("click", e => { const c = e.target.closest(".chip"); if (!c || G.cs.checked) return; const wi = Number(c.dataset.wi); G.cs.pool = G.cs.pool.filter(x => x !== wi); G.cs.answer.push(wi); renderOrder(); });
    $("#gAns").addEventListener("click", e => { const c = e.target.closest(".chip"); if (!c || G.cs.checked) return; const wi = Number(c.dataset.wi); G.cs.answer = G.cs.answer.filter(x => x !== wi); G.cs.pool.push(wi); renderOrder(); });
    $("#gOrderClear").addEventListener("click", () => { if (G.cs.checked) return; G.cs.pool = G.cs.pool.concat(G.cs.answer); G.cs.answer = []; renderOrder(); });
    setupOrderDnD($("#gAns"), "answer");
    setupOrderDnD($("#gPool"), "pool");
  }
}

/* ---------- Word order: native HTML5 drag & drop (mouse) ----------
   G.cs.answer / G.cs.pool hold word indices in display order. Dragging moves an
   index between (or within) these arrays at the position under the pointer.
   Nothing is re-rendered during dragover (that would cancel the drag); only a
   marker element (.drop-line) is moved. Click-to-move keeps working because
   browsers do not fire "click" after a real drag. Touch: see setupTouchOrderDrag. */
const DND = { wi: null, from: null, line: null };
function orderDropLine() {
  if (!DND.line) { DND.line = document.createElement("span"); DND.line.className = "drop-line"; }
  return DND.line;
}
function clearDropUI() {
  if (DND.line && DND.line.parentNode) DND.line.parentNode.removeChild(DND.line);
  $$(".order-zone.drop-target").forEach(z => z.classList.remove("drop-target"));
}
function orderDropIndex(zone, x, y) {
  // Index in the zone's array where the dragged chip should be inserted (chips are in array order).
  const chips = $$(".chip", zone);
  for (let i = 0; i < chips.length; i++) {
    const r = chips[i].getBoundingClientRect();
    if (y < r.top) return i;                                   // pointer is on an earlier row
    if (y <= r.bottom && x < r.left + r.width / 2) return i;   // left half of this chip
  }
  return chips.length;
}
/* Index of the drop marker inside a zone (= number of chips before it), or by pointer position. */
function dropIndexIn(zone, x, y) {
  const line = orderDropLine();
  if (line.parentNode !== zone) return orderDropIndex(zone, x, y);
  let idx = 0;
  for (let n = zone.firstChild; n && n !== line; n = n.nextSibling) if (n.classList && n.classList.contains("chip")) idx++;
  return idx;
}
/* Move the dragged word (DND.wi from DND.from) into "answer" or "pool" at idx. Returns true if moved. */
function moveDraggedWord(toZoneName, idx) {
  const wi = DND.wi;
  const src = DND.from === "answer" ? G.cs.answer : G.cs.pool;
  const dst = toZoneName === "answer" ? G.cs.answer : G.cs.pool;
  const oldIdx = src.indexOf(wi);
  if (oldIdx < 0) return false;
  src.splice(oldIdx, 1);
  if (dst === src && oldIdx < idx) idx--;                     // the array shifted after removal
  dst.splice(Math.max(0, Math.min(idx, dst.length)), 0, wi);
  return true;
}
function setupOrderDnD(zone, zoneName) {
  zone.addEventListener("dragstart", e => {
    const c = e.target.closest && e.target.closest(".chip");
    if (!c || !G.cs || G.cs.checked) { e.preventDefault(); return; }
    DND.wi = Number(c.dataset.wi); DND.from = zoneName;
    e.dataTransfer.effectAllowed = "move";
    try { e.dataTransfer.setData("text/plain", String(DND.wi)); } catch (err) { /* old browsers */ }
    setTimeout(() => c.classList.add("dragging"), 0);          // after the drag image is captured
  });
  zone.addEventListener("dragend", e => {
    const c = e.target.closest && e.target.closest(".chip");
    if (c) c.classList.remove("dragging");
    clearDropUI(); DND.wi = null; DND.from = null;
  });
  zone.addEventListener("dragover", e => {
    if (DND.wi === null || !G.cs || G.cs.checked) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (!zone.classList.contains("drop-target")) { clearDropUI(); zone.classList.add("drop-target"); }
    const line = orderDropLine();
    if (line.parentNode) line.parentNode.removeChild(line);    // measure chips without the marker
    const idx = orderDropIndex(zone, e.clientX, e.clientY);
    const ph = $(".placeholder", zone); if (ph) ph.classList.add("hidden");
    zone.insertBefore(line, $$(".chip", zone)[idx] || null);
  });
  zone.addEventListener("dragleave", e => {
    if (e.relatedTarget && zone.contains(e.relatedTarget)) return;
    zone.classList.remove("drop-target");
    if (DND.line && DND.line.parentNode === zone) zone.removeChild(DND.line);
    const ph = $(".placeholder", zone); if (ph) ph.classList.remove("hidden");
  });
  zone.addEventListener("drop", e => {
    e.preventDefault();
    if (DND.wi === null || !G.cs || G.cs.checked) { clearDropUI(); return; }
    const moved = moveDraggedWord(zoneName, dropIndexIn(zone, e.clientX, e.clientY));
    clearDropUI(); DND.wi = null; DND.from = null;
    if (moved) renderOrder();
  });
}

function renderOrder() {
  const ex = byId[G.cs.id];
  // Chips are <span>s (not <button>s) because Firefox does not drag <button> elements reliably.
  const chip = wi => '<span class="chip' + (G.cs.checked ? " locked" : "") + '" role="button" lang="de" data-wi="' + wi + '"' +
    (G.cs.checked ? "" : ' draggable="true"') + '>' + esc(ex.words[wi]) + '</span>';
  $("#gAns").innerHTML = G.cs.answer.length ? G.cs.answer.map(chip).join("") : '<span class="placeholder">' + esc(t("g.dropHere")) + '</span>';
  $("#gPool").innerHTML = G.cs.pool.length ? G.cs.pool.map(chip).join("") : '<span class="placeholder">' + esc(t("g.allUsed")) + '</span>';
}

function gotoNext() { if (G.pos < G.queue.length - 1) { G.pos++; loadCard(); } else if (G.queue.length) toast(t("g.endOfSet")); }

function recordGrammar(id, ok) {
  const r = state.grammar[id] || { attempts: 0, correct: 0 };
  r.attempts++; if (ok) r.correct++;
  r.last = ok; r.ts = Date.now();
  state.grammar[id] = r;
  G.session.answered++; if (ok) G.session.correct++;
  saveResume("grammar", G);
  saveState();
  renderDots(); renderGrammarCounts();
}

/* German sentence in the language chosen in Settings (optional "translation" field of an exercise) */
function translationHTML(ex) {
  if (!ex.translation) return "";
  return '<p class="fb-translation"><strong>' + esc(t("g.translation")) + '</strong> <span lang="' + esc(locLang(ex.translation)) + '">' + esc(loc(ex.translation)) + '</span></p>';
}

/* Other accepted answers (at most 3), so nobody thinks that only one is right. "shown" = the answers already on screen. */
function otherAnswersHTML(ex, shown) {
  if (!Array.isArray(ex.answers)) return "";
  const key = s => stripPunct(s).toLowerCase(), seen = shown.map(key);
  const more = ex.answers.filter(a => seen.indexOf(key(a)) < 0).slice(0, 3);
  return more.length ? '<span class="muted small">(' + esc(t("g.alsoPossible")) + ' <span lang="de">' + more.map(esc).join(" / ") + '</span>)</span>' : "";
}

function showGrammarFeedback(ex, ok, note, userAnswer, built) {
  const correctText = ex.type === "mc" ? ex.options[ex.correct] : ex.answers[0];
  let html = '<div class="feedback ' + (ok ? (note ? "info" : "ok") : "bad") + '">';
  html += '<div class="fb-title">' + esc(ok ? t("g.correct") : t("g.notQuite")) + '</div>';
  if (note) html += '<p>' + esc(note) + '</p>';
  // Word order: commas are not tiles, so always show the sentence with full German punctuation
  if (ok && ex.type === "order") {
    const norm = s => stripPunct(s).toLowerCase();
    const match = ex.answers.find(a => norm(a) === norm(built || "")) || ex.answers[0];
    html += '<p>' + esc(t("g.withPunct")) + ' <strong lang="de">' + esc(match) + '</strong></p>';
    if (match.indexOf(",") >= 0) html += '<p class="small muted">' + esc(t("g.punctNote")) + '</p>';
  }
  if (ok && ex.type !== "order") html += otherAnswersHTML(ex, [built || ""]).replace(/^(.+)$/, "<p>$1</p>");
  if (!ok) {
    html += '<p>' + esc(t("g.correctAnswer")) + ' <strong lang="de">' + esc(correctText) + '</strong>' +
      ' ' + otherAnswersHTML(ex, [correctText]) + '</p>';
    if (userAnswer) html += '<p class="small">' + esc(t("g.yourAnswer")) + ' <span lang="de">' + esc(userAnswer) + '</span></p>';
    if (ex.type === "order" && ex.answers.some(a => a.indexOf(",") >= 0)) html += '<p class="small muted">' + esc(t("g.punctNote")) + '</p>';
  }
  html += translationHTML(ex) + '<div><strong>' + esc(t("g.why")) + '</strong> ' + fmt(ex.explanation) + '</div></div>';
  $("#gFeedback").innerHTML = html;
  const chk = $("#gCheck"); if (chk) chk.disabled = true;
}

function checkCurrent() {
  if (!G.cs || G.cs.checked) return;
  const ex = byId[G.cs.id];
  if (ex.type === "mc") return;
  let ok = false, note = null, user = "";
  if (ex.type === "gap" || ex.type === "decl") {
    const inp = $("#gInput"); user = inp.value;
    const res = compareText(user, ex.answers);
    if (res.status === "empty") { toast(t("g.typeFirst")); inp.focus(); return; }
    ok = res.status === "correct"; note = res.note || null;
    inp.readOnly = true;
    inp.classList.add(ok ? "is-ok" : "is-bad");
  } else if (ex.type === "order") {
    if (!G.cs.answer.length) { toast(t("g.buildFirst")); return; }
    if (G.cs.pool.length) { toast(t("g.useAll", { n: G.cs.pool.length })); return; }
    user = G.cs.answer.map(i => ex.words[i]).join(" ");
    const norm = s => stripPunct(s).toLowerCase();
    ok = ex.answers.some(a => norm(a) === norm(user));
  }
  G.cs.checked = true;
  if (ex.type === "order") renderOrder();
  recordGrammar(ex.id, ok);
  showGrammarFeedback(ex, ok, note, ok ? "" : user, user);
}

function checkMC(oi) {
  if (!G.cs || G.cs.checked) return;
  const ex = byId[G.cs.id];
  const ok = oi === ex.correct;
  G.cs.checked = true;
  $$("#gMc .mc-opt").forEach(b => {
    const bi = Number(b.dataset.oi);
    if (bi === ex.correct) b.classList.add("correct");
    else if (bi === oi) b.classList.add("wrong");
    b.disabled = true;
  });
  recordGrammar(ex.id, ok);
  showGrammarFeedback(ex, ok, null, ok ? "" : ex.options[oi]);
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") { setFilterPanel(false); setDeclFilterPanel(false); setMobileNav(false); return; }
  if (currentTab !== "grammar" || !G.cs) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const tag = (e.target.tagName || "").toUpperCase();
  if (tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON") return;
  const ex = byId[G.cs.id];
  if (e.key === "Enter") {
    e.preventDefault();
    if (G.cs.checked) gotoNext(); else checkCurrent();
  } else if (ex.type === "mc" && !G.cs.checked && /^[1-9]$/.test(e.key) && tag !== "INPUT") {
    const k = Number(e.key) - 1;
    if (k < G.cs.mcOrder.length) checkMC(G.cs.mcOrder[k]);
  }
});

/* =====================================================================
   DECLENSIONS MODULE
   Reference tables (EXERCISE_DB.declensionTables) + exercises
   (EXERCISE_DB.declensions). Same cards, answer check and progress record as
   the Grammar tab, plus two types: "case" (identify the case) and "table".
   ===================================================================== */
const DC_FILTERS = () => ({ topic: "all", case: "all", difficulty: "all", status: "all" });
const DC = {
  filters: DC_FILTERS(),
  shuffled: false, seed: 0, queue: [], pos: 0,
  session: { answered: 0, correct: 0 },
  cs: null   // current card state
};
const DC_SELECTS = { topic: "#dcTopic", case: "#dcCase", difficulty: "#dcDiff", status: "#dcStatus" };
const caseLabel = c => t("case." + c);
/* Row/column headings of a table: a case id, a gender id or literal German text */
function declHeadHTML(h) {
  const s = String(h);
  if (CASES.indexOf(s) >= 0) return esc(({ nom: "Nominativ", akk: "Akkusativ", dat: "Dativ", gen: "Genitiv" })[s]);
  return /^(m|f|n|pl)$/.test(s) ? esc(t("gender." + s)) : esc(s);
}

function declensionTablesHTML() {
  if (!DB.declensionTables.length) return "";
  return '<details class="dc-ref" id="dcRef"><summary><strong>' + esc(t("dc.tables")) + '</strong> <span class="small muted">' + esc(t("dc.tablesHint")) + '</span></summary>' +
    DB.declensionTables.map(d =>
      '<details class="dc-ref-case"><summary><strong>' + esc(caseLabel(d.case)) + '</strong> <span class="small muted" lang="de">' + esc(d.question) + '</span></summary>' +
        '<p class="small dc-use">' + fmt(d.use) + '</p>' +
        '<div class="dc-scroll" tabindex="0" role="region" aria-label="' + esc(caseLabel(d.case)) + '"><table class="dc-table"><thead><tr><th scope="col">' + esc(t("dc.form")) + '</th>' +
          ["m", "f", "n", "pl"].map(g => '<th scope="col">' + declHeadHTML(g) + '</th>').join("") + '</tr></thead><tbody>' +
          d.rows.map(r => '<tr><th scope="row">' + fmt(r.label) + '</th>' + arr(r.cells).map(c => '<td lang="de">' + fmt(c) + '</td>').join("") + '</tr>').join("") +
        '</tbody></table></div>' +
        [["dc.pronouns", d.pronouns], ["dc.reflexive", d.reflexive]].filter(x => x[1]).map(x =>
          '<p class="small dc-pron"><span class="muted">' + esc(t(x[0])) + '</span> <span lang="de">' + esc(x[1]) + '</span></p>').join("") +
        '<div class="res-examples dc-example"><div><span class="small muted">' + esc(t("dc.example")) + '</span> <span lang="de">' + fmt(d.example) + '</span></div>' +
          '<div class="small muted">' + esc(loc(d.translation)) + '</div></div>' +
      '</details>').join("") +
    '</details>';
}

function renderDeclensions() {
  const opts = (list, label) => list.map(v => '<option value="' + esc(v) + '">' + esc(label(v)) + '</option>').join("");
  const refOpen = $("#dcRef") && $("#dcRef").open;
  $("#tab-declensions").innerHTML =
    declensionTablesHTML() +
    '<div class="g-bar">' +
      '<button type="button" class="btn sm g-filter-btn" id="dcFilterBtn" aria-expanded="false" aria-controls="dcFilterPanel">' + esc(t("g.filters")) + '<span id="dcFilterCount"></span><span class="caret" aria-hidden="true">▾</span></button>' +
      '<button type="button" class="btn sm" id="dcRetry">' + esc(t("g.retry")) + '</button>' +
      '<span class="g-active" id="dcActive"></span>' +
      '<span class="spacer"></span>' +
      '<span class="session-stats" id="dcSession"></span>' +
    '</div>' +
    '<div class="g-panel hidden" id="dcFilterPanel">' +
      '<div class="g-panel-grid dc-panel-grid">' +
        '<label class="field">' + esc(t("dc.block")) + '<select id="dcTopic"><option value="all">' + esc(t("dc.allBlocks")) + '</option>' + opts(declensionTopics, topicLabel) + '</select></label>' +
        '<label class="field">' + esc(t("dc.case")) + '<select id="dcCase"><option value="all">' + esc(t("dc.allCases")) + '</option>' + opts(CASES, caseLabel) + '</select></label>' +
        '<label class="field">' + esc(t("g.difficulty")) + '<select id="dcDiff"><option value="all">' + esc(t("diff.all")) + '</option>' + opts(DIFFICULTIES, diffLabel) + '</select></label>' +
        '<label class="field">' + esc(t("g.status")) + '<select id="dcStatus"><option value="all">' + esc(t("g.statusAll")) + '</option><option value="new">' + esc(t("status.new")) + '</option>' +
          '<option value="missed">' + esc(t("status.missedLong")) + '</option><option value="correct">' + esc(t("status.correct")) + '</option></select></label>' +
      '</div>' +
      '<div class="g-panel-actions">' +
        '<button class="btn sm" id="dcShuffle" type="button">' + esc(t("g.shuffle")) + '</button>' +
        '<button class="btn sm ghost" id="dcOrig" type="button">' + esc(t("g.original")) + '</button>' +
        '<span class="spacer"></span><span class="small muted" id="dcCounts"></span>' +
      '</div>' +
    '</div>' +
    '<div id="dcCard"></div>' +
    '<div class="card"><div class="row"><strong class="small">' + esc(t("g.map")) + '</strong><span class="small muted">' + esc(t("g.mapHint")) + '</span></div>' +
    '<div class="dots" id="dcDots"></div>' +
    '<div class="legend"><span><i class="lg-new"></i>' + esc(t("status.new")) + '</span><span><i class="lg-correct"></i>' + esc(t("status.correct")) + '</span><span><i class="lg-missed"></i>' + esc(t("status.missed")) + '</span></div></div>';

  if (refOpen) $("#dcRef").open = true;
  syncDeclSelects();
  Object.keys(DC_SELECTS).forEach(k => $(DC_SELECTS[k]).addEventListener("change", e => { DC.filters[k] = e.target.value; buildDeclQueue(); }));
  $("#dcRetry").addEventListener("click", () => {
    DC.filters.status = "missed"; syncDeclSelects(); buildDeclQueue(true, "first"); setDeclFilterPanel(false);
    toast(DC.queue.length ? t("g.retrying", { n: DC.queue.length }) : t("g.noMissedToast"));
  });
  $("#dcShuffle").addEventListener("click", () => { DC.shuffled = true; DC.seed = newSeed(); buildDeclQueue(true, "first"); setDeclFilterPanel(false); toast(t("g.shuffledToast")); });
  $("#dcOrig").addEventListener("click", () => { DC.shuffled = false; buildDeclQueue(true); setDeclFilterPanel(false); });
  $("#dcFilterBtn").addEventListener("click", () => setDeclFilterPanel($("#dcFilterPanel").classList.contains("hidden")));
  $("#dcActive").addEventListener("click", e => {
    if (e.target.closest("#dcClearF")) clearDeclFilters();
    const x = e.target.closest("[data-unfilter]");
    if (x) { const k = x.dataset.unfilter; if (k === "shuffle") DC.shuffled = false; else DC.filters[k] = "all"; syncDeclSelects(); buildDeclQueue(true); }
  });
  $("#dcDots").addEventListener("click", e => {
    const d = e.target.closest(".dot"); if (!d) return;
    DC.pos = Number(d.dataset.i); loadDeclCard(true);
  });
  if (DC.queue.length) { updateDeclSummary(); loadDeclCard(); }   // re-render (e.g. new language): keep the current set
  else resumeDeclensions();
}
function resumeDeclensions() {
  const place = savedPlace("declensions", dcById);
  if (place) restoreFilters(DC, place, { topic: declensionTopics, case: CASES, difficulty: DIFFICULTIES, status: STATUSES });
  syncDeclSelects(); buildDeclQueue(false, place);
  if (place && !DC.queue.length) { DC.filters.status = "all"; syncDeclSelects(); buildDeclQueue(false, place); }
}
function setDeclFilterPanel(open) {
  const p = $("#dcFilterPanel"), b = $("#dcFilterBtn"); if (!p || !b) return;
  p.classList.toggle("hidden", !open);
  b.setAttribute("aria-expanded", String(open));
}
function syncDeclSelects() {
  Object.keys(DC_SELECTS).forEach(k => { const el = $(DC_SELECTS[k]); if (el) el.value = DC.filters[k]; });
}
function clearDeclFilters() {
  DC.filters = DC_FILTERS(); DC.shuffled = false;
  syncDeclSelects(); buildDeclQueue(true);
}
/* Open the Declensions tab with the given filters (used by Progress). */
function practiceDeclensions(filters) {
  showTab("declensions");   // first: opening the tab restores the saved filters
  DC.filters = Object.assign(DC_FILTERS(), filters); DC.shuffled = false;
  syncDeclSelects(); buildDeclQueue(true);
}
function updateDeclSummary() {
  const f = DC.filters, chips = [];
  if (f.topic !== "all") chips.push(["topic", topicLabel(f.topic)]);
  if (f.case !== "all") chips.push(["case", caseLabel(f.case)]);
  if (f.difficulty !== "all") chips.push(["difficulty", diffLabel(f.difficulty)]);
  if (f.status !== "all") chips.push(["status", t("status." + f.status)]);
  $("#dcFilterCount").textContent = chips.length ? " (" + chips.length + ")" : "";
  $("#dcFilterBtn").classList.toggle("has-filters", chips.length > 0);
  if (DC.shuffled) chips.push(["shuffle", t("g.shuffled")]);
  $("#dcActive").innerHTML = (chips.length
    ? chips.map(c => '<button type="button" class="g-chip" data-unfilter="' + c[0] + '" title="' + esc(t("g.removeFilter")) + '">' + esc(c[1]) + ' <span aria-hidden="true">×</span></button>').join("") +
      '<button type="button" class="btn ghost sm g-clear" id="dcClearF">' + esc(t("g.clear")) + '</button>'
    : '<span class="muted">' + esc(t("g.allExercises")) + '</span>') +
    '<span class="muted g-n">· ' + DC.queue.length + '</span>';
}
document.addEventListener("click", e => {
  const p = $("#dcFilterPanel");
  if (!p || p.classList.contains("hidden") || e.target.closest("#dcFilterPanel, #dcFilterBtn")) return;
  setDeclFilterPanel(false);
});

/* focus: true only after the user moved to another exercise, so opening the tab never scrolls or opens the phone keyboard */
function buildDeclQueue(focus, place) {
  const f = DC.filters;
  const list = DB.declensions.filter(ex =>
    (f.topic === "all" || (ex.topic || "Other") === f.topic) &&
    (f.case === "all" || declensionCases(ex).indexOf(f.case) >= 0) &&
    (f.difficulty === "all" || ex.difficulty === f.difficulty));
  fillQueue(DC, list, declensionStatus, place);
  updateDeclSummary();
  loadDeclCard(focus);
}
function loadDeclCard(focus) {
  const ex = dcById[DC.queue[DC.pos]];
  DC.cs = ex ? { id: ex.id, checked: false, mcOrder: null } : null;
  if (ex && ex.type === "mc") DC.cs.mcOrder = shuffleArr(ex.options.map((_, i) => i));
  saveResume("declensions", DC); saveState();
  renderDeclCard(focus);
  renderDeclDots();
  renderDeclCounts();
}
function renderDeclCounts() {
  const s = DC.session;
  $("#dcSession").textContent = s.answered ? t("g.session", { c: s.correct, n: s.answered }) : "";
  const correct = declensionCount("correct"), missed = declensionCount("missed");
  $("#dcCounts").textContent = t("g.counts", { c: correct, m: missed, n: DB.declensions.length - correct - missed });
}
function renderDeclDots() {
  $("#dcDots").innerHTML = DC.queue.map((id, i) => {
    const label = (i + 1) + ". " + topicLabel(dcById[id].topic) + " (" + t("status." + declensionStatus(id)) + ")";
    return '<button type="button" class="dot s-' + declensionStatus(id) + (i === DC.pos ? " current" : "") + '" data-i="' + i + '" title="' + esc(label) + '" aria-label="' + esc(label) + '"' + (i === DC.pos ? ' aria-current="true"' : "") + '></button>';
  }).join("");
}

/* Fill-in table: strings are given forms, { pre, answers } are inputs */
function declTableHTML(ex) {
  const cols = ex.table.columns;
  let n = 0;
  return '<div class="dc-scroll"><table class="dc-table dc-fill"><thead><tr><td></td>' + cols.map(c => '<th scope="col">' + declHeadHTML(c) + '</th>').join("") + '</tr></thead><tbody>' +
    ex.table.rows.map(r => '<tr><th scope="row">' + declHeadHTML(r.head) + '</th>' + arr(r.cells).map((c, ci) => {
      if (!isObj(c)) return '<td lang="de" data-h="' + declHeadHTML(cols[ci]) + '">' + esc(c) + '</td>';
      const label = declHeadHTML(r.head) + ", " + declHeadHTML(cols[ci]) + (c.pre ? ": " + esc(c.pre) : "");
      return '<td lang="de" data-h="' + declHeadHTML(cols[ci]) + '">' + (c.pre ? '<span class="dc-pre">' + esc(c.pre) + '</span> ' : "") +
        '<input type="text" class="dc-cell" data-n="' + (n++) + '" aria-label="' + label + '" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"><span class="dc-fix"></span></td>';
    }).join("") + '</tr>').join("") + '</tbody></table></div>';
}

function renderDeclCard(focus) {
  const box = $("#dcCard");
  const ex = DC.cs ? dcById[DC.cs.id] : null;
  if (!ex) {
    box.innerHTML = '<div class="card"><p>' + esc(DC.filters.status === "missed" ? t("g.noMissed") : t("g.noMatch")) + '</p><button class="btn" type="button" id="dcClear">' + esc(t("g.clearFilters")) + '</button></div>';
    $("#dcClear").addEventListener("click", clearDeclFilters);
    return;
  }
  const rec = state.declensions[ex.id];
  const option = (v, k, label) => '<button type="button" class="btn mc-opt" data-v="' + esc(v) + '" lang="' + (ex.type === "mc" ? "de" : esc(LANG)) + '"><span class="key">' + (k + 1) + '</span>' + esc(label) + '</button>';
  let inputHTML = "";
  if (ex.type === "gap" || ex.type === "decl") {
    inputHTML = '<div class="row"><input type="text" class="gap-input" id="dcInput" lang="de" aria-label="' + esc(t("g.answerPh")) + '" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(t("g.answerPh")) + '"></div>' +
      '<div class="charbar-wrap">' + charBarHTML() + '</div>';
  } else if (ex.type === "table") {
    inputHTML = declTableHTML(ex) + '<div class="charbar-wrap">' + charBarHTML() + '</div>';
  } else {
    inputHTML = '<div class="mc-options" id="dcMc">' + (ex.type === "mc"
      ? DC.cs.mcOrder.map((oi, k) => option(oi, k, ex.options[oi])).join("")
      : CASES.map((c, k) => option(c, k, caseLabel(c))).join("")) + '</div>';
  }
  const typed = ex.type !== "mc" && ex.type !== "case";
  box.innerHTML =
    '<div class="card">' +
      '<div class="ex-meta"><span class="badge accent">' + esc(topicLabel(ex.topic)) + '</span><span class="badge ' + esc(ex.difficulty) + '">' + esc(diffLabel(ex.difficulty)) + '</span>' +
      '<span class="small muted">' + esc(t("type." + ex.type)) + '</span><span class="spacer"></span>' +
      (rec ? '<span class="small muted">' + esc(t("g.attempts", { a: rec.attempts, c: rec.correct })) + '</span>' : '') +
      '<span class="small muted">' + (DC.pos + 1) + ' / ' + DC.queue.length + '</span></div>' +
      '<p class="instruction">' + esc(ex.instruction ? loc(ex.instruction) : t("instr." + ex.type)) + '</p>' +
      '<div class="ex-question" lang="de">' + (ex.type === "case" ? fmt(ex.question) : questionHTML(ex)) + '</div>' +
      inputHTML +
      '<div class="ex-actions">' +
        '<button type="button" class="btn" id="dcPrev"' + (DC.pos === 0 ? " disabled" : "") + '>' + esc(t("g.prev")) + '</button>' +
        (typed ? '<button type="button" class="btn primary" id="dcCheck">' + esc(t("g.check")) + '</button>' : "") +
        '<button type="button" class="btn" id="dcNext"' + (DC.pos >= DC.queue.length - 1 ? " disabled" : "") + '>' + esc(t("g.next")) + '</button>' +
        '<span class="spacer"></span><span class="small muted key-hint">' + esc(t("g.enterHint")) + '</span>' +
      '</div>' +
      '<div id="dcFeedback" role="status"></div>' +
    '</div>';

  $("#dcPrev").addEventListener("click", () => { if (DC.pos > 0) { DC.pos--; loadDeclCard(true); } });
  $("#dcNext").addEventListener("click", nextDecl);
  if (typed) {
    $("#dcCheck").addEventListener("click", checkDecl);
    const first = $("#dcInput") || $(".dc-cell", box);
    lastTextField = first;
    if (focus) first.focus();
  } else {
    $("#dcMc").addEventListener("click", e => { const b = e.target.closest(".mc-opt"); if (b) checkDeclOption(b.dataset.v); });
  }
}
function nextDecl() { if (DC.pos < DC.queue.length - 1) { DC.pos++; loadDeclCard(true); } else if (DC.queue.length) toast(t("g.endOfSet")); }

function recordDecl(id, ok) {
  const r = state.declensions[id] || { attempts: 0, correct: 0 };
  r.attempts++; if (ok) r.correct++;
  r.last = ok; r.ts = Date.now();
  state.declensions[id] = r;
  DC.session.answered++; if (ok) DC.session.correct++;
  saveResume("declensions", DC);
  saveState();
  renderDeclDots(); renderDeclCounts();
}
function showDeclFeedback(ex, ok, o) {
  let html = '<div class="feedback ' + (ok ? (o.note ? "info" : "ok") : "bad") + '"><div class="fb-title">' + esc(ok ? t("g.correct") : t("g.notQuite")) + '</div>';
  if (o.note) html += '<p>' + esc(o.note) + '</p>';
  if (o.cells) html += '<p>' + esc(o.cells) + '</p>';
  if (ok) html += otherAnswersHTML(ex, [o.user || ""]).replace(/^(.+)$/, "<p>$1</p>");
  if (!ok && o.right) html += '<p>' + esc(t("g.correctAnswer")) + ' <strong lang="de">' + esc(o.right) + '</strong> ' + otherAnswersHTML(ex, [o.right]) + '</p>' +
    '<p class="small">' + esc(t("g.yourAnswer")) + ' <span lang="de">' + esc(o.user) + '</span></p>';
  html += translationHTML(ex) + '<div><strong>' + esc(t("g.why")) + '</strong> ' + fmt(ex.explanation) + '</div></div>';
  $("#dcFeedback").innerHTML = html;
  const chk = $("#dcCheck"); if (chk) chk.disabled = true;
  // a clicked button is now disabled and would swallow the keyboard: move on to "Next", so Enter continues
  const el = document.activeElement;
  if (!el || el === document.body || el.tagName === "BUTTON") $("#dcNext").focus({ preventScroll: true });
}
function checkDecl() {
  if (!DC.cs || DC.cs.checked) return;
  const ex = dcById[DC.cs.id];
  if (ex.type === "table") { checkDeclTable(ex); return; }
  if (ex.type !== "gap" && ex.type !== "decl") return;
  const inp = $("#dcInput"), res = compareText(inp.value, ex.answers);
  if (res.status === "empty") { toast(t("g.typeFirst")); inp.focus(); return; }
  const ok = res.status === "correct";
  inp.readOnly = true;
  inp.classList.add(ok ? "is-ok" : "is-bad");
  DC.cs.checked = true;
  recordDecl(ex.id, ok);
  showDeclFeedback(ex, ok, { note: res.note || null, right: ex.answers[0], user: inp.value });
}
/* The table counts as correct only when every cell is right; wrong cells show the right form next to them. */
function checkDeclTable(ex) {
  const inputs = $$("#dcCard .dc-cell"), blanks = declensionBlanks(ex);
  const empty = inputs.filter(i => !normalizeAnswer(i.value));
  if (empty.length) { toast(t("dc.fillAll", { n: empty.length })); empty[0].focus(); return; }
  let good = 0, note = null;
  inputs.forEach((inp, i) => {
    const res = compareText(inp.value, blanks[i].answers), ok = res.status === "correct";
    if (ok) { good++; note = note || res.note || null; }
    else inp.parentNode.querySelector(".dc-fix").textContent = "→ " + blanks[i].answers[0];
    inp.readOnly = true;
    inp.setAttribute("aria-invalid", String(!ok));
    inp.classList.add(ok ? "is-ok" : "is-bad");
  });
  const all = good === inputs.length;
  DC.cs.checked = true;
  recordDecl(ex.id, all);
  showDeclFeedback(ex, all, { note: note, cells: t("dc.cells", { c: good, n: inputs.length }) });
}
function checkDeclOption(v) {
  if (!DC.cs || DC.cs.checked) return;
  const ex = dcById[DC.cs.id], right = String(ex.correct), ok = v === right;
  const text = x => (ex.type === "mc" ? ex.options[Number(x)] : caseLabel(x));
  DC.cs.checked = true;
  $$("#dcMc .mc-opt").forEach(b => {
    if (b.dataset.v === right) b.classList.add("correct");
    else if (b.dataset.v === v) b.classList.add("wrong");
    b.disabled = true;
  });
  recordDecl(ex.id, ok);
  showDeclFeedback(ex, ok, { right: text(right), user: text(v) });
}

document.addEventListener("keydown", e => {
  if (currentTab !== "declensions" || !DC.cs || e.ctrlKey || e.metaKey || e.altKey) return;
  const el = e.target, tag = (el.tagName || "").toUpperCase();
  if (tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON" || tag === "SUMMARY" || tag === "A") return;
  const ex = dcById[DC.cs.id];
  if (e.key === "Enter") {
    e.preventDefault();
    if (DC.cs.checked) { nextDecl(); return; }
    if (ex.type === "table" && el.classList.contains("dc-cell")) {
      const cells = $$("#dcCard .dc-cell"), from = cells.indexOf(el);
      const next = cells.slice(from + 1).concat(cells.slice(0, from)).find(i => !i.value.trim());
      if (next && el.value.trim()) { next.focus(); return; }
    }
    checkDecl();
  } else if ((ex.type === "mc" || ex.type === "case") && !DC.cs.checked && /^[1-9]$/.test(e.key) && tag !== "INPUT") {
    const b = $$("#dcMc .mc-opt")[Number(e.key) - 1];
    if (b) checkDeclOption(b.dataset.v);
  }
});

/* =====================================================================
   LISTENING MODULE
   Audio comes from the item itself, best first:
     1. "audioSrc": a file such as audio/l-001.mp3 next to the HTML
     2. "audioBase64": optional fallback, an MP3 embedded as Base64
   If neither plays, the item shows a short note and the local file loader.
   ===================================================================== */
const L = { currentId: null, answers: {}, checked: false, showTranscript: false, audioURL: null, mode: "none", srcLabel: "", rate: 0.95 };
(function loadPlayerPrefs() {
  try { const p = JSON.parse(localStorage.getItem(PLAYER_PREFS_KEY) || "{}"); if (SPEED_OPTIONS.indexOf(p.rate) >= 0) L.rate = p.rate; } catch (e) { /* ignore */ }
})();
function savePlayerPrefs() {
  try { localStorage.setItem(PLAYER_PREFS_KEY, JSON.stringify({ rate: L.rate })); } catch (e) { /* ignore */ }
}
function audioSources(item) {
  const out = [];
  if (item.audioSrc) {
    const a = String(item.audioSrc);
    out.push({ url: a, label: a.startsWith("data:") ? "embedded" : a });
  }
  if (item.audioBase64) {
    const b = String(item.audioBase64).replace(/\s+/g, "");
    out.push({ url: b.startsWith("data:") ? b : "data:audio/mpeg;base64," + b, label: "embedded" });
  }
  return out;
}
const REAL_AUDIO_SEARCHES = [
  { label: "DW – Nicos Weg B1 (full video course)", query: "DW Nicos Weg B1" },
  { label: "Easy German – street interviews", query: "Easy German interview" },
  { label: "Goethe-Zertifikat B1 Hören Modellsatz", query: "Goethe-Zertifikat B1 Hören Modellsatz" },
  { label: "DW – Langsam gesprochene Nachrichten", query: "DW langsam gesprochene Nachrichten" },
  { label: "Deutsch hören B1 – everyday dialogues", query: "Deutsch hören B1 Dialoge Alltag" }
];
function fmtTime(s) { if (!isFinite(s)) return "0:00"; s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
function playerStatus(msg) { const s = $("#lStatus"); if (s) s.textContent = msg; }
function stopListeningAudio() { ["#lMainAudio", "#lAudio"].forEach(sel => { const a = $(sel); if (a && !a.paused) a.pause(); }); }

function renderListening() {
  $("#tab-listening").innerHTML =
    '<div class="section-head"><h2>' + esc(t("nav.listening")) + '</h2><p class="muted">' + esc(t("l.intro")) + '</p></div>' +
    '<div class="two-col"><div class="item-list" id="lList"></div><div id="lMain"></div></div>';
  renderListeningList();
  openListening(L.currentId || resumeId("listening") || (DB.listening[0] && DB.listening[0].id));
}

function renderListeningList() {
  $("#lList").innerHTML = DB.listening.map(item => {
    const rec = state.listening[item.id];
    return '<button type="button" class="item-btn' + (item.id === L.currentId ? " active" : "") + '" data-id="' + esc(item.id) + '">' +
      '<span class="t">' + esc(loc(item.title)) + '</span>' +
      '<span class="row"><span class="badge">' + esc(t("kind." + item.kind)) + '</span><span class="badge ' + esc(item.difficulty) + '" data-diff="' + esc(item.difficulty) + '">' + esc(diffLabel(item.difficulty)) + '</span>' +
      '<span class="small muted">' + esc(rec ? t("l.best", { b: rec.best, n: item.questions.length }) : t("l.notDone")) + '</span></span></button>';
  }).join("");
  $$("#lList .item-btn").forEach(b => b.addEventListener("click", () => openListening(b.dataset.id)));
}

function updatePlayerButtons() {
  const play = $("#lPlay"), pause = $("#lPause"), a = $("#lMainAudio");
  if (!play || !pause || !a) return;
  const playing = !a.paused && !a.ended;
  play.textContent = a.currentTime > 0 && !playing && !a.ended ? t("l.resume") : t("l.play");
  pause.disabled = L.mode !== "audio" || !playing;
}

/* Switch the player between "loading", recorded "audio" and "none". */
function setListeningMode(item, mode) {
  if (item.id !== L.currentId) return;
  L.mode = mode;
  $("#lMainAudio").classList.toggle("hidden", mode !== "audio");
  $("#lNoAudio").classList.toggle("hidden", mode !== "none");
  ["#lPlay", "#lPause", "#lStop", "#lRepeat"].forEach(s => { $(s).disabled = mode !== "audio"; });
  $("#lSource").textContent = mode === "audio" ? t("l.recorded", { src: L.srcLabel === "embedded" ? t("l.embedded") : L.srcLabel }) : mode === "loading" ? t("l.loading") : "";
  updatePlayerButtons();
  if (mode !== "loading") playerStatus(mode === "none" ? t("l.noAudio") : t("l.ready"));
}

function openListening(id) {
  const item = DB.listening.find(l => l.id === id);
  if (!item) { $("#lMain").innerHTML = '<div class="card">' + esc(t("l.none")) + '</div>'; return; }
  stopListeningAudio();
  L.currentId = id; L.answers = {}; L.checked = false; L.showTranscript = false; L.mode = "loading";
  state.resume.listening = { id: id }; saveState();
  $$("#lList .item-btn").forEach(b => b.classList.toggle("active", b.dataset.id === id));
  const rec = state.listening[id];
  $("#lMain").innerHTML =
    '<div class="card">' +
      '<div class="ex-meta"><span class="badge accent">' + esc(topicLabel(item.topic)) + '</span><span class="badge">' + esc(t("kind." + item.kind)) + '</span><span class="badge ' + esc(item.difficulty) + '">' + esc(diffLabel(item.difficulty)) + '</span>' +
      '<span class="spacer"></span>' + (rec ? '<span class="small muted">' + esc(t("l.attemptsBest", { a: rec.attempts, b: rec.best, n: item.questions.length })) + '</span>' : '') + '</div>' +
      '<h3>' + esc(loc(item.title)) + '</h3><p class="muted">' + esc(loc(item.situation)) + '</p>' +
      '<div class="player">' +
        '<div class="grp"><button type="button" class="btn primary" id="lPlay">' + esc(t("l.play")) + '</button><button type="button" class="btn" id="lPause" disabled>' + esc(t("l.pause")) + '</button>' +
        '<button type="button" class="btn" id="lStop">' + esc(t("l.stop")) + '</button><button type="button" class="btn" id="lRepeat" title="' + esc(t("l.back5Tip")) + '">' + esc(t("l.back5")) + '</button></div>' +
        '<div class="grp"><span class="small muted">' + esc(t("l.speed")) + '</span>' + SPEED_OPTIONS.map(r => '<button type="button" class="btn sm' + (L.rate === r ? " on" : "") + '" data-rate="' + r + '">' + r + 'x</button>').join("") + '</div>' +
        '<span class="player-status" id="lStatus">' + esc(t("l.ready")) + '</span>' +
      '</div>' +
      '<audio id="lMainAudio" class="main-audio hidden" controls preload="metadata"></audio>' +
      '<p class="small muted" id="lSource"></p>' +
      '<div class="note small hidden" id="lNoAudio">' + esc(item.audioSrc && !String(item.audioSrc).startsWith("data:") ? t("l.fileMissing", { src: item.audioSrc }) : t("l.noAudioText")) + ' <label class="btn sm" for="lFile">' + esc(t("l.loadFile")) + '</label></div>' +
    '</div>' +
    '<div class="card"><h3>' + esc(t("l.questions")) + '</h3><div id="lQuestions"></div>' +
      '<div class="ex-actions"><button type="button" class="btn primary" id="lCheck">' + esc(t("l.checkAnswers")) + '</button><button type="button" class="btn" id="lRetry">' + esc(t("l.tryAgain")) + '</button>' +
      '<button type="button" class="btn" id="lTrans" disabled title="' + esc(t("l.transcriptTip")) + '">' + esc(t("l.showTranscript")) + '</button><span class="spacer"></span><span id="lScore" class="small"></span></div>' +
    '</div>' +
    '<div class="card hidden" id="lTranscriptCard"><h3>' + esc(t("l.transcript")) + '</h3><div class="transcript" id="lTranscript" lang="de"></div></div>' +
    '<div class="card real-audio"><h3>' + esc(t("l.realTitle")) + '</h3>' +
      '<p class="small muted">' + esc(t("l.realText")) + '</p>' +
      '<div class="row"><label class="btn" for="lFile">' + esc(t("l.loadFile")) + '</label><input type="file" id="lFile" accept="audio/*,.mp3,.wav,.m4a,.ogg" class="visually-hidden">' +
      '<span class="small muted" id="lFileName">' + esc(t("l.noFile")) + '</span><span class="spacer"></span>' +
      '<span class="small muted">' + esc(t("l.speed")) + '</span><select id="lFileRate">' + SPEED_OPTIONS.map(r => '<option value="' + r + '"' + (r === 1 ? " selected" : "") + '>' + r + 'x</option>').join("") + '</select></div>' +
      '<audio id="lAudio" controls preload="metadata" class="hidden"></audio>' +
      '<div class="small muted yt-title">' + esc(t("l.ytTitle")) + '</div>' + ytLinksHTML(REAL_AUDIO_SEARCHES) +
    '</div>';

  // ---- recorded audio (audio/ file first, then the optional Base64 fallback) ----
  const main = $("#lMainAudio");
  const sources = audioSources(item);
  let srcIdx = -1, loaded = false, failed = false;
  const tryNextSource = () => {
    srcIdx++; loaded = false; failed = false;
    if (srcIdx >= sources.length) { main.removeAttribute("src"); setListeningMode(item, "none"); return; }
    const attempt = srcIdx;
    L.srcLabel = sources[srcIdx].label;
    setListeningMode(item, "loading");
    main.src = sources[srcIdx].url;
    // iOS/Android may not preload anything before a tap: if this source has not failed after 2.5 s, trust it
    setTimeout(() => { if (L.currentId === item.id && srcIdx === attempt && L.mode === "loading" && !failed) { setListeningMode(item, "audio"); playerStatus(t("l.readyTap")); } }, 2500);
  };
  main.addEventListener("loadedmetadata", () => { loaded = true; if (L.currentId === item.id) { main.playbackRate = L.rate; setListeningMode(item, "audio"); playerStatus(t("l.ready") + " · " + fmtTime(main.duration)); } });
  main.addEventListener("error", () => { if (L.currentId !== item.id || srcIdx < 0 || srcIdx >= sources.length || !main.getAttribute("src")) return; failed = true; if (!loaded) tryNextSource(); });
  ["play", "pause", "ended"].forEach(ev => main.addEventListener(ev, updatePlayerButtons));
  main.addEventListener("play", () => { const la = $("#lAudio"); if (la && !la.paused) la.pause(); });
  main.addEventListener("timeupdate", () => { if (L.mode === "audio") playerStatus(fmtTime(main.currentTime) + " / " + fmtTime(main.duration) + " · " + L.rate + "x"); });
  const markRate = () => $$("[data-rate]", $("#lMain")).forEach(x => x.classList.toggle("on", Number(x.dataset.rate) === L.rate));
  main.addEventListener("ratechange", () => { if (Math.abs(main.playbackRate - L.rate) > 0.001 && SPEED_OPTIONS.indexOf(main.playbackRate) >= 0) { L.rate = main.playbackRate; savePlayerPrefs(); markRate(); } });
  if (sources.length) tryNextSource(); else setListeningMode(item, "none");

  // ---- controls ----
  $("#lPlay").addEventListener("click", () => {
    if (L.mode !== "audio") return;
    if (main.ended) main.currentTime = 0;
    const p = main.play(); if (p && p.catch) p.catch(() => toast(t("l.tapPlay")));
  });
  $("#lPause").addEventListener("click", () => main.pause());
  $("#lStop").addEventListener("click", () => { main.pause(); main.currentTime = 0; updatePlayerButtons(); playerStatus(t("l.stopped")); });
  $("#lRepeat").addEventListener("click", () => { main.currentTime = Math.max(0, main.currentTime - 5); if (main.paused) main.play(); });
  $$("[data-rate]", $("#lMain")).forEach(b => b.addEventListener("click", () => {
    L.rate = Number(b.dataset.rate); savePlayerPrefs(); main.playbackRate = L.rate; markRate();
  }));
  $("#lCheck").addEventListener("click", () => checkListening(item));
  $("#lRetry").addEventListener("click", () => openListening(item.id));
  $("#lTrans").addEventListener("click", () => {
    L.showTranscript = !L.showTranscript;
    $("#lTranscriptCard").classList.toggle("hidden", !L.showTranscript);
    $("#lTrans").textContent = L.showTranscript ? t("l.hideTranscript") : t("l.showTranscript");
  });
  $("#lTranscript").innerHTML = item.script.map(ln => '<div class="t-line"><b>' + esc(ln.speaker) + ':</b>' + esc(ln.text) + '</div>').join("");

  // ---- local audio file player ----
  const audio = $("#lAudio");
  $("#lFile").addEventListener("change", e => {
    const f = e.target.files && e.target.files[0]; if (!f) return;
    if (L.audioURL) URL.revokeObjectURL(L.audioURL);
    L.audioURL = URL.createObjectURL(f);
    main.pause();
    audio.src = L.audioURL; audio.classList.remove("hidden");
    audio.playbackRate = Number($("#lFileRate").value) || 1;
    $("#lFileName").textContent = f.name;
    audio.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
  $("#lFileRate").addEventListener("change", e => { audio.playbackRate = Number(e.target.value) || 1; });
  audio.addEventListener("play", () => main.pause());
  audio.addEventListener("loadedmetadata", () => { audio.playbackRate = Number($("#lFileRate").value) || 1; });
  renderListeningQuestions(item);
}

function renderListeningQuestions(item) {
  const box = $("#lQuestions");
  box.innerHTML = item.questions.map((q, qi) => {
    const opts = q.type === "tf"
      ? [["true", t("l.true")], ["false", t("l.false")]]
      : q.options.map((o, oi) => [String(oi), String.fromCharCode(97 + oi) + ") " + o]);
    return '<div class="question" data-q="' + qi + '"><div class="q-text" lang="de">' + (qi + 1) + '. ' + esc(q.type === "tf" ? q.statement : q.question) + '</div>' +
      '<div class="q-opts">' + opts.map(o => '<button type="button" class="btn sm" lang="de" data-v="' + o[0] + '">' + esc(o[1]) + '</button>').join("") + '</div><div class="q-fb"></div></div>';
  }).join("");
  box.onclick = e => {
    const b = e.target.closest(".q-opts .btn"); if (!b || L.checked) return;
    const qd = b.closest(".question");
    L.answers[Number(qd.dataset.q)] = b.dataset.v;
    $$(".q-opts .btn", qd).forEach(x => x.classList.toggle("on", x === b));
  };
}

function checkListening(item) {
  if (L.checked) return;
  const missing = item.questions.length - Object.keys(L.answers).length;
  if (missing > 0) { toast(t("l.answerAll", { n: missing })); return; }
  L.checked = true;
  let score = 0;
  item.questions.forEach((q, qi) => {
    const qd = $('#lQuestions .question[data-q="' + qi + '"]');
    const correctVal = String(q.correct);
    const ok = L.answers[qi] === correctVal;
    if (ok) score++;
    $$(".q-opts .btn", qd).forEach(b => {
      b.disabled = true; b.classList.remove("on");
      if (b.dataset.v === correctVal) b.classList.add("correct");
      else if (b.dataset.v === L.answers[qi]) b.classList.add("wrong");
    });
    const correctLabel = q.type === "tf" ? t(q.correct ? "l.true" : "l.false") : q.options[q.correct];
    $(".q-fb", qd).innerHTML = '<div class="q-expl ' + (ok ? "ok" : "bad") + '">' + (ok ? "✓ " : "✗ " + esc(t("g.correctAnswer")) + ' <strong lang="de">' + esc(correctLabel) + "</strong>. ") + fmt(q.explanation) + '</div>';
  });
  const rec = state.listening[item.id] || { attempts: 0, best: 0 };
  rec.attempts++; rec.last = score; rec.best = Math.max(rec.best || 0, score); rec.completed = true; rec.ts = Date.now();
  state.listening[item.id] = rec; saveState();
  $("#lScore").innerHTML = '<strong>' + esc(t("l.score", { s: score, n: item.questions.length })) + '</strong>';
  $("#lTrans").disabled = false;
  renderListeningList();
}

/* =====================================================================
   READING MODULE (Lesen)
   Items live in EXERCISE_DB.reading (see the READING schema at the top of
   data/exercises.js). Question types: tf (richtig/falsch), yn (ja/nein),
   mc (a/b/c), match (texts A, B, C … and optionally 0) and short (typed
   answer, checked with the same tolerant compareText() as grammar).
   Progress is stored like listening: state.reading[id] = { attempts, best, last, completed, ts }.
   ===================================================================== */
const RD = { currentId: null, answers: {}, checked: false };
function readingWordCount(item) {
  return item.texts.reduce((n, tx) => n + countWords(String(tx.heading || "").replace(/\*\*/g, "")) + countWords(String(tx.body || "").replace(/\*\*/g, "")), 0);
}
function readingMatchLabels(item) {
  const labels = item.texts.map(tx => tx.label).filter(Boolean).map(String);
  return item.matchNone ? labels.concat("0") : labels;
}
/* German text body: blank line = new paragraph; **bold** and single line breaks are kept. */
function readingBodyHTML(body) {
  return String(body || "").split(/\n{2,}/).map(p => '<p>' + fmt(p) + '</p>').join("");
}

function renderReading() {
  $("#tab-reading").innerHTML =
    '<div class="section-head"><h2>' + esc(t("nav.reading")) + '</h2><p class="muted">' + esc(t("rd.intro")) + '</p></div>' +
    '<div class="two-col"><div class="item-list" id="rdList"></div><div id="rdMain"></div></div>';
  renderReadingList();
  openReading(RD.currentId || resumeId("reading") || (DB.reading[0] && DB.reading[0].id));
}

function renderReadingList() {
  $("#rdList").innerHTML = DB.reading.map(item => {
    const rec = state.reading[item.id];
    return '<button type="button" class="item-btn' + (item.id === RD.currentId ? " active" : "") + '" data-id="' + esc(item.id) + '">' +
      '<span class="t">' + esc(loc(item.title)) + '</span>' +
      '<span class="row"><span class="badge">' + esc(t("rtype." + item.textType)) + '</span><span class="badge ' + esc(item.difficulty) + '" data-diff="' + esc(item.difficulty) + '">' + esc(diffLabel(item.difficulty)) + '</span>' +
      '<span class="small muted">' + esc(rec ? t("rd.best", { b: rec.best, n: item.questions.length }) : t("rd.notDone")) + '</span></span></button>';
  }).join("");
  $$("#rdList .item-btn").forEach(b => b.addEventListener("click", () => openReading(b.dataset.id)));
}

function openReading(id) {
  const item = DB.reading.find(r => r.id === id);
  if (!item) { $("#rdMain").innerHTML = '<div class="card">' + esc(t("rd.none")) + '</div>'; return; }
  RD.currentId = id; RD.answers = {}; RD.checked = false;
  state.resume.reading = { id: id }; saveState();
  $$("#rdList .item-btn").forEach(b => b.classList.toggle("active", b.dataset.id === id));
  const rec = state.reading[id];
  const isAds = item.texts.length > 1 && item.texts.every(tx => tx.label);
  const types = Array.from(new Set(item.questions.map(q => q.type)));
  const textsHTML = item.texts.map(tx =>
    '<div class="rd-text' + (tx.label ? " labeled" : "") + '" lang="de">' +
      (tx.label ? '<span class="rd-label">' + esc(tx.label) + '</span>' : '') +
      (tx.heading ? '<h4>' + fmt(tx.heading) + '</h4>' : '') + readingBodyHTML(tx.body) +
    '</div>').join("");
  const gloss = Array.isArray(item.glossary) && item.glossary.length
    ? '<details class="card rd-glossary"><summary><h3>' + esc(t("rd.glossary")) + '</h3></summary><dl>' +
        item.glossary.map(g => '<dt lang="de">' + esc(g.de) + '</dt><dd>' + esc(loc(g)) + '</dd>').join("") +
      '</dl></details>'
    : '';
  $("#rdMain").innerHTML =
    '<div class="card">' +
      '<div class="ex-meta"><span class="badge accent">' + esc(topicLabel(item.topic)) + '</span><span class="badge">' + esc(t("rtype." + item.textType)) + '</span><span class="badge ' + esc(item.difficulty) + '">' + esc(diffLabel(item.difficulty)) + '</span>' +
      '<span class="small muted">' + esc(t("rd.words", { n: readingWordCount(item) })) + '</span>' +
      '<span class="spacer"></span>' + (rec ? '<span class="small muted">' + esc(t("rd.attemptsBest", { a: rec.attempts, b: rec.best, n: item.questions.length })) + '</span>' : '') + '</div>' +
      '<h3>' + esc(loc(item.title)) + '</h3>' +
      types.map(ty => '<p class="muted small">' + esc(t("rd.task." + ty)) + '</p>').join("") +
      '<div class="rd-texts' + (isAds ? " rd-grid" : "") + '">' + textsHTML + '</div>' +
    '</div>' +
    gloss +
    '<div class="card"><h3>' + esc(t("rd.questions")) + '</h3><div id="rdQuestions"></div>' +
      '<div class="ex-actions"><button type="button" class="btn primary" id="rdCheck">' + esc(t("rd.check")) + '</button><button type="button" class="btn" id="rdRetry">' + esc(t("rd.tryAgain")) + '</button>' +
      '<span class="spacer"></span><span id="rdScore" class="small"></span></div>' +
    '</div>';
  $("#rdCheck").addEventListener("click", () => checkReading(item));
  $("#rdRetry").addEventListener("click", () => openReading(item.id));
  renderReadingQuestions(item);
}

function readingOptions(item, q) {
  if (q.type === "tf") return [["true", t("l.true")], ["false", t("l.false")]];
  if (q.type === "yn") return [["true", t("rd.yes")], ["false", t("rd.no")]];
  if (q.type === "mc") return q.options.map((o, oi) => [String(oi), String.fromCharCode(97 + oi) + ") " + o]);
  if (q.type === "match") return readingMatchLabels(item).map(l => [l, l === "0" ? t("rd.noMatch") : l]);
  return [];
}

function renderReadingQuestions(item) {
  const box = $("#rdQuestions");
  box.innerHTML = item.questions.map((q, qi) => {
    const text = q.type === "mc" || q.type === "short" ? q.question : q.statement;
    const body = q.type === "short"
      ? '<div class="row"><input type="text" class="gap-input rd-input" data-q="' + qi + '" lang="de" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(t("rd.shortPh")) + '"></div>'
      : '<div class="q-opts' + (q.type === "match" ? " rd-match" : "") + '">' + readingOptions(item, q).map(o => '<button type="button" class="btn sm" lang="de" data-v="' + esc(o[0]) + '">' + esc(o[1]) + '</button>').join("") + '</div>';
    return '<div class="question" data-q="' + qi + '"><div class="q-text" lang="de">' + (qi + 1) + '. ' + esc(text) + '</div>' + body + '<div class="q-fb"></div></div>';
  }).join("") + (item.questions.some(q => q.type === "short") ? charBarHTML() : "");
  box.onclick = e => {
    const b = e.target.closest(".q-opts .btn"); if (!b || RD.checked) return;
    const qd = b.closest(".question");
    RD.answers[Number(qd.dataset.q)] = b.dataset.v;
    $$(".q-opts .btn", qd).forEach(x => x.classList.toggle("on", x === b));
  };
  box.oninput = e => {
    const inp = e.target.closest(".rd-input"); if (!inp || RD.checked) return;
    const qi = Number(inp.dataset.q);
    if (inp.value.trim()) RD.answers[qi] = inp.value; else delete RD.answers[qi];
  };
  box.onkeydown = e => { if (e.key === "Enter" && e.target.closest(".rd-input")) { e.preventDefault(); checkReading(item); } };
}

function checkReading(item) {
  if (RD.checked) return;
  const missing = item.questions.length - Object.keys(RD.answers).length;
  if (missing > 0) { toast(t("rd.answerAll", { n: missing })); return; }
  RD.checked = true;
  let score = 0;
  item.questions.forEach((q, qi) => {
    const qd = $('#rdQuestions .question[data-q="' + qi + '"]');
    let ok, correctLabel, note = "";
    if (q.type === "short") {
      const inp = $(".rd-input", qd);
      const res = compareText(RD.answers[qi], q.answers);
      ok = res.status === "correct"; if (res.note) note = res.note;
      inp.disabled = true; inp.classList.add(ok ? "is-ok" : "is-bad");
      correctLabel = q.answers[0];
    } else {
      const correctVal = String(q.correct);
      ok = RD.answers[qi] === correctVal;
      $$(".q-opts .btn", qd).forEach(b => {
        b.disabled = true; b.classList.remove("on");
        if (b.dataset.v === correctVal) b.classList.add("correct");
        else if (b.dataset.v === RD.answers[qi]) b.classList.add("wrong");
      });
      const opt = readingOptions(item, q).find(o => o[0] === correctVal);
      correctLabel = opt ? opt[1] : correctVal;
    }
    if (ok) score++;
    $(".q-fb", qd).innerHTML = '<div class="q-expl ' + (ok ? "ok" : "bad") + '">' + (ok ? "✓ " : "✗ " + esc(t("g.correctAnswer")) + ' <strong lang="de">' + esc(correctLabel) + "</strong>. ") +
      (note ? '<em>' + esc(note) + '</em> ' : '') + fmt(q.explanation) + '</div>';
  });
  const rec = state.reading[item.id] || { attempts: 0, best: 0 };
  rec.attempts++; rec.last = score; rec.best = Math.max(rec.best || 0, score); rec.completed = true; rec.ts = Date.now();
  state.reading[item.id] = rec; saveState();
  $("#rdScore").innerHTML = '<strong>' + esc(t("rd.score", { s: score, n: item.questions.length })) + '</strong>';
  renderReadingList();
}

/* =====================================================================
   WRITING MODULE
   ===================================================================== */
const W = { currentId: null, saveTimer: null };

function renderWriting() {
  $("#tab-writing").innerHTML =
    '<div class="section-head"><h2>' + esc(t("nav.writing")) + '</h2><p class="muted">' + esc(t("w.intro")) + '</p></div>' +
    '<div class="task-tabs" id="wTabs"></div><div id="wMain"></div>';
  openWriting(W.currentId || resumeId("writing") || (DB.writing[0] && DB.writing[0].id));
}
function renderWritingTabs() {
  $("#wTabs").innerHTML = DB.writing.map(task => {
    const rec = state.writing[task.id];
    const mark = writingInRange(task) ? " ✓" : (rec && rec.text ? " …" : "");
    const diff = task.difficulty || "medium";
    return '<button type="button" class="btn' + (task.id === W.currentId ? " on" : "") + '" data-id="' + esc(task.id) + '" data-diff="' + esc(diff) + '" title="' + esc(t("w.difficulty", { d: diffLabel(diff) })) + '">' +
      '<span class="badge ' + esc(diff) + ' diff-dot" aria-label="' + esc(diffLabel(diff)) + '"></span>' + esc(loc(task.title)) + mark + '</button>';
  }).join("");
  $$("#wTabs .btn").forEach(b => b.addEventListener("click", () => openWriting(b.dataset.id)));
}

function openWriting(id) {
  const task = DB.writing.find(x => x.id === id);
  if (!task) { $("#wMain").innerHTML = '<div class="card">' + esc(t("w.none")) + '</div>'; return; }
  W.currentId = id;
  state.resume.writing = { id: id }; saveState();
  renderWritingTabs();
  const rec = state.writing[id] || { text: "", checks: {} };
  const tr = task.situationEn;   // short translation of the task: string (English) or { en, es, … }
  $("#wMain").innerHTML =
    '<div class="card">' +
      '<div class="ex-meta"><span class="badge accent">' + esc(loc(task.textType)) + '</span><span class="badge ' + esc(task.difficulty) + '">' + esc(diffLabel(task.difficulty)) + '</span>' +
      '<span class="badge">' + esc(t("reg." + task.register)) + '</span><span class="small muted">' + esc(task.exam || "") + '</span>' +
      '<span class="spacer"></span><span class="small"><strong>' + esc(t("w.target", { a: task.wordRange[0], b: task.wordRange[1] })) + '</strong></span></div>' +
      '<h3>' + esc(loc(task.title)) + '</h3>' +
      '<div class="prompt-box" lang="de"><div>' + esc(task.situation) + '</div>' +
        (task.quote ? '<blockquote>' + esc(task.quote) + '</blockquote>' : '') +
        (task.points && task.points.length ? '<ul>' + task.points.map(p => '<li>' + esc(p) + '</li>').join("") + '</ul>' : '') +
      '</div>' +
      (tr ? '<p class="prompt-en small muted" lang="' + locLang(tr) + '"><span class="prompt-en-tag">' + locLang(tr).toUpperCase() + '</span>' + esc(loc(tr)) + '</p>' : '') +
    '</div>' +
    '<div class="write-grid">' +
      '<div class="card">' +
        '<div class="row write-head">' + charBarHTML() + '<span class="spacer"></span><span class="small muted" id="wSaved"></span></div>' +
        '<textarea class="write-area" id="wText" lang="de" spellcheck="false" placeholder="Schreib hier deinen Text…"></textarea>' +
        '<div class="ex-actions">' +
          '<button type="button" class="btn primary" id="wCopy">' + esc(t("w.copy")) + '</button>' +
          '<button type="button" class="btn" id="wModelBtn">' + esc(t("w.showModel")) + '</button>' +
          '<span class="spacer"></span><button type="button" class="btn ghost danger" id="wClear">' + esc(t("w.clear")) + '</button>' +
        '</div>' +
        '<div class="hidden model-wrap" id="wModel"><h4>' + esc(t("w.modelTitle")) + ' <span class="small muted" id="wModelCount"></span></h4><div class="model" lang="de"></div>' +
        '<p class="small muted">' + esc(t("w.modelNote")) + '</p></div>' +
      '</div>' +
      '<div class="card" id="wSide"></div>' +
    '</div>';

  const ta = $("#wText");
  ta.value = rec.text || "";
  ta.addEventListener("input", () => {
    analyzeAndRender(task);
    $("#wSaved").textContent = t("w.saving");
    clearTimeout(W.saveTimer);
    W.saveTimer = setTimeout(() => {
      const r = state.writing[task.id] || { text: "", checks: {} };
      r.text = ta.value; r.ts = Date.now();
      state.writing[task.id] = r; saveState();
      $("#wSaved").textContent = t("w.saved");
      renderWritingTabs();
    }, 400);
  });
  $("#wCopy").addEventListener("click", () => copyForClaude(task));
  $("#wModelBtn").addEventListener("click", () => {
    const box = $("#wModel"); const hidden = box.classList.toggle("hidden");
    $("#wModelBtn").textContent = hidden ? t("w.showModel") : t("w.hideModel");
    $(".model", box).textContent = task.model || "";
    $("#wModelCount").textContent = t("w.words", { n: countWords(task.model || "") });
  });
  $("#wClear").addEventListener("click", () => {
    if (!ta.value || !confirm(t("w.confirmClear"))) return;
    ta.value = ""; ta.dispatchEvent(new Event("input", { bubbles: true }));
  });
  analyzeAndRender(task);
}

function analyzeText(text, task) {
  const wc = countWords(text);
  const found = [], missing = [];
  (task.connectors || []).forEach(c => (hasPhrase(text, c) ? found : missing).push(c));
  const subCount = SUBORDINATORS.reduce((n, s) => n + countPhrase(text, s), 0);
  const head = text.trim().slice(0, 90), tail = text.trim().slice(-140);
  const g = task.greetings || { opening: [], closing: [] };
  const greeting = g.opening && g.opening.length ? g.opening.some(p => hasPhrase(head, p)) : null;
  const closing = g.closing && g.closing.length ? g.closing.some(p => hasPhrase(tail, p)) : null;
  const sentences = (text.match(/[^.!?]+[.!?]+/g) || []).length;
  const freq = {};
  (text.toLowerCase().match(/[\p{L}]+/gu) || []).forEach(w => { if (w.length >= 4 && !STOPWORDS.has(w)) freq[w] = (freq[w] || 0) + 1; });
  const repeated = Object.keys(freq).filter(w => freq[w] >= 3).sort((a, b) => freq[b] - freq[a]).map(w => w + " ×" + freq[w]);
  let duMix = null;
  if (task.register === "formal" && /(^|[^\p{L}])(du|dich|dir|dein\w*)(?=[^\p{L}]|$)/iu.test(text)) duMix = t("w.duFormal");
  if (task.register === "informal" && /(^|[^\p{L}])(Ihnen|Ihr|Ihre)(?=[^\p{L}]|$)/u.test(text)) duMix = t("w.sieInformal");
  return { wc, found, missing, subCount, greeting, closing, sentences, repeated, duMix };
}

function autoResult(auto, a, task) {
  if (!auto) return null;
  const [key, arg] = auto.split(":");
  if (key === "greeting") return a.greeting;
  if (key === "closing") return a.closing;
  if (key === "wordRange") return a.wc >= task.wordRange[0] && a.wc <= task.wordRange[1];
  if (key === "connectors") return a.found.length >= (task.minConnectors || 3);
  if (key === "subordinate") return a.subCount >= Number(arg || 2);
  return null;
}

function analyzeAndRender(task) {
  const text = $("#wText").value;
  const a = analyzeText(text, task);
  const [lo, hi] = task.wordRange;
  const cls = a.wc < lo ? "low" : a.wc > hi ? "high" : "ok";
  const pct = Math.min(100, Math.round(a.wc / hi * 100));
  const checks = (state.writing[task.id] && state.writing[task.id].checks) || {};
  const found = '<span class="auto-tag ok">' + esc(t("w.found")) + '</span>', notFound = '<span class="auto-tag no">' + esc(t("w.notFound")) + '</span>';
  const side = $("#wSide");
  side.innerHTML =
    '<div class="side-block"><h4>' + esc(t("w.wordCount")) + '</h4><div class="stat-big ' + cls + '">' + num(a.wc) + ' <span class="small muted">/ ' + num(lo) + '–' + num(hi) + '</span></div>' +
      '<div class="mini-bar"><div class="' + (cls === "ok" ? "ok" : "") + '" data-w="' + num(pct) + '"></div></div>' +
      '<div class="small muted">' + esc(cls === "low" ? t("w.more", { n: lo - a.wc }) : cls === "high" ? t("w.over", { n: a.wc - hi }) : t("w.inRange")) + ' · ' + esc(t("w.sentences", { n: a.sentences })) + '</div></div>' +
    '<div class="side-block"><h4>' + esc(t("w.connectors", { f: a.found.length, t: (task.connectors || []).length, m: task.minConnectors || 3 })) + '</h4>' +
      '<div class="conn-chips" lang="de">' + (task.connectors || []).map(c => '<span class="conn' + (a.found.indexOf(c) >= 0 ? " found" : "") + '">' + esc(c) + '</span>').join("") + '</div>' +
      (a.missing.length && text.trim() ? '<p class="small muted conn-missing">' + esc(t("w.missing")) + ' <em lang="de">' + a.missing.slice(0, 4).map(esc).join(", ") + '</em></p>' : '') + '</div>' +
    '<div class="side-block"><h4>' + esc(t("w.structure")) + '</h4><div class="small">' +
      esc(t("w.subs")) + ' <strong>' + a.subCount + '</strong><br>' +
      (a.greeting === null ? '' : esc(t("w.greeting")) + ' ' + (a.greeting ? found : notFound) + '<br>') +
      (a.closing === null ? '' : esc(t("w.closing")) + ' ' + (a.closing ? found : notFound) + '<br>') +
      (a.repeated.length ? esc(t("w.repeated")) + ' <span lang="de">' + a.repeated.slice(0, 5).map(esc).join(", ") + '</span> ' + esc(t("w.vary")) + '<br>' : '') +
      (a.duMix ? '<span class="warn-text">⚠ ' + esc(a.duMix) + '</span>' : '') +
    '</div></div>' +
    '<div class="side-block"><h4>' + esc(t("w.checklist")) + '</h4><ul class="checklist">' +
      (task.checklist || []).map((c, i) => {
        const ar = autoResult(c.auto, a, task);
        const tag = ar === null ? "" : '<span class="auto-tag ' + (ar ? "ok" : "no") + '">' + esc(ar ? t("w.autoOk") : t("w.autoNo")) + '</span>';
        return '<li><label><input type="checkbox" data-ci="' + i + '"' + (checks[i] ? " checked" : "") + '><span>' + esc(loc(c.text)) + ' ' + tag + '</span></label></li>';
      }).join("") +
    '</ul><p class="small muted checklist-note">' + esc(t("w.autoNote")) + '</p></div>';
  applyBars(side);
  $$("input[type=checkbox]", side).forEach(cb => cb.addEventListener("change", () => {
    const r = state.writing[task.id] || { text: $("#wText").value, checks: {} };
    r.checks = r.checks || {}; r.checks[cb.dataset.ci] = cb.checked;
    state.writing[task.id] = r; saveState();
  }));
}

function buildClaudePrompt(task, text) {
  const a = analyzeText(text, task);
  const langName = (LANGS.find(l => l.code === LANG) || LANGS[0]).english;
  const lines = [
    "Please correct my German B1 writing task in detail. Write all explanations and feedback in " + langName + "; keep corrections and examples in German.",
    "",
    "## Task",
    "- Text type: " + loc(task.textType) + " (" + (task.exam || "B1") + ")",
    "- Register: " + task.register + " | Target length: " + task.wordRange[0] + "–" + task.wordRange[1] + " words",
    "- Prompt (German): " + task.situation
  ];
  if (task.quote) lines.push("- Quote to react to: " + task.quote);
  if (task.points && task.points.length) { lines.push("- Content points:"); task.points.forEach(p => lines.push("  - " + p)); }
  lines.push("", "## My text (" + a.wc + " words)", '"""', text.trim(), '"""', "",
    "## Automatic pre-check from my app",
    "- Connectors used: " + (a.found.length ? a.found.join(", ") : "none") + " | not used: " + (a.missing.join(", ") || "none"),
    "- Subordinating conjunctions detected: " + a.subCount,
    "",
    "## What I need from you",
    "1. A corrected version of my text, keeping my ideas. Mark every change in **bold**.",
    "2. A table of all errors: original → correction → type (case, verb position, ending, spelling, word choice, register) → short rule in " + langName + ".",
    "3. Did I cover every content point in order? Is the register (greeting, closing, du/Sie) appropriate?",
    "4. A Goethe B1 style assessment (task completion, coherence, vocabulary range, grammatical accuracy) with an estimated score and what keeps it from the next band.",
    "5. My 3 most important recurring mistakes, with one mini-exercise each.",
    "6. An improved B1 version of about the same length, using more connectors and at least two subordinate clauses.");
  return lines.join("\n");
}

function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  return new Promise((resolve, reject) => {
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.left = "-9999px";
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    ok ? resolve() : reject(new Error("copy failed"));
  });
}
function copyForClaude(task) {
  const text = $("#wText").value;
  if (!text.trim()) { toast(t("w.writeFirst")); return; }
  const prompt = buildClaudePrompt(task, text);
  copyToClipboard(prompt).then(() => toast(t("w.copied")))
    .catch(() => {
      const w = window.open("", "_blank");
      if (w) { w.document.title = "Prompt for Claude"; const pre = w.document.createElement("pre"); pre.style.whiteSpace = "pre-wrap"; pre.textContent = prompt; w.document.body.appendChild(pre); }
      toast(t("w.clipBlocked"));
    });
}

/* =====================================================================
   RESOURCES MODULE
   ===================================================================== */
function renderResources() {
  $("#tab-resources").innerHTML =
    '<div class="section-head"><h2>' + esc(t("nav.resources")) + '</h2><p class="muted">' + esc(t("r.intro")) + '</p></div>' +
    '<div class="toolbar"><input type="search" id="rSearch" placeholder="' + esc(t("r.filter")) + '"></div>' +
    '<div class="card"><h3>' + esc(t("r.channels")) + '</h3><div class="channel-grid">' +
      DB.channels.map(c => '<div><strong>' + esc(c.name) + '</strong><div class="small muted">' + esc(loc(c.desc)) + '</div>' +
        '<a class="small" href="' + esc(ytSearch(c.query)) + '" target="_blank" rel="noopener noreferrer">' + esc(t("r.searchOn", { q: c.query })) + '</a></div>').join("") +
    '</div></div>' +
    '<div class="res-grid" id="rGrid"></div>';
  renderResourceCards("");
  $("#rSearch").addEventListener("input", e => renderResourceCards(e.target.value));
}
function renderResourceCards(filter) {
  const f = filter.trim().toLowerCase();
  const list = DB.resources.filter(r => !f || JSON.stringify(r).toLowerCase().indexOf(f) >= 0);
  const grid = $("#rGrid");
  grid.innerHTML = list.length ? list.map(r => {
    const n = r.practiceTopic ? DB.grammar.filter(e => e.topic === r.practiceTopic).length : 0;
    return '<div class="card res-card"><h3>' + esc(loc(r.title)) + '</h3><p class="small">' + fmt(r.summary) + '</p>' +
      '<ul class="small">' + (r.rules || []).map(x => '<li>' + fmt(x) + '</li>').join("") + '</ul>' +
      (r.examples && r.examples.length ? '<div class="res-examples" lang="de">' + r.examples.map(x => '<div>• ' + esc(x) + '</div>').join("") + '</div>' : '') +
      '<div class="small muted">' + esc(t("r.videoSearches")) + '</div>' + ytLinksHTML(r.searches || []) +
      (n ? '<button type="button" class="btn sm" data-practice="' + esc(r.practiceTopic) + '">' + esc(t("r.practice", { n: n })) + '</button>' : '') +
      '</div>';
  }).join("") : '<p class="muted">' + esc(t("r.noMatch")) + '</p>';
  $$("[data-practice]", grid).forEach(b => b.addEventListener("click", () => practiceGrammar({ topic: b.dataset.practice })));
}

/* =====================================================================
   PROGRESS MODULE
   ===================================================================== */
function renderProgress() {
  const gAll = DB.grammar.length;
  const gCorrect = grammarCount("correct"), gMissed = grammarCount("missed");
  let attempts = 0, corrects = 0;
  Object.keys(state.grammar).forEach(k => { if (byId[k]) { attempts += state.grammar[k].attempts || 0; corrects += state.grammar[k].correct || 0; } });
  const lDone = DB.listening.filter(l => state.listening[l.id] && state.listening[l.id].completed);
  const lAvg = lDone.length ? Math.round(lDone.reduce((s, l) => s + state.listening[l.id].best / l.questions.length, 0) / lDone.length * 100) : 0;
  const rDone = DB.reading.filter(r => state.reading[r.id] && state.reading[r.id].completed);
  const rAvg = rDone.length ? Math.round(rDone.reduce((s, r) => s + state.reading[r.id].best / r.questions.length, 0) / rDone.length * 100) : 0;
  const wDone = DB.writing.filter(writingInRange).length;
  const dCorrect = declensionCount("correct"), dMissed = declensionCount("missed");
  const statCard = (label, value, sub) => '<div class="card"><div class="small muted">' + esc(label) + '</div><div class="num">' + esc(value) + '</div><div class="small muted">' + esc(sub) + '</div></div>';
  const table = (heads, rows) => '<table class="stats"><thead><tr>' + heads.map(h => '<th>' + esc(t(h)) + '</th>').join("") + '</tr></thead><tbody>' + rows + '</tbody></table>';

  const topicTableRows = (topics, all, records, count) => topics.map(tp => {
    const items = all.filter(e => (e.topic || "Other") === tp);
    let at = 0, co = 0;
    items.forEach(e => { const r = records[e.id]; if (r) { at += r.attempts || 0; co += r.correct || 0; } });
    const nowCorrect = count("correct", items), missed = count("missed", items);
    const pct = Math.round(nowCorrect / items.length * 100);
    return '<tr><td>' + esc(topicLabel(tp)) + '</td><td>' + items.length + '</td><td>' + nowCorrect + '</td><td>' + (missed ? '<span class="bad-text">' + missed + '</span>' : 0) + '</td><td>' + (at ? Math.round(co / at * 100) + "%" : "–") + '</td>' +
      '<td class="bar-cell"><div class="mini-bar"><div class="' + (pct >= 80 ? "ok" : "") + '" data-w="' + num(pct) + '"></div></div></td></tr>';
  }).join("");
  const topicRows = topicTableRows(grammarTopics, DB.grammar, state.grammar, grammarCount);
  const blockRows = topicTableRows(declensionTopics, DB.declensions, state.declensions, declensionCount);

  $("#tab-progress").innerHTML =
    '<div class="section-head"><h2>' + esc(t("nav.progress")) + '</h2><p class="muted">' + esc(t("p.intro")) + '</p></div>' +
    '<div class="stat-cards">' +
      statCard(t("p.gCorrect"), gCorrect + ' / ' + gAll, t("p.toReview", { n: gMissed })) +
      statCard(t("p.accuracy"), attempts ? Math.round(corrects / attempts * 100) + "%" : "–", t("p.attempts", { n: attempts })) +
      statCard(t("p.dCorrect"), dCorrect + ' / ' + DB.declensions.length, t("p.toReview", { n: dMissed })) +
      statCard(t("p.lDone"), lDone.length + ' / ' + DB.listening.length, t("p.avgBest", { v: lDone.length ? lAvg + "%" : "–" })) +
      statCard(t("p.rDone"), rDone.length + ' / ' + DB.reading.length, t("p.avgBest", { v: rDone.length ? rAvg + "%" : "–" })) +
      statCard(t("p.wDone"), wDone + ' / ' + DB.writing.length, t("p.drafts")) +
      statCard(t("p.spDone"), DB.speaking.filter(speakingCompleted).length + ' / ' + DB.speaking.length, t("p.spSub")) +
    '</div>' +
    '<div class="card"><h3>' + esc(t("p.byTopic")) + '</h3>' + table(["th.topic", "th.items", "th.correct", "th.missed", "th.accuracy", "th.mastery"], topicRows) +
      (gMissed ? '<div class="ex-actions"><button type="button" class="btn primary" id="pRetry">' + esc(t("p.retry", { n: gMissed })) + '</button></div>' : '') + '</div>' +
    '<div class="card"><h3>' + esc(t("p.dByBlock")) + '</h3>' + table(["th.topic", "th.items", "th.correct", "th.missed", "th.accuracy", "th.mastery"], blockRows) +
      (dMissed ? '<div class="ex-actions"><button type="button" class="btn primary" id="pRetryD">' + esc(t("p.retry", { n: dMissed })) + '</button></div>' : '') + '</div>' +
    '<div class="card"><h3>' + esc(t("nav.listening")) + '</h3>' + table(["th.title", "th.attempts", "th.best", "th.last"],
      DB.listening.map(l => { const r = state.listening[l.id]; return '<tr><td>' + esc(loc(l.title)) + '</td><td>' + num(r ? r.attempts : 0) + '</td><td>' + (r ? num(r.best) + "/" + num(l.questions.length) : "–") + '</td><td>' + (r && r.last !== undefined ? num(r.last) + "/" + num(l.questions.length) : "–") + '</td></tr>'; }).join("")) + '</div>' +
    '<div class="card"><h3>' + esc(t("nav.reading")) + '</h3>' + table(["th.title", "th.attempts", "th.best", "th.last"],
      DB.reading.map(r => { const x = state.reading[r.id]; return '<tr><td>' + esc(loc(r.title)) + '</td><td>' + num(x ? x.attempts : 0) + '</td><td>' + (x ? num(x.best) + "/" + num(r.questions.length) : "–") + '</td><td>' + (x && x.last !== undefined ? num(x.last) + "/" + num(r.questions.length) : "–") + '</td></tr>'; }).join("")) + '</div>' +
    '<div class="card"><h3>' + esc(t("nav.writing")) + '</h3>' + table(["th.task", "th.words", "th.target", "th.status"],
      DB.writing.map(w => { const r = state.writing[w.id]; const wc = r && r.text ? countWords(r.text) : 0; return '<tr><td>' + esc(loc(w.title)) + '</td><td>' + num(wc) + '</td><td>' + num(w.wordRange[0]) + '–' + num(w.wordRange[1]) + '</td><td>' + (writingInRange(w) ? '<span class="ok-text">' + esc(t("w.inRange")) + '</span>' : esc(wc ? t("p.draft") : t("p.notStarted"))) + '</td></tr>'; }).join("")) + '</div>' +
    '<div class="card"><h3>' + esc(t("nav.speaking")) + '</h3>' + table(["th.task", "th.attempts", "th.checks", "th.status"],
      DB.speaking.map(x => { const r = state.speaking[x.id]; const n = r ? Object.keys(r.checks).length : 0; const max = x.part === 1 ? SP_CHECKS[1] : SP_CHECKS[2] + SP_CHECKS[3]; return '<tr><td>' + esc(speakingTitle(x)) + '</td><td>' + num(r ? r.attempts : 0) + '</td><td>' + (n ? num(n) + "/" + num(max) : "–") + '</td><td>' + (speakingCompleted(x) ? '<span class="ok-text">' + esc(t("sp.done")) + ' ✓</span>' : esc(r && r.attempts ? t("p.draft") : t("p.notStarted"))) + '</td></tr>'; }).join("")) + '</div>' +
    mockProgressHTML();
  applyBars($("#tab-progress"));
  mockWireProgress($("#tab-progress"));
  const pr = $("#pRetry");
  if (pr) pr.addEventListener("click", () => practiceGrammar({ status: "missed" }));
  const prd = $("#pRetryD");
  if (prd) prd.addEventListener("click", () => practiceDeclensions({ status: "missed" }));
}

/* =====================================================================
   SETTINGS MODULE — language, theme, export / import / reset
   ===================================================================== */
function renderSettings() {
  const themeChoice = state.theme || "system";
  $("#tab-settings").innerHTML =
    '<div class="section-head"><h2>' + esc(t("nav.settings")) + '</h2><p class="muted">' + esc(t("s.intro")) + '</p></div>' +
    '<div class="card settings-row"><h3>' + esc(t("s.lang")) + '</h3>' +
      '<select id="sLang">' + LANGS.map(l => '<option value="' + l.code + '"' + (l.code === LANG ? " selected" : "") + '>' + esc(l.name) + '</option>').join("") + '</select>' +
      '<p class="small muted">' + esc(t("s.langNote")) + '</p></div>' +
    '<div class="card settings-row"><h3>' + esc(t("s.theme")) + '</h3><div class="seg" role="group">' +
      ["light", "dark", "system"].map(v => '<button type="button" class="btn sm' + (v === themeChoice ? " on" : "") + '" data-theme-choice="' + v + '" aria-pressed="' + (v === themeChoice) + '">' + esc(t("s." + v)) + '</button>').join("") +
    '</div></div>' +
    '<div class="card settings-row"><h3>' + esc(t("s.data")) + '</h3><p class="small muted">' + esc(t("s.dataNote")) + '</p><div class="row">' +
      '<button type="button" class="btn" data-action="export">' + esc(t("s.export")) + '</button>' +
      '<button type="button" class="btn" data-action="import">' + esc(t("s.import")) + '</button>' +
      '<button type="button" class="btn danger" data-action="reset-grammar">' + esc(t("s.resetG")) + '</button>' +
      '<button type="button" class="btn danger" data-action="reset-declensions">' + esc(t("s.resetD")) + '</button>' +
      '<button type="button" class="btn danger" data-action="delete-recordings">' + esc(t("sp.deleteAll")) + '</button>' +
      '<button type="button" class="btn danger" data-action="reset">' + esc(t("s.resetAll")) + '</button>' +
    '</div><p class="small muted db-line">' + esc(t("s.db", { g: DB.grammar.length, d: DB.declensions.length, l: DB.listening.length, rd: DB.reading.length, w: DB.writing.length, sp: DB.speaking.length, m: mockList().length, r: DB.resources.length })) + '</p></div>' +
    renderLegalCard();
  $("#sLang").addEventListener("change", e => setLanguage(e.target.value));
  $$("[data-theme-choice]").forEach(b => b.addEventListener("click", () => {
    const v = b.dataset.themeChoice;
    state.theme = v === "system" ? null : v;
    applyTheme(); saveState(); renderSettings();
  }));
}
/* Settings → Legal & Privacy. The documents are static pages in public/legal/ (generated from legal/*.md
   by scripts/build-legal.mjs). They exist in English and Spanish; other UI languages open the English ones. */
const LEGAL_DOC_LANGS = ["en", "es"];
const LEGAL_DOCS = ["privacy", "terms", "imprint", "notices", "licenses"];
function legalHref(doc) {
  if (doc === "licenses") return "legal/licenses.html";
  return "legal/" + (LEGAL_DOC_LANGS.includes(LANG) ? LANG : "en") + "/" + doc + ".html";
}
function renderLegalCard() {
  return '<div class="card settings-row legal" id="legal"><h3>' + esc(t("s.legal")) + '</h3>' +
    '<p class="privacy-short">🔒 ' + esc(t("s.privacyShort")) + '</p>' +
    '<ul class="legal-links">' + LEGAL_DOCS.map(d => '<li><a href="' + esc(legalHref(d)) + '">' + esc(t("s.lp." + d)) + ' →</a></li>').join("") + '</ul>' +
    (LEGAL_DOC_LANGS.includes(LANG) ? "" : '<p class="small muted">' + esc(t("s.lp.langNote")) + '</p>') +
    '<p class="small muted">' + esc(t("s.legalText")) + '</p></div>';
}
function setLanguage(code) {
  if (!I18N[code]) return;
  LANG = code;
  try { localStorage.setItem(UI_LANG_KEY, code); } catch (e) { /* ignore */ }
  applyStaticI18n();
  invalidateTabs();
  renderSettings();
  toast(t("s.langSaved"));
}

/* ---------- Export / import / reset (buttons with data-action) ---------- */
function afterDataChange() {
  invalidateTabs();
  G.session = { answered: 0, correct: 0 }; G.queue = []; G.cs = null; G.filters = ALL_FILTERS(); G.shuffled = false;
  DC.session = { answered: 0, correct: 0 }; DC.queue = []; DC.cs = null; DC.filters = DC_FILTERS(); DC.shuffled = false;
  L.currentId = RD.currentId = W.currentId = SP.currentId = null;
  mockAfterDataChange();
  showTab("settings");
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-action]"); if (!b) return;
  const act = b.dataset.action;
  if (act === "export") {
    const data = { app: "German B1 Trainer", exportedAt: new Date().toISOString(), state: state };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url; a.download = "german-b1-progress-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast(t("d.exported"));
  } else if (act === "import") {
    $("#importFile").value = ""; $("#importFile").click();
  } else if (act === "reset") {
    if (!confirm(t("d.confirmReset"))) return;
    const theme = state.theme; state = defaultState(); state.theme = theme;
    deleteAllRecordings().catch(() => {});
    saveState(); afterDataChange(); toast(t("d.resetDone"));
  } else if (act === "delete-recordings") {
    if (!confirm(t("sp.confirmDelAll"))) return;
    deleteAllRecordings().then(() => { tabRendered.speaking = tabRendered.mock = false; MK.takes = null; if (currentTab === "speaking") renderSpeaking(); toast(t("sp.deleted")); })
      .catch(() => toast(t("d.storageWarn")));
  } else if (act === "reset-grammar") {
    if (!confirm(t("d.confirmResetG"))) return;
    state.grammar = {}; delete state.resume.grammar; saveState(); afterDataChange(); toast(t("d.resetGDone"));
  } else if (act === "reset-declensions") {
    if (!confirm(t("d.confirmResetD"))) return;
    state.declensions = {}; delete state.resume.declensions; saveState(); afterDataChange(); toast(t("d.resetDDone"));
  }
});
$("#importFile").addEventListener("change", e => {
  const file = e.target.files && e.target.files[0]; if (!file) return;
  // SECURITY: size limit before reading, JSON only, strict schema after parsing
  if (file.size > MAX_IMPORT_BYTES) { alert(t("d.importFailed", { e: t("d.tooLarge") })); return; }
  if (file.type && !/json|text\/plain/i.test(file.type)) { alert(t("d.importFailed", { e: t("d.badFile") })); return; }
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = safeJSONParse(String(reader.result));
      const incoming = isObj(parsed) && isObj(parsed.state) ? parsed.state : parsed;
      if (!isObj(incoming) || !(isObj(incoming.grammar) || isObj(incoming.declensions) || isObj(incoming.listening) || isObj(incoming.reading) || isObj(incoming.writing) || isObj(incoming.speaking) || isObj(incoming.mocks))) throw new Error(t("d.badFile"));
      const clean = sanitizeState(incoming);
      if (!confirm(t("d.confirmImport"))) return;
      clean.mocks.run = null;   // an exam in progress belongs to the device where it was started
      state = clean; saveState(); applyTheme(); afterDataChange(); toast(t("d.imported"));
    } catch (err) { alert(t("d.importFailed", { e: err instanceof SyntaxError ? t("d.badFile") : String(err.message).slice(0, 200) })); }
  };
  reader.onerror = () => alert(t("d.readFail"));
  reader.readAsText(file);
});

/* =====================================================================
   MOBILE: collapsible menu + touch drag for Word order chips
   ===================================================================== */
const mobileNavQuery = window.matchMedia("(max-width: 768px)");
function setMobileNav(open) {
  document.body.classList.toggle("nav-open", open);
  const btn = $("#menuToggle");
  btn.setAttribute("aria-expanded", String(open));
  btn.textContent = open ? "✕" : "☰";
}
$("#menuToggle").addEventListener("click", () => setMobileNav(!document.body.classList.contains("nav-open")));
$("#navBackdrop").addEventListener("click", () => setMobileNav(false));
$$(".sidebar .nav-btn").forEach(b => b.addEventListener("click", () => setMobileNav(false)));
const onNavQueryChange = () => { if (!mobileNavQuery.matches) setMobileNav(false); };
if (mobileNavQuery.addEventListener) mobileNavQuery.addEventListener("change", onNavQueryChange); else if (mobileNavQuery.addListener) mobileNavQuery.addListener(onNavQueryChange);

(function setupTouchOrderDrag() {
  // HTML5 drag & drop does not work with fingers, so touch/pen use pointer events.
  // Mouse keeps using the native drag & drop above (same DND state and helpers).
  const T = { chip: null, zoneName: null, x0: 0, y0: 0, pid: null, active: false, ghost: null };
  let suppressClick = false;

  function zoneAt(x, y) {
    if (T.ghost) T.ghost.style.display = "none";
    const el = document.elementFromPoint(x, y);
    if (T.ghost) T.ghost.style.display = "";
    return el && el.closest ? el.closest("#gAns, #gPool") : null;
  }
  function showPlaceholders() { $$(".order-zone .placeholder").forEach(p => p.classList.remove("hidden")); }
  function reset() {
    if (T.ghost && T.ghost.parentNode) T.ghost.parentNode.removeChild(T.ghost);
    if (T.chip) T.chip.classList.remove("dragging");
    T.chip = null; T.ghost = null; T.active = false; T.pid = null;
    DND.wi = null; DND.from = null;
  }

  document.addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse") return;
    const chip = e.target.closest && e.target.closest("#gAns .chip[draggable], #gPool .chip[draggable]");
    if (!chip || !G.cs || G.cs.checked) return;
    T.chip = chip; T.zoneName = chip.parentNode.id === "gAns" ? "answer" : "pool";
    T.x0 = e.clientX; T.y0 = e.clientY; T.pid = e.pointerId; T.active = false;
  });

  document.addEventListener("pointermove", e => {
    if (!T.chip || e.pointerId !== T.pid) return;
    if (!T.active) {
      if (Math.hypot(e.clientX - T.x0, e.clientY - T.y0) < 8) return;   // small movement = still a tap
      T.active = true;
      DND.wi = Number(T.chip.dataset.wi); DND.from = T.zoneName;
      const r = T.chip.getBoundingClientRect();
      T.ghost = T.chip.cloneNode(true);
      T.ghost.classList.add("touch-ghost");
      T.ghost.style.width = r.width + "px";
      document.body.appendChild(T.ghost);
      T.chip.classList.add("dragging");
    }
    e.preventDefault();
    T.ghost.style.left = (e.clientX - T.ghost.offsetWidth / 2) + "px";
    T.ghost.style.top = (e.clientY - T.ghost.offsetHeight - 14) + "px";   // float above the finger
    const zone = zoneAt(e.clientX, e.clientY);
    clearDropUI(); showPlaceholders();
    if (zone) {
      zone.classList.add("drop-target");
      const idx = orderDropIndex(zone, e.clientX, e.clientY);
      const ph = $(".placeholder", zone); if (ph) ph.classList.add("hidden");
      zone.insertBefore(orderDropLine(), $$(".chip", zone)[idx] || null);
    }
  }, { passive: false });

  function finish(e, cancelled) {
    if (!T.chip || e.pointerId !== T.pid) return;
    if (!T.active) { T.chip = null; return; }                            // it was a tap → normal click handler runs
    suppressClick = true; setTimeout(() => { suppressClick = false; }, 400);
    const zone = cancelled ? null : zoneAt(e.clientX, e.clientY);
    const moved = !!(zone && G.cs && !G.cs.checked) && moveDraggedWord(zone.id === "gAns" ? "answer" : "pool", dropIndexIn(zone, e.clientX, e.clientY));
    clearDropUI();
    reset();
    if (moved) renderOrder(); else showPlaceholders();
  }
  document.addEventListener("pointerup", e => finish(e, false));
  document.addEventListener("pointercancel", e => finish(e, true));
  // A finished drag must not also count as a tap on the chip
  document.addEventListener("click", e => {
    if (suppressClick && e.target.closest && e.target.closest(".chip")) { e.stopPropagation(); e.preventDefault(); suppressClick = false; }
  }, true);
})();

/* =====================================================================
   INIT
   ===================================================================== */
const RENDERERS = { grammar: renderGrammar, declensions: renderDeclensions, listening: renderListening, reading: renderReading, writing: renderWriting, speaking: renderSpeaking, mock: renderMock, resources: renderResources, progress: renderProgress, settings: renderSettings };
applyTheme();
applyStaticI18n();
mockBoot();   // exam in progress: clock on, or submitted if its time ran out
showTab(state.lastTab);
if (!SOURCE_DB) {
  const warn = document.createElement("div");
  warn.className = "note data-missing"; warn.setAttribute("role", "alert");
  warn.textContent = t("app.dataMissing");
  $(".content").prepend(warn);
}
