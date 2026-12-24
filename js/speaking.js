"use strict";
/* =====================================================================
   SPEAKING MODULE  ·  js/speaking.js   (tab "Speaking")
   ---------------------------------------------------------------------
   Loaded BEFORE js/app.js; it only defines functions and texts, and uses
   the helpers of app.js ($, esc, t, loc, state, DB …) when it runs.

   Data: EXERCISE_DB.speaking and EXERCISE_DB.speakingPhrases.

   Reusable parts (e.g. for a mock exam), none of them needs the tab:
     speakingSteps(item, part, themeKey)      → list of steps for part 1, 2 or 3
     runSpeaking(container, steps, options)   → runs them (partner's voice, recording, timers)
     renderSpeakingTakes(container, steps, takes, options) → listen again + model answers
     spAnalyse(blob)                          → speaking time and long pauses

   PRIVACY: recordings stay on the device. They live in IndexedDB
   ("germanB1Trainer.recordings", one entry per task part, the newest replaces
   the old one), are never uploaded and are not part of "Export progress".
   ===================================================================== */

/* key: [en, es, it, fr, pt] */
const SPEAKING_I18N = (function () {
  const rows = {
    "nav.speaking": ["Speaking", "Expresión oral", "Produzione orale", "Expression orale", "Expressão oral"],
    "sp.intro": ["Record yourself like in the oral exam, listen again and compare with a model answer.", "Grábate como en el examen oral, escúchate y compárate con una respuesta modelo.", "Registrati come all'esame orale, riascoltati e confrontati con una risposta modello.", "Enregistre-toi comme à l'examen oral, réécoute-toi et compare avec une réponse modèle.", "Grava-te como no exame oral, ouve-te e compara com uma resposta-modelo."],
    "sp.privacy": ["Your recordings stay on this device. They are not uploaded and nobody else can hear them.", "Tus grabaciones se quedan en este dispositivo. No se suben a ningún sitio y nadie más puede oírlas.", "Le tue registrazioni restano su questo dispositivo. Non vengono caricate e nessun altro può ascoltarle.", "Tes enregistrements restent sur cet appareil. Ils ne sont pas envoyés et personne d'autre ne peut les écouter.", "As tuas gravações ficam neste dispositivo. Não são enviadas e mais ninguém as pode ouvir."],
    "sp.g1": ["Part 1 · Plan something together", "Parte 1 · Planificar algo juntos", "Parte 1 · Pianificare insieme", "Partie 1 · Planifier ensemble", "Parte 1 · Planear em conjunto"],
    "sp.g2": ["Parts 2 + 3 · Present a topic and talk about it", "Partes 2 y 3 · Presentar un tema y hablar de él", "Parti 2 e 3 · Presentare un tema e parlarne", "Parties 2 et 3 · Présenter un sujet et en parler", "Partes 2 e 3 · Apresentar um tema e falar dele"],
    "sp.choose": ["Choose a task", "Elige una tarea", "Scegli un compito", "Choisis une tâche", "Escolhe uma tarefa"],
    "sp.none": ["No speaking tasks yet.", "Todavía no hay tareas orales.", "Ancora nessun compito orale.", "Pas encore de tâches orales.", "Ainda não há tarefas orais."],
    "sp.done": ["Practised", "Practicado", "Fatto", "Pratiqué", "Praticado"],
    "sp.partDone": ["Part {p} practised", "Parte {p} practicada", "Parte {p} fatta", "Partie {p} pratiquée", "Parte {p} praticada"],
    "sp.partner": ["Your partner: {n}", "Tu compañero/a: {n}", "Il tuo partner: {n}", "Ton/ta partenaire : {n}", "O teu parceiro/a: {n}"],
    "sp.about1": ["In the exam: about 3 minutes together with your partner.", "En el examen: unos 3 minutos entre los dos.", "All'esame: circa 3 minuti in due.", "À l'examen : environ 3 minutes à deux.", "No exame: cerca de 3 minutos a dois."],
    "sp.about2": ["In the exam: talk for about 3 minutes, following five slides.", "En el examen: hablas unos 3 minutos siguiendo cinco diapositivas.", "All'esame: parli per circa 3 minuti seguendo cinque diapositive.", "À l'examen : tu parles environ 3 minutes en suivant cinq diapositives.", "No exame: falas cerca de 3 minutos, seguindo cinco diapositivos."],
    "sp.about3": ["In the exam: about 2 minutes. You answer questions about your talk, then you comment on your partner's talk and ask a question.", "En el examen: unos 2 minutos. Respondes a preguntas sobre tu presentación y luego comentas la de tu compañero/a y le haces una pregunta.", "All'esame: circa 2 minuti. Rispondi a domande sulla tua presentazione, poi commenti quella del partner e fai una domanda.", "À l'examen : environ 2 minutes. Tu réponds à des questions sur ta présentation, puis tu commentes celle de ton/ta partenaire et poses une question.", "No exame: cerca de 2 minutos. Respondes a perguntas sobre a tua apresentação, depois comentas a do parceiro e fazes uma pergunta."],
    "sp.themePick": ["Choose one of the two topics, as in the exam:", "Elige uno de los dos temas, como en el examen:", "Scegli uno dei due temi, come all'esame:", "Choisis l'un des deux sujets, comme à l'examen :", "Escolhe um dos dois temas, como no exame:"],
    "sp.theme": ["Topic {n}", "Tema {n}", "Tema {n}", "Sujet {n}", "Tema {n}"],
    "sp.prep": ["1. Prepare", "1. Prepárate", "1. Preparati", "1. Prépare-toi", "1. Prepara-te"],
    "sp.prepNote": ["Write key words, not whole sentences: in the exam you must speak freely. You get 15 minutes to prepare all three parts.", "Escribe palabras clave, no frases enteras: en el examen tienes que hablar libremente. Hay 15 minutos para preparar las tres partes.", "Scrivi parole chiave, non frasi intere: all'esame devi parlare liberamente. Hai 15 minuti per preparare tutte e tre le parti.", "Note des mots-clés, pas des phrases entières : à l'examen, tu dois parler librement. Tu as 15 minutes pour préparer les trois parties.", "Escreve palavras-chave, não frases inteiras: no exame tens de falar livremente. Há 15 minutos para preparar as três partes."],
    "sp.timerStart": ["⏱ Start timer ({n} min)", "⏱ Iniciar cuenta atrás ({n} min)", "⏱ Avvia il timer ({n} min)", "⏱ Lancer le minuteur ({n} min)", "⏱ Iniciar temporizador ({n} min)"],
    "sp.timerStop": ["Stop timer", "Parar cuenta atrás", "Ferma il timer", "Arrêter le minuteur", "Parar temporizador"],
    "sp.timerEnd": ["Preparation time is over. Now speak!", "Se acabó el tiempo de preparación. ¡Ahora habla!", "Tempo di preparazione finito. Ora parla!", "Le temps de préparation est terminé. À toi de parler !", "O tempo de preparação acabou. Agora fala!"],
    "sp.notesPh": ["Stichpunkte …", "Stichpunkte …", "Stichpunkte …", "Stichpunkte …", "Stichpunkte …"],
    "sp.notes": ["Your notes", "Tus notas", "I tuoi appunti", "Tes notes", "As tuas notas"],
    "sp.phrases": ["Useful phrases", "Frases útiles", "Frasi utili", "Expressions utiles", "Frases úteis"],
    "sp.slide": ["Slide {n}", "Diapositiva {n}", "Diapositiva {n}", "Diapositive {n}", "Diapositivo {n}"],
    "sp.slide1": ["Name your topic and say what you will talk about.", "Di cuál es tu tema y de qué vas a hablar.", "Presenta il tema e di' di che cosa parlerai.", "Présente ton sujet et dis de quoi tu vas parler.", "Diz qual é o teu tema e de que vais falar."],
    "sp.slide2": ["Tell something you have experienced yourself.", "Cuenta algo que hayas vivido tú.", "Racconta qualcosa che hai vissuto tu.", "Raconte quelque chose que tu as vécu.", "Conta algo que tenhas vivido."],
    "sp.slide3": ["Describe what it is like in your country, with examples.", "Describe cómo es en tu país, con ejemplos.", "Descrivi com'è nel tuo Paese, con esempi.", "Décris la situation dans ton pays, avec des exemples.", "Descreve como é no teu país, com exemplos."],
    "sp.slide4": ["Compare advantages and disadvantages and give reasons for your opinion.", "Compara ventajas y desventajas y justifica tu opinión.", "Confronta vantaggi e svantaggi e motiva la tua opinione.", "Compare avantages et inconvénients et justifie ton avis.", "Compara vantagens e desvantagens e justifica a tua opinião."],
    "sp.slide5": ["Sum up briefly and thank your listeners.", "Resume brevemente y da las gracias.", "Riassumi in breve e ringrazia chi ascolta.", "Résume brièvement et remercie ton public.", "Resume brevemente e agradece."],
    "sp.speak1": ["2. Speak with your partner", "2. Habla con tu compañero/a", "2. Parla con il partner", "2. Parle avec ton/ta partenaire", "2. Fala com o teu parceiro/a"],
    "sp.speak2": ["2. Give your talk (part 2)", "2. Haz tu presentación (parte 2)", "2. Fai la presentazione (parte 2)", "2. Fais ta présentation (partie 2)", "2. Faz a tua apresentação (parte 2)"],
    "sp.speak3": ["3. Answer and react (part 3)", "3. Responde y reacciona (parte 3)", "3. Rispondi e reagisci (parte 3)", "3. Réponds et réagis (partie 3)", "3. Responde e reage (parte 3)"],
    "sp.how1": ["Your partner speaks {n} times. After each line it is your turn: answer in 2–4 sentences.", "Tu compañero/a habla {n} veces. Después de cada intervención te toca a ti: contesta con 2–4 frases.", "Il partner parla {n} volte. Dopo ogni battuta tocca a te: rispondi con 2–4 frasi.", "Ton/ta partenaire parle {n} fois. Après chaque réplique, c'est à toi : réponds en 2 à 4 phrases.", "O teu parceiro/a fala {n} vezes. Depois de cada fala é a tua vez: responde com 2–4 frases."],
    "sp.how2": ["Go through the five slides with “Next slide”. Aim for about 3 minutes.", "Pasa las cinco diapositivas con «Siguiente diapositiva». Intenta hablar unos 3 minutos.", "Scorri le cinque diapositive con “Diapositiva successiva”. Punta a circa 3 minuti.", "Parcours les cinq diapositives avec « Diapositive suivante ». Vise environ 3 minutes.", "Passa os cinco diapositivos com “Diapositivo seguinte”. Tenta falar cerca de 3 minutos."],
    "sp.how3": ["Two questions about your talk, then a short talk by {n}: give feedback and ask one question.", "Dos preguntas sobre tu presentación y después una presentación corta de {n}: da tu opinión y hazle una pregunta.", "Due domande sulla tua presentazione, poi una breve presentazione di {n}: dai un feedback e fai una domanda.", "Deux questions sur ta présentation, puis un court exposé de {n} : donne ton avis et pose une question.", "Duas perguntas sobre a tua apresentação e depois uma apresentação curta de {n}: dá a tua opinião e faz uma pergunta."],
    "sp.start": ["● Start and record", "● Empezar y grabar", "● Inizia e registra", "● Commencer et enregistrer", "● Começar e gravar"],
    "sp.startNoRec": ["Practise without recording", "Practicar sin grabar", "Esercitati senza registrare", "S'entraîner sans enregistrer", "Praticar sem gravar"],
    "sp.again": ["● Record again", "● Grabar otra vez", "● Registra di nuovo", "● Enregistrer à nouveau", "● Gravar outra vez"],
    "sp.askMic": ["Allow the microphone in your browser…", "Permite el micrófono en tu navegador…", "Consenti il microfono nel browser…", "Autorise le micro dans ton navigateur…", "Permite o microfone no teu navegador…"],
    "sp.micDenied": ["The microphone is blocked. Allow it in the site or app settings (lock icon next to the address) and try again, or practise without recording.", "El micrófono está bloqueado. Permítelo en los ajustes del sitio o de la app (icono junto a la dirección) e inténtalo otra vez, o practica sin grabar.", "Il microfono è bloccato. Consentilo nelle impostazioni del sito o dell'app (icona accanto all'indirizzo) e riprova, oppure esercitati senza registrare.", "Le micro est bloqué. Autorise-le dans les réglages du site ou de l'app (icône à côté de l'adresse) et réessaie, ou entraîne-toi sans enregistrer.", "O microfone está bloqueado. Permite-o nas definições do site ou da app (ícone junto ao endereço) e tenta de novo, ou pratica sem gravar."],
    "sp.micNone": ["No microphone found. Connect one and try again, or practise without recording.", "No se ha encontrado ningún micrófono. Conecta uno e inténtalo otra vez, o practica sin grabar.", "Nessun microfono trovato. Collegane uno e riprova, oppure esercitati senza registrare.", "Aucun micro trouvé. Branches-en un et réessaie, ou entraîne-toi sans enregistrer.", "Nenhum microfone encontrado. Liga um e tenta de novo, ou pratica sem gravar."],
    "sp.micBusy": ["The microphone could not be started. Another app may be using it.", "No se ha podido iniciar el micrófono. Puede que otra app lo esté usando.", "Impossibile avviare il microfono. Forse lo sta usando un'altra app.", "Impossible de démarrer le micro. Une autre app l'utilise peut-être.", "Não foi possível iniciar o microfone. Talvez outra app o esteja a usar."],
    "sp.noRec": ["This browser cannot record here. Open the app at its https address in an up-to-date browser, or practise without recording.", "Este navegador no puede grabar aquí. Abre la app en su dirección https con un navegador actualizado, o practica sin grabar.", "Questo browser non può registrare qui. Apri l'app al suo indirizzo https con un browser aggiornato, oppure esercitati senza registrare.", "Ce navigateur ne peut pas enregistrer ici. Ouvre l'app à son adresse https dans un navigateur à jour, ou entraîne-toi sans enregistrer.", "Este navegador não consegue gravar aqui. Abre a app no endereço https com um navegador atualizado, ou pratica sem gravar."],
    "sp.step": ["Step {i} of {n}", "Paso {i} de {n}", "Passo {i} di {n}", "Étape {i} sur {n}", "Passo {i} de {n}"],
    "sp.speaking": ["{n} is speaking…", "Habla {n}…", "Parla {n}…", "{n} parle…", "{n} está a falar…"],
    "sp.examiner": ["Examiner", "Examinador/a", "Esaminatore", "Examinateur", "Examinador/a"],
    "sp.readLine": ["There is no German voice on this device. Read the line, then continue.", "No hay voz alemana en este dispositivo. Lee la frase y continúa.", "Su questo dispositivo non c'è una voce tedesca. Leggi la battuta e continua.", "Il n'y a pas de voix allemande sur cet appareil. Lis la réplique, puis continue.", "Não há voz alemã neste dispositivo. Lê a frase e continua."],
    "sp.deviceVoice": ["Voice of your device", "Voz de tu dispositivo", "Voce del tuo dispositivo", "Voix de ton appareil", "Voz do teu dispositivo"],
    "sp.showText": ["Show text", "Mostrar texto", "Mostra il testo", "Afficher le texte", "Mostrar texto"],
    "sp.repeat": ["↻ Repeat", "↻ Repetir", "↻ Ripeti", "↻ Répéter", "↻ Repetir"],
    "sp.myTurn": ["My turn →", "Me toca →", "Tocca a me →", "À moi →", "É a minha vez →"],
    "sp.yourTurn": ["Your turn: speak now", "Te toca: habla ahora", "Tocca a te: parla ora", "À toi : parle maintenant", "É a tua vez: fala agora"],
    "sp.recOn": ["Recording", "Grabando", "Registrazione in corso", "Enregistrement", "A gravar"],
    "sp.recOff": ["Not recording", "Sin grabar", "Senza registrazione", "Sans enregistrement", "Sem gravar"],
    "sp.aim": ["Aim: {a}–{b}", "Objetivo: {a}–{b}", "Obiettivo: {a}–{b}", "Objectif : {a}–{b}", "Objetivo: {a}–{b}"],
    "sp.next": ["Done, continue →", "Listo, seguir →", "Fatto, continua →", "Terminé, continuer →", "Pronto, continuar →"],
    "sp.finish": ["✓ Finish", "✓ Terminar", "✓ Fine", "✓ Terminer", "✓ Terminar"],
    "sp.nextSlide": ["Next slide →", "Siguiente diapositiva →", "Diapositiva successiva →", "Diapositive suivante →", "Diapositivo seguinte →"],
    "sp.prevSlide": ["← Previous", "← Anterior", "← Precedente", "← Précédente", "← Anterior"],
    "sp.cancel": ["Cancel", "Cancelar", "Annulla", "Annuler", "Cancelar"],
    "sp.taskReact": ["Give feedback on the talk and ask one question.", "Da tu opinión sobre la presentación y haz una pregunta.", "Dai un feedback sulla presentazione e fai una domanda.", "Donne ton avis sur l'exposé et pose une question.", "Dá a tua opinião sobre a apresentação e faz uma pergunta."],
    "sp.taskAnswer": ["Answer the question with a reason or an example.", "Responde a la pregunta con una razón o un ejemplo.", "Rispondi alla domanda con un motivo o un esempio.", "Réponds à la question avec une raison ou un exemple.", "Responde à pergunta com uma razão ou um exemplo."],
    "sp.taskPlan": ["React, make a suggestion and ask something back.", "Reacciona, propón algo y devuelve una pregunta.", "Reagisci, fai una proposta e fai a tua volta una domanda.", "Réagis, propose quelque chose et pose une question en retour.", "Reage, propõe algo e devolve uma pergunta."],
    "sp.taskOpen": ["You start the conversation: greet your partner, say what it is about and make a first suggestion.", "Empiezas tú: saluda, di de qué se trata y haz una primera propuesta.", "Inizi tu: saluta, di' di che si tratta e fai una prima proposta.", "C'est toi qui commences : salue, dis de quoi il s'agit et fais une première proposition.", "Começas tu: cumprimenta, diz do que se trata e faz uma primeira proposta."],
    "sp.review": ["Listen again and compare", "Escúchate y compara", "Riascolta e confronta", "Réécoute et compare", "Ouve e compara"],
    "sp.playAll": ["▶ Play everything", "▶ Escuchar todo", "▶ Ascolta tutto", "▶ Tout écouter", "▶ Ouvir tudo"],
    "sp.stopAll": ["■ Stop", "■ Parar", "■ Ferma", "■ Arrêter", "■ Parar"],
    "sp.you": ["You", "Tú", "Tu", "Toi", "Tu"],
    "sp.playLine": ["Listen to this line", "Escuchar esta frase", "Ascolta questa battuta", "Écouter cette réplique", "Ouvir esta frase"],
    "sp.model": ["Model answer", "Respuesta modelo", "Risposta modello", "Réponse modèle", "Resposta-modelo"],
    "sp.modelNote": ["One possible answer. Use it to compare, do not learn it by heart.", "Es una respuesta posible. Úsala para comparar, no para memorizarla.", "Una risposta possibile. Usala per confrontare, non per impararla a memoria.", "Une réponse possible. Sers-t'en pour comparer, pas pour l'apprendre par cœur.", "Uma resposta possível. Usa-a para comparar, não para a decorar."],
    "sp.save": ["⤓ Save file", "⤓ Guardar archivo", "⤓ Salva file", "⤓ Enregistrer le fichier", "⤓ Guardar ficheiro"],
    "sp.delete": ["Delete recording", "Borrar grabación", "Elimina registrazione", "Supprimer l'enregistrement", "Apagar gravação"],
    "sp.deleteAll": ["Delete all recordings", "Borrar todas las grabaciones", "Elimina tutte le registrazioni", "Supprimer tous les enregistrements", "Apagar todas as gravações"],
    "sp.confirmDel": ["Delete this recording?", "¿Borrar esta grabación?", "Eliminare questa registrazione?", "Supprimer cet enregistrement ?", "Apagar esta gravação?"],
    "sp.confirmDelAll": ["Delete all your speaking recordings from this device?", "¿Borrar todas tus grabaciones de este dispositivo?", "Eliminare tutte le tue registrazioni da questo dispositivo?", "Supprimer tous tes enregistrements de cet appareil ?", "Apagar todas as tuas gravações deste dispositivo?"],
    "sp.deleted": ["Deleted.", "Borrado.", "Eliminato.", "Supprimé.", "Apagado."],
    "sp.confirmReplace": ["The new recording will replace the old one. Continue?", "La grabación nueva sustituirá a la anterior. ¿Continuar?", "La nuova registrazione sostituirà quella precedente. Continuare?", "Le nouvel enregistrement remplacera l'ancien. Continuer ?", "A nova gravação vai substituir a anterior. Continuar?"],
    "sp.recordedOn": ["Recorded on {d}", "Grabado el {d}", "Registrato il {d}", "Enregistré le {d}", "Gravado em {d}"],
    "sp.notSaved": ["The recording could not be stored. You can listen to it now, but it will be lost when you leave this task.", "No se ha podido guardar la grabación. Puedes escucharla ahora, pero se perderá al salir de esta tarea.", "Impossibile salvare la registrazione. Puoi ascoltarla ora, ma andrà persa quando lasci questo compito.", "L'enregistrement n'a pas pu être conservé. Tu peux l'écouter maintenant, mais il sera perdu en quittant cette tâche.", "Não foi possível guardar a gravação. Podes ouvi-la agora, mas perde-se ao saíres desta tarefa."],
    "sp.stSpeech": ["You spoke for {v}", "Has hablado {v}", "Hai parlato per {v}", "Tu as parlé {v}", "Falaste durante {v}"],
    "sp.stPauses": ["long pauses (2 s or more): {n}", "pausas largas (2 s o más): {n}", "pause lunghe (2 s o più): {n}", "longues pauses (2 s ou plus) : {n}", "pausas longas (2 s ou mais): {n}"],
    "sp.stShort": ["shorter than the target of {v}", "por debajo del objetivo de {v}", "sotto l'obiettivo di {v}", "en dessous de l'objectif de {v}", "abaixo do objetivo de {v}"],
    "sp.stSilent": ["No voice detected. Check that the right microphone is selected and not muted.", "No se detecta voz. Comprueba que el micrófono elegido es el correcto y no está silenciado.", "Nessuna voce rilevata. Controlla che il microfono scelto sia quello giusto e non sia disattivato.", "Aucune voix détectée. Vérifie que le bon micro est sélectionné et qu'il n'est pas coupé.", "Nenhuma voz detetada. Verifica se o microfone escolhido é o certo e não está silenciado."],
    "sp.stNote": ["Measured roughly on your device. The app cannot judge pronunciation or grammar.", "Medida aproximada, hecha en tu dispositivo. La app no puede evaluar la pronunciación ni la gramática.", "Misura approssimativa, fatta sul tuo dispositivo. L'app non può valutare pronuncia e grammatica.", "Mesure approximative, faite sur ton appareil. L'app ne peut pas évaluer la prononciation ni la grammaire.", "Medida aproximada, feita no teu dispositivo. A app não consegue avaliar a pronúncia nem a gramática."],
    "sp.perSlide": ["Time per slide", "Tiempo por diapositiva", "Tempo per diapositiva", "Temps par diapositive", "Tempo por diapositivo"],
    "sp.tooShort": ["Too short to count as practised. Try to say a bit more.", "Demasiado corto para contar como practicado. Intenta decir algo más.", "Troppo breve per contare come fatto. Prova a dire qualcosa in più.", "Trop court pour compter comme pratiqué. Essaie d'en dire un peu plus.", "Demasiado curto para contar como praticado. Tenta dizer um pouco mais."],
    "sp.check": ["Check yourself", "Autoevaluación", "Autovalutazione", "Auto-évaluation", "Autoavaliação"],
    "sp.checkNote": ["Listen to your recording first, then tick what you really did. The points follow what examiners look at: task, interaction or coherence, vocabulary, grammar and pronunciation.", "Escucha primero tu grabación y marca lo que de verdad has hecho. Los puntos siguen lo que miran los examinadores: tarea, interacción o coherencia, vocabulario, gramática y pronunciación.", "Ascolta prima la registrazione, poi segna quello che hai fatto davvero. I punti seguono ciò che guardano gli esaminatori: compito, interazione o coerenza, lessico, grammatica e pronuncia.", "Écoute d'abord ton enregistrement, puis coche ce que tu as vraiment fait. Les points suivent ce que regardent les examinateurs : tâche, interaction ou cohérence, vocabulaire, grammaire et prononciation.", "Ouve primeiro a tua gravação e depois assinala o que fizeste mesmo. Os pontos seguem o que os examinadores observam: tarefa, interação ou coerência, vocabulário, gramática e pronúncia."],
    "sp.c1.0": ["I made at least three suggestions (Wir könnten … / Wie wäre es, wenn …?)", "He hecho al menos tres propuestas (Wir könnten … / Wie wäre es, wenn …?)", "Ho fatto almeno tre proposte (Wir könnten … / Wie wäre es, wenn …?)", "J'ai fait au moins trois propositions (Wir könnten … / Wie wäre es, wenn …?)", "Fiz pelo menos três propostas (Wir könnten … / Wie wäre es, wenn …?)"],
    "sp.c1.1": ["I reacted to what my partner said before giving my own idea", "He reaccionado a lo que decía mi compañero/a antes de dar mi idea", "Ho reagito a quello che diceva il partner prima di dire la mia idea", "J'ai réagi à ce que disait mon/ma partenaire avant de donner mon idée", "Reagi ao que o meu parceiro disse antes de dar a minha ideia"],
    "sp.c1.2": ["I asked questions back (Was meinst du? Passt dir das?)", "He devuelto preguntas (Was meinst du? Passt dir das?)", "Ho fatto anch'io domande (Was meinst du? Passt dir das?)", "J'ai posé des questions en retour (Was meinst du? Passt dir das?)", "Também fiz perguntas (Was meinst du? Passt dir das?)"],
    "sp.c1.3": ["We talked about every point and took a decision", "Hemos hablado de todos los puntos y hemos decidido algo", "Abbiamo parlato di tutti i punti e preso una decisione", "Nous avons parlé de tous les points et pris une décision", "Falámos de todos os pontos e tomámos uma decisão"],
    "sp.c1.4": ["The verb was at the end after weil, dass, wenn, damit", "El verbo estaba al final después de weil, dass, wenn, damit", "Il verbo era alla fine dopo weil, dass, wenn, damit", "Le verbe était à la fin après weil, dass, wenn, damit", "O verbo estava no fim depois de weil, dass, wenn, damit"],
    "sp.c1.5": ["When a word was missing, I explained it in other words instead of stopping", "Cuando me faltaba una palabra, la he explicado de otra forma en vez de pararme", "Quando mi mancava una parola, l'ho spiegata in altro modo invece di fermarmi", "Quand un mot me manquait, je l'ai expliqué autrement au lieu de m'arrêter", "Quando me faltava uma palavra, expliquei-a por outras palavras em vez de parar"],
    "sp.c1.6": ["I can understand every word when I listen again (word stress, ü/ö, ch)", "Al escucharme entiendo cada palabra (acento, ü/ö, ch)", "Riascoltandomi capisco ogni parola (accento, ü/ö, ch)", "En me réécoutant, je comprends chaque mot (accent, ü/ö, ch)", "Ao ouvir-me, percebo cada palavra (acento, ü/ö, ch)"],
    "sp.c2.0": ["I named the topic and explained the structure of my talk", "He dicho el tema y he explicado la estructura de mi presentación", "Ho detto il tema e spiegato la struttura della presentazione", "J'ai annoncé le sujet et expliqué le plan de mon exposé", "Disse o tema e expliquei a estrutura da apresentação"],
    "sp.c2.1": ["I told a concrete experience of my own", "He contado una experiencia propia concreta", "Ho raccontato un'esperienza personale concreta", "J'ai raconté une expérience personnelle concrète", "Contei uma experiência pessoal concreta"],
    "sp.c2.2": ["I described my country with an example", "He descrito mi país con un ejemplo", "Ho descritto il mio Paese con un esempio", "J'ai décrit mon pays avec un exemple", "Descrevi o meu país com um exemplo"],
    "sp.c2.3": ["I gave advantages, disadvantages and my opinion with a reason", "He dado ventajas, desventajas y mi opinión con una razón", "Ho dato vantaggi, svantaggi e la mia opinione con un motivo", "J'ai donné avantages, inconvénients et mon avis avec une raison", "Dei vantagens, desvantagens e a minha opinião com uma razão"],
    "sp.c2.4": ["I closed the talk and said thank you", "He cerrado la presentación y he dado las gracias", "Ho concluso la presentazione e ringraziato", "J'ai conclu et remercié", "Concluí a apresentação e agradeci"],
    "sp.c2.5": ["I spoke freely and did not read my notes aloud", "He hablado libremente, sin leer mis notas", "Ho parlato liberamente, senza leggere gli appunti", "J'ai parlé librement, sans lire mes notes", "Falei livremente, sem ler as notas"],
    "sp.c2.6": ["I linked my ideas (zuerst, außerdem, deshalb, obwohl, zum Schluss)", "He enlazado mis ideas (zuerst, außerdem, deshalb, obwohl, zum Schluss)", "Ho collegato le idee (zuerst, außerdem, deshalb, obwohl, zum Schluss)", "J'ai relié mes idées (zuerst, außerdem, deshalb, obwohl, zum Schluss)", "Liguei as ideias (zuerst, außerdem, deshalb, obwohl, zum Schluss)"],
    "sp.c2.7": ["My pronunciation is clear and my sentences do not all sound the same", "Mi pronunciación es clara y mis frases no suenan todas igual", "La mia pronuncia è chiara e le frasi non suonano tutte uguali", "Ma prononciation est claire et mes phrases ne sonnent pas toutes pareil", "A minha pronúncia é clara e as frases não soam todas iguais"],
    "sp.c3.0": ["I answered each question directly, with a reason or an example", "He respondido a cada pregunta directamente, con una razón o un ejemplo", "Ho risposto a ogni domanda direttamente, con un motivo o un esempio", "J'ai répondu directement à chaque question, avec une raison ou un exemple", "Respondi diretamente a cada pergunta, com uma razão ou um exemplo"],
    "sp.c3.1": ["I said what I liked about the talk and why", "He dicho qué me ha gustado de la presentación y por qué", "Ho detto che cosa mi è piaciuto della presentazione e perché", "J'ai dit ce qui m'a plu dans l'exposé et pourquoi", "Disse do que gostei na apresentação e porquê"],
    "sp.c3.2": ["I mentioned something specific from the talk", "He mencionado algo concreto de la presentación", "Ho citato qualcosa di concreto della presentazione", "J'ai mentionné un détail précis de l'exposé", "Mencionei algo concreto da apresentação"],
    "sp.c3.3": ["I asked a question that fits the topic, with the verb in the right place", "He hecho una pregunta que encaja con el tema, con el verbo en su sitio", "Ho fatto una domanda adatta al tema, con il verbo al posto giusto", "J'ai posé une question en lien avec le sujet, avec le verbe à la bonne place", "Fiz uma pergunta adequada ao tema, com o verbo no lugar certo"],
    "sp.ai": ["Practise with a voice AI", "Practicar con una IA por voz", "Esercitati con un'IA vocale", "S'entraîner avec une IA vocale", "Praticar com uma IA por voz"],
    "sp.aiNote": ["For a real conversation and feedback, copy this prompt into an AI assistant with voice mode. The app sends nothing itself; what you say there follows that service's privacy policy.", "Para tener una conversación de verdad y recibir correcciones, copia este prompt en un asistente de IA con modo de voz. La app no envía nada; lo que digas allí se rige por la política de privacidad de ese servicio.", "Per una vera conversazione con correzioni, copia questo prompt in un assistente IA con modalità vocale. L'app non invia nulla; ciò che dici lì segue l'informativa di quel servizio.", "Pour une vraie conversation et des corrections, copie ce prompt dans un assistant IA avec mode vocal. L'app n'envoie rien ; ce que tu y dis relève de la politique de confidentialité de ce service.", "Para uma conversa a sério com correções, copia este prompt para um assistente de IA com modo de voz. A app não envia nada; o que disseres lá segue a política de privacidade desse serviço."],
    "sp.aiCopy": ["📋 Copy prompt", "📋 Copiar prompt", "📋 Copia prompt", "📋 Copier le prompt", "📋 Copiar prompt"],
    "sp.aiCopied": ["Prompt copied.", "Prompt copiado.", "Prompt copiato.", "Prompt copié.", "Prompt copiado."],
    "p.spDone": ["Speaking tasks practised", "Tareas orales practicadas", "Compiti orali fatti", "Tâches orales pratiquées", "Tarefas orais praticadas"],
    "p.spSub": ["Recordings stay on this device", "Las grabaciones se quedan en este dispositivo", "Le registrazioni restano su questo dispositivo", "Les enregistrements restent sur cet appareil", "As gravações ficam neste dispositivo"],
    "th.checks": ["Self-check", "Autoevaluación", "Autovalutazione", "Auto-évaluation", "Autoavaliação"]
  };
  const langs = ["en", "es", "it", "fr", "pt"], out = {};
  langs.forEach((l, i) => { out[l] = {}; Object.keys(rows).forEach(k => { out[l][k] = rows[k][i]; }); });
  return out;
})();

/* German slide texts (shown to everyone, in exam language) */
const SP_SLIDES = [
  ["Einleitung", "Nennen Sie Ihr Thema und sagen Sie, worüber Sie sprechen werden."],
  ["Meine Erfahrung", "Erzählen Sie, was Sie selbst zu diesem Thema erlebt haben."],
  ["Mein Heimatland", "Beschreiben Sie, wie es dort ist. Nennen Sie Beispiele."],
  ["Pro, Kontra und meine Meinung", "Vergleichen Sie Vorteile und Nachteile. Begründen Sie Ihre Meinung."],
  ["Schluss", "Fassen Sie kurz zusammen und danken Sie fürs Zuhören."]
];
const SP_CHECKS = { 1: 7, 2: 8, 3: 4 };
const SP_PREP_MIN = { 1: 5, 2: 10 };
const SP_MIN_SECONDS = { 1: 20, 2: 45, 3: 15 };   // less than this does not count as practised
const SP_NOTE_MAX = 2000;

/* =====================================================================
   DATA
   ===================================================================== */
function speakingItemOk(it) {
  const problems = [];
  const line = l => l && typeof l.text === "string" && l.text;
  if (!it || !it.id) problems.push("missing id");
  else if (it.part === 1) {
    if (!Array.isArray(it.points)) problems.push("needs points[]");
    if (!Array.isArray(it.turns) || !it.turns.length || it.turns.some(x => !x || !x.model)) problems.push("needs turns[] with model");
  } else if (it.part === 2) {
    if (!Array.isArray(it.themes) || !it.themes.length || it.themes.some(th => !th || !th.key || !Array.isArray(th.model) || th.model.length !== 5 || !Array.isArray(th.questions) || !th.questions.every(line))) problems.push("needs themes[] with key, model[5] and questions[]");
    if (!line(it.talk)) problems.push("needs talk.text");
  } else problems.push("part must be 1 or 2");
  if (problems.length) { console.warn("EXERCISE_DB.speaking skipped:", it && it.id, problems.join(", ")); return false; }
  return true;
}
function speakingTitle(it) { return it.part === 1 ? loc(it.title) : it.themes.map(th => loc(th.titleT) || th.title).join(" / "); }
function speakingCompleted(it) {
  const r = state.speaking[it.id];
  return !!(r && r.parts && (it.part === 1 ? r.parts[1] : r.parts[2] && r.parts[3]));
}
/* Saved record: { attempts, parts: {1|2|3: true}, notes: {key: text}, checks: {"part-index": bool}, theme, ts } */
function cleanSpeaking(r) {
  const o = { attempts: int(r.attempts, 1e6), parts: {}, notes: {}, checks: {} };
  if (isObj(r.parts)) ["1", "2", "3"].forEach(p => { if (r.parts[p] === true) o.parts[p] = true; });
  if (isObj(r.notes)) Object.keys(r.notes).slice(0, 40).forEach(k => { if (/^[a-z][0-9]?$/.test(k) && typeof r.notes[k] === "string" && r.notes[k]) o.notes[k] = r.notes[k].slice(0, SP_NOTE_MAX); });
  if (isObj(r.checks)) Object.keys(r.checks).slice(0, 60).forEach(k => { if (/^[123]-\d{1,2}$/.test(k) && r.checks[k] === true) o.checks[k] = true; });
  if (typeof r.theme === "string" && /^[a-z]$/.test(r.theme)) o.theme = r.theme;
  const t0 = ts(r.ts); if (t0) o.ts = t0;
  return o;
}
function spRecord(id) {
  if (!state.speaking[id]) state.speaking[id] = { attempts: 0, parts: {}, notes: {}, checks: {} };
  return state.speaking[id];
}

/* Steps the runner understands:
   { say: {who, gender, text, audioSrc} | null,   what the partner says first
     rec: {min, max, aim, task} | null,           your turn (seconds); null = the partner only speaks
     slides: [[title, instruction, notes]…],      only for the presentation
     model: "text" | ["text per slide"],
     head: "Teil 1",                              optional heading, and "aside" for this step only (mock exams) } */
function speakingSteps(item, part, themeKey, notes) {
  const partner = item.partner || { name: "Partner", gender: "female" };
  const say = (l, who, gender) => (l && l.text ? { who: who, gender: gender, text: l.text, audioSrc: l.audioSrc } : null);
  if (item.part === 1) {
    const steps = item.turns.map(tn => ({ say: say(tn, partner.name, partner.gender), rec: { min: 15, aim: 40, max: 75, task: tn.text ? "sp.taskPlan" : "sp.taskOpen" }, model: tn.model }));
    if (item.closing) steps.push({ say: say(item.closing, partner.name, partner.gender), rec: null });
    return steps;
  }
  const th = item.themes.find(x => x.key === themeKey) || item.themes[0];
  if (Number(part) === 2) {
    return [{ say: null, title: th.title, rec: { min: 150, aim: 210, max: 270, task: "" }, slides: SP_SLIDES.map((s, i) => [s[0], s[1], (notes && notes[th.key + i]) || ""]), model: th.model }];
  }
  const steps = th.questions.map(q => ({
    say: say(q, q.from === "examiner" ? t("sp.examiner") : partner.name, q.from === "examiner" ? (partner.gender === "female" ? "male" : "female") : partner.gender),
    rec: { min: 15, aim: 40, max: 75, task: "sp.taskAnswer" }, model: q.model }));
  steps.push({ say: say(item.talk, partner.name, partner.gender), title: item.talk.title, rec: { min: 20, aim: 45, max: 90, task: "sp.taskReact" }, model: item.talk.feedback + " " + item.talk.question });
  return steps;
}
/* Every partner line of the database (used by the desktop shell to preload the audio) */
function speakingAudioFiles() {
  const out = [];
  DB.speaking.forEach(it => {
    if (it.part === 1) { it.turns.forEach(x => out.push(x.audioSrc)); if (it.closing) out.push(it.closing.audioSrc); }
    else { it.themes.forEach(th => th.questions.forEach(q => out.push(q.audioSrc))); out.push(it.talk.audioSrc); }
  });
  return out.filter(Boolean);
}

/* =====================================================================
   PARTNER'S VOICE: recorded MP3 → German voice installed on the device → text only
   Only local voices are used (localService): online voices would send the text to a server.
   ===================================================================== */
const SP_VOICE = { missing: new Set(), audio: null, stop: null };
function spLocalVoice(gender) {
  if (!("speechSynthesis" in window)) return null;
  const list = speechSynthesis.getVoices().filter(v => /^de([-_]|$)/i.test(v.lang) && v.localService);
  if (!list.length) return null;
  const male = /conrad|killian|stefan|markus|martin|yannick|hans|viktor|reed|eddy|rocko|grandpa|male(?!.*female)/i, female = /katja|hedda|anna|petra|helena|amala|marlene|vicki|sandy|shelley|flo|grandma|female/i;
  const score = v => (/^de[-_]DE/i.test(v.lang) ? 2 : 0) + ((gender === "male" ? male : female).test(v.name) ? 3 : 0) + (/natural|premium|enhanced|siri/i.test(v.name) ? 2 : 0);
  return list.slice().sort((a, b) => score(b) - score(a))[0];
}
if ("speechSynthesis" in window) { try { speechSynthesis.getVoices(); } catch (e) { /* ignore */ } }   // starts loading the list
function spStopVoice() { if (SP_VOICE.stop) SP_VOICE.stop(); }
/* Resolves with "audio", "tts", "none" (nothing could be played) or "stopped". onStart(kind) fires when sound starts. */
function spSay(line, onStart) {
  spStopVoice();
  return new Promise(resolve => {
    let over = false;
    const end = r => { if (over) return; over = true; SP_VOICE.stop = null; resolve(r); };
    const viaTTS = () => {
      if (over) return;
      const voice = spLocalVoice(line.gender);
      if (!voice) { end("none"); return; }
      const parts = line.text.match(/[^.!?]+[.!?]+["“”]?\s*|[^.!?]+$/g) || [line.text];
      let i = 0, guard = null;
      SP_VOICE.stop = () => { clearTimeout(guard); end("stopped"); speechSynthesis.cancel(); };
      const next = () => {
        clearTimeout(guard);
        if (over) return;
        if (i >= parts.length) { end("tts"); return; }
        const text = parts[i++].trim();
        const u = new SpeechSynthesisUtterance(text);
        u.voice = voice; u.lang = voice.lang; u.rate = 0.95;
        u.onend = next;
        u.onerror = () => { clearTimeout(guard); end(i > 1 ? "tts" : "none"); };
        guard = setTimeout(() => { speechSynthesis.cancel(); end("none"); }, 6000 + text.length * 200);   // some engines never answer
        speechSynthesis.speak(u);
      };
      speechSynthesis.cancel();
      if (onStart) onStart("tts");
      next();
    };
    const src = line.audioSrc && !SP_VOICE.missing.has(line.audioSrc) ? audioSources({ audioSrc: line.audioSrc })[0].url : null;
    if (!src) { viaTTS(); return; }
    const a = SP_VOICE.audio || (SP_VOICE.audio = new Audio());
    const clear = () => { a.onended = a.onerror = a.onplaying = null; clearTimeout(slow); };
    const slow = setTimeout(() => { clear(); a.pause(); viaTTS(); }, 8000);      // network too slow
    const failed = () => { clear(); if (a.error) SP_VOICE.missing.add(line.audioSrc); viaTTS(); };
    SP_VOICE.stop = () => { clear(); a.pause(); end("stopped"); };
    a.onplaying = () => { clearTimeout(slow); if (onStart) onStart("audio"); };
    a.onended = () => { clear(); end("audio"); };
    a.onerror = failed;
    a.src = src;
    const p = a.play(); if (p && p.catch) p.catch(e => { if (!over && a.onerror && e && e.name !== "AbortError") failed(); });
  });
}

/* =====================================================================
   RECORDER (one microphone stream for a whole run, one file per answer)
   ===================================================================== */
const SP_MIMES = ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus", "audio/webm"];
function spCanRecord() { return !!(window.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia); }
function spMicMessage(e) {
  if (e && (e.name === "NotAllowedError" || e.name === "SecurityError")) return t("sp.micDenied");
  if (e && (e.name === "NotFoundError" || e.name === "OverconstrainedError")) return t("sp.micNone");
  if (e && e.name === "Unsupported") return t("sp.noRec");
  return t("sp.micBusy");
}
function spOpenRecorder() {
  if (!spCanRecord()) { const e = new Error("unsupported"); e.name = "Unsupported"; return Promise.reject(e); }
  let ctx = null;
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ctx = null; }   // level meter only
  return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: false }).then(stream => {
    let analyser = null, data = null, rec = null, chunks = [], t0 = 0;
    if (ctx) {
      try { analyser = ctx.createAnalyser(); analyser.fftSize = 1024; data = new Uint8Array(analyser.fftSize); ctx.createMediaStreamSource(stream).connect(analyser); if (ctx.state === "suspended") ctx.resume(); }
      catch (e) { analyser = null; }
    }
    const mime = SP_MIMES.find(m => { try { return MediaRecorder.isTypeSupported(m); } catch (e) { return false; } });
    return {
      start() {
        chunks = [];
        rec = new MediaRecorder(stream, mime ? { mimeType: mime, audioBitsPerSecond: 48000 } : { audioBitsPerSecond: 48000 });
        rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
        rec.start(1000);                                   // every second, so a crash loses little
        t0 = performance.now();
      },
      stop() {
        return new Promise(resolve => {
          const seconds = (performance.now() - t0) / 1000, r = rec;
          const done = () => resolve({ blob: new Blob(chunks, { type: (r && r.mimeType) || mime || "audio/webm" }), seconds: seconds });
          if (!r || r.state === "inactive") { done(); return; }
          r.onstop = done; r.stop();
        });
      },
      level() {                                            // 0 … 1
        if (!analyser) return 0;
        analyser.getByteTimeDomainData(data);
        let m = 0; for (let i = 0; i < data.length; i++) m = Math.max(m, Math.abs(data[i] - 128));
        return Math.min(1, m / 90);
      },
      close() {
        if (rec && rec.state !== "inactive") { rec.onstop = null; try { rec.stop(); } catch (e) { /* ignore */ } }
        stream.getTracks().forEach(x => x.stop());
        if (ctx) ctx.close().catch(() => {});
      }
    };
  }, e => { if (ctx) ctx.close().catch(() => {}); throw e; });
}
/* Rough fluency figures: { speech: seconds with voice, pauses: number of silences ≥ 2 s between words, silent: bool } */
async function spAnalyse(blob) {
  try {
    const Off = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const buf = await blob.arrayBuffer();
    const audio = await new Promise((ok, no) => { const p = new Off(1, 1, 16000).decodeAudioData(buf, ok, no); if (p && p.then) p.then(ok, no); });
    const ch = audio.getChannelData(0), size = Math.round(audio.sampleRate * 0.05), rms = [];
    for (let i = 0; i + size <= ch.length; i += size) { let s = 0; for (let j = i; j < i + size; j++) s += ch[j] * ch[j]; rms.push(Math.sqrt(s / size)); }
    if (!rms.length) return null;
    const loud = rms.slice().sort((a, b) => a - b)[Math.floor(rms.length * 0.95)];
    if (loud < 0.004) return { speech: 0, pauses: 0, silent: true };
    const limit = Math.max(0.003, loud * 0.12);
    let run = 0, speech = 0, pauses = 0, started = false;
    rms.forEach(v => {
      if (v >= limit) {
        if (started) { if (run >= 40) pauses++; if (run < 10) speech += run; }   // gaps under 0.5 s belong to speaking
        speech++; run = 0; started = true;
      } else run++;
    });
    return { speech: speech * 0.05, pauses: pauses, silent: false };
  } catch (e) { return null; }
}

/* =====================================================================
   RUNNER: partner speaks → you speak → next step
   options: { record: true|false, aside: html shown while you speak, onDone(takes, seconds), onCancel(), onError(message) }
   takes: one entry per step: { blob, seconds, slides: [seconds per slide] } or null
   Returns { cancel() }
   ===================================================================== */
let spActiveRun = null;
function runSpeaking(el, steps, opt) {
  if (spActiveRun) spActiveRun.cancel();
  stopListeningAudio(); spStopVoice(); spStopPlayback();
  const o = opt || {}, takes = [];
  let mic = null, alive = true, i = -1, tick = null, speaking = false, total = 0;
  const own = steps.filter(s => s.rec).length;
  const stopTick = () => { clearInterval(tick); tick = null; };
  const shut = () => { alive = false; stopTick(); spStopVoice(); if (mic) mic.close(); mic = null; if (spActiveRun === api) spActiveRun = null; };
  const api = { cancel() { if (!alive) return; shut(); el.innerHTML = ""; if (o.onCancel) o.onCancel(); } };
  spActiveRun = api;

  const frame = (s, inner) => {
    const nr = steps.slice(0, i + 1).filter(x => x.rec).length;
    el.innerHTML = '<div class="sp-run"><div class="sp-run-head">' + (s.head ? '<strong class="sp-head" lang="de">' + esc(s.head) + '</strong>' : '') + '<span class="small muted">' + esc(s.rec && own > 1 ? t("sp.step", { i: nr, n: own }) : "") + '</span><span class="spacer"></span>' +
      '<button type="button" class="btn sm ghost" data-sp="cancel">' + esc(t("sp.cancel")) + '</button></div>' + inner + '</div>';
    $('[data-sp="cancel"]', el).addEventListener("click", () => api.cancel());
  };
  const next = () => {
    if (!alive) return;
    i++;
    if (i >= steps.length) { const res = takes.slice(); shut(); el.innerHTML = ""; if (o.onDone) o.onDone(res, total); return; }
    const s = steps[i]; takes[i] = null;
    if (s.say) listen(s); else speak(s);
  };
  const listen = s => {
    frame(s, (s.title ? '<h4 lang="de">' + esc(s.title) + '</h4>' : '') +
      '<div class="sp-line"><span class="sp-wave" aria-hidden="true"><i></i><i></i><i></i></span><strong role="status">' + esc(t("sp.speaking", { n: s.say.who })) + '</strong> <span class="small muted" data-sp="kind"></span></div>' +
      '<p class="sp-text hidden" lang="de" data-sp="text">' + esc(s.say.text) + '</p>' +
      '<p class="note small hidden" data-sp="novoice">' + esc(t("sp.readLine")) + '</p>' +
      '<div class="ex-actions"><button type="button" class="btn" data-sp="show">' + esc(t("sp.showText")) + '</button>' +
      '<button type="button" class="btn" data-sp="repeat">' + esc(t("sp.repeat")) + '</button><span class="spacer"></span>' +
      '<button type="button" class="btn primary" data-sp="go">' + esc(s.rec ? t("sp.myTurn") : steps[i + 1] ? t("sp.next") : t("sp.finish")) + '</button></div>');
    let moved = false, turn = 0;
    const go = () => { if (moved || !alive) return; moved = true; spStopVoice(); if (s.rec) speak(s); else next(); };
    const showText = () => { $('[data-sp="text"]', el).classList.remove("hidden"); $('[data-sp="show"]', el).classList.add("hidden"); };
    const play = () => {
      const me = ++turn;
      $(".sp-run", el).classList.add("playing");
      spSay(s.say, kind => { if (alive && !moved && me === turn) $('[data-sp="kind"]', el).textContent = kind === "tts" ? "· " + t("sp.deviceVoice") : ""; }).then(r => {
        if (!alive || moved || me !== turn) return;
        $(".sp-run", el).classList.remove("playing");
        if (r === "none") { showText(); $('[data-sp="novoice"]', el).classList.remove("hidden"); $('[data-sp="repeat"]', el).classList.add("hidden"); $(".sp-line strong", el).textContent = s.say.who; return; }
        if (r !== "stopped") setTimeout(() => { if (me === turn) go(); }, 500);
      });
    };
    $('[data-sp="show"]', el).addEventListener("click", showText);
    $('[data-sp="repeat"]', el).addEventListener("click", play);
    $('[data-sp="go"]', el).addEventListener("click", go);
    play();
  };
  const speak = s => {
    const slides = s.slides || null, times = slides ? slides.map(() => 0) : null;
    const aside = s.aside != null ? s.aside : o.aside;
    let sl = 0, slideFrom = performance.now(), ended = false;
    const t0 = performance.now(), last = steps.slice(i + 1).every(x => !x.rec) && !steps[i + 1];
    frame(s, (s.title && slides ? '<h4 lang="de">' + esc(s.title) + '</h4>' : '') +
      '<div class="sp-turn" role="status"><span class="sp-dot' + (mic ? " on" : "") + '" aria-hidden="true"></span><strong>' + esc(t("sp.yourTurn")) + '</strong><span class="small muted">' + esc(mic ? t("sp.recOn") : t("sp.recOff")) + '</span></div>' +
      (s.rec.task ? '<p class="small">' + esc(t(s.rec.task)) + '</p>' : '') +
      '<div class="sp-clock"><span class="sp-time" data-sp="time">0:00</span><span class="small muted">' + esc(t("sp.aim", { a: fmtTime(s.rec.min), b: fmtTime(s.rec.aim) })) + '</span></div>' +
      '<div class="mini-bar"><div data-sp="bar"></div></div>' +
      (mic ? '<div class="sp-level" aria-hidden="true"><div data-sp="level"></div></div>' : '') +
      (slides ? '<div class="sp-slide" data-sp="slide"></div>' : '') +
      (aside && !slides ? '<div class="sp-aside">' + aside + '</div>' : '') +
      '<div class="ex-actions">' + (slides ? '<button type="button" class="btn" data-sp="prev">' + esc(t("sp.prevSlide")) + '</button><button type="button" class="btn" data-sp="nextslide">' + esc(t("sp.nextSlide")) + '</button>' : '') +
      '<span class="spacer"></span><button type="button" class="btn primary" data-sp="done">' + esc(last ? t("sp.finish") : t("sp.next")) + '</button></div>');
    const showSlide = () => {
      if (!slides) return;
      $('[data-sp="slide"]', el).innerHTML = '<div class="small muted">' + esc(t("sp.slide", { n: (sl + 1) + "/" + slides.length })) + '</div><h4 lang="de">' + esc(slides[sl][0]) + '</h4><p class="small" lang="de">' + esc(slides[sl][1]) + '</p>' +
        (slides[sl][2] ? '<p class="sp-mynotes" lang="de">' + esc(slides[sl][2]).replace(/\n/g, "<br>") + '</p>' : '');
      $('[data-sp="prev"]', el).disabled = sl === 0;
      $('[data-sp="nextslide"]', el).disabled = sl === slides.length - 1;
    };
    const lap = () => { const now = performance.now(); if (times) times[sl] += (now - slideFrom) / 1000; slideFrom = now; };
    const finish = () => {
      if (ended || !alive) return;
      ended = true; stopTick(); lap();
      const secs = (performance.now() - t0) / 1000; total += secs;
      const at = i;
      if (!mic) { takes[at] = { blob: null, seconds: secs, slides: times }; next(); return; }
      mic.stop().then(r => { if (!alive) return; takes[at] = { blob: r.blob.size ? r.blob : null, seconds: r.seconds, slides: times }; next(); });
    };
    if (slides) {
      $('[data-sp="prev"]', el).addEventListener("click", () => { if (sl > 0) { lap(); sl--; showSlide(); } });
      $('[data-sp="nextslide"]', el).addEventListener("click", () => { if (sl < slides.length - 1) { lap(); sl++; showSlide(); } });
      showSlide();
    }
    $('[data-sp="done"]', el).addEventListener("click", finish);
    if (mic) {
      try { mic.start(); } catch (e) { const m = spMicMessage(e); shut(); el.innerHTML = ""; if (o.onError) o.onError(m); return; }
    }
    const bar = $('[data-sp="bar"]', el), time = $('[data-sp="time"]', el), lev = $('[data-sp="level"]', el);
    tick = setInterval(() => {
      const secs = (performance.now() - t0) / 1000;
      time.textContent = fmtTime(secs);
      bar.style.width = Math.min(100, secs / s.rec.aim * 100) + "%";
      bar.classList.toggle("ok", secs >= s.rec.min);
      if (lev && mic) lev.style.width = Math.round(mic.level() * 100) + "%";
      if (secs >= s.rec.max) finish();
    }, 100);
  };

  if (o.record) {
    el.innerHTML = '<p class="muted" role="status">' + esc(t("sp.askMic")) + '</p>';
    spOpenRecorder().then(m => { if (!alive) { m.close(); return; } mic = m; next(); })
      .catch(e => { if (!alive) return; shut(); el.innerHTML = ""; if (o.onError) o.onError(spMicMessage(e)); });
  } else next();
  return api;
}

/* =====================================================================
   STORAGE of recordings (IndexedDB, this device only)
   ===================================================================== */
const SP_DB_NAME = "germanB1Trainer.recordings";
function spDB(mode, fn) {
  return new Promise((resolve, reject) => {
    let rq;
    try { rq = indexedDB.open(SP_DB_NAME, 1); } catch (e) { reject(e); return; }
    rq.onupgradeneeded = () => rq.result.createObjectStore("takes");
    rq.onerror = () => reject(rq.error);
    rq.onblocked = () => reject(new Error("blocked"));
    rq.onsuccess = () => {
      const db = rq.result;
      let out;
      try {
        const tx = db.transaction("takes", mode), r = fn(tx.objectStore("takes"));
        if (r) r.onsuccess = () => { out = r.result; };
        tx.oncomplete = () => { db.close(); resolve(out); };
        tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
      } catch (e) { db.close(); reject(e); }
    };
  });
}
async function spSaveTakes(key, takes) {
  const rows = await Promise.all(takes.map(async k => (k ? { buf: k.blob ? await k.blob.arrayBuffer() : null, mime: k.blob ? k.blob.type : "", seconds: k.seconds, slides: k.slides || null, stats: k.stats || null } : null)));
  return spDB("readwrite", s => s.put({ ts: Date.now(), takes: rows }, key));
}
async function spLoadTakes(key) {
  try {
    const r = await spDB("readonly", s => s.get(key));
    return r ? { ts: r.ts, takes: r.takes.map(k => (k ? { blob: k.buf ? new Blob([k.buf], { type: k.mime }) : null, seconds: k.seconds, slides: k.slides, stats: k.stats } : null)) } : null;
  } catch (e) { return null; }
}
function spDeleteTakes(key) { return spDB("readwrite", s => s.delete(key)); }
function deleteAllRecordings() { spMemory = {}; return spDB("readwrite", s => s.clear()); }

/* =====================================================================
   REVIEW: listen again, model answers, rough figures
   options: { record: {ts}, onDelete(), stored: bool }
   ===================================================================== */
let spURLs = [], spPlayToken = 0, spPlayStop = null;
function spStopPlayback() { spPlayToken++; if (spPlayStop) spPlayStop(); spPlayStop = null; $$(".sp-take audio").forEach(a => { if (!a.paused) a.pause(); }); }
function spURL(blob) { const u = URL.createObjectURL(blob); spURLs.push(u); return u; }
function spFreeURLs() { spURLs.forEach(u => URL.revokeObjectURL(u)); spURLs = []; }
/* MediaRecorder files often have no length in the header: jump to the end once so the browser finds it */
function spFixDuration(a) {
  a.addEventListener("loadedmetadata", () => {
    if (isFinite(a.duration)) return;
    const back = () => { if (!isFinite(a.duration)) return; a.removeEventListener("durationchange", back); a.currentTime = 0; };
    a.addEventListener("durationchange", back);
    a.currentTime = 1e7;
  }, { once: true });
}
function spStatsHTML(k, s) {
  if (!k || !k.stats) return "";
  if (k.stats.silent) return '<p class="small warn-text">⚠ ' + esc(t("sp.stSilent")) + '</p>';
  const short = k.stats.speech < s.rec.min * 0.8;
  return '<p class="small muted">' + esc(t("sp.stSpeech", { v: fmtTime(Math.round(k.stats.speech)) })) + ' · ' + esc(t("sp.stPauses", { n: k.stats.pauses })) + (short ? ' · <span class="warn-text">' + esc(t("sp.stShort", { v: fmtTime(s.rec.min) })) + '</span>' : '') + '</p>';
}
function renderSpeakingTakes(el, steps, takes, opt) {
  const o = opt || {}, urls = {}, hasAudio = takes && takes.some(k => k && k.blob);
  const model = s => Array.isArray(s.model) ? s.model.map((m, i) => '<p><b>' + (i + 1) + '.</b> ' + esc(m) + '</p>').join("") : '<p>' + esc(s.model) + '</p>';
  el.innerHTML = '<div class="sp-review"><h4>' + esc(t("sp.review")) + '</h4>' + (o.ts ? '<p class="small muted">' + esc(t("sp.recordedOn", { d: new Date(o.ts).toLocaleString(LANG, { dateStyle: "medium", timeStyle: "short" }) })) + '</p>' : '') +
    (hasAudio && steps.length > 1 ? '<div class="row"><button type="button" class="btn sm" data-sp="all">' + esc(t("sp.playAll")) + '</button></div>' : '') +
    steps.map((s, i) => {
      const k = takes && takes[i];
      return (s.head && s.head !== (steps[i - 1] || {}).head ? '<h4 class="sp-part" lang="de">' + esc(s.head) + '</h4>' : '') + '<div class="sp-take" data-i="' + i + '">' +
        (s.say ? '<div class="sp-said"><button type="button" class="btn sm" data-line="' + i + '" aria-label="' + esc(t("sp.playLine")) + '">▶</button><p lang="de"><b>' + esc(s.say.who) + ':</b> ' + esc(s.say.text) + '</p></div>' : '') +
        (s.rec ? '<div class="sp-own">' + (k && k.blob ? '<b class="small">' + esc(t("sp.you")) + '</b><audio controls preload="metadata" data-take="' + i + '"></audio>' + (window.B1_PLATFORM === "web" ? '<button type="button" class="btn sm ghost" data-save="' + i + '">' + esc(t("sp.save")) + '</button>' : '') : '') + '</div>' +
          spStatsHTML(k, s) +
          (k && k.slides ? '<p class="small muted">' + esc(t("sp.perSlide")) + ': ' + k.slides.map((x, n) => (n + 1) + " → " + fmtTime(Math.round(x))).join(" · ") + '</p>' : '') +
          '<details class="sp-model"><summary>' + esc(t("sp.model")) + '</summary><div class="model" lang="de">' + model(s) + '</div></details>' : '') +
        '</div>';
    }).join("") +
    '<p class="small muted">' + esc(t("sp.modelNote")) + (takes && takes.some(k => k && k.stats) ? ' ' + esc(t("sp.stNote")) : '') + '</p>' +
    (o.stored === false ? '<p class="small warn-text">⚠ ' + esc(t("sp.notSaved")) + '</p>' : '') +
    (hasAudio && o.onDelete ? '<button type="button" class="btn sm ghost danger" data-sp="del">' + esc(t("sp.delete")) + '</button>' : '') + '</div>';
  $$("audio[data-take]", el).forEach(a => {
    const i = a.dataset.take; urls[i] = spURL(takes[i].blob); spFixDuration(a); a.src = urls[i];
    a.addEventListener("play", () => { if (!a.dataset.auto) { spPlayToken++; spStopVoice(); setAll(false); } $$("audio[data-take]", el).forEach(b => { if (b !== a && !b.paused) b.pause(); }); });
  });
  $$("[data-save]", el).forEach(b => b.addEventListener("click", () => {
    const k = takes[b.dataset.save], ext = /mp4/.test(k.blob.type) ? "m4a" : /ogg/.test(k.blob.type) ? "ogg" : "webm";
    const a = document.createElement("a");
    a.href = urls[b.dataset.save]; a.download = "sprechen-" + (o.name || "b1") + "-" + (Number(b.dataset.save) + 1) + "." + ext;
    document.body.appendChild(a); a.click(); a.remove();
  }));
  $$("[data-line]", el).forEach(b => b.addEventListener("click", () => {
    spStopPlayback(); setAll(false);
    b.classList.add("on");
    spSay(steps[b.dataset.line].say).then(r => { b.classList.remove("on"); if (r === "none") toast(t("sp.readLine")); });
  }));
  const all = $('[data-sp="all"]', el);
  let running = false;
  function setAll(on) { running = on; if (all) all.textContent = on ? t("sp.stopAll") : t("sp.playAll"); }
  if (all) all.addEventListener("click", async () => {
    if (running) { spStopPlayback(); spStopVoice(); setAll(false); return; }
    spStopPlayback(); spStopVoice(); setAll(true);
    const me = ++spPlayToken;
    for (let i = 0; i < steps.length && me === spPlayToken; i++) {
      const box = $('.sp-take[data-i="' + i + '"]', el); if (!box) break;
      $$(".sp-take", el).forEach(x => x.classList.toggle("now", x === box));
      if (steps[i].say) await spSay(steps[i].say);
      if (me !== spPlayToken) break;
      const a = $("audio", box);
      if (a) await new Promise(res => {
        const end = () => { delete a.dataset.auto; a.removeEventListener("ended", end); a.removeEventListener("pause", end); spPlayStop = null; res(); };
        a.dataset.auto = "1"; a.currentTime = 0; spPlayStop = end;
        a.addEventListener("ended", end); a.addEventListener("pause", end);
        a.play().catch(end);
      });
    }
    $$(".sp-take", el).forEach(x => x.classList.remove("now"));
    if (me === spPlayToken) setAll(false);
  });
  const del = $('[data-sp="del"]', el);
  if (del) del.addEventListener("click", () => { if (confirm(t("sp.confirmDel"))) { spStopPlayback(); o.onDelete(); } });
}

/* =====================================================================
   TAB
   ===================================================================== */
const SP = { currentId: null, timer: null, token: 0 };
let spMemory = {};      // newest takes of this visit when IndexedDB is not available
/* Called when the tab is left or another task is opened: microphone off, everything silent */
function stopSpeaking() {
  SP.token++;
  if (spActiveRun) spActiveRun.cancel();
  spStopVoice(); spStopPlayback();
  clearInterval(SP.timer); SP.timer = null;
}
window.addEventListener("pagehide", () => { if (spActiveRun) spActiveRun.cancel(); });

function renderSpeaking() {
  stopSpeaking();
  $("#tab-speaking").innerHTML =
    '<div class="section-head"><h2>' + esc(t("nav.speaking")) + '</h2><p class="muted">' + esc(t("sp.intro")) + '</p><p class="small sp-privacy">🔒 ' + esc(t("sp.privacy")) + '</p></div>' +
    '<label class="field sp-pick">' + esc(t("sp.choose")) + '<select id="spPick"></select></label>' +
    '<div class="two-col"><div class="item-list" id="spList"></div><div id="spMain"></div></div>';
  $("#spPick").addEventListener("change", e => openSpeaking(e.target.value));
  const first = DB.speaking.find(x => !speakingCompleted(x)) || DB.speaking[0];
  openSpeaking(SP.currentId || resumeId("speaking") || (first && first.id));
}
function renderSpeakingList() {
  const groups = [1, 2].map(p => [p, DB.speaking.filter(x => x.part === p)]).filter(g => g[1].length);
  const status = it => { const r = state.speaking[it.id]; if (speakingCompleted(it)) return "✓ " + t("sp.done"); const p = r && r.parts && [2, 3].find(x => r.parts[x]); return p ? t("sp.partDone", { p: p }) : t("l.notDone"); };
  $("#spList").innerHTML = groups.map(g => '<h4 class="sp-group">' + esc(t("sp.g" + g[0])) + '</h4>' + g[1].map(it =>
    '<button type="button" class="item-btn' + (it.id === SP.currentId ? " active" : "") + '" data-id="' + esc(it.id) + '"><span class="t">' + esc(speakingTitle(it)) + '</span>' +
    '<span class="row"><span class="badge ' + esc(it.difficulty) + '" data-diff="' + esc(it.difficulty) + '">' + esc(diffLabel(it.difficulty)) + '</span><span class="small muted">' + esc(status(it)) + '</span></span></button>').join("")).join("");
  $$("#spList .item-btn").forEach(b => b.addEventListener("click", () => openSpeaking(b.dataset.id)));
  $("#spPick").innerHTML = groups.map(g => '<optgroup label="' + esc(t("sp.g" + g[0])) + '">' + g[1].map(it => '<option value="' + esc(it.id) + '"' + (it.id === SP.currentId ? " selected" : "") + '>' + (speakingCompleted(it) ? "✓ " : "") + esc(speakingTitle(it)) + '</option>').join("") + '</optgroup>').join("");
}
function spPhrasesHTML(parts) {
  const list = DB.speakingPhrases.filter(p => parts.indexOf(p.part) >= 0);
  if (!list.length) return "";
  return '<details class="sp-phrases"><summary>' + esc(t("sp.phrases")) + '</summary><div class="sp-phrase-grid">' + list.map(p =>
    '<div><h5>' + esc(loc(p.label)) + '</h5><ul lang="de">' + arr(p.phrases).map(x => '<li>' + esc(x) + '</li>').join("") + '</ul></div>').join("") + '</div></details>';
}
function spChecklistHTML(item, part) {
  const checks = (state.speaking[item.id] || {}).checks || {};
  return '<ul class="checklist">' + Array.from({ length: SP_CHECKS[part] }, (_, i) => '<li><label><input type="checkbox" data-check="' + part + '-' + i + '"' + (checks[part + "-" + i] ? " checked" : "") + '><span>' + esc(t("sp.c" + part + "." + i)) + '</span></label></li>').join("") + '</ul>';
}

function openSpeaking(id) {
  const item = DB.speaking.find(x => x.id === id);
  if (!item) { $("#spMain").innerHTML = '<div class="card">' + esc(t("sp.none")) + '</div>'; return; }
  stopSpeaking(); spFreeURLs(); tabRendered.mock = false;   // a mock exam result may show recordings too
  SP.currentId = id;
  state.resume.speaking = { id: id }; saveState();
  renderSpeakingList();
  const main = $("#spMain"), rec = state.speaking[id] || { notes: {} };
  const theme = item.part === 2 ? (item.themes.find(x => x.key === rec.theme) || item.themes[0]) : null;
  const notes = () => (state.speaking[id] || {}).notes || {};
  const meta = '<div class="ex-meta"><span class="badge accent">' + esc(topicLabel(item.topic)) + '</span><span class="badge ' + esc(item.difficulty) + '">' + esc(diffLabel(item.difficulty)) + '</span><span class="small muted">' + esc(t("sp.partner", { n: item.partner.name })) + '</span></div>';
  const prepHead = part => '<div class="row"><h3>' + esc(t("sp.prep")) + '</h3><span class="spacer"></span><span class="sp-count" id="spCount" role="timer"></span><button type="button" class="btn sm" id="spTimer" data-min="' + SP_PREP_MIN[part] + '">' + esc(t("sp.timerStart", { n: SP_PREP_MIN[part] })) + '</button></div><p class="small muted">' + esc(t("sp.prepNote")) + '</p>';
  const noteArea = (key, label, rows) => '<textarea class="sp-note" lang="de" spellcheck="false" rows="' + rows + '" maxlength="' + SP_NOTE_MAX + '" data-note="' + key + '" aria-label="' + esc(label) + '" placeholder="' + esc(t("sp.notesPh")) + '">' + esc(notes()[key] || "") + '</textarea>';
  const stage = (part, how) => '<div class="card" data-part="' + part + '"><h3>' + esc(t("sp.speak" + part)) + '</h3><p class="small muted">' + esc(t("sp.about" + part)) + '</p><p>' + esc(how) + '</p>' +
    (part === 3 ? spPhrasesHTML([3]) : '') +
    '<div class="ex-actions sp-start"><button type="button" class="btn primary" data-start="rec">' + esc(t("sp.start")) + '</button><button type="button" class="btn" data-start="norec">' + esc(t("sp.startNoRec")) + '</button></div>' +
    '<p class="note small warn-text hidden" data-sp="err" role="alert"></p><div data-sp="stage"></div><div data-sp="takes"></div>' +
    '<details class="sp-check"><summary>' + esc(t("sp.check")) + '</summary><p class="small muted">' + esc(t("sp.checkNote")) + '</p>' + spChecklistHTML(item, part) + '</details></div>';
  const ai = '<div class="card"><h3>' + esc(t("sp.ai")) + '</h3><p class="small muted">' + esc(t("sp.aiNote")) + '</p><button type="button" class="btn" id="spAI">' + esc(t("sp.aiCopy")) + '</button></div>' +
    '<div class="card sp-foot"><button type="button" class="btn sm ghost danger" data-action="delete-recordings">' + esc(t("sp.deleteAll")) + '</button></div>';

  if (item.part === 1) {
    main.innerHTML = '<div class="card">' + meta + '<h3>' + esc(loc(item.title)) + '</h3><div class="prompt-box" lang="de"><div>' + esc(item.situation) + '</div><ul>' + item.points.map(p => '<li>' + esc(p) + '</li>').join("") + '</ul></div>' +
      (item.situationT ? '<p class="prompt-en small muted" lang="' + locLang(item.situationT) + '"><span class="prompt-en-tag">' + locLang(item.situationT).toUpperCase() + '</span>' + esc(loc(item.situationT)) + '</p>' : '') + '</div>' +
      '<div class="card">' + prepHead(1) + noteArea("n", t("sp.notes"), 5) + spPhrasesHTML([1]) + '</div>' +
      stage(1, t("sp.how1", { n: item.turns.filter(x => x.text).length })) + ai;
  } else {
    main.innerHTML = '<div class="card">' + meta + '<p>' + esc(t("sp.themePick")) + '</p><div class="sp-themes" role="group">' + item.themes.map((th, i) =>
        '<button type="button" class="btn sp-theme' + (th === theme ? " on" : "") + '" data-theme-key="' + esc(th.key) + '" aria-pressed="' + (th === theme) + '"><span class="small muted">' + esc(t("sp.theme", { n: i + 1 })) + '</span><strong lang="de">' + esc(th.title) + '</strong><span class="small muted">' + esc(loc(th.titleT)) + '</span></button>').join("") + '</div></div>' +
      '<div class="card">' + prepHead(2) + '<ol class="sp-slides">' + SP_SLIDES.map((s, i) => '<li><div><div class="small muted">' + esc(t("sp.slide", { n: i + 1 })) + '</div><h4 lang="de">' + esc(s[0]) + '</h4><p class="small" lang="de">' + esc(s[1]) + '</p><p class="small muted">' + esc(t("sp.slide" + (i + 1))) + '</p>' +
        (i > 0 && i < 4 && arr(theme.ideas)[i - 1] ? '<p class="small sp-idea" lang="de">💡 ' + esc(theme.ideas[i - 1]) + '</p>' : '') + '</div>' + noteArea(theme.key + i, t("sp.notes") + " " + (i + 1), 4) + '</li>').join("") + '</ol>' + spPhrasesHTML([2]) + '</div>' +
      stage(2, t("sp.how2")) + stage(3, t("sp.how3", { n: item.partner.name })) + ai;
    $$("[data-theme-key]", main).forEach(b => b.addEventListener("click", () => { if (b.dataset.themeKey === theme.key) return; spFlushNotes(); spRecord(id).theme = b.dataset.themeKey; saveState(); openSpeaking(id); }));
  }

  // notes: saved while typing
  let saveTimer = null;
  const flush = () => { if (!saveTimer) return; clearTimeout(saveTimer); saveTimer = null; const r = spRecord(id); $$("[data-note]", main).forEach(ta => { if (ta.value.trim()) r.notes[ta.dataset.note] = ta.value.slice(0, SP_NOTE_MAX); else delete r.notes[ta.dataset.note]; }); saveState(); };
  spFlushNotes = flush;
  $$("[data-note]", main).forEach(ta => { ta.addEventListener("input", () => { clearTimeout(saveTimer); saveTimer = setTimeout(flush, 400); }); ta.addEventListener("blur", flush); });
  $$("[data-check]", main).forEach(c => c.addEventListener("change", () => { const r = spRecord(id); if (c.checked) r.checks[c.dataset.check] = true; else delete r.checks[c.dataset.check]; saveState(); }));

  // preparation countdown
  $("#spTimer").addEventListener("click", e => {
    const b = e.currentTarget, count = $("#spCount");
    const reset = () => { clearInterval(SP.timer); SP.timer = null; b.textContent = t("sp.timerStart", { n: b.dataset.min }); count.textContent = ""; };
    if (SP.timer) { reset(); return; }
    const until = Date.now() + Number(b.dataset.min) * 60000;
    b.textContent = t("sp.timerStop");
    const show = () => { const left = Math.ceil((until - Date.now()) / 1000); if (left <= 0) { reset(); toast(t("sp.timerEnd")); } else count.textContent = fmtTime(left); };
    SP.timer = setInterval(show, 500); show();
  });
  $("#spAI").addEventListener("click", () => {
    flush();
    const prompt = buildSpeakingPrompt(item, theme, notes());
    copyToClipboard(prompt).then(() => toast(t("sp.aiCopied"))).catch(() => {
      const w = window.open("", "_blank");
      if (w) { const pre = w.document.createElement("pre"); pre.style.whiteSpace = "pre-wrap"; pre.textContent = prompt; w.document.body.appendChild(pre); }
      toast(t("w.clipBlocked"));
    });
  });
  $$("[data-part]", main).forEach(card => setupSpeakingStage(card, item, Number(card.dataset.part), theme, notes));
}
let spFlushNotes = function () {};

function setupSpeakingStage(card, item, part, theme, notes) {
  const key = item.id + (theme ? ":" + theme.key : "") + ":" + part, me = SP.token;
  const stage = $('[data-sp="stage"]', card), takesBox = $('[data-sp="takes"]', card), err = $('[data-sp="err"]', card), startRow = $(".sp-start", card), recBtn = $('[data-start="rec"]', card);
  const steps = () => speakingSteps(item, part, theme && theme.key, notes());
  let saved = false;
  const show = (r, stored) => {
    saved = !!(r && r.takes.some(k => k && k.blob));
    recBtn.textContent = saved ? t("sp.again") : t("sp.start");
    if (!r) { takesBox.innerHTML = ""; return; }
    renderSpeakingTakes(takesBox, steps(), r.takes, { ts: saved ? r.ts : 0, stored: stored, name: key.replace(/:/g, "-"),
      onDelete: () => { delete spMemory[key]; spDeleteTakes(key).catch(() => {}).then(() => { show(null); toast(t("sp.deleted")); }); } });
  };
  if (spMemory[key]) show(spMemory[key], false);
  else spLoadTakes(key).then(r => { if (r && me === SP.token && card.isConnected) show(r, true); });
  const lock = on => { $$("[data-start]", $("#spMain")).forEach(b => { b.disabled = on; }); startRow.classList.toggle("hidden", on); takesBox.classList.toggle("hidden", on); };
  const start = record => {
    if (record && saved && !confirm(t("sp.confirmReplace"))) return;
    spFlushNotes(); err.classList.add("hidden"); lock(true);
    const n = notes().n;
    const aside = item.part === 1 ? '<ul lang="de">' + item.points.map(p => '<li>' + esc(p) + '</li>').join("") + '</ul>' + (n ? '<p class="sp-mynotes" lang="de">' + esc(n).replace(/\n/g, "<br>") + '</p>' : '') : '';
    const list = steps();
    runSpeaking(stage, list, {
      record: record, aside: aside,
      onCancel: () => lock(false),
      onError: m => { lock(false); err.textContent = m; err.classList.remove("hidden"); },
      onDone: async (takes, seconds) => {
        const now = SP.token;
        lock(false);
        const r = spRecord(item.id);
        r.attempts = (r.attempts || 0) + 1; r.ts = Date.now();
        await Promise.all(takes.map(async k => { if (k && k.blob) k.stats = await spAnalyse(k.blob); }));
        const measured = takes.filter(k => k && k.stats), spoken = measured.length ? measured.reduce((a, k) => a + k.stats.speech, 0) : seconds;
        if (spoken >= SP_MIN_SECONDS[part]) r.parts[part] = true; else toast(t("sp.tooShort"));
        saveState();
        let stored = true;
        if (record) { try { await spSaveTakes(key, takes); delete spMemory[key]; } catch (e) { stored = false; spMemory[key] = { ts: Date.now(), takes: takes }; } }
        if (now !== SP.token || !card.isConnected) return;
        renderSpeakingList();
        show({ ts: Date.now(), takes: takes }, stored);
        $(".sp-check", card).open = true;
        takesBox.scrollIntoView({ block: "start", behavior: "smooth" });
      }
    });
    stage.scrollIntoView({ block: "center", behavior: "smooth" });
  };
  recBtn.addEventListener("click", () => start(true));
  $('[data-start="norec"]', card).addEventListener("click", () => start(false));
}

/* Prompt for an AI assistant with voice mode (only copied to the clipboard, never sent by the app) */
function buildSpeakingPrompt(item, theme, notes) {
  const langName = (LANGS.find(l => l.code === LANG) || LANGS[0]).english;
  const lines = ["Let's practise the oral part of a German B1 exam (Goethe-Zertifikat B1 format) by voice.",
    "Speak only German with me during the exercise, at B1 level, in short turns, and wait for my answers. Do not correct me until the exercise is over. Give the feedback at the end in " + langName + ", with the German examples in German.", ""];
  if (item.part === 1) {
    lines.push("## Task: plan something together (about 3 minutes)", "You are my partner " + item.partner.name + ". Use \"du\".", "Situation (German): " + item.situation, "Points to plan:");
    item.points.forEach(p => lines.push("- " + p));
    lines.push("", item.starts === "you" ? "I start the conversation." : "You start the conversation.", "Make suggestions of your own, disagree with me at least once, ask me questions and make sure we cover every point and take a decision.");
  } else {
    lines.push("## Task: presentation and discussion", "My topic: " + theme.title,
      "1. Ask me to begin. I speak for about 3 minutes in five steps: introduction, my own experience, the situation in my country, pros and cons with my opinion, conclusion. Do not interrupt me.",
      "2. Then give me short feedback as my partner " + item.partner.name + " (\"du\") and ask one question. After my answer, ask a second question as the examiner (\"Sie\").",
      "3. Then give a one-minute presentation yourself on: " + item.talk.title + " After it, I give you feedback and ask you a question. Answer it.");
    const mine = SP_SLIDES.map((s, i) => notes[theme.key + i] ? "- " + s[0] + ": " + notes[theme.key + i].replace(/\s+/g, " ") : "").filter(Boolean);
    if (mine.length) lines.push("", "My notes:", ...mine);
  }
  lines.push("", "## Feedback at the end", "1. How well I did the task, how I reacted or linked my ideas, my vocabulary, my grammar and, only if you can really hear it, my pronunciation.",
    "2. My most important mistakes: what I said → correct German → short rule.", "3. Three better phrases I could have used.", "4. One thing to practise next.");
  return lines.join("\n");
}
