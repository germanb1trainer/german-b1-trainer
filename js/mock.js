"use strict";
/* =====================================================================
   MOCK EXAM MODULE  ·  js/mock.js   (tab "Mock exams")
   ---------------------------------------------------------------------
   Loaded BEFORE js/app.js (after js/speaking.js); it only defines functions
   and texts, and uses the helpers of app.js ($, esc, t, loc, state …) when
   it runs. Data: window.MOCK_DB in data/mocks.js.

   HOW AN EXAM RUNS
     state.mocks.run      the exam in progress (one at a time), or null
     state.mocks.history  finished modules, newest last
   Every deadline is a point in time ("end"), never a counter, so reloading,
   closing the app or a sleeping phone cannot stop the clock. mkTick() looks
   at it twice a second on every tab; mockBoot() settles what ran out while
   the app was closed.
     Lesen, Schreiben   one deadline; submitted automatically
     Hören              a list of steps (read → play → pause …) with known
                        lengths; mkGoStep() moves on, no pause and no rewind
     Sprechen           preparation with a deadline, then runSpeaking() of
                        js/speaking.js with the steps of the three parts

   Mock exams do not count towards the overall percentage of the app.
   Points are never stored: they are worked out from the answers.
   ===================================================================== */

/* key: [en, es, it, fr, pt] */
const MOCK_I18N = (function () {
  const rows = {
    "nav.mock": ["Mock exams", "Simulacros", "Simulazioni d'esame", "Examens blancs", "Simulações de exame"],
    "mk.intro": ["Complete exams in the format of the Goethe-Zertifikat B1, with the real times and a mark at the end.", "Exámenes completos con el formato del Goethe-Zertifikat B1, con los tiempos reales y nota al final.", "Esami completi nel formato del Goethe-Zertifikat B1, con i tempi reali e un voto finale.", "Des examens complets au format du Goethe-Zertifikat B1, avec les vrais temps et une note à la fin.", "Exames completos no formato do Goethe-Zertifikat B1, com os tempos reais e nota no fim."],
    "mk.own": ["All texts were written for this app. They are not official material of the Goethe-Institut.", "Todos los textos se han escrito para esta app. No son material oficial del Goethe-Institut.", "Tutti i testi sono stati scritti per questa app. Non sono materiale ufficiale del Goethe-Institut.", "Tous les textes ont été écrits pour cette app. Ce n'est pas du matériel officiel du Goethe-Institut.", "Todos os textos foram escritos para esta app. Não são material oficial do Goethe-Institut."],
    "mk.none": ["No mock exams yet.", "Todavía no hay simulacros.", "Ancora nessuna simulazione.", "Pas encore d'examen blanc.", "Ainda não há simulações."],
    "mk.d.lesen": ["5 parts, 30 questions", "5 partes, 30 preguntas", "5 parti, 30 domande", "5 parties, 30 questions", "5 partes, 30 perguntas"],
    "mk.d.hoeren": ["4 parts, 30 questions; the audio runs by itself", "4 partes, 30 preguntas; el audio avanza solo", "4 parti, 30 domande; l'audio va avanti da solo", "4 parties, 30 questions ; l'audio avance tout seul", "4 partes, 30 perguntas; o áudio avança sozinho"],
    "mk.d.schreiben": ["3 texts of about 80, 80 and 40 words", "3 textos de unas 80, 80 y 40 palabras", "3 testi di circa 80, 80 e 40 parole", "3 textes d'environ 80, 80 et 40 mots", "3 textos de cerca de 80, 80 e 40 palavras"],
    "mk.d.sprechen": ["15 min to prepare, then about 10 min of speaking with recording", "15 min de preparación y unos 10 min hablando, con grabación", "15 min di preparazione, poi circa 10 min di orale con registrazione", "15 min de préparation, puis environ 10 min d'oral avec enregistrement", "15 min de preparação e cerca de 10 min a falar, com gravação"],
    "mk.min": ["{n} min", "{n} min", "{n} min", "{n} min", "{n} min"],
    "mk.approx": ["about {n} min", "unos {n} min", "circa {n} min", "environ {n} min", "cerca de {n} min"],
    "mk.doneOf": ["{n} of 4 modules done", "{n} de 4 módulos hechos", "{n} moduli su 4 fatti", "{n} modules sur 4 faits", "{n} de 4 módulos feitos"],
    "mk.notDone": ["Not done yet", "Sin hacer", "Non ancora fatto", "Pas encore fait", "Por fazer"],
    "mk.last": ["Last result: {p}/100", "Último resultado: {p}/100", "Ultimo risultato: {p}/100", "Dernier résultat : {p}/100", "Último resultado: {p}/100"],
    "mk.lastOpen": ["Done, not scored yet", "Hecho, sin puntuar", "Fatto, senza punteggio", "Fait, pas encore noté", "Feito, por pontuar"],
    "mk.start": ["Start", "Empezar", "Inizia", "Commencer", "Começar"],
    "mk.startM": ["Start {m}", "Empezar {m}", "Inizia {m}", "Commencer {m}", "Começar {m}"],
    "mk.full": ["Whole exam", "Examen completo", "Esame completo", "Examen complet", "Exame completo"],
    "mk.startFull": ["Start the whole exam", "Empezar el examen completo", "Inizia l'esame completo", "Commencer l'examen complet", "Começar o exame completo"],
    "mk.fullNote": ["All modules in a row: about {t}, plus breaks of up to 15 minutes. You see the results at the end.", "Todos los módulos seguidos: unas {t}, más descansos de hasta 15 minutos. Ves los resultados al final.", "Tutti i moduli di seguito: circa {t}, più pause fino a 15 minuti. I risultati si vedono alla fine.", "Tous les modules à la suite : environ {t}, plus des pauses de 15 minutes maximum. Les résultats s'affichent à la fin.", "Todos os módulos seguidos: cerca de {t}, mais intervalos até 15 minutos. Vês os resultados no fim."],
    "mk.audioPending": ["Audio pending", "Audio pendiente", "Audio in arrivo", "Audio en attente", "Áudio pendente"],
    "mk.audioMissing": ["The audio files of this exam do not exist yet. You can already do the other modules.", "Los audios de este simulacro todavía no existen. Ya puedes hacer los otros módulos.", "I file audio di questa simulazione non esistono ancora. Puoi già fare gli altri moduli.", "Les fichiers audio de cet examen n'existent pas encore. Tu peux déjà faire les autres modules.", "Os ficheiros de áudio desta simulação ainda não existem. Já podes fazer os outros módulos."],
    "mk.fullNoAudio": ["Hören is left out for now because its audio does not exist yet.", "De momento se salta Hören porque su audio todavía no existe.", "Per ora Hören viene saltato perché l'audio non esiste ancora.", "Pour l'instant, Hören est laissé de côté car son audio n'existe pas encore.", "Por agora, Hören fica de fora porque o áudio ainda não existe."],
    "mk.loading": ["Loading audio: {a} of {n}", "Cargando audio: {a} de {n}", "Caricamento audio: {a} di {n}", "Chargement de l'audio : {a} sur {n}", "A carregar o áudio: {a} de {n}"],
    "mk.loadFail": ["The audio could not be loaded. Check your connection and try again.", "No se ha podido cargar el audio. Comprueba la conexión e inténtalo otra vez.", "Impossibile caricare l'audio. Controlla la connessione e riprova.", "Impossible de charger l'audio. Vérifie ta connexion et réessaie.", "Não foi possível carregar o áudio. Verifica a ligação e tenta de novo."],
    "mk.retry": ["Try again", "Intentar de nuevo", "Riprova", "Réessayer", "Tentar de novo"],
    "mk.rules": ["How it works", "Cómo funciona", "Come funziona", "Comment ça marche", "Como funciona"],
    "mk.r1": ["Each module has one clock. It keeps running if you close the app. Your answers are saved, so you can come back.", "Cada módulo tiene un solo reloj, que sigue corriendo si cierras la app. Tus respuestas se guardan y puedes volver.", "Ogni modulo ha un solo orologio, che continua anche se chiudi l'app. Le risposte vengono salvate e puoi tornare.", "Chaque module a un seul chrono, qui continue si tu fermes l'app. Tes réponses sont enregistrées et tu peux revenir.", "Cada módulo tem um só relógio, que continua se fechares a app. As respostas ficam guardadas e podes voltar."],
    "mk.r2": ["When the time is over, the module is submitted by itself. You can also submit earlier.", "Cuando se acaba el tiempo, el módulo se entrega solo. También puedes entregarlo antes.", "Quando il tempo finisce, il modulo viene consegnato da solo. Puoi anche consegnarlo prima.", "Quand le temps est écoulé, le module est rendu automatiquement. Tu peux aussi le rendre avant.", "Quando o tempo acaba, o módulo é entregue sozinho. Também o podes entregar antes."],
    "mk.r3": ["There are no corrections, translations or transcripts until you submit.", "No hay correcciones, traducciones ni transcripciones hasta que entregas.", "Niente correzioni, traduzioni o trascrizioni finché non consegni.", "Pas de corrections, de traductions ni de transcriptions avant d'avoir rendu.", "Não há correções, traduções nem transcrições até entregares."],
    "mk.r4": ["You need 60 of 100 points in each module, as in the real exam. For Lesen and Hören that is 18 of 30 correct answers.", "Necesitas 60 de 100 puntos en cada módulo, como en el examen real. En Lesen y Hören son 18 de 30 respuestas correctas.", "Servono 60 punti su 100 in ogni modulo, come all'esame vero. Per Lesen e Hören sono 18 risposte giuste su 30.", "Il faut 60 points sur 100 dans chaque module, comme au vrai examen. Pour Lesen et Hören, cela fait 18 bonnes réponses sur 30.", "Precisas de 60 em 100 pontos em cada módulo, como no exame real. Em Lesen e Hören são 18 de 30 respostas certas."],
    "mk.r5": ["Mock exams do not change your overall progress. You find your results here and in Progress.", "Los simulacros no cambian tu progreso total. Encuentras los resultados aquí y en Progreso.", "Le simulazioni non cambiano i tuoi progressi totali. I risultati sono qui e in Progressi.", "Les examens blancs ne changent pas ta progression totale. Tu trouves tes résultats ici et dans Progrès.", "As simulações não alteram o teu progresso total. Encontras os resultados aqui e em Progresso."],
    "mk.i.lesen.0": ["65 minutes for all five parts.", "65 minutos para las cinco partes.", "65 minuti per tutte e cinque le parti.", "65 minutes pour les cinq parties.", "65 minutos para as cinco partes."],
    "mk.i.lesen.1": ["Each part shows a suggested time. It is only a guide.", "En cada parte ves un tiempo recomendado. Es solo una orientación.", "Ogni parte indica un tempo consigliato. È solo un'indicazione.", "Chaque partie indique un temps conseillé. C'est seulement un repère.", "Cada parte mostra um tempo recomendado. É só uma orientação."],
    "mk.i.lesen.2": ["You can move freely between the parts and change your answers until you submit.", "Puedes moverte libremente entre las partes y cambiar respuestas hasta que entregues.", "Puoi passare liberamente da una parte all'altra e cambiare le risposte finché non consegni.", "Tu peux passer librement d'une partie à l'autre et changer tes réponses avant de rendre.", "Podes mudar livremente de parte e alterar respostas até entregares."],
    "mk.i.hoeren.0": ["Parts 1 and 4 are played twice, parts 2 and 3 only once.", "Las partes 1 y 4 suenan dos veces; la 2 y la 3, solo una.", "Le parti 1 e 4 si sentono due volte, la 2 e la 3 una sola volta.", "Les parties 1 et 4 passent deux fois, les parties 2 et 3 une seule fois.", "As partes 1 e 4 ouvem-se duas vezes; a 2 e a 3, só uma."],
    "mk.i.hoeren.1": ["You cannot pause or go back. The time to read the questions is included.", "No puedes pausar ni volver atrás. El tiempo para leer las preguntas está incluido.", "Non puoi mettere in pausa né tornare indietro. Il tempo per leggere le domande è incluso.", "Tu ne peux ni mettre en pause ni revenir en arrière. Le temps pour lire les questions est inclus.", "Não podes pausar nem voltar atrás. O tempo para ler as perguntas está incluído."],
    "mk.i.hoeren.2": ["At the end you have 5 minutes to check your answers. You can submit earlier.", "Al final tienes 5 minutos para repasar las respuestas. Puedes entregar antes.", "Alla fine hai 5 minuti per controllare le risposte. Puoi consegnare prima.", "À la fin, tu as 5 minutes pour relire tes réponses. Tu peux rendre plus tôt.", "No fim tens 5 minutos para rever as respostas. Podes entregar antes."],
    "mk.i.schreiben.0": ["60 minutes for three texts. Suggested: 20, 25 and 15 minutes.", "60 minutos para tres textos. Recomendado: 20, 25 y 15 minutos.", "60 minuti per tre testi. Consigliati: 20, 25 e 15 minuti.", "60 minutes pour trois textes. Conseillé : 20, 25 et 15 minutes.", "60 minutos para três textos. Recomendado: 20, 25 e 15 minutos."],
    "mk.i.schreiben.1": ["No translation, model text or spell check during the exam.", "Durante el examen no hay traducción, texto modelo ni corrector.", "Durante l'esame niente traduzione, testo modello o correttore.", "Pendant l'examen : pas de traduction, de texte modèle ni de correcteur.", "Durante o exame não há tradução, texto modelo nem corretor."],
    "mk.i.schreiben.2": ["Afterwards you compare with a model text and score yourself, or copy everything for Claude.", "Después comparas con un texto modelo y te puntúas, o lo copias todo para Claude.", "Dopo confronti con un testo modello e ti dai un punteggio, oppure copi tutto per Claude.", "Ensuite, tu compares avec un texte modèle et tu te notes, ou tu copies tout pour Claude.", "Depois comparas com um texto modelo e pontuas-te, ou copias tudo para o Claude."],
    "mk.i.sprechen.0": ["15 minutes to prepare all three parts. Write key words, not whole sentences.", "15 minutos para preparar las tres partes. Escribe palabras clave, no frases enteras.", "15 minuti per preparare tutte e tre le parti. Scrivi parole chiave, non frasi intere.", "15 minutes pour préparer les trois parties. Note des mots-clés, pas des phrases entières.", "15 minutos para preparar as três partes. Escreve palavras-chave, não frases inteiras."],
    "mk.i.sprechen.1": ["Then you speak for about 10 minutes: you plan something with a partner, give your talk and answer questions.", "Después hablas unos 10 minutos: planificas algo con un compañero, haces tu presentación y respondes a preguntas.", "Poi parli per circa 10 minuti: pianifichi qualcosa con un partner, fai la presentazione e rispondi a domande.", "Ensuite, tu parles environ 10 minutes : tu planifies avec un partenaire, tu fais ton exposé et tu réponds à des questions.", "Depois falas cerca de 10 minutos: planeias algo com um parceiro, fazes a apresentação e respondes a perguntas."],
    "mk.i.sprechen.2": ["The recording stays on this device. Afterwards you listen to it and score yourself.", "La grabación se queda en este dispositivo. Después la escuchas y te puntúas.", "La registrazione resta su questo dispositivo. Dopo la ascolti e ti dai un punteggio.", "L'enregistrement reste sur cet appareil. Ensuite, tu l'écoutes et tu te notes.", "A gravação fica neste dispositivo. Depois ouves e pontuas-te."],
    "mk.sound": ["🔊 Test the sound", "🔊 Probar el sonido", "🔊 Prova l'audio", "🔊 Tester le son", "🔊 Testar o som"],
    "mk.soundOk": ["If you hear a voice, you are ready.", "Si oyes una voz, está todo listo.", "Se senti una voce, è tutto pronto.", "Si tu entends une voix, tout est prêt.", "Se ouves uma voz, está tudo pronto."],
    "mk.back": ["← Back", "← Volver", "← Indietro", "← Retour", "← Voltar"],
    "mk.left": ["Time left", "Tiempo restante", "Tempo rimasto", "Temps restant", "Tempo restante"],
    "mk.chip": ["Exam in progress: go to the exam", "Examen en curso: ir al examen", "Esame in corso: vai all'esame", "Examen en cours : aller à l'examen", "Exame em curso: ir para o exame"],
    "mk.answered": ["{a} of {n} answered", "{a} de {n} respondidas", "{a} su {n} con risposta", "{a} réponses sur {n}", "{a} de {n} respondidas"],
    "mk.submit": ["Submit", "Entregar", "Consegna", "Rendre", "Entregar"],
    "mk.cancel": ["Cancel exam", "Cancelar examen", "Annulla esame", "Annuler l'examen", "Cancelar exame"],
    "mk.suggested": ["Suggested time: {n} min", "Tiempo recomendado: {n} min", "Tempo consigliato: {n} min", "Temps conseillé : {n} min", "Tempo recomendado: {n} min"],
    "mk.next": ["Next part →", "Parte siguiente →", "Parte successiva →", "Partie suivante →", "Parte seguinte →"],
    "mk.prev": ["← Previous part", "← Parte anterior", "← Parte precedente", "← Partie précédente", "← Parte anterior"],
    "mk.confirmSubmit": ["Submit {m} now? You cannot change your answers afterwards.", "¿Entregar {m} ahora? Después no podrás cambiar las respuestas.", "Consegnare {m} ora? Dopo non potrai cambiare le risposte.", "Rendre {m} maintenant ? Tu ne pourras plus changer tes réponses.", "Entregar {m} agora? Depois não poderás alterar as respostas."],
    "mk.confirmOpen": ["Questions without an answer: {n}. Submit {m} anyway?", "Preguntas sin responder: {n}. ¿Entregar {m} igualmente?", "Domande senza risposta: {n}. Consegnare {m} comunque?", "Questions sans réponse : {n}. Rendre {m} quand même ?", "Perguntas sem resposta: {n}. Entregar {m} mesmo assim?"],
    "mk.confirmEmpty": ["Empty texts: {n}. Submit {m} anyway?", "Textos vacíos: {n}. ¿Entregar {m} igualmente?", "Testi vuoti: {n}. Consegnare {m} comunque?", "Textes vides : {n}. Rendre {m} quand même ?", "Textos vazios: {n}. Entregar {m} mesmo assim?"],
    "mk.confirmCancel": ["Cancel {m}? What you have done in this module will be deleted.", "¿Cancelar {m}? Se borrará lo que hayas hecho en este módulo.", "Annullare {m}? Quello che hai fatto in questo modulo verrà eliminato.", "Annuler {m} ? Ce que tu as fait dans ce module sera effacé.", "Cancelar {m}? O que fizeste neste módulo será apagado."],
    "mk.warn": ["{n} minutes left", "Quedan {n} minutos", "Mancano {n} minuti", "Il reste {n} minutes", "Faltam {n} minutos"],
    "mk.warn1": ["1 minute left", "Queda 1 minuto", "Manca 1 minuto", "Il reste 1 minute", "Falta 1 minuto"],
    "mk.timeUp": ["Time is up. {m} has been submitted.", "Se acabó el tiempo. {m} se ha entregado.", "Tempo scaduto. {m} è stato consegnato.", "Temps écoulé. {m} a été rendu.", "Acabou o tempo. {m} foi entregue."],
    "mk.h.read": ["Read the questions", "Lee las preguntas", "Leggi le domande", "Lis les questions", "Lê as perguntas"],
    "mk.h.play": ["Listen", "Escucha", "Ascolta", "Écoute", "Ouve"],
    "mk.h.playN": ["Listen: {i} of {n}", "Escucha: {i} de {n}", "Ascolta: {i} di {n}", "Écoute : {i} sur {n}", "Ouve: {i} de {n}"],
    "mk.h.gap": ["You will hear it again", "Lo vas a oír otra vez", "Lo sentirai un'altra volta", "Tu vas l'entendre encore une fois", "Vais ouvir outra vez"],
    "mk.h.mark": ["Mark your answers", "Marca tus respuestas", "Segna le risposte", "Coche tes réponses", "Marca as respostas"],
    "mk.h.final": ["Check all your answers. You can submit now.", "Repasa todas las respuestas. Ya puedes entregar.", "Controlla tutte le risposte. Puoi già consegnare.", "Relis toutes tes réponses. Tu peux déjà rendre.", "Revê todas as respostas. Já podes entregar."],
    "mk.h.paused": ["The audio has stopped.", "El audio se ha parado.", "L'audio si è fermato.", "L'audio s'est arrêté.", "O áudio parou."],
    "mk.h.resume": ["The exam is still running. Continue to hear the audio.", "El examen sigue en marcha. Continúa para oír el audio.", "L'esame è ancora in corso. Continua per sentire l'audio.", "L'examen est toujours en cours. Continue pour entendre l'audio.", "O exame continua. Continua para ouvires o áudio."],
    "mk.h.continue": ["▶ Continue", "▶ Continuar", "▶ Continua", "▶ Continuer", "▶ Continuar"],
    "mk.s.prep": ["Preparation", "Preparación", "Preparazione", "Préparation", "Preparação"],
    "mk.s.pick": ["Choose one of the two topics:", "Elige uno de los dos temas:", "Scegli uno dei due temi:", "Choisis l'un des deux sujets :", "Escolhe um dos dois temas:"],
    "mk.s.p3": ["After your talk you answer two questions. Then your partner gives a talk: say what you think of it and ask a question. You cannot prepare this part.", "Después de tu presentación respondes a dos preguntas. Luego tu compañero hace la suya: da tu opinión y hazle una pregunta. Esta parte no se puede preparar.", "Dopo la presentazione rispondi a due domande. Poi il partner fa la sua: di' che cosa ne pensi e fai una domanda. Questa parte non si può preparare.", "Après ton exposé, tu réponds à deux questions. Puis ton partenaire fait le sien : donne ton avis et pose une question. Cette partie ne se prépare pas.", "Depois da tua apresentação respondes a duas perguntas. A seguir o parceiro faz a dele: diz o que achas e faz uma pergunta. Esta parte não se prepara."],
    "mk.s.ready": ["Start speaking", "Empezar a hablar", "Inizia a parlare", "Commencer à parler", "Começar a falar"],
    "mk.s.over": ["The preparation is over. Now you speak: all three parts in a row, about 10 minutes. Your notes stay on the screen.", "Se acabó la preparación. Ahora hablas: las tres partes seguidas, unos 10 minutos. Tus notas siguen en pantalla.", "La preparazione è finita. Ora parli: tutte e tre le parti di seguito, circa 10 minuti. Gli appunti restano sullo schermo.", "La préparation est terminée. À toi de parler : les trois parties à la suite, environ 10 minutes. Tes notes restent à l'écran.", "A preparação acabou. Agora falas: as três partes seguidas, cerca de 10 minutos. As notas ficam no ecrã."],
    "mk.s.saving": ["Saving your recording…", "Guardando tu grabación…", "Salvataggio della registrazione…", "Enregistrement en cours de sauvegarde…", "A guardar a tua gravação…"],
    "mk.s.stopped": ["The recording was stopped before the end. Start again when you are ready.", "La grabación se paró antes de terminar. Vuelve a empezar cuando quieras.", "La registrazione è stata interrotta prima della fine. Ricomincia quando vuoi.", "L'enregistrement s'est arrêté avant la fin. Recommence quand tu veux.", "A gravação parou antes do fim. Recomeça quando quiseres."],
    "mk.s.noRec": ["There is no recording of this attempt on this device.", "No hay grabación de este intento en este dispositivo.", "Su questo dispositivo non c'è la registrazione di questo tentativo.", "Il n'y a pas d'enregistrement de cette tentative sur cet appareil.", "Não há gravação desta tentativa neste dispositivo."],
    "mk.b.title": ["Break", "Descanso", "Pausa", "Pause", "Intervalo"],
    "mk.b.done": ["{m} is submitted. The next module is {x}.", "{m} está entregado. El siguiente módulo es {x}.", "{m} è consegnato. Il prossimo modulo è {x}.", "{m} est rendu. Le module suivant est {x}.", "{m} está entregue. O módulo seguinte é {x}."],
    "mk.b.over": ["The break is over. Start when you are ready.", "El descanso ha terminado. Empieza cuando quieras.", "La pausa è finita. Inizia quando vuoi.", "La pause est terminée. Commence quand tu veux.", "O intervalo acabou. Começa quando quiseres."],
    "mk.b.end": ["End the exam here", "Terminar el examen aquí", "Termina qui l'esame", "Arrêter l'examen ici", "Terminar o exame aqui"],
    "mk.b.confirmEnd": ["End the exam here? The modules you have submitted are kept.", "¿Terminar el examen aquí? Los módulos entregados se guardan.", "Terminare qui l'esame? I moduli consegnati restano salvati.", "Arrêter l'examen ici ? Les modules rendus sont conservés.", "Terminar o exame aqui? Os módulos entregues ficam guardados."],
    "mk.points": ["{p} of 100 points", "{p} de 100 puntos", "{p} punti su 100", "{p} points sur 100", "{p} de 100 pontos"],
    "mk.passed": ["Passed", "Aprobado", "Superato", "Réussi", "Aprovado"],
    "mk.failed": ["Not passed", "No aprobado", "Non superato", "Non réussi", "Não aprovado"],
    "mk.raw": ["{r} of {n} correct", "{r} de {n} correctas", "{r} su {n} corrette", "{r} bonnes réponses sur {n}", "{r} de {n} certas"],
    "mk.need": ["Correct answers missing to pass: {n}", "Aciertos que faltan para aprobar: {n}", "Risposte giuste che mancano per superarlo: {n}", "Bonnes réponses manquantes pour réussir : {n}", "Respostas certas em falta para passares: {n}"],
    "mk.used": ["Time used: {t}", "Tiempo usado: {t}", "Tempo usato: {t}", "Temps utilisé : {t}", "Tempo usado: {t}"],
    "mk.auto": ["submitted when the time was over", "entregado al acabarse el tiempo", "consegnato allo scadere del tempo", "rendu à la fin du temps", "entregue quando acabou o tempo"],
    "mk.byPart": ["Correct answers per part", "Aciertos por parte", "Risposte giuste per parte", "Bonnes réponses par partie", "Respostas certas por parte"],
    "mk.review": ["Your answers", "Tus respuestas", "Le tue risposte", "Tes réponses", "As tuas respostas"],
    "mk.noAnswer": ["no answer", "sin respuesta", "nessuna risposta", "sans réponse", "sem resposta"],
    "mk.scale": ["Points are estimated with the table of the official sample exam. The scale can vary slightly in a real exam.", "Los puntos se calculan con la tabla del examen modelo oficial. En un examen real la escala puede variar un poco.", "I punti sono calcolati con la tabella dell'esame modello ufficiale. In un esame vero la scala può variare un po'.", "Les points sont calculés avec le barème du sujet modèle officiel. À un vrai examen, le barème peut varier un peu.", "Os pontos são calculados com a tabela do exame-modelo oficial. Num exame real a escala pode variar um pouco."],
    "mk.yourText": ["Your text", "Tu texto", "Il tuo testo", "Ton texte", "O teu texto"],
    "mk.noText": ["You did not write anything here.", "Aquí no escribiste nada.", "Qui non hai scritto niente.", "Tu n'as rien écrit ici.", "Aqui não escreveste nada."],
    "mk.checkAuto": ["Quick check", "Revisión rápida", "Controllo rapido", "Vérification rapide", "Verificação rápida"],
    "mk.score": ["Score it", "Puntúate", "Dai un punteggio", "Note-toi", "Pontua-te"],
    "mk.scoreNote": ["Choose a letter for each criterion: A = fully met, B = with small gaps, C = partly, D = very little, E = not met. If the first criterion of a task is E, the whole task gets 0 points.", "Elige una letra para cada criterio: A = cumplido del todo, B = con pequeños fallos, C = en parte, D = muy poco, E = no cumplido. Si el primer criterio de una tarea es E, toda la tarea vale 0 puntos.", "Scegli una lettera per ogni criterio: A = pienamente soddisfatto, B = con piccole lacune, C = in parte, D = molto poco, E = non soddisfatto. Se il primo criterio di un compito è E, tutto il compito vale 0 punti.", "Choisis une lettre pour chaque critère : A = tout à fait rempli, B = avec de petites lacunes, C = en partie, D = très peu, E = non rempli. Si le premier critère d'une tâche est E, toute la tâche vaut 0 point.", "Escolhe uma letra para cada critério: A = totalmente cumprido, B = com pequenas falhas, C = em parte, D = muito pouco, E = não cumprido. Se o primeiro critério de uma tarefa for E, a tarefa inteira vale 0 pontos."],
    "mk.guide": ["This mark is only a guide. In the real exam, two trained examiners decide.", "Esta nota es solo orientativa. En el examen real deciden dos examinadores formados.", "Questo voto è solo indicativo. All'esame vero decidono due esaminatori qualificati.", "Cette note est seulement indicative. Au vrai examen, deux examinateurs formés décident.", "Esta nota é só indicativa. No exame real decidem dois examinadores com formação."],
    "mk.scoreLeft": ["Criteria left: {n}", "Criterios que faltan: {n}", "Criteri mancanti: {n}", "Critères restants : {n}", "Critérios em falta: {n}"],
    "mk.c.erf": ["Task", "Tarea", "Compito", "Tâche", "Tarefa"],
    "mk.c.koh": ["Structure", "Estructura", "Struttura", "Structure", "Estrutura"],
    "mk.c.inter": ["Interaction", "Interacción", "Interazione", "Interaction", "Interação"],
    "mk.c.wort": ["Vocabulary", "Vocabulario", "Lessico", "Vocabulaire", "Vocabulário"],
    "mk.c.struk": ["Grammar", "Gramática", "Grammatica", "Grammaire", "Gramática"],
    "mk.c.aus": ["Pronunciation", "Pronunciación", "Pronuncia", "Prononciation", "Pronúncia"],
    "mk.ch.s.erf": ["Every point answered, right length, right tone (du or Sie)", "Todos los puntos tratados, extensión y tono correctos (du o Sie)", "Tutti i punti trattati, lunghezza e tono giusti (du o Sie)", "Tous les points traités, bonne longueur, bon ton (du ou Sie)", "Todos os pontos tratados, extensão e tom certos (du ou Sie)"],
    "mk.ch.s.koh": ["Clear order, sentences linked with connectors", "Orden claro, frases unidas con conectores", "Ordine chiaro, frasi collegate con connettori", "Ordre clair, phrases reliées par des connecteurs", "Ordem clara, frases ligadas com conectores"],
    "mk.ch.s.wort": ["Enough different words, and they fit", "Palabras variadas y adecuadas", "Parole varie e adatte", "Des mots variés et bien choisis", "Palavras variadas e adequadas"],
    "mk.ch.s.struk": ["Verb position, endings, spelling and commas", "Posición del verbo, terminaciones, ortografía y comas", "Posizione del verbo, desinenze, ortografia e virgole", "Place du verbe, terminaisons, orthographe et virgules", "Posição do verbo, terminações, ortografia e vírgulas"],
    "mk.ch.p.erf1": ["Every point discussed, with suggestions and a decision", "Todos los puntos hablados, con propuestas y una decisión", "Tutti i punti discussi, con proposte e una decisione", "Tous les points abordés, avec des propositions et une décision", "Todos os pontos falados, com propostas e uma decisão"],
    "mk.ch.p.erf2": ["All five slides, with examples and your opinion", "Las cinco diapositivas, con ejemplos y tu opinión", "Tutte e cinque le diapositive, con esempi e la tua opinione", "Les cinq diapositives, avec des exemples et ton avis", "Os cinco diapositivos, com exemplos e a tua opinião"],
    "mk.ch.p.erf3": ["Both questions answered, feedback given and a question asked", "Las dos preguntas respondidas, opinión dada y una pregunta hecha", "Risposto alle due domande, dato un feedback e fatta una domanda", "Les deux questions traitées, un avis donné et une question posée", "As duas perguntas respondidas, opinião dada e uma pergunta feita"],
    "mk.ch.p.inter": ["You react to your partner, ask back and keep the talk going", "Reaccionas a tu compañero, preguntas y mantienes la conversación", "Reagisci al partner, fai domande e tieni viva la conversazione", "Tu réagis à ton partenaire, tu poses des questions et tu relances", "Reages ao parceiro, perguntas e manténs a conversa"],
    "mk.ch.p.koh": ["Introduction, clear order, linked ideas, ending", "Introducción, orden claro, ideas enlazadas, cierre", "Introduzione, ordine chiaro, idee collegate, conclusione", "Introduction, ordre clair, idées reliées, conclusion", "Introdução, ordem clara, ideias ligadas, conclusão"],
    "mk.ch.p.wort": ["Enough different words; you explain words you do not know", "Palabras variadas; explicas de otra forma las que no sabes", "Parole varie; spieghi con altre parole quelle che non sai", "Des mots variés ; tu expliques ceux que tu ne connais pas", "Palavras variadas; explicas por outras palavras as que não sabes"],
    "mk.ch.p.struk": ["Verb position and endings; mistakes do not get in the way", "Posición del verbo y terminaciones; los fallos no molestan", "Posizione del verbo e desinenze; gli errori non disturbano", "Place du verbe et terminaisons ; les erreurs ne gênent pas", "Posição do verbo e terminações; os erros não atrapalham"],
    "mk.ch.p.aus": ["Easy to understand: word stress, sounds, melody", "Se entiende bien: acento, sonidos, entonación", "Si capisce bene: accento, suoni, intonazione", "Facile à comprendre : accent, sons, intonation", "Percebe-se bem: acento, sons, entoação"],
    "mk.rubPron": ["All parts: pronunciation", "Todas las partes: pronunciación", "Tutte le parti: pronuncia", "Toutes les parties : prononciation", "Todas as partes: pronúncia"],
    "mk.copy": ["📋 Copy texts for Claude", "📋 Copiar textos para Claude", "📋 Copia i testi per Claude", "📋 Copier les textes pour Claude", "📋 Copiar textos para o Claude"],
    "mk.copyNote": ["Claude gives you a letter for each criterion. Enter the letters below to get your mark.", "Claude te da una letra por criterio. Pon esas letras aquí abajo para tener tu nota.", "Claude ti dà una lettera per ogni criterio. Inserisci le lettere qui sotto per avere il voto.", "Claude te donne une lettre par critère. Entre ces lettres ci-dessous pour obtenir ta note.", "O Claude dá-te uma letra por critério. Põe essas letras aqui em baixo para teres a nota."],
    "mk.sum": ["Whole exam: results", "Examen completo: resultados", "Esame completo: risultati", "Examen complet : résultats", "Exame completo: resultados"],
    "mk.sumAll": ["You passed all four modules.", "Has aprobado los cuatro módulos.", "Hai superato tutti e quattro i moduli.", "Tu as réussi les quatre modules.", "Passaste nos quatro módulos."],
    "mk.sumOpen": ["Score your texts and your recording to complete the result.", "Puntúa tus textos y tu grabación para completar el resultado.", "Dai un punteggio ai testi e alla registrazione per completare il risultato.", "Note tes textes et ton enregistrement pour compléter le résultat.", "Pontua os teus textos e a gravação para completares o resultado."],
    "mk.see": ["See details", "Ver detalles", "Vedi dettagli", "Voir le détail", "Ver detalhes"],
    "mk.toFull": ["← Results of the whole exam", "← Resultados del examen completo", "← Risultati dell'esame completo", "← Résultats de l'examen complet", "← Resultados do exame completo"],
    "mk.hist": ["Your attempts", "Tus intentos", "I tuoi tentativi", "Tes tentatives", "As tuas tentativas"],
    "mk.histNone": ["No attempts yet.", "Todavía no hay intentos.", "Ancora nessun tentativo.", "Pas encore de tentative.", "Ainda não há tentativas."],
    "mk.del": ["Delete attempt", "Borrar intento", "Elimina tentativo", "Supprimer la tentative", "Apagar tentativa"],
    "mk.confirmDel": ["Delete this attempt and its recording?", "¿Borrar este intento y su grabación?", "Eliminare questo tentativo e la sua registrazione?", "Supprimer cette tentative et son enregistrement ?", "Apagar esta tentativa e a sua gravação?"],
    "th.date": ["Date", "Fecha", "Data", "Date", "Data"],
    "th.exam": ["Exam", "Examen", "Esame", "Examen", "Exame"],
    "th.points": ["Points", "Puntos", "Punti", "Points", "Pontos"]
  };
  const langs = ["en", "es", "it", "fr", "pt"], out = {};
  langs.forEach((l, i) => { out[l] = {}; Object.keys(rows).forEach(k => { out[l][k] = rows[k][i]; }); });
  return out;
})();

/* =====================================================================
   DATA
   ===================================================================== */
const MK_MODULES = ["lesen", "hoeren", "schreiben", "sprechen"];
const MK_NAME = { lesen: "Lesen", hoeren: "Hören", schreiben: "Schreiben", sprechen: "Sprechen" };   // German exam names in every language
const MK_MINUTES = { lesen: 65, hoeren: 40, schreiben: 60, sprechen: 25 };   // hoeren and sprechen: only an estimate for the overview
const MK_BREAK_MIN = 15;
const MK_PASS = 60;
const MK_PAUSE = { gap: 4, mark: 10, final: 300 };   // Hören, seconds: before the second play, after a text, at the very end
const MK_WARN_MIN = [10, 5, 1];
const MK_HISTORY_MAX = 60;
const MK_GRADES = [[90, "sehr gut"], [80, "gut"], [70, "befriedigend"], [60, "ausreichend"], [0, "nicht bestanden"]];
/* Points of the criteria (official structure): level A = max, B = 3/4, C = 1/2, D = 1/4, E = 0 */
const MK_LEVELS = "ABCDE";
const MK_RUBRIC = {
  schreiben: [
    { key: "1", crit: ["erf", "koh", "wort", "struk"], max: [10, 10, 10, 10] },
    { key: "2", crit: ["erf", "koh", "wort", "struk"], max: [10, 10, 10, 10] },
    { key: "3", crit: ["erf", "koh", "wort", "struk"], max: [4, 4, 6, 6] }
  ],
  sprechen: [
    { key: "1", crit: ["erf", "inter", "wort", "struk"], max: [8, 4, 8, 8] },
    { key: "2", crit: ["erf", "koh", "wort", "struk"], max: [12, 4, 12, 12] },
    { key: "3", crit: ["erf"], max: [16] },
    { key: "4", crit: ["aus"], max: [16] }
  ]
};

let mkList = null;
function mockOk(m) {
  const problems = [], list = v => Array.isArray(v) && v.length > 0;
  if (!m || !m.id) problems.push("missing id");
  else {
    if (!/^[a-z0-9]{2,12}$/.test(m.id)) problems.push("id must be like mk1");
    ["lesen", "hoeren"].forEach(mod => {
      const teile = m[mod] && m[mod].teile;
      if (!list(teile) || !teile.every(x => list(x.items) && x.items.every(i => list(i.questions) && (mod === "lesen" ? list(i.texts) : i.audioSrc && list(i.script))))) problems.push(mod + " needs teile[] with items");
      else if (teile.reduce((n, x) => n + x.items.reduce((k, i) => k + i.questions.length, 0), 0) !== 30) problems.push(mod + " needs 30 questions");
    });
    if (!m.schreiben || !list(m.schreiben.tasks) || m.schreiben.tasks.length !== 3 || !m.schreiben.tasks.every(x => x.item && x.item.situation && x.item.model)) problems.push("schreiben needs 3 tasks");
    const sp = m.sprechen && m.sprechen.items;
    if (!list(sp) || sp.length !== 2 || sp[0].part !== 1 || sp[1].part !== 2 || !sp.every(speakingItemOk)) problems.push("sprechen needs one item of part 1 and one of part 2");
  }
  if (problems.length) { console.warn("MOCK_DB.mocks skipped:", m && m.id, problems.join(", ")); return false; }
  return true;
}
function mockList() {
  if (!mkList) mkList = (window.MOCK_DB && Array.isArray(window.MOCK_DB.mocks) ? window.MOCK_DB.mocks : []).filter(mockOk);
  return mkList;
}
function mockById(id) { return mockList().find(m => m.id === id) || null; }
/* All questions of Lesen or Hören with their exam number: [{ nr, teil, part, item, q }] ("part" = index in teile) */
function mockQuestions(m, mod) {
  const out = [];
  m[mod].teile.forEach((tl, part) => tl.items.forEach(item => item.questions.forEach(q => out.push({ nr: out.length + 1, teil: tl.teil, part: part, item: item, q: q }))));
  return out;
}
/* Every audio file of an exam: { hoeren: […], sprechen: […] } */
function mockAudioFiles(m) {
  const sp = [], add = l => { if (l && l.audioSrc) sp.push(l.audioSrc); };
  const [a, b] = m.sprechen.items;
  a.turns.forEach(add); add(a.closing);
  b.themes.forEach(th => th.questions.forEach(add)); add(b.talk);
  return { hoeren: m.hoeren.teile.flatMap(tl => tl.items.map(i => i.audioSrc)), sprechen: sp };
}

/* =====================================================================
   SAVED DATA  (called by sanitizeState() in app.js for every load and import)
   run:     { mock, module, full, queue, phase: "work" | "break", start, end, part, answers, texts,
              durs, step, stepAt (Hören) · stage: "prep" | "speak", theme, notes (Sprechen) }
   history: [{ ts, mock, module, full, used, auto, answers | texts + rub | theme + rub + spoken }]
   "full" is the start time of the whole exam a module belongs to, or 0.
   ===================================================================== */
const MK_ID = /^[a-z0-9]{2,12}$/;
function cleanMockStrings(src, keyRe, max, maxLen) {
  const o = {};
  if (isObj(src)) Object.keys(src).slice(0, 80).forEach(k => { if (keyRe.test(k) && !FORBIDDEN_KEYS.has(k) && typeof src[k] === "string" && src[k]) o[k] = src[k].slice(0, maxLen); });
  return Object.keys(o).length > max ? {} : o;
}
function cleanMockWork(src, o) {
  if (o.module === "lesen" || o.module === "hoeren") o.answers = cleanMockStrings(src.answers, /^\d{1,2}$/, 30, 5);
  if (o.module === "schreiben") o.texts = cleanMockStrings(src.texts, /^[123]$/, 3, 6000);
  if (o.module === "sprechen") { o.theme = src.theme === "b" ? "b" : "a"; o.notes = cleanMockStrings(src.notes, /^(n|[ab][0-4])$/, 11, 2000); }
  return o;
}
function cleanMockEntry(r) {
  if (!isObj(r) || !MK_ID.test(r.mock) || MK_MODULES.indexOf(r.module) < 0 || !ts(r.ts)) return null;
  const o = { ts: ts(r.ts), mock: r.mock, module: r.module, full: ts(r.full) || 0, used: int(r.used, 86400), auto: r.auto === true };
  cleanMockWork(r, o);
  if (r.module === "schreiben" || r.module === "sprechen") o.rub = cleanMockStrings(r.rub, /^[1-4]$/, 4, 4);
  if (o.rub) Object.keys(o.rub).forEach(k => { if (!/^[A-E-]{1,4}$/.test(o.rub[k])) delete o.rub[k]; });
  if (r.module === "sprechen") { delete o.notes; o.spoken = int(r.spoken, 7200); }
  return o;
}
function cleanMockRun(r) {
  if (!isObj(r) || !MK_ID.test(r.mock) || MK_MODULES.indexOf(r.module) < 0 || !ts(r.start) || (r.phase !== "work" && r.phase !== "break")) return null;
  const o = { mock: r.mock, module: r.module, phase: r.phase, full: ts(r.full) || 0, start: ts(r.start), end: ts(r.end) || 0, part: Math.max(1, int(r.part, 9)),
    queue: (Array.isArray(r.queue) ? r.queue : []).filter((x, i, a) => MK_MODULES.indexOf(x) >= 0 && a.indexOf(x) === i) };
  if (r.phase === "break") { o.last = MK_MODULES.indexOf(r.last) >= 0 ? r.last : r.module; return o; }
  cleanMockWork(r, o);
  if (r.module === "hoeren") {
    o.durs = (Array.isArray(r.durs) ? r.durs : []).slice(0, 20).map(x => Math.min(Math.max(Number(x) || 0, 1), 1200));
    o.step = int(r.step, 200); o.stepAt = ts(r.stepAt) || o.start;
  }
  if (r.module === "sprechen") o.stage = r.stage === "speak" ? "speak" : "prep";
  return o;
}
function cleanMocks(src) {
  const out = { run: null, history: [] };
  if (!isObj(src)) return out;
  if (Array.isArray(src.history)) out.history = src.history.slice(-MK_HISTORY_MAX).map(cleanMockEntry).filter(Boolean);
  out.run = cleanMockRun(src.run);
  return out;
}

/* =====================================================================
   SCORES
   ===================================================================== */
/* Lesen and Hören: 30 answers × 3.33, rounded (18 correct = 60 points) */
function mockQuizScore(m, mod, answers) {
  const parts = m[mod].teile.map(tl => ({ teil: tl.teil, ok: 0, n: 0 }));
  let raw = 0;
  const list = mockQuestions(m, mod);
  list.forEach(x => { const p = parts[x.part]; p.n++; if (answers[x.nr] === String(x.q.correct)) { p.ok++; raw++; } });
  return { raw: raw, n: list.length, parts: parts, points: Math.round(raw * 3.33) };
}
/* Schreiben and Sprechen: letters per criterion, e.g. { "1": "ABBC", "2": "BB-C" } ("-" = not chosen yet) */
function mockRubricScore(mod, rub) {
  let sum = 0, open = 0;
  const parts = MK_RUBRIC[mod].map(r => {
    const s = (rub && rub[r.key]) || "";
    let p = 0;
    if (s[0] === "E" && r.crit[0] === "erf") return { key: r.key, points: 0, max: r.max.reduce((a, b) => a + b, 0) };   // task not done: 0 points
    r.crit.forEach((c, i) => { const l = MK_LEVELS.indexOf(s[i] || "-"); if (l < 0) open++; else p += r.max[i] * (4 - l) / 4; });
    sum += p;
    return { key: r.key, points: p, max: r.max.reduce((a, b) => a + b, 0) };
  });
  return { parts: parts, open: open, sum: sum, points: open ? null : Math.round(sum) };
}
/* Points of a finished module, or null while Schreiben / Sprechen are not scored */
function mockPoints(e) {
  const m = mockById(e.mock);
  if (!m) return null;
  return e.answers ? mockQuizScore(m, e.module, e.answers).points : mockRubricScore(e.module, e.rub).points;
}
function mockGrade(p) { return MK_GRADES.find(g => p >= g[0])[1]; }

/* =====================================================================
   VIEW STATE (not saved)
   ===================================================================== */
const MK = {
  view: { name: "home" },     // home | intro { mock, module | full } | result { ts } | full { ts }
  tick: null, warned: 0, breakOver: false,
  avail: {},                  // exam id → true / false (Hören files exist)
  open: {},                   // exam id → true / false (opened or closed by hand on the start page)
  clips: null,                // { mock, list: [{ src, url, dur }], state: "loading" | "ready" | "failed", done, promise }
  audio: null, hold: null,    // hold = { kind: "paused" | "resume", offset } while the audio waits for a tap
  steps: null, saveTimer: null, busy: false, note: ""
};
const mkRun = () => state.mocks.run;
const mkEntry = t0 => state.mocks.history.find(e => e.ts === t0) || null;
const mkVisible = () => currentTab === "mock";
function mkGo(view) { MK.view = view; renderMock(); window.scrollTo(0, 0); }
function mkDate(t0) { return new Date(t0).toLocaleString(LANG, { dateStyle: "medium", timeStyle: "short" }); }
function mkHours(min) { return Math.floor(min / 60) + " h" + (min % 60 ? " " + (min % 60) + " min" : ""); }
const mkDe = s => '<span lang="de">' + esc(s) + '</span>';

/* =====================================================================
   CLOCK
   ===================================================================== */
/* Called once by app.js after loading: drops an exam that no longer exists and settles one whose time ran out while the app was closed */
function mockBoot() {
  const run = mkRun(), btn = $("#mkClock");
  btn.addEventListener("click", () => { if (!mkVisible()) showTab("mock"); });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") mkFlush(); else if (mkRun()) mkTick(); });
  window.addEventListener("pagehide", mkFlush);
  if (!run) return;
  const m = mockById(run.mock);
  if (!m || (run.module === "hoeren" && run.phase === "work" && run.durs.length !== mockAudioFiles(m).hoeren.length)) { state.mocks.run = null; saveState(); return; }
  if (run.phase === "work" && run.module === "hoeren") { mkSteps(m, run); if (mkCatchUp(run)) return; MK.hold = { kind: "resume" }; }
  mkStartTick();
}
function mkStartTick() { clearInterval(MK.tick); MK.warned = 0; MK.breakOver = false; document.body.classList.add("mk-on"); MK.tick = setInterval(mkTick, 500); mkTick(); }
function mkStopTick() { clearInterval(MK.tick); MK.tick = null; document.body.classList.remove("mk-on"); $("#mkClock").classList.add("hidden"); }
/* Seconds left in the current phase; null = no limit */
function mkLeft(run, now) {
  if (run.phase === "work" && run.module === "hoeren") return mkAudioLeft(run, now);
  if (run.phase === "work" && run.module === "sprechen" && run.stage === "speak") return null;
  return Math.max(0, (run.end - now) / 1000);
}
function mkTick() {
  const run = mkRun();
  if (!run) { mkStopTick(); return; }
  const now = Date.now();
  if (run.phase === "break") {
    if (now >= run.end && !MK.breakOver) { MK.breakOver = true; if (mkVisible()) renderMock(); }
  } else if (run.module === "hoeren") {
    if (!mkAudioTick(run, now)) return;
  } else if (run.module === "sprechen") {
    if (run.stage === "prep" && now >= run.end) { mkSpeakStage(true); return; }
  } else if (now >= run.end) { mkFinish(true, run.end); return; }
  mkClock(run, now);
}
function mkClock(run, now) {
  const left = mkLeft(run, now), btn = $("#mkClock"), secs = left == null ? 0 : Math.ceil(left);
  btn.classList.remove("hidden");
  btn.title = mkVisible() ? t("mk.left") : t("mk.chip");
  $(".mk-clock-mod", btn).textContent = run.phase === "break" ? t("mk.b.title") : MK_NAME[run.module];
  $(".mk-clock-time", btn).textContent = left == null ? "" : fmtTime(secs);
  btn.classList.toggle("low", run.phase === "work" && left != null && secs <= 300 && run.module !== "hoeren");
  if (run.phase !== "work" || left == null || run.module === "hoeren") return;
  const total = (run.end - run.start) / 60000;
  const w = MK_WARN_MIN.filter(x => secs <= x * 60 && x < total).pop();
  if (w && w !== MK.warned && secs > 0) {
    const first = MK.warned === 0 && secs < w * 60 - 5;      // the app was opened again: no late message
    MK.warned = w;
    if (!first) { const s = w === 1 ? t("mk.warn1") : t("mk.warn", { n: w }); toast(s); const live = $("#mkLive"); if (live) live.textContent = s; }
  }
}

/* =====================================================================
   START · SUBMIT · CANCEL
   ===================================================================== */
function mkStart(m, module, full, queue) {
  const now = Date.now();
  const run = { mock: m.id, module: module, phase: "work", full: full || 0, queue: queue || [], start: now, end: now + MK_MINUTES[module] * 60000, part: 1 };
  if (module === "lesen") run.answers = {};
  if (module === "schreiben") run.texts = {};
  if (module === "hoeren") {
    Object.assign(run, { answers: {}, durs: MK.clips.list.map(c => c.dur), step: 0, stepAt: now, end: 0 });
    mkSteps(m, run); MK.hold = null; mkUnlockAudio();
  }
  if (module === "sprechen") Object.assign(run, { stage: "prep", theme: "a", notes: {}, end: now + (Number(m.sprechen.prepMinutes) || 15) * 60000 });
  stopListeningAudio();
  MK.note = "";
  state.mocks.run = run; saveState();
  mkStartTick(); renderMock(); window.scrollTo(0, 0);
}
/* Whole exam: Hören is left out while its audio does not exist */
function mkFullQueue(m) { return MK_MODULES.filter(x => x !== "hoeren" || MK.avail[m.id]); }

function mkFlush() {           // texts and notes are saved with a short delay while typing
  if (!MK.saveTimer) return;
  clearTimeout(MK.saveTimer); MK.saveTimer = null;
  if (mkRun()) saveState();
}
function mkSaveSoon() { clearTimeout(MK.saveTimer); MK.saveTimer = setTimeout(() => { MK.saveTimer = null; saveState(); }, 400); }

/* Closes the module: writes the history entry, then the break, the result or the results of the whole exam */
function mkFinish(auto, endTs, extra) {
  const run = mkRun(), now = endTs || Date.now();
  if (!run || run.phase !== "work") return;
  clearTimeout(MK.saveTimer); MK.saveTimer = null;
  mkStopAudio();
  let t0 = now;
  while (mkEntry(t0)) t0++;                                      // ts is the key of an attempt
  const e = { ts: t0, mock: run.mock, module: run.module, full: run.full, used: Math.max(0, Math.round((now - run.start) / 1000)), auto: !!auto };
  if (run.answers) e.answers = run.answers;
  if (run.texts) { e.texts = run.texts; e.rub = {}; MK_RUBRIC.schreiben.forEach(r => { if (!(run.texts[r.key] || "").trim()) e.rub[r.key] = "EEEE"; }); }
  if (run.module === "sprechen") Object.assign(e, { theme: run.theme, rub: {}, spoken: 0 }, extra || {});
  state.mocks.history.push(e);
  while (state.mocks.history.length > MK_HISTORY_MAX) mkForgetTakes(state.mocks.history.shift());
  if (run.full && run.queue.length) {
    state.mocks.run = { mock: run.mock, module: run.queue[0], last: run.module, phase: "break", full: run.full, queue: run.queue.slice(1), start: Date.now(), end: Date.now() + MK_BREAK_MIN * 60000, part: 1 };
    MK.view = { name: "home" };
    mkStartTick();
  } else {
    state.mocks.run = null;
    MK.view = run.full ? { name: "full", ts: run.full } : { name: "result", ts: e.ts };
    mkStopTick();
  }
  saveState();
  if (auto) toast(t("mk.timeUp", { m: MK_NAME[run.module] }));
  if (mkVisible()) { renderMock(); window.scrollTo(0, 0); } else tabRendered.mock = false;
  return e;
}
function mkAskSubmit() {
  const run = mkRun(), m = mockById(run.mock), name = { m: MK_NAME[run.module] };
  let open = 0, key = "mk.confirmSubmit";
  if (run.answers) { open = mockQuestions(m, run.module).length - Object.keys(run.answers).length; if (open) key = "mk.confirmOpen"; }
  if (run.texts) { open = m.schreiben.tasks.filter(x => !(run.texts[x.teil] || "").trim()).length; if (open) key = "mk.confirmEmpty"; }
  if (!confirm(t(key, Object.assign(name, { n: open })))) return;
  if (mkRun() === run) mkFinish(false);                          // the time may have run out while the question was open
}
function mkAskCancel() {
  const run = mkRun();
  const brk = run.phase === "break";
  if (!confirm(t(brk ? "mk.b.confirmEnd" : "mk.confirmCancel", { m: MK_NAME[run.module] }))) return;
  if (mkRun() !== run) return;
  mkDropRun();
  const some = run.full && state.mocks.history.some(e => e.full === run.full);
  MK.view = some ? { name: "full", ts: run.full } : { name: "home" };
  renderMock(); window.scrollTo(0, 0);
}
function mkDropRun() {
  clearTimeout(MK.saveTimer); MK.saveTimer = null;
  mkStopAudio(); if (spActiveRun && mkRun() && mkRun().module === "sprechen") stopSpeaking();
  state.mocks.run = null; mkStopTick(); saveState();
}
/* Called by app.js after an import or a reset */
function mockAfterDataChange() {
  clearTimeout(MK.saveTimer); MK.saveTimer = null;
  mkStopAudio(); mkStopTick();
  MK.view = { name: "home" };
}

/* =====================================================================
   HÖREN: files, steps, player
   ===================================================================== */
/* Do the files exist? HEAD requests (nothing is downloaded); offline: the cache; opened as a file: try to load the first one */
function mkProbe(m) {
  if (MK.avail[m.id] !== undefined) return Promise.resolve(MK.avail[m.id]);
  const files = mockAudioFiles(m).hoeren;
  const viaPlayer = () => new Promise(res => {
    const a = new Audio(), end = r => { clearTimeout(tm); a.onloadedmetadata = a.onerror = null; res(r); }, tm = setTimeout(() => end(false), 6000);
    a.preload = "metadata"; a.onloadedmetadata = () => end(true); a.onerror = () => end(false); a.src = files[0];
  });
  const one = f => fetch(f, { method: "HEAD" }).then(r => r.ok && !/^text\//i.test(r.headers.get("content-type") || ""), () => null)
    .then(r => (r || !("caches" in window) ? r : caches.match(new URL(f, location.href).href).then(c => (c ? true : r), () => r)));
  return one(files[0]).then(first => (first ? Promise.all(files.slice(1).map(one)).then(rest => [first].concat(rest)) : [first])).then(rs => (rs.every(Boolean) ? true : rs.some(r => r === null) ? viaPlayer() : false)).then(r => { MK.avail[m.id] = r; return r; });
}
/* Loads the eight files completely, so that nothing can stop in the middle of the exam */
function mkLoadClips(m, onStep) {
  if (MK.clips && MK.clips.mock === m.id && MK.clips.state !== "failed") { MK.clips.onStep = onStep; return MK.clips.promise; }
  if (MK.clips) MK.clips.list.forEach(c => { if (c.blob) URL.revokeObjectURL(c.url); });
  const files = mockAudioFiles(m).hoeren;
  const box = MK.clips = { mock: m.id, state: "loading", list: files.map(f => ({ src: f, url: f, dur: 0 })), done: 0, onStep: onStep };
  const one = c => fetch(c.src).then(r => (r.ok ? r.blob() : Promise.reject(new Error("missing"))), e => { if (location.protocol === "file:") return null; throw e; }).then(b => {
    if (b) { c.blob = true; c.url = URL.createObjectURL(b.type.indexOf("audio/") === 0 ? b : b.slice(0, b.size, "audio/mpeg")); }
    return new Promise((ok, no) => {
      const a = new Audio(), guess = b ? b.size * 8 / 64000 : 0;       // the files have 64 kbit/s: good enough if the browser reads no length before the first tap
      const end = d => { clearTimeout(tm); a.onloadedmetadata = a.onerror = null; if (d > 0.5) { c.dur = d; box.done++; if (box.onStep) box.onStep(box); ok(); } else no(new Error("no length")); };
      const tm = setTimeout(() => end(guess), 5000);
      a.preload = "metadata"; a.onloadedmetadata = () => end(isFinite(a.duration) ? a.duration : guess); a.onerror = () => end(0); a.src = c.url;
    });
  });
  box.promise = Promise.all(box.list.map(one)).then(() => { box.state = "ready"; return true; }, () => { box.state = "failed"; return false; });
  return box.promise;
}
/* read (time for the questions) → play → gap → play → mark …, and "final" at the end */
function mkSteps(m, run) {
  const out = [];
  let c = 0;
  m.hoeren.teile.forEach((tl, pi) => tl.items.forEach((it, ii) => {
    const base = { part: pi + 1, c: c, ii: ii, items: tl.items.length, id: it.id }, plays = tl.plays === 2 ? 2 : 1;
    out.push(Object.assign({ k: "read", sec: tl.readSeconds || 30 }, base));
    for (let p = 1; p <= plays; p++) {
      out.push(Object.assign({ k: "play", sec: run.durs[c], i: p, of: plays }, base));
      out.push(p < plays ? Object.assign({ k: "gap", sec: MK_PAUSE.gap }, base) : Object.assign({ k: "mark", sec: MK_PAUSE.mark }, base));
    }
    c++;
  }));
  out.push({ k: "final", sec: MK_PAUSE.final, part: m.hoeren.teile.length, id: "" });
  MK.steps = out;
}
function mkAudioLeft(run, now) {
  const s = MK.steps && MK.steps[run.step];
  if (!s) return 0;
  const playing = MK.audio && s.k === "play" && !(MK.hold && MK.hold.kind === "resume");
  const cur = playing ? s.sec - MK.audio.currentTime : s.sec - (now - run.stepAt) / 1000;
  return Math.max(0, cur) + MK.steps.slice(run.step + 1).reduce((a, x) => a + x.sec, 0);
}
/* The exam went on while the app was closed: moves to the step where it is now. true = it is over (and submitted). */
function mkCatchUp(run) {
  const now = Date.now();
  let i = run.step, at = run.stepAt;
  while (i < MK.steps.length && now - at >= MK.steps[i].sec * 1000) { at += MK.steps[i].sec * 1000; i++; }
  if (i >= MK.steps.length) { mkFinish(true, at); return true; }
  if (i !== run.step) { run.step = i; run.part = MK.steps[i].part; }
  run.stepAt = Math.round(at); saveState();
  return false;
}
/* false = the module has just ended */
function mkAudioTick(run, now) {
  const s = MK.steps[run.step];
  if (MK.hold) { if (MK.hold.kind === "resume") return !mkCatchUp(run); return true; }
  if (s.k !== "play") {
    if (now >= run.stepAt + s.sec * 1000) return mkGoStep(run.step + 1);
  } else if (MK.audio.ended) return mkGoStep(run.step + 1);
  mkAudioStatus(run, now);
  return true;
}
function mkGoStep(i) {
  const run = mkRun(), before = MK.steps[run.step], s = MK.steps[i];
  if (!s) { mkFinish(true); return false; }
  run.step = i; run.stepAt = Date.now();
  const moved = s.id !== before.id || s.part !== before.part, open = run.part !== s.part;
  if (moved) run.part = s.part;
  saveState();
  if (s.k === "play") mkPlay(0);
  if (mkVisible() && $("#mkAudio")) {
    if (moved && open) { mkRenderPart(); window.scrollTo(0, 0); } else mkMarkNow(moved);
    mkAudioStatus(run, Date.now());
  }
  return true;
}
/* First tap: browsers only let a player start by itself later if it was started once by hand */
function mkUnlockAudio() {
  const a = MK.audio || (MK.audio = new Audio());
  a.onended = a.onpause = a.onerror = null;
  a.muted = true; a.src = MK.clips.list[0].url;
  const p = a.play(); if (p && p.then) p.then(() => { if (!a.onended) a.pause(); }, () => {});
}
function mkPlay(offset) {
  const run = mkRun(), at = run.step, s = MK.steps[at], clip = MK.clips.list[s.c], a = MK.audio || (MK.audio = new Audio());
  const same = () => mkRun() === run && run.step === at;
  MK.hold = null;
  a.onended = a.onpause = a.onerror = null;
  a.muted = false; a.src = clip.url;
  if (offset > 0.3) a.addEventListener("loadedmetadata", () => { if (same()) a.currentTime = Math.min(offset, Math.max(0, a.duration - 0.3) || offset); }, { once: true });
  a.onended = () => { if (same()) { mkGoStep(at + 1); if (mkRun()) mkTick(); } };
  a.onpause = () => { if (same() && !a.ended) mkHold(); };          // headphones unplugged, phone call …
  a.onerror = () => { if (same()) mkHold(); };
  const p = a.play(); if (p && p.catch) p.catch(e => { if (same() && e && e.name !== "AbortError") mkHold(); });
}
function mkHold() {
  if (MK.hold) return;
  MK.hold = { kind: "paused", offset: MK.audio.currentTime || 0 };
  if (mkVisible() && mkRun()) mkAudioStatus(mkRun(), Date.now());
}
/* "Continue": after a reload the exam has moved on, so the audio starts where it would be now */
function mkContinue(btn) {
  const run = mkRun(), m = mockById(run.mock), hold = MK.hold;
  if (!hold) return;
  if (hold.kind === "paused") { run.stepAt = Date.now() - Math.round(hold.offset * 1000); saveState(); mkPlay(hold.offset); mkAudioStatus(run, Date.now()); return; }
  btn.disabled = true;
  if (!MK.clips || MK.clips.mock !== m.id) MK.clips = null;
  const load = mkLoadClips(m);
  mkUnlockAudio();
  load.then(ok => {
    if (mkRun() !== run) return;
    if (!ok) { btn.disabled = false; toast(t("mk.loadFail")); return; }
    if (mkCatchUp(run)) return;
    MK.hold = null;
    const s = MK.steps[run.step];
    if (s.k === "play") mkPlay((Date.now() - run.stepAt) / 1000); else MK.audio.pause();
    if (mkVisible()) renderMock();
  });
}
function mkStopAudio() {
  MK.hold = null;
  const a = MK.audio; if (!a) return;
  a.onended = a.onpause = a.onerror = null; a.pause(); a.removeAttribute("src"); a.load(); MK.audio = null;
}
/* Line above the questions: what is happening now */
function mkAudioStatus(run, now) {
  const box = $("#mkAudio"); if (!box) return;
  const s = MK.steps[run.step], h = MK.hold;
  const key = h ? "hold-" + h.kind : run.step + "";
  if (box.dataset.key !== key) {
    box.dataset.key = key;
    const where = s.k === "final" ? "" : "Teil " + s.part + (s.items > 1 ? " · Text " + (s.ii + 1) : "");
    const what = h ? t(h.kind === "resume" ? "mk.h.resume" : "mk.h.paused") : s.k === "play" ? (s.of > 1 ? t("mk.h.playN", { i: s.i, n: s.of }) : t("mk.h.play")) : t("mk.h." + s.k);
    box.classList.toggle("playing", !h && s.k === "play");
    box.innerHTML = '<div class="mk-audio-row">' + (s.k === "play" && !h ? '<span class="sp-wave" aria-hidden="true"><i></i><i></i><i></i></span>' : '') +
      '<span role="status">' + (where && !h ? '<strong lang="de">' + esc(where) + '</strong> · ' : '') + esc(what) + '</span><span class="spacer"></span><span class="mk-audio-time" data-mk="secs"></span>' +
      (h ? '<button type="button" class="btn sm primary" data-mk="continue">' + esc(t("mk.h.continue")) + '</button>' : '') + '</div>' +
      '<div class="mini-bar"><div class="ok" data-mk="bar"></div></div>';
    const b = $('[data-mk="continue"]', box); if (b) b.addEventListener("click", () => mkContinue(b));
  }
  if (h) return;
  const done = s.k === "play" && MK.audio ? MK.audio.currentTime : (now - run.stepAt) / 1000;
  $('[data-mk="bar"]', box).style.width = Math.min(100, Math.max(0, done / s.sec * 100)) + "%";
  $('[data-mk="secs"]', box).textContent = s.k === "play" ? "" : fmtTime(Math.ceil(Math.max(0, s.sec - done)));
}

/* =====================================================================
   VIEWS
   ===================================================================== */
function renderMock() {
  const el = $("#tab-mock"), run = mkRun();
  if (!mockList().length) { el.innerHTML = '<div class="section-head"><h2>' + esc(t("nav.mock")) + '</h2></div><div class="card">' + esc(t("mk.none")) + '</div>'; return; }
  if (run && run.phase === "break") mkRenderBreak(el, run);
  else if (run) mkRenderExam(el, run);
  else if (MK.view.name === "intro" && mockById(MK.view.mock)) mkRenderIntro(el, MK.view);
  else if (MK.view.name === "result" && mkEntry(MK.view.ts) && mockById(mkEntry(MK.view.ts).mock)) mkRenderResult(el, mkEntry(MK.view.ts));
  else if (MK.view.name === "full" && state.mocks.history.some(e => e.full === MK.view.ts)) mkRenderFull(el, MK.view.ts);
  else { MK.view = { name: "home" }; mkRenderHome(el); }
  if (run) mkTick();
}
const mkBadge = p => (p == null ? "" : '<span class="mk-badge ' + (p >= MK_PASS ? "ok" : "bad") + '">' + esc(t(p >= MK_PASS ? "mk.passed" : "mk.failed")) + '</span>');
const mkHead = (title, sub) => '<div class="section-head"><h2>' + title + '</h2>' + (sub ? '<p class="muted">' + sub + '</p>' : '') + '</div>';
const mkBackBtn = (view, label) => '<p class="mk-back"><button type="button" class="btn sm ghost" data-mk-go="' + esc(JSON.stringify(view)) + '">' + esc(label || t("mk.back")) + '</button></p>';
function mkWireGo(el) { $$("[data-mk-go]", el).forEach(b => b.addEventListener("click", () => mkGo(JSON.parse(b.dataset.mkGo)))); }
const mkModTime = mod => t(mod === "hoeren" || mod === "sprechen" ? "mk.approx" : "mk.min", { n: MK_MINUTES[mod] });

/* ---------- start page ---------- */
const mkDoneCount = m => MK_MODULES.filter(mod => state.mocks.history.some(e => e.mock === m.id && e.module === mod)).length;
/* One exam is open at the start: the one of the last attempt if it isn't finished, otherwise the first unfinished one */
function mkOpenExam() {
  const todo = mockList().filter(m => mkDoneCount(m) < MK_MODULES.length), last = state.mocks.history.filter(e => mockById(e.mock)).pop();
  return ((last && todo.find(m => m.id === last.mock)) || todo[0] || mockList()[0]).id;
}
function mkRenderHome(el) {
  const hist = state.mocks.history, openId = mkOpenExam();
  el.innerHTML = mkHead(esc(t("nav.mock")), esc(t("mk.intro"))) +
    mockList().map(m => {
      const mins = mkFullQueue(m).reduce((a, x) => a + MK_MINUTES[x], 0), done = mkDoneCount(m);
      return '<details class="card mk-exam" data-mock="' + esc(m.id) + '"' + ((MK.open[m.id] === undefined ? m.id === openId : MK.open[m.id]) ? " open" : "") + '>' +
        '<summary><h3>' + esc(loc(m.title)) + '</h3> <span class="small muted">' + esc(done ? t("mk.doneOf", { n: done }) : t("mk.notDone")) + '</span></summary><div class="mk-mods">' + MK_MODULES.map(mod => {
        const last = hist.filter(e => e.mock === m.id && e.module === mod).pop(), p = last ? mockPoints(last) : null;
        const pending = mod === "hoeren" && MK.avail[m.id] === false, wait = mod === "hoeren" && MK.avail[m.id] === undefined;
        return '<div class="mk-mod"><div><strong lang="de">' + MK_NAME[mod] + '</strong> <span class="small muted">' + esc(mkModTime(mod)) + '</span><div class="small muted">' + esc(t("mk.d." + mod)) + '</div>' +
          (pending ? '<div class="small warn-text">' + esc(t("mk.audioMissing")) + '</div>' : '') + '</div>' +
          '<div class="small mk-lastres">' + (last ? (p == null ? esc(t("mk.lastOpen")) : esc(t("mk.last", { p: p })) + ' ' + mkBadge(p)) : '<span class="muted">' + esc(t("mk.notDone")) + '</span>') + '</div>' +
          '<button type="button" class="btn" data-start="' + mod + '"' + (pending || wait ? " disabled" : "") + ' aria-label="' + esc(t("mk.startM", { m: MK_NAME[mod] })) + '">' + esc(pending ? t("mk.audioPending") : t("mk.start")) + '</button></div>';
      }).join("") + '</div>' +
      '<div class="mk-fullrow"><div><strong>' + esc(t("mk.full")) + '</strong><div class="small muted">' + esc(t("mk.fullNote", { t: mkHours(mins) })) + (MK.avail[m.id] === false ? ' ' + esc(t("mk.fullNoAudio")) : '') + '</div></div>' +
      '<button type="button" class="btn primary" data-start="full"' + (MK.avail[m.id] === undefined ? " disabled" : "") + '>' + esc(t("mk.startFull")) + '</button></div></details>';
    }).join("") +
    '<details class="card mk-rules"><summary><h3>' + esc(t("mk.rules")) + '</h3></summary><ul>' + [1, 2, 3, 4, 5].map(i => '<li>' + esc(t("mk.r" + i)) + '</li>').join("") + '</ul><p class="small muted">' + esc(t("mk.own")) + '</p></details>' +
    '<div class="card"><h3>' + esc(t("mk.hist")) + '</h3>' + mkHistoryTable() + '</div>';
  $$(".mk-exam > summary", el).forEach(x => x.addEventListener("click", () => { const d = x.parentNode; MK.open[d.dataset.mock] = !d.open; }));
  $$(".mk-exam", el).forEach(card => $$("[data-start]", card).forEach(b => b.addEventListener("click", () => {
    const m = mockById(card.dataset.mock);
    mkGo(b.dataset.start === "full" ? { name: "intro", mock: m.id, module: mkFullQueue(m)[0], full: true } : { name: "intro", mock: m.id, module: b.dataset.start });
  })));
  mkWireGo(el);
  mockList().filter(m => MK.avail[m.id] === undefined).forEach(m => mkProbe(m).then(() => { if (mkVisible() && !mkRun() && MK.view.name === "home") renderMock(); }));
}
function mkHistoryTable() {
  const rows = state.mocks.history.filter(e => mockById(e.mock)).slice().reverse();
  if (!rows.length) return '<p class="small muted">' + esc(t("mk.histNone")) + '</p>';
  return '<table class="stats mk-hist"><thead><tr>' + ["th.date", "th.exam", "th.points"].map(h => '<th>' + esc(t(h)) + '</th>').join("") + '<th></th></tr></thead><tbody>' + rows.map(e => {
    const p = mockPoints(e);
    return '<tr><td>' + esc(mkDate(e.ts)) + '</td><td>' + esc(loc(mockById(e.mock).title)) + ' · ' + mkDe(MK_NAME[e.module]) + '</td><td>' + (p == null ? '<span class="muted">–</span>' : num(p) + ' ' + mkBadge(p)) + '</td>' +
      '<td><button type="button" class="btn sm" data-mk-go="' + esc(JSON.stringify({ name: "result", ts: e.ts })) + '">' + esc(t(p == null ? "mk.score" : "mk.see")) + '</button></td></tr>';
  }).join("") + '</tbody></table>';
}
/* Card for the Progress tab */
function mockProgressHTML() {
  if (!mockList().length) return "";
  return '<div class="card" id="mkProgress"><h3>' + esc(t("nav.mock")) + '</h3>' + mkHistoryTable() + '</div>';
}
function mockWireProgress(el) { $$("#mkProgress [data-mk-go]", el).forEach(b => b.addEventListener("click", () => { if (!mkRun()) MK.view = JSON.parse(b.dataset.mkGo); tabRendered.mock = false; showTab("mock"); })); }

/* ---------- what to expect in a module (before the start and in the break) ---------- */
function mkModuleIntroHTML(m, mod) {
  return '<ul class="mk-expect">' + [0, 1, 2].map(i => '<li>' + esc(t("mk.i." + mod + "." + i)) + '</li>').join("") + '</ul>' +
    (mod === "hoeren" ? '<div class="row"><button type="button" class="btn" data-mk="sound">' + esc(t("mk.sound")) + '</button><span class="small muted">' + esc(t("mk.soundOk")) + '</span></div>' : '') +
    (mod === "sprechen" ? '<p class="small sp-privacy">🔒 ' + esc(t("sp.privacy")) + '</p>' : '');
}
/* Start button of a module; Hören first loads its audio */
function mkWireStart(el, m, mod, go) {
  const btn = $('[data-mk="go"]', el), st = $('[data-mk="load"]', el), sound = $('[data-mk="sound"]', el);
  if (sound) sound.addEventListener("click", () => {
    const src = DB.listening[0] && DB.listening[0].audioSrc; if (!src) return;
    const a = new Audio(audioSources({ audioSrc: src })[0].url);
    a.play().then(() => setTimeout(() => a.pause(), 5000), () => toast(t("mk.loadFail")));
  });
  btn.addEventListener("click", () => { if (!btn.disabled) go(); });
  if (mod !== "hoeren") return;
  const show = box => { st.textContent = box.state === "loading" ? t("mk.loading", { a: box.done, n: box.list.length }) : ""; };
  const load = () => {
    btn.disabled = true; st.classList.remove("warn-text");
    const p = mkLoadClips(m, show); show(MK.clips);
    p.then(ok => {
      if (!st.isConnected) return;
      btn.disabled = !ok;
      if (ok) { st.textContent = ""; return; }
      st.classList.add("warn-text"); st.textContent = t("mk.loadFail") + " ";
      const again = document.createElement("button"); again.type = "button"; again.className = "btn sm"; again.textContent = t("mk.retry");
      again.addEventListener("click", load); st.appendChild(again);
    });
  };
  load();
}
function mkRenderIntro(el, v) {
  const m = mockById(v.mock), mod = v.module, queue = v.full ? mkFullQueue(m) : [mod];
  el.innerHTML = mkBackBtn({ name: "home" }) +
    mkHead(esc(loc(m.title)) + ' · ' + (v.full ? esc(t("mk.full")) : mkDe(MK_NAME[mod])), v.full ? queue.map(x => mkDe(MK_NAME[x])).join(" → ") : esc(mkModTime(mod) + " · " + t("mk.d." + mod))) +
    '<div class="card mk-first">' + (v.full ? '<h3 lang="de">1. ' + MK_NAME[mod] + '</h3>' : '') + mkModuleIntroHTML(m, mod) +
    '<div class="ex-actions"><button type="button" class="btn primary" data-mk="go">' + esc(t("mk.startM", { m: MK_NAME[mod] })) + '</button><span class="small" data-mk="load" role="status"></span></div></div>';
  mkWireGo(el);
  mkWireStart(el, m, mod, () => mkStart(m, mod, v.full ? Date.now() : 0, queue.slice(1)));
}
function mkRenderBreak(el, run) {
  const m = mockById(run.mock), over = Date.now() >= run.end;
  el.innerHTML = mkHead(esc(t("mk.b.title")), esc(t("mk.b.done", { m: MK_NAME[run.last], x: MK_NAME[run.module] })) + (over ? ' <strong>' + esc(t("mk.b.over")) + '</strong>' : '')) +
    '<div class="card mk-first"><h3>' + mkDe(MK_NAME[run.module]) + ' <span class="small muted">' + esc(mkModTime(run.module)) + '</span></h3>' + mkModuleIntroHTML(m, run.module) +
    '<div class="ex-actions"><button type="button" class="btn primary" data-mk="go">' + esc(t("mk.startM", { m: MK_NAME[run.module] })) + '</button><span class="small" data-mk="load" role="status"></span><span class="spacer"></span>' +
    '<button type="button" class="btn ghost danger" data-mk="cancel">' + esc(t("mk.b.end")) + '</button></div></div>';
  $('[data-mk="cancel"]', el).addEventListener("click", mkAskCancel);
  mkWireStart(el, m, run.module, () => { if (mkRun() === run) mkStart(m, run.module, run.full, run.queue); });
}

/* ---------- exam ---------- */
function mkRenderExam(el, run) {
  if (run.module === "sprechen") { mkRenderSpeaking(el, run); return; }
  const m = mockById(run.mock), n = run.module === "schreiben" ? 3 : m[run.module].teile.length, word = run.module === "schreiben" ? "Aufgabe " : "Teil ";
  if (run.part > n) run.part = 1;
  el.innerHTML = '<div class="mk-top"><h2 class="visually-hidden">' + mkDe(MK_NAME[run.module]) + '</h2><div class="task-tabs mk-tabs" role="group">' +
      Array.from({ length: n }, (_, i) => '<button type="button" class="btn" data-part="' + (i + 1) + '"><span lang="de">' + word + (i + 1) + '</span> <span class="small muted" data-count="' + (i + 1) + '"></span></button>').join("") + '</div></div>' +
    (run.module === "hoeren" ? '<div class="mk-audio" id="mkAudio"></div>' : '') +
    '<div id="mkPart"></div>' +
    '<div class="ex-actions mk-actions"><button type="button" class="btn" data-mk="prev">' + esc(t("mk.prev")) + '</button><button type="button" class="btn" data-mk="next">' + esc(t("mk.next")) + '</button><span class="spacer"></span>' +
      '<span class="small muted" id="mkAnswered"></span><button type="button" class="btn primary" data-mk="submit">' + esc(t("mk.submit")) + '</button></div>' +
    '<p class="mk-cancel"><button type="button" class="btn sm ghost danger" data-mk="cancel">' + esc(t("mk.cancel")) + '</button></p><span class="visually-hidden" id="mkLive" role="status"></span>';
  const open = p => { mkFlush(); run.part = p; saveState(); mkRenderPart(); window.scrollTo(0, 0); };
  $$("[data-part]", el).forEach(b => b.addEventListener("click", () => open(Number(b.dataset.part))));
  $('[data-mk="prev"]', el).addEventListener("click", () => open(run.part - 1));
  $('[data-mk="next"]', el).addEventListener("click", () => open(run.part + 1));
  $('[data-mk="submit"]', el).addEventListener("click", mkAskSubmit);
  $('[data-mk="cancel"]', el).addEventListener("click", mkAskCancel);
  if (run.answers) $("#mkPart").addEventListener("click", e => mkPickAnswer(e, m, run));
  mkRenderPart();
  if (run.module === "hoeren") mkAudioStatus(run, Date.now());
}
function mkRenderPart() {
  const run = mkRun(), m = mockById(run.mock), box = $("#mkPart"), el = $("#tab-mock");
  const n = run.module === "schreiben" ? 3 : m[run.module].teile.length;
  $$("[data-part]", el).forEach(b => { const on = Number(b.dataset.part) === run.part; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); });
  $('[data-mk="prev"]', el).disabled = run.part === 1;
  $('[data-mk="next"]', el).disabled = run.part === n;
  if (run.module === "schreiben") mkRenderWritingTask(box, m.schreiben.tasks[run.part - 1], run);
  else box.innerHTML = mkQuizPartHTML(m, run.module, run.part - 1, run.answers, false);
  mkCounts(m, run);
  if (run.module === "hoeren") mkMarkNow(false);
}
function mkCounts(m, run) {
  const el = $("#tab-mock");
  if (run.module === "schreiben") {
    m.schreiben.tasks.forEach((x, i) => { $('[data-count="' + (i + 1) + '"]', el).textContent = (run.texts[x.teil] || "").trim() ? countWords(run.texts[x.teil]) + "" : ""; });
    return;
  }
  const list = mockQuestions(m, run.module);
  m[run.module].teile.forEach((tl, i) => { const q = list.filter(x => x.part === i); $('[data-count="' + (i + 1) + '"]', el).textContent = q.filter(x => run.answers[x.nr]).length + "/" + q.length; });
  $("#mkAnswered").textContent = t("mk.answered", { a: Object.keys(run.answers).length, n: list.length });
}
function mkPickAnswer(e, m, run) {
  const b = e.target.closest(".q-opts .btn[data-v]");
  if (!b || b.disabled || mkRun() !== run) return;
  const qd = b.closest(".question"), nr = qd.dataset.nr;
  if (run.answers[nr] === b.dataset.v) delete run.answers[nr]; else run.answers[nr] = b.dataset.v;
  $$(".q-opts .btn", qd).forEach(x => { const on = x.dataset.v === run.answers[nr]; x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); });
  if (qd.closest(".mk-ads")) mkMarkUsed(m, run);
  saveState(); mkCounts(m, run);
}
/* Ads: letters already chosen for another situation look crossed out (they can still be chosen) */
function mkMarkUsed(m, run) {
  $$(".mk-ads .question").forEach(qd => {
    const others = $$(".mk-ads .question").filter(x => x !== qd).map(x => run.answers[x.dataset.nr]).filter(v => v && v !== "0");
    $$(".btn[data-v]", qd).forEach(b => b.classList.toggle("used", others.indexOf(b.dataset.v) >= 0));
  });
}
/* Hören, part with several texts: marks the questions of the current text */
function mkMarkNow(scroll) {
  const s = MK.steps && MK.steps[mkRun().step];
  $$("#mkPart .mk-group").forEach(g => {
    const on = !!s && g.dataset.item === s.id;
    g.classList.toggle("now", on);
    if (on && scroll && $$("#mkPart .mk-group").length > 1) g.scrollIntoView({ block: "center", behavior: "smooth" });
  });
}

/* ---------- Lesen and Hören: one part with texts and questions (exam and review) ---------- */
function mkOptions(item, q) {      // always German, as on the exam paper
  if (q.type === "tf") return [["true", "Richtig"], ["false", "Falsch"]];
  if (q.type === "yn") return [["true", "Ja"], ["false", "Nein"]];
  if (q.type === "mc") return q.options.map((o, i) => [String(i), String.fromCharCode(97 + i) + ") " + o]);
  return readingMatchLabels(item).map(l => [l, l]);
}
function mkQuestionHTML(x, answer, review, taken) {
  const q = x.q, right = String(q.correct), ok = answer === right;
  const opts = mkOptions(x.item, q).map(o => {
    const cls = review ? (o[0] === right ? " correct" : o[0] === answer ? " wrong" : "") : answer === o[0] ? " on" : "";
    return '<button type="button" class="btn sm' + cls + '" data-v="' + esc(o[0]) + '"' + (review || o[0] === taken ? " disabled" : ' aria-pressed="' + (answer === o[0]) + '"') + '>' + esc(o[1]) + '</button>';
  }).join("");
  return '<div class="question" data-nr="' + x.nr + '"><div class="q-text" lang="de">' + x.nr + '. ' + esc(q.type === "mc" ? q.question : q.statement) + '</div>' +
    '<div class="q-opts' + (q.type === "match" ? " rd-match" : "") + (q.type === "mc" ? " mk-abc" : "") + '" lang="de">' + opts + '</div>' +
    (review ? '<div class="q-expl ' + (ok ? "ok" : "bad") + '">' + (ok ? "✓ " : answer ? "✗ " : '✗ <strong>' + esc(t("mk.noAnswer")) + '</strong> · ') + fmt(q.explanation) + '</div>' : '') + '</div>';
}
function mkExampleHTML(ex) {
  if (!ex) return "";
  const q = ex.type === "mc" ? ex.question : ex.statement, right = String(ex.correct);
  const label = ex.type === "tf" ? (ex.correct ? "Richtig" : "Falsch") : ex.type === "yn" ? (ex.correct ? "Ja" : "Nein") : ex.type === "mc" ? String.fromCharCode(97 + ex.correct) + ") " + ex.options[ex.correct] : right;
  return '<div class="mk-example" lang="de"><span class="mk-example-tag">Beispiel</span>' + (ex.text ? '<p><strong>' + esc(ex.text.heading) + '</strong><br>' + esc(ex.text.body) + '</p>' : '') +
    '<p>' + esc(q) + ' <strong>→ ' + esc(label) + '</strong></p></div>';
}
function mkTextHTML(tx) {
  return '<div class="rd-text' + (tx.label ? " labeled" : "") + '" lang="de">' + (tx.label ? '<span class="rd-label">' + esc(tx.label) + '</span>' : '') + (tx.heading ? '<h4>' + fmt(tx.heading) + '</h4>' : '') + readingBodyHTML(tx.body) + '</div>';
}
function mkQuizPartHTML(m, mod, pi, answers, review) {
  const tl = m[mod].teile[pi], list = mockQuestions(m, mod).filter(x => x.part === pi), taken = tl.example && tl.example.type === "match" ? String(tl.example.correct) : null;
  const qs = it => list.filter(x => x.item === it).map(x => mkQuestionHTML(x, answers[x.nr], review, taken));
  let body;
  if (mod === "hoeren") body = tl.items.map((it, i) => '<div class="mk-group" data-item="' + esc(it.id) + '">' + (tl.items.length > 1 ? '<h4 lang="de">Text ' + (i + 1) + '</h4>' : '') + (review ? mkListenReviewHTML(it) : '') + qs(it).join("") + '</div>').join("");
  else body = tl.items.map(it => {
    const q = qs(it);
    if (it.texts.length > 1 && it.texts.length === q.length && !it.matchNone) return '<div class="mk-pairs">' + it.texts.map((tx, i) => '<div class="mk-pair">' + mkTextHTML(tx) + q[i] + '</div>').join("") + '</div>';   // one question per comment
    const ads = it.texts.length > 1;
    return '<div class="mk-split' + (ads ? " mk-ads" : "") + '">' + (ads ? '<div class="mk-qs">' + q.join("") + '</div>' : '') + '<div class="rd-texts' + (ads ? " rd-grid" : "") + '">' + it.texts.map(mkTextHTML).join("") + '</div>' + (ads ? '' : '<div class="mk-qs">' + q.join("") + '</div>') + '</div>';
  }).join("");
  return '<div class="mk-task" lang="de"><h3>Teil ' + tl.teil + '</h3><p>' + esc(tl.task) + '</p>' + (tl.intro ? '<p><em>' + esc(tl.intro) + '</em></p>' : '') + '</div>' +
    (!review && tl.minutes ? '<p class="small muted">' + esc(t("mk.suggested", { n: tl.minutes })) + '</p>' : '') + mkExampleHTML(tl.example) + body;
}
function mkListenReviewHTML(it) {
  return '<p class="small muted">' + esc(loc(it.situation)) + '</p><audio controls preload="none" class="main-audio" data-clip="' + esc(it.audioSrc) + '"></audio>' +
    '<details class="mk-trans"><summary>' + esc(t("l.transcript")) + '</summary><div class="transcript" lang="de">' + it.script.map((ln, i) => '<div class="t-line">' + (i && it.script[i - 1].speaker === ln.speaker ? '' : '<b>' + esc(ln.speaker) + ':</b>') + esc(ln.text) + '</div>').join("") + '</div></details>';
}

/* ---------- Schreiben ---------- */
function mkPromptHTML(item) {
  return '<div class="prompt-box" lang="de"><div>' + esc(item.situation) + '</div>' + (item.quote ? '<blockquote>' + esc(item.quote) + '</blockquote>' : '') +
    (item.points && item.points.length ? '<ul>' + item.points.map(p => '<li>' + esc(p) + '</li>').join("") + '</ul>' : '') + '</div>';
}
function mkRenderWritingTask(box, task, run) {
  const key = String(task.teil);
  box.innerHTML = '<div class="mk-task"><h3 lang="de">Aufgabe ' + task.teil + '</h3><p class="small muted">' + esc(t("mk.suggested", { n: task.minutes })) + ' · ' + esc(t("mk.points", { p: task.maxPoints })) + '</p>' + mkPromptHTML(task.item) + '</div>' +
    '<div class="row write-head">' + charBarHTML() + '<span class="spacer"></span><span class="small muted" id="mkWords"></span></div>' +
    '<textarea class="write-area mk-area" id="mkText" lang="de" spellcheck="false" autocorrect="off" autocapitalize="off" maxlength="6000" aria-label="' + esc(t("mk.yourText")) + ' ' + task.teil + '"></textarea>';
  const ta = $("#mkText"), count = () => { $("#mkWords").textContent = t("w.wordCount") + ": " + countWords(ta.value) + " / " + task.item.wordRange[0]; };
  ta.value = run.texts[key] || "";
  ta.addEventListener("input", () => { if (mkRun() !== run) return; if (ta.value) run.texts[key] = ta.value; else delete run.texts[key]; count(); mkCounts(mockById(run.mock), run); mkSaveSoon(); });
  count();
}

/* ---------- Sprechen ---------- */
/* The three parts as one list of steps for runSpeaking() */
function mkSpeakingSteps(m, theme, notes) {
  const [a, b] = m.sprechen.items, n = notes || {};
  const aside = '<ul lang="de">' + a.points.map(p => '<li>' + esc(p) + '</li>').join("") + '</ul>' + (n.n ? '<p class="sp-mynotes" lang="de">' + esc(n.n).replace(/\n/g, "<br>") + '</p>' : '');
  return [[a, 1], [b, 2], [b, 3]].flatMap(([it, part]) => speakingSteps(it, part, theme, n).map(s => Object.assign({ head: "Teil " + part, aside: part === 1 ? aside : "" }, s)));
}
function mkRenderSpeaking(el, run) {
  const m = mockById(run.mock), [a, b] = m.sprechen.items, prep = run.stage === "prep";
  const note = (key, label, rows) => '<textarea class="sp-note" lang="de" spellcheck="false" rows="' + rows + '" maxlength="' + SP_NOTE_MAX + '" data-note="' + key + '" aria-label="' + esc(label) + '" placeholder="' + esc(t("sp.notesPh")) + '">' + esc(run.notes[key] || "") + '</textarea>';
  const cancel = '<p class="mk-cancel"><button type="button" class="btn sm ghost danger" data-mk="cancel">' + esc(t("mk.cancel")) + '</button></p><span class="visually-hidden" id="mkLive" role="status"></span>';
  if (!prep) {
    el.innerHTML = mkHead(mkDe("Sprechen"), esc(t("mk.s.over"))) + '<div class="card mk-first" id="mkSpeak">' +
      (MK.note ? '<p class="note small">' + esc(MK.note) + '</p>' : '') +
      '<div class="ex-actions sp-start"><button type="button" class="btn primary" data-start="rec">' + esc(t("sp.start")) + '</button><button type="button" class="btn" data-start="norec">' + esc(t("sp.startNoRec")) + '</button></div>' +
      '<p class="note small warn-text hidden" data-sp="err" role="alert"></p><div data-sp="stage"></div></div>' + cancel;
    $('[data-start="rec"]', el).addEventListener("click", () => mkSpeak(el, m, run, true));
    $('[data-start="norec"]', el).addEventListener("click", () => mkSpeak(el, m, run, false));
    $('[data-mk="cancel"]', el).addEventListener("click", mkAskCancel);
    return;
  }
  const theme = b.themes.find(x => x.key === run.theme) || b.themes[0];
  el.innerHTML = mkHead(mkDe("Sprechen") + ' · ' + esc(t("mk.s.prep")), esc(t("mk.i.sprechen.0"))) +
    '<div class="card mk-first"><h3 lang="de">Teil 1</h3><div class="prompt-box" lang="de"><div>' + esc(a.situation) + '</div><ul>' + a.points.map(p => '<li>' + esc(p) + '</li>').join("") + '</ul></div>' + note("n", t("sp.notes"), 5) + '</div>' +
    '<div class="card"><h3 lang="de">Teil 2</h3><p>' + esc(t("mk.s.pick")) + '</p><div class="sp-themes" role="group">' + b.themes.map((th, i) =>
      '<button type="button" class="btn sp-theme' + (th === theme ? " on" : "") + '" data-theme-key="' + esc(th.key) + '" aria-pressed="' + (th === theme) + '"><span class="small muted" lang="de">Thema ' + (i + 1) + '</span><strong lang="de">' + esc(th.title) + '</strong></button>').join("") + '</div>' +
      '<ol class="sp-slides">' + SP_SLIDES.map((s, i) => '<li><div><h4 lang="de">' + (i + 1) + '. ' + esc(s[0]) + '</h4><p class="small" lang="de">' + esc(s[1]) + '</p></div>' + note(theme.key + i, t("sp.notes") + " " + (i + 1), 3) + '</li>').join("") + '</ol></div>' +
    '<div class="card"><h3 lang="de">Teil 3</h3><p class="small muted">' + esc(t("mk.s.p3")) + '</p></div>' +
    '<div class="ex-actions mk-actions"><span class="spacer"></span><button type="button" class="btn primary" data-mk="ready">' + esc(t("mk.s.ready")) + '</button></div>' + cancel;
  $$("[data-note]", el).forEach(ta => ta.addEventListener("input", () => { if (mkRun() !== run) return; if (ta.value) run.notes[ta.dataset.note] = ta.value.slice(0, SP_NOTE_MAX); else delete run.notes[ta.dataset.note]; mkSaveSoon(); }));
  $$("[data-theme-key]", el).forEach(x => x.addEventListener("click", () => { if (run.theme === x.dataset.themeKey) return; run.theme = x.dataset.themeKey; saveState(); const y = window.scrollY; renderMock(); window.scrollTo(0, y); }));
  $('[data-mk="ready"]', el).addEventListener("click", () => mkSpeakStage(false));
  $('[data-mk="cancel"]', el).addEventListener("click", mkAskCancel);
}
function mkSpeakStage(auto) {
  const run = mkRun();
  mkFlush();
  run.stage = "speak"; run.end = 0; MK.note = ""; saveState();
  if (auto) toast(t("sp.timerEnd"));
  if (mkVisible()) { renderMock(); window.scrollTo(0, 0); } else { tabRendered.mock = false; mkTick(); }
}
function mkSpeak(el, m, run, record) {
  const stage = $('[data-sp="stage"]', el), err = $('[data-sp="err"]', el), row = $(".sp-start", el), t0 = Date.now();
  const lock = on => { row.classList.toggle("hidden", on); const n = $("#mkSpeak .note:not([data-sp])", el); if (n) n.classList.toggle("hidden", on); };
  err.classList.add("hidden"); lock(true);
  const steps = mkSpeakingSteps(m, run.theme, run.notes);
  runSpeaking(stage, steps, {
    record: record,
    onCancel: () => { if (mkRun() !== run) return; MK.note = t("mk.s.stopped"); if (mkVisible() && el.contains(stage)) renderMock(); else tabRendered.mock = false; },
    onError: x => { lock(false); err.textContent = x; err.classList.remove("hidden"); },
    onDone: async (takes, seconds) => {
      stage.innerHTML = '<p class="muted" role="status">' + esc(t("mk.s.saving")) + '</p>';
      await Promise.all(takes.map(async k => { if (k && k.blob) k.stats = await spAnalyse(k.blob); }));
      if (mkRun() !== run) return;
      const now = Date.now(), has = takes.some(k => k && k.blob), measured = takes.filter(k => k && k.stats);
      if (has) MK.takes = { ts: now, takes: takes };
      const e = mkFinish(false, now, { used: Math.round((now - t0) / 1000), spoken: Math.round(measured.length ? measured.reduce((a, k) => a + k.stats.speech, 0) : seconds) });
      if (has) {
        MK.takes.ts = e.ts;
        state.mocks.history.filter(x => x !== e && x.mock === e.mock && x.module === "sprechen").forEach(mkForgetTakes);   // only the newest recording of each exam is kept
        try { await spSaveTakes("mock:" + e.ts, takes); } catch (x) { MK.takes.stored = false; if (mkVisible() && !mkRun() && MK.view.ts === e.ts) renderMock(); }
      }
    }
  });
  stage.scrollIntoView({ block: "center", behavior: "smooth" });
}
function mkForgetTakes(e) {
  if (!e || e.module !== "sprechen") return;
  if (MK.takes && MK.takes.ts === e.ts) MK.takes = null;
  spDeleteTakes("mock:" + e.ts).catch(() => {});
}

/* ---------- results ---------- */
function mkScoreHTML(e, p) {
  return '<div class="mk-score"><div class="mk-score-num' + (p == null ? "" : p >= MK_PASS ? " ok" : " bad") + '">' + (p == null ? "–" : num(p)) + '<span class="small muted"> / 100</span></div>' +
    '<div>' + (p == null ? '<strong>' + esc(t("mk.lastOpen")) + '</strong>' : mkBadge(p) + ' ' + mkDe(mockGrade(p))) + '<div class="small muted">' + esc(t("mk.used", { t: fmtTime(e.used) })) + (e.auto ? ' · ' + esc(t("mk.auto")) : '') + (e.spoken ? ' · ' + esc(t("sp.stSpeech", { v: fmtTime(e.spoken) })) : '') + '</div></div></div>' +
    '<div class="mk-scale"><div class="mini-bar"><div class="' + (p != null && p >= MK_PASS ? "ok" : "") + '" data-w="' + num(p || 0) + '"></div></div><span class="mk-60" aria-hidden="true">60</span></div>';
}
function mkRenderResult(el, e) {
  const m = mockById(e.mock);
  el.innerHTML = mkBackBtn(e.full && state.mocks.history.some(x => x.full === e.full && x !== e) ? { name: "full", ts: e.full } : { name: "home" }, e.full && state.mocks.history.some(x => x.full === e.full && x !== e) ? t("mk.toFull") : "") +
    mkHead(esc(loc(m.title)) + ' · ' + mkDe(MK_NAME[e.module]), esc(mkDate(e.ts))) + '<div class="card mk-first" id="mkScore"></div><div id="mkDetail"></div>' +
    '<p class="mk-cancel"><button type="button" class="btn sm ghost danger" data-mk="del">' + esc(t("mk.del")) + '</button></p>';
  mkWireGo(el);
  $('[data-mk="del"]', el).addEventListener("click", () => {
    if (!confirm(t("mk.confirmDel"))) return;
    mkForgetTakes(e); state.mocks.history = state.mocks.history.filter(x => x !== e); saveState();
    mkGo(e.full && state.mocks.history.some(x => x.full === e.full) ? { name: "full", ts: e.full } : { name: "home" });
  });
  if (e.answers) mkQuizResult(m, e); else mkRubricResult(m, e);
}
function mkQuizResult(m, e) {
  const s = mockQuizScore(m, e.module, e.answers), need = 18 - s.raw;
  $("#mkScore").innerHTML = mkScoreHTML(e, s.points) + '<p>' + esc(t("mk.raw", { r: s.raw, n: s.n })) + (need > 0 ? ' · ' + esc(t("mk.need", { n: need })) : '') + '</p>' +
    '<h4>' + esc(t("mk.byPart")) + '</h4><div class="mk-parts">' + s.parts.map(p => '<div><span lang="de">Teil ' + p.teil + '</span><div class="mini-bar"><div class="' + (p.ok / p.n >= 0.6 ? "ok" : "") + '" data-w="' + num(p.ok / p.n * 100) + '"></div></div><span>' + p.ok + "/" + p.n + '</span></div>').join("") + '</div>' +
    '<p class="small muted">' + esc(t("mk.scale")) + '</p>';
  applyBars($("#mkScore"));
  const box = $("#mkDetail");
  box.innerHTML = '<div class="card"><h3>' + esc(t("mk.review")) + '</h3>' + s.parts.map((p, i) => '<details class="mk-review" data-pi="' + i + '"><summary><strong lang="de">Teil ' + p.teil + '</strong> <span class="small ' + (p.ok === p.n ? "ok-text" : "muted") + '">' + p.ok + "/" + p.n + '</span></summary><div></div></details>').join("") + '</div>';
  $$(".mk-review", box).forEach(d => d.addEventListener("toggle", () => {
    const inner = d.lastElementChild;
    if (!d.open || inner.innerHTML) return;
    inner.innerHTML = mkQuizPartHTML(m, e.module, Number(d.dataset.pi), e.answers, true);
    const players = $$("audio[data-clip]", inner);
    if (!players.length) return;
    players.forEach(a => a.addEventListener("play", () => $$("#mkDetail audio").forEach(x => { if (x !== a) x.pause(); })));
    mkLoadClips(m).then(ok => players.forEach(a => { const c = ok && MK.clips.mock === m.id && MK.clips.list.find(x => x.src === a.dataset.clip); a.src = c ? c.url : a.dataset.clip; }));
  }));
}
function mkRubricResult(m, e) {
  const mod = e.module, box = $("#mkDetail");
  const refresh = () => {
    const s = mockRubricScore(mod, e.rub);
    $("#mkScore").innerHTML = mkScoreHTML(e, s.points) + (s.open ? '<p>' + esc(t("mk.scoreLeft", { n: s.open })) + '</p>' : '') + '<p class="small muted">' + esc(t("mk.guide")) + '</p>' +
      (mod === "schreiben" && m.schreiben.tasks.some(x => (e.texts[x.teil] || "").trim()) ? '<div class="row"><button type="button" class="btn" data-mk="copy">' + esc(t("mk.copy")) + '</button><span class="small muted mk-copynote">' + esc(t("mk.copyNote")) + '</span></div>' : '');
    applyBars($("#mkScore"));
    const c = $('[data-mk="copy"]'); if (c) c.addEventListener("click", () => mkCopyWriting(m, e));
    s.parts.forEach(p => { const x = $('[data-sum="' + p.key + '"]', box); if (x) x.textContent = (Math.round(p.points * 10) / 10).toLocaleString(LANG) + " / " + p.max; });
  };
  const rub = key => {
    const r = MK_RUBRIC[mod].find(x => x.key === key), cur = e.rub[key] || "";
    return '<div class="mk-rub" data-rub="' + key + '"><div class="mk-rub-head"><strong>' + esc(t("mk.score")) + '</strong><span class="small" data-sum="' + key + '"></span></div>' + r.crit.map((c, i) => {
      const hint = mod === "schreiben" ? "mk.ch.s." + c : c === "erf" ? "mk.ch.p.erf" + key : "mk.ch.p." + c;
      return '<div class="mk-crit"><div><strong class="small">' + esc(t("mk.c." + c)) + '</strong><div class="small muted">' + esc(t(hint)) + '</div></div><div class="mk-letters" role="group" aria-label="' + esc(t("mk.c." + c)) + '">' +
        MK_LEVELS.split("").map((l, li) => '<button type="button" class="btn sm' + (cur[i] === l ? " on" : "") + '" data-i="' + i + '" data-l="' + l + '" aria-pressed="' + (cur[i] === l) + '" title="' + (r.max[i] * (4 - li) / 4).toLocaleString(LANG) + '">' + l + '</button>').join("") + '</div></div>';
    }).join("") + '</div>';
  };
  const note = '<div class="card"><h3>' + esc(t("mk.score")) + '</h3><p class="small muted">' + esc(t("mk.scoreNote")) + '</p></div>';
  if (mod === "schreiben") box.innerHTML = note + m.schreiben.tasks.map(x => mkWritingReviewHTML(x, e) + rub(String(x.teil)) + '</div>').join("");
  else {
    const steps = mkSpeakingSteps(m, e.theme, {});
    spFreeURLs(); tabRendered.speaking = false;                  // both tabs share the list of open recordings
    box.innerHTML = '<div class="card" id="mkTakes"><p class="muted">…</p></div>' + note +
      ["1", "2", "3"].map(k => '<div class="card"><h3 lang="de">Teil ' + k + '</h3>' + rub(k) + '</div>').join("") + '<div class="card"><h3>' + esc(t("mk.rubPron")) + '</h3>' + rub("4") + '</div>';
    const show = r => {
      const tb = $("#mkTakes"); if (!tb || MK.view.ts !== e.ts) return;
      const has = r && r.takes.some(k => k && k.blob);
      renderSpeakingTakes(tb, steps, has ? r.takes : null, { ts: has ? e.ts : 0, stored: r && r.stored, name: "mock-" + e.mock,
        onDelete: () => { mkForgetTakes(e); toast(t("sp.deleted")); show(null); } });
      if (!has) tb.insertAdjacentHTML("afterbegin", '<p class="note small">' + esc(t("mk.s.noRec")) + '</p>');
    };
    if (MK.takes && MK.takes.ts === e.ts) show(MK.takes); else spLoadTakes("mock:" + e.ts).then(show);
  }
  box.addEventListener("click", ev => {
    const b = ev.target.closest("[data-l]"); if (!b) return;
    const key = b.closest("[data-rub]").dataset.rub, n = MK_RUBRIC[mod].find(x => x.key === key).crit.length, i = Number(b.dataset.i);
    const s = (e.rub[key] || "").padEnd(n, "-").split("");
    s[i] = s[i] === b.dataset.l ? "-" : b.dataset.l;
    e.rub[key] = s.join("");
    $$('[data-i="' + i + '"]', b.parentNode).forEach(x => { const on = x.dataset.l === s[i]; x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); });
    saveState(); refresh();
  });
  refresh();
}
function mkWritingReviewHTML(task, e) {
  const text = (e.texts[task.teil] || "").trim(), it = task.item, a = analyzeText(text, it), lo = it.wordRange[0];
  const mark = ok => '<span class="auto-tag ' + (ok ? "ok" : "no") + '">' + esc(t(ok ? "w.found" : "w.notFound")) + '</span>';
  return '<div class="card"><h3 lang="de">Aufgabe ' + task.teil + '</h3><details class="mk-trans"><summary>' + esc(loc(it.title)) + '</summary>' + mkPromptHTML(it) +
      '<p class="prompt-en small muted" lang="' + locLang(it.situationEn) + '"><span class="prompt-en-tag">' + locLang(it.situationEn).toUpperCase() + '</span>' + esc(loc(it.situationEn)) + '</p></details>' +
    '<h4>' + esc(t("mk.yourText")) + '</h4>' + (text ? '<div class="model mk-own" lang="de">' + esc(text) + '</div>' : '<p class="muted">' + esc(t("mk.noText")) + '</p>') +
    (text ? '<p class="small"><strong>' + esc(t("mk.checkAuto")) + ':</strong> ' + esc(t("w.wordCount")) + ' <span class="' + (a.wc >= lo ? "ok-text" : "warn-text") + '">' + a.wc + ' / ' + lo + '</span>' +
      (a.greeting === null ? '' : ' · ' + esc(t("w.greeting")) + ' ' + mark(a.greeting)) + (a.closing === null ? '' : ' · ' + esc(t("w.closing")) + ' ' + mark(a.closing)) +
      ' · ' + esc(t("w.subs")) + ' ' + a.subCount + (a.found.length ? ' · <span lang="de">' + a.found.map(esc).join(", ") + '</span>' : '') + (a.duMix ? ' · <span class="warn-text">⚠ ' + esc(a.duMix) + '</span>' : '') + '</p>' : '') +
    '<details class="mk-trans"><summary>' + esc(t("w.modelTitle")) + ' <span class="small muted">' + esc(t("w.words", { n: countWords(it.model) })) + '</span></summary><div class="model" lang="de">' + esc(it.model) + '</div><p class="small muted">' + esc(t("w.modelNote")) + '</p></details>';
}
function mkCopyWriting(m, e) {
  const prompt = mockWritingPrompt(m, e);
  copyToClipboard(prompt).then(() => toast(t("w.copied"))).catch(() => {
    const w = window.open("", "_blank");
    if (w) { const pre = w.document.createElement("pre"); pre.style.whiteSpace = "pre-wrap"; pre.textContent = prompt; w.document.body.appendChild(pre); }
    toast(t("w.clipBlocked"));
  });
}
/* Only copied to the clipboard, never sent by the app */
function mockWritingPrompt(m, e) {
  const langName = (LANGS.find(l => l.code === LANG) || LANGS[0]).english, name = { erf: "Task (every point answered, length, register)", koh: "Structure (order, connectors)", wort: "Vocabulary (range, right choice)", struk: "Grammar (sentences, endings, spelling)" };
  const lines = ["Please mark my timed mock exam for German B1 (writing module, Goethe-Zertifikat B1 format) like a strict but fair examiner. Explain everything in " + langName + "; keep German examples in German.", "",
    "## How to mark", "Give one letter per criterion: A = fully met, B = small gaps, C = partly, D = very little, E = not met. B is 3/4 of the points of A, C is 1/2, D is 1/4, E is 0. If \"Task\" is E, the whole task gets 0 points. Judge what a B1 learner should be able to do: mistakes that do not disturb the meaning are acceptable."];
  m.schreiben.tasks.forEach((x, i) => {
    const r = MK_RUBRIC.schreiben[i], text = (e.texts[x.teil] || "").trim();
    lines.push("", "## Task " + x.teil + " (" + x.maxPoints + " points: " + r.crit.map((c, k) => name[c].split(" (")[0] + " " + r.max[k]).join(", ") + ")", "Prompt: " + x.item.situation);
    if (x.item.quote) lines.push("Comment to react to: " + x.item.quote);
    if (x.item.points.length) { lines.push("Points to cover:"); x.item.points.forEach(p => lines.push("- " + p)); }
    lines.push("My text (" + countWords(text) + " words):", '"""', text || "(empty)", '"""');
  });
  lines.push("", "Criteria: " + Object.values(name).join("; ") + ".", "", "## What I need from you",
    "1. First a table: task | Task | Structure | Vocabulary | Grammar, with one letter A to E in each cell, and the total points out of 100 (60 is a pass). I will type these letters into my app.",
    "2. One short reason for every letter below A.", "3. For each text: a corrected version that keeps my ideas, with every change in **bold**.",
    "4. My three most important mistakes, each with a short rule and one mini exercise.");
  return lines.join("\n");
}
function mkRenderFull(el, ts0) {
  const list = state.mocks.history.filter(e => e.full === ts0 && mockById(e.mock)), pts = list.map(mockPoints);
  if (!list.length) { mkGo({ name: "home" }); return; }
  const all = MK_MODULES.every(x => list.some((e, i) => e.module === x && pts[i] >= MK_PASS && pts[i] != null));
  el.innerHTML = mkBackBtn({ name: "home" }) + mkHead(esc(t("mk.sum")), esc(loc(mockById(list[0].mock).title)) + ' · ' + esc(mkDate(ts0))) +
    '<div class="card mk-first">' + (all ? '<p class="ok-text"><strong>' + esc(t("mk.sumAll")) + '</strong></p>' : pts.some(p => p == null) ? '<p>' + esc(t("mk.sumOpen")) + '</p>' : '') + '<div class="mk-mods">' +
    list.map((e, i) => '<div class="mk-mod"><div><strong lang="de">' + MK_NAME[e.module] + '</strong><div class="small muted">' + esc(t("mk.used", { t: fmtTime(e.used) })) + '</div></div>' +
      '<div class="mk-lastres">' + (pts[i] == null ? '<span class="muted">' + esc(t("mk.lastOpen")) + '</span>' : '<strong>' + num(pts[i]) + '</strong><span class="small muted">/100</span> ' + mkBadge(pts[i])) + '</div>' +
      '<button type="button" class="btn' + (pts[i] == null ? " primary" : "") + '" data-mk-go="' + esc(JSON.stringify({ name: "result", ts: e.ts })) + '">' + esc(t(pts[i] == null ? "mk.score" : "mk.see")) + '</button></div>').join("") + '</div></div>';
  mkWireGo(el);
}
