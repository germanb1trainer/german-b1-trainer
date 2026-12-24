/* =====================================================================
   MOCK EXAMS  ·  data/mocks.js   (tab "Mock exams", code in js/mock.js)
   ---------------------------------------------------------------------
   Everything between "window.MOCK_DB =" and the final ";" is plain JSON.
   To add an exam, add an object to "mocks" with a new "id" (mk2, mk3 …).

   {
     "id": "mk1", "title": { "en", "es", "it", "fr", "pt" },
     "lesen":     { "teile": [ { "teil": 1, "minutes": 10, "task": "German instruction", "intro": "optional German text",
                                 "example": { "type", "statement" | "question", "options", "correct" },   optional
                                 "items": [ READING items ] } ] },              30 questions in total
     "hoeren":    { "teile": [ { "teil": 1, "plays": 1 | 2, "readSeconds": 15, "task", "intro", "example",
                                 "items": [ LISTENING items ] } ] },            30 questions in total
     "schreiben": { "tasks": [ { "teil": 1, "minutes": 20, "maxPoints": 40, "item": WRITING item } ] },    three tasks
     "sprechen":  { "prepMinutes": 15, "items": [ SPEAKING part 1 item, SPEAKING part 2 item ] }
   }

   READING, LISTENING, WRITING and SPEAKING items use exactly the schemas
   described in the header of data/exercises.js. Their ids start with the
   exam id (mk1-l1, mk1-h2 …) and their audio lives in audio/<exam id>/.
   "minutes" is only a recommendation shown to the learner: each module has
   one clock (Lesen 65, Schreiben 60, Sprechen 15 + about 10 minutes; Hören
   runs with its audio). An exam works without its MP3 files: Hören is then
   shown as pending.

   The exams follow the format of the Goethe-Zertifikat B1, but every text
   and question was written for this app.
   ===================================================================== */
window.MOCK_DB = {
  "mocks": [
    {
      "id": "mk1",
      "title": { "en": "Mock exam 1", "es": "Simulacro 1", "it": "Simulazione 1", "fr": "Examen blanc 1", "pt": "Simulação 1" },
      "lesen": {
        "teile": [
          {
            "teil": 1,
            "minutes": 10,
            "task": "Lesen Sie den Blog und entscheiden Sie bei jeder Aussage: richtig oder falsch?",
            "example": { "type": "tf", "statement": "Jule hatte für den Abend schon einen Plan.", "correct": true },
            "items": [
              {
                "id": "mk1-l1",
                "title": {
                  "en": "Blog: an evening without electricity",
                  "es": "Blog: una noche sin luz",
                  "it": "Blog: una sera senza corrente",
                  "fr": "Blog : une soirée sans électricité",
                  "pt": "Blog: uma noite sem luz"
                },
                "topic": "neighbours",
                "difficulty": "medium",
                "textType": "blog",
                "texts": [
                  {
                    "heading": "Jules Stadtleben: Geschichten aus dem dritten Stock",
                    "body": "Mittwoch, 14. Februar\n\nEigentlich wollte ich gestern Abend nur schnell etwas kochen und dann endlich die letzte Folge meiner Lieblingsserie sehen. Das Wasser für die Nudeln war gerade heiß, da ging plötzlich das Licht aus. Zuerst dachte ich, dass nur bei mir etwas kaputt ist. Also nahm ich mein Handy als Taschenlampe und ging in den Keller. Dort traf ich Herrn Wagner aus dem Erdgeschoss, der auch gerade die Sicherungen kontrollierte. „Da können wir lange suchen“, sagte er. „Die ganze Straße ist dunkel.“\n\nZurück im Treppenhaus standen schon mehrere Nachbarn vor ihren Türen. Ich wohne jetzt seit zwei Jahren hier, aber zu den meisten hatte ich bisher höchstens „Guten Morgen“ gesagt. Frau Özdemir aus dem zweiten Stock hatte eine gute Idee: Sie hat nämlich als Einzige im Haus noch einen Gasherd. Sie lud uns alle ein, unser Essen bei ihr fertig zu kochen. So stand ich zehn Minuten später mit meinem Topf Nudeln in einer fremden Küche.\n\nAm Ende waren wir neun Personen an einem Tisch, der eigentlich nur für vier gedacht ist. Jeder brachte etwas mit: Kerzen, Brot, Käse, eine halbe Geburtstagstorte. Das Eis aus meinem Gefrierfach mussten wir natürlich auch essen, sonst wäre es geschmolzen. Der Student von ganz oben holte seine Gitarre, und Herr Wagner erzählte, wie das Haus vor fünfzig Jahren ausgesehen hat. Er ist nämlich hier geboren! Ich habe so viel gelacht wie schon lange nicht mehr.\n\nUm kurz nach elf war der Strom wieder da. Komisch: Niemand hat sich richtig gefreut. Frau Özdemir hat das Licht sogar wieder ausgemacht, und wir sind noch bis Mitternacht sitzen geblieben. Heute Morgen war ich bei der Arbeit natürlich müde, aber das war es wert.\n\nDie Serie habe ich übrigens immer noch nicht gesehen. Dafür haben wir beschlossen, dass wir uns ab jetzt einmal im Monat zum Essen treffen, immer in einer anderen Wohnung. Nächstes Mal bin ich an der Reihe. Und dann hoffentlich mit Strom, denn ich habe keinen Gasherd! Habt ihr auch so nette Nachbarn? Schreibt mir, wie ihr sie kennengelernt habt.\n\nEure Jule"
                  }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Jule wusste sofort, dass es in der ganzen Straße keinen Strom gab.",
                    "correct": false,
                    "explanation": {
                      "en": "*Zuerst dachte ich, dass nur bei mir etwas kaputt ist* – she only learned the truth from Herr Wagner in the cellar.",
                      "es": "*Zuerst dachte ich, dass nur bei mir etwas kaputt ist*: se enteró de la verdad después, por el señor Wagner, en el sótano.",
                      "it": "*Zuerst dachte ich, dass nur bei mir etwas kaputt ist*: ha scoperto la verità solo dopo, dal signor Wagner, in cantina.",
                      "fr": "*Zuerst dachte ich, dass nur bei mir etwas kaputt ist* : elle n'a appris la vérité qu'ensuite, à la cave, par M. Wagner.",
                      "pt": "*Zuerst dachte ich, dass nur bei mir etwas kaputt ist*: só soube a verdade depois, pelo senhor Wagner, na cave."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Vor diesem Abend kannte Jule die meisten Nachbarn kaum.",
                    "correct": true,
                    "explanation": {
                      "en": "*zu den meisten hatte ich bisher höchstens „Guten Morgen“ gesagt* – *höchstens* = at most: they had only ever greeted each other.",
                      "es": "*zu den meisten hatte ich bisher höchstens „Guten Morgen“ gesagt*: *höchstens* = como mucho: solo se habían saludado.",
                      "it": "*zu den meisten hatte ich bisher höchstens „Guten Morgen“ gesagt*: *höchstens* = al massimo: si erano soltanto salutati.",
                      "fr": "*zu den meisten hatte ich bisher höchstens „Guten Morgen“ gesagt* : *höchstens* = tout au plus : ils s'étaient seulement salués.",
                      "pt": "*zu den meisten hatte ich bisher höchstens „Guten Morgen“ gesagt*: *höchstens* = no máximo: só se tinham cumprimentado."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Alle Nachbarn konnten in ihrer eigenen Küche weiterkochen.",
                    "correct": false,
                    "explanation": {
                      "en": "*Sie hat nämlich als Einzige im Haus noch einen Gasherd* – only Frau Özdemir could still cook, so everyone went to her flat.",
                      "es": "*Sie hat nämlich als Einzige im Haus noch einen Gasherd*: solo la señora Özdemir podía seguir cocinando, así que todos fueron a su casa.",
                      "it": "*Sie hat nämlich als Einzige im Haus noch einen Gasherd*: solo la signora Özdemir poteva ancora cucinare, quindi tutti sono andati da lei.",
                      "fr": "*Sie hat nämlich als Einzige im Haus noch einen Gasherd* : seule Mme Özdemir pouvait encore cuisiner, tout le monde est donc allé chez elle.",
                      "pt": "*Sie hat nämlich als Einzige im Haus noch einen Gasherd*: só a senhora Özdemir podia continuar a cozinhar, por isso foram todos a casa dela."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Herr Wagner kennt das Haus schon seit seiner Kindheit.",
                    "correct": true,
                    "explanation": {
                      "en": "*Er ist nämlich hier geboren!* – that is why he can tell them what the house looked like fifty years ago.",
                      "es": "*Er ist nämlich hier geboren!*: por eso puede contar cómo era la casa hace cincuenta años.",
                      "it": "*Er ist nämlich hier geboren!*: per questo può raccontare com'era la casa cinquant'anni fa.",
                      "fr": "*Er ist nämlich hier geboren!* : c'est pourquoi il peut raconter comment était la maison il y a cinquante ans.",
                      "pt": "*Er ist nämlich hier geboren!*: por isso pode contar como era a casa há cinquenta anos."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Als der Strom wieder da war, gingen alle gleich nach Hause.",
                    "correct": false,
                    "explanation": {
                      "en": "*wir sind noch bis Mitternacht sitzen geblieben* – the power came back shortly after eleven, but they stayed almost another hour.",
                      "es": "*wir sind noch bis Mitternacht sitzen geblieben*: la luz volvió poco después de las once, pero se quedaron casi una hora más.",
                      "it": "*wir sind noch bis Mitternacht sitzen geblieben*: la corrente è tornata poco dopo le undici, ma sono rimasti quasi un'altra ora.",
                      "fr": "*wir sind noch bis Mitternacht sitzen geblieben* : le courant est revenu peu après onze heures, mais ils sont restés presque une heure de plus.",
                      "pt": "*wir sind noch bis Mitternacht sitzen geblieben*: a luz voltou pouco depois das onze, mas ficaram quase mais uma hora."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Das nächste gemeinsame Essen findet bei Jule statt.",
                    "correct": true,
                    "explanation": {
                      "en": "*Nächstes Mal bin ich an der Reihe* – *an der Reihe sein* = to be one's turn; they meet in a different flat each time.",
                      "es": "*Nächstes Mal bin ich an der Reihe*: *an der Reihe sein* = tocarle a uno; cada vez se reúnen en un piso distinto.",
                      "it": "*Nächstes Mal bin ich an der Reihe*: *an der Reihe sein* = essere il proprio turno; ogni volta si trovano in un appartamento diverso.",
                      "fr": "*Nächstes Mal bin ich an der Reihe* : *an der Reihe sein* = être son tour ; ils se retrouvent chaque fois dans un autre appartement.",
                      "pt": "*Nächstes Mal bin ich an der Reihe*: *an der Reihe sein* = ser a vez de alguém; encontram-se sempre numa casa diferente."
                    }
                  }
                ]
              }
            ]
          },
          {
            "teil": 2,
            "minutes": 20,
            "task": "Lesen Sie die beiden Texte aus der Presse. Welche Lösung passt: a, b oder c?",
            "example": {
              "type": "mc",
              "question": "Vor drei Jahren sollte das Kino in Altenbrück …",
              "options": ["neu gebaut werden.", "geschlossen werden.", "umziehen."],
              "correct": 1
            },
            "items": [
              {
                "id": "mk1-l2a",
                "title": {
                  "en": "Newspaper: the cinema stays in the village",
                  "es": "Prensa: el cine se queda en el pueblo",
                  "it": "Giornale: il cinema resta in paese",
                  "fr": "Presse : le cinéma reste au village",
                  "pt": "Imprensa: o cinema fica na aldeia"
                },
                "topic": "culture",
                "difficulty": "medium",
                "textType": "news",
                "texts": [
                  {
                    "heading": "Das Kino bleibt im Dorf",
                    "body": "Vor drei Jahren sollte das Kino in Altenbrück für immer schließen. Der Besitzer war 71 Jahre alt und fand niemanden, der seine Arbeit übernehmen wollte. Für viele der 2.400 Einwohner war das ein Schock, denn das nächste Kino ist 40 Kilometer entfernt. „Wir haben uns im Gasthaus getroffen und überlegt, was wir tun können“, erzählt die Lehrerin Maike Jansen. Die Lösung: Mehr als 300 Bürgerinnen und Bürger kauften das Kino gemeinsam. Jeder von ihnen zahlte mindestens 100 Euro.\n\nHeute arbeiten 45 Freiwillige abwechselnd an der Kasse, verkaufen Getränke oder wählen die Filme aus. Geld bekommen sie dafür nicht, aber sie dürfen jeden Film kostenlos sehen. Gespielt wird von Donnerstag bis Sonntag. Am Nachmittag treffen sich im Vorraum oft ältere Leute zum Kaffeetrinken, denn ein Café gibt es im Ort nicht mehr.\n\nReich wird mit dem Kino niemand. „Das war auch nie unser Ziel“, sagt Jansen. „Wir wollen, dass im Dorf etwas los ist.“ Inzwischen haben sich schon mehrere Gemeinden gemeldet, die es genauso machen möchten."
                  }
                ],
                "questions": [
                  {
                    "type": "mc",
                    "question": "Der Text berichtet, dass …",
                    "options": ["auf dem Land immer mehr Kinos schließen.", "die Einwohner selbst ein Kino führen.", "ein Dorf zum ersten Mal ein Kino bekommt."],
                    "correct": 1,
                    "explanation": {
                      "en": "*Mehr als 300 Bürgerinnen und Bürger kauften das Kino gemeinsam* – today volunteers from the village run it. The cinema already existed before.",
                      "es": "*Mehr als 300 Bürgerinnen und Bürger kauften das Kino gemeinsam*: hoy lo llevan voluntarios del pueblo. El cine ya existía antes.",
                      "it": "*Mehr als 300 Bürgerinnen und Bürger kauften das Kino gemeinsam*: oggi lo gestiscono volontari del paese. Il cinema esisteva già prima.",
                      "fr": "*Mehr als 300 Bürgerinnen und Bürger kauften das Kino gemeinsam* : aujourd'hui, des bénévoles du village le font fonctionner. Le cinéma existait déjà avant.",
                      "pt": "*Mehr als 300 Bürgerinnen und Bürger kauften das Kino gemeinsam*: hoje é gerido por voluntários da aldeia. O cinema já existia antes."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Die Freiwilligen …",
                    "options": ["können die Filme umsonst sehen.", "bekommen für ihre Arbeit etwas Geld.", "arbeiten alle an der Kasse."],
                    "correct": 0,
                    "explanation": {
                      "en": "*sie dürfen jeden Film kostenlos sehen* – *kostenlos* = *umsonst*. They get no money, and they do different jobs.",
                      "es": "*sie dürfen jeden Film kostenlos sehen*: *kostenlos* = *umsonst*. No reciben dinero y hacen tareas distintas.",
                      "it": "*sie dürfen jeden Film kostenlos sehen*: *kostenlos* = *umsonst*. Non ricevono soldi e svolgono compiti diversi.",
                      "fr": "*sie dürfen jeden Film kostenlos sehen* : *kostenlos* = *umsonst*. Ils ne sont pas payés et font des tâches différentes.",
                      "pt": "*sie dürfen jeden Film kostenlos sehen*: *kostenlos* = *umsonst*. Não recebem dinheiro e fazem tarefas diferentes."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Maike Jansen möchte, dass …",
                    "options": ["das Kino mehr Geld verdient.", "auch andere Gemeinden ein Kino kaufen.", "man im Dorf etwas unternehmen kann."],
                    "correct": 2,
                    "explanation": {
                      "en": "*Wir wollen, dass im Dorf etwas los ist* – *es ist etwas los* = there is something going on. Other villages are interested, but that is not her goal.",
                      "es": "*Wir wollen, dass im Dorf etwas los ist*: *es ist etwas los* = hay ambiente, pasan cosas. Otros municipios se interesan, pero ese no es su objetivo.",
                      "it": "*Wir wollen, dass im Dorf etwas los ist*: *es ist etwas los* = c'è vita, succede qualcosa. Altri comuni sono interessati, ma non è il suo obiettivo.",
                      "fr": "*Wir wollen, dass im Dorf etwas los ist* : *es ist etwas los* = il se passe quelque chose. D'autres communes sont intéressées, mais ce n'est pas son but.",
                      "pt": "*Wir wollen, dass im Dorf etwas los ist*: *es ist etwas los* = há movimento, acontece algo. Outros municípios estão interessados, mas esse não é o objetivo dela."
                    }
                  }
                ]
              },
              {
                "id": "mk1-l2b",
                "title": {
                  "en": "Brochure: walking with llamas",
                  "es": "Folleto: paseos con llamas",
                  "it": "Opuscolo: passeggiate con i lama",
                  "fr": "Brochure : randonnée avec des lamas",
                  "pt": "Folheto: passeios com lamas"
                },
                "topic": "free-time",
                "difficulty": "medium",
                "textType": "brochure",
                "texts": [
                  {
                    "heading": "Langsam unterwegs",
                    "body": "Wer mit Familie Hofer wandern geht, braucht vor allem eines: Zeit. Denn das Tempo bestimmen hier die Lamas. Zwölf Tiere leben auf dem Bauernhof in den österreichischen Bergen, und seit fünf Jahren können Gäste mit ihnen durch den Wald spazieren. „Lamas sind ruhig und neugierig“, sagt Theresa Hofer. „Wenn man hektisch ist, bleiben sie einfach stehen.“\n\nDie Tour dauert etwa drei Stunden und führt zu einem kleinen See, an dem alle eine Pause machen. Jeder Erwachsene führt ein eigenes Tier, Kinder unter zehn Jahren teilen sich ein Lama mit den Eltern. Reiten darf man die Tiere nicht, aber sie tragen gern die Rucksäcke. Essen für die Pause bringt jeder selbst mit, Getränke gibt es auf dem Hof.\n\nDie Idee entstand zufällig: Eigentlich hielt die Familie die Lamas nur wegen der Wolle. Dann fragten immer mehr Urlauber, ob sie die Tiere streicheln dürfen. Heute kommen auch Schulklassen und Firmen.\n\nDie Wanderungen finden von April bis Oktober bei jedem Wetter statt, nur bei Gewitter werden sie verschoben. Eine Anmeldung ist unbedingt nötig, weil höchstens zehn Personen mitgehen können."
                  }
                ],
                "questions": [
                  {
                    "type": "mc",
                    "question": "Hauptthema des Textes ist …",
                    "options": ["ein Ausflug mit Tieren.", "ein Urlaub auf dem Bauernhof.", "der Verkauf von Wolle."],
                    "correct": 0,
                    "explanation": {
                      "en": "*seit fünf Jahren können Gäste mit ihnen durch den Wald spazieren* – it is a three-hour tour; nobody stays on the farm, and the wool is only mentioned in passing.",
                      "es": "*seit fünf Jahren können Gäste mit ihnen durch den Wald spazieren*: es una excursión de tres horas; nadie se aloja en la granja y la lana solo se menciona de paso.",
                      "it": "*seit fünf Jahren können Gäste mit ihnen durch den Wald spazieren*: è una gita di tre ore; nessuno alloggia nella fattoria e la lana è citata solo di sfuggita.",
                      "fr": "*seit fünf Jahren können Gäste mit ihnen durch den Wald spazieren* : c'est une sortie de trois heures ; personne ne loge à la ferme et la laine n'est mentionnée qu'en passant.",
                      "pt": "*seit fünf Jahren können Gäste mit ihnen durch den Wald spazieren*: é um passeio de três horas; ninguém fica alojado na quinta e a lã só é referida de passagem."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Auf der Tour …",
                    "options": ["dürfen Kinder auf den Lamas reiten.", "bekommen die Gäste ein Picknick.", "transportieren die Lamas das Gepäck."],
                    "correct": 2,
                    "explanation": {
                      "en": "*sie tragen gern die Rucksäcke* – riding is forbidden, and everyone brings their own food.",
                      "es": "*sie tragen gern die Rucksäcke*: montar está prohibido y cada uno lleva su comida.",
                      "it": "*sie tragen gern die Rucksäcke*: cavalcarli è vietato e ognuno porta il proprio cibo.",
                      "fr": "*sie tragen gern die Rucksäcke* : il est interdit de les monter, et chacun apporte son repas.",
                      "pt": "*sie tragen gern die Rucksäcke*: é proibido montá-los e cada um leva a sua comida."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Wer mitwandern möchte, …",
                    "options": ["sollte bei Regen zu Hause bleiben.", "muss sich vorher anmelden.", "muss mindestens zehn Jahre alt sein."],
                    "correct": 1,
                    "explanation": {
                      "en": "*Eine Anmeldung ist unbedingt nötig* – the tours also take place in the rain (only thunderstorms stop them), and younger children may come with their parents.",
                      "es": "*Eine Anmeldung ist unbedingt nötig*: también se hace con lluvia (solo se aplaza si hay tormenta) y los niños pequeños pueden ir con sus padres.",
                      "it": "*Eine Anmeldung ist unbedingt nötig*: si fa anche con la pioggia (si rimanda solo in caso di temporale) e i bambini piccoli possono venire con i genitori.",
                      "fr": "*Eine Anmeldung ist unbedingt nötig* : elle a lieu même sous la pluie (sauf en cas d'orage), et les jeunes enfants peuvent venir avec leurs parents.",
                      "pt": "*Eine Anmeldung ist unbedingt nötig*: também se faz com chuva (só é adiado se houver trovoada) e as crianças pequenas podem ir com os pais."
                    }
                  }
                ]
              }
            ]
          },
          {
            "teil": 3,
            "minutes": 10,
            "task": "Suchen Sie zu jeder Situation die passende Anzeige (A–J). Jede Anzeige passt nur zu einer Situation, und F ist durch das Beispiel schon vergeben. Zu einer Situation passt keine Anzeige: Wählen Sie dort 0.",
            "intro": "Einige Ihrer Bekannten interessieren sich für Musik und suchen ein passendes Angebot.",
            "example": { "type": "match", "statement": "Tobias zieht um und möchte sein Klavier verkaufen.", "correct": "F" },
            "items": [
              {
                "id": "mk1-l3",
                "title": {
                  "en": "Ads: everything about music",
                  "es": "Anuncios: todo sobre música",
                  "it": "Annunci: tutto sulla musica",
                  "fr": "Annonces : tout sur la musique",
                  "pt": "Anúncios: tudo sobre música"
                },
                "topic": "culture",
                "difficulty": "medium",
                "textType": "ads",
                "texts": [
                  {
                    "label": "A",
                    "heading": "Gitarre lernen? Nie zu spät!",
                    "body": "Kurs für Erwachsene ohne Vorkenntnisse. Kleine Gruppen, dienstags und donnerstags ab 19 Uhr. Eine Gitarre können Sie in den ersten Wochen bei uns leihen. Anmeldung im Kulturhaus Nord."
                  },
                  {
                    "label": "B",
                    "heading": "Der Mond kann nicht schlafen",
                    "body": "Ein Märchen mit Musik: Das Stadtorchester spielt und erzählt für Kinder ab 4 Jahren. Sonntag, 11 Uhr, Stadthalle. Erwachsene 9 Euro, Kinder 4 Euro. Dauer: 50 Minuten ohne Pause."
                  },
                  {
                    "label": "C",
                    "heading": "Kammerchor sucht Stimmen",
                    "body": "Für unser Programm im Herbst suchen wir noch Sängerinnen und Sänger mit Chorerfahrung. Sie können gut Noten lesen? Dann kommen Sie zum Vorsingen! Proben: mittwochs, 20 Uhr."
                  },
                  {
                    "label": "D",
                    "heading": "Werkstatt für Geige und Cello",
                    "body": "Seit 1987 bauen und reparieren wir Instrumente. Kleine Schäden beheben wir in zwei bis drei Tagen. Bei größeren Arbeiten bekommen Sie von uns ein Ersatzinstrument. Montag bis Freitag, 9 bis 17 Uhr."
                  },
                  {
                    "label": "E",
                    "heading": "Klavier spielen, wann Sie wollen",
                    "body": "90 kurze Videos, vom ersten Ton bis zum ersten Lied. Üben Sie zu Hause, früh am Morgen oder mitten in der Nacht. Fragen beantwortet unsere Lehrerin per E-Mail. Der erste Monat ist gratis."
                  },
                  {
                    "label": "F",
                    "heading": "Altes Klavier im Keller?",
                    "body": "Wir kaufen gebrauchte Klaviere, auch in schlechtem Zustand, und holen sie kostenlos ab. Schicken Sie uns einfach ein Foto. Sie bekommen noch am selben Tag ein Angebot."
                  },
                  {
                    "label": "G",
                    "heading": "Die Goldenen Acht: Tanzmusik live",
                    "body": "Ob Hochzeit oder Firmenfest: Mit uns bleibt niemand sitzen! Von Juni bis September sind wir leider schon ausgebucht. Ab Oktober haben wir wieder freie Termine."
                  },
                  {
                    "label": "H",
                    "heading": "Montags wird gesungen!",
                    "body": "Sie singen gern unter der Dusche? Dann singen Sie doch mit uns! Kein Vorsingen, keine Noten, nur Spaß. Jeden Montag um 18 Uhr im Gemeindehaus. Kommen Sie einfach vorbei und probieren Sie es aus."
                  },
                  {
                    "label": "I",
                    "heading": "Musikschule Tonleiter",
                    "body": "Unterricht für Kinder und Jugendliche von 6 bis 16 Jahren: Gitarre, Flöte und Schlagzeug. Allein oder zu zweit, montags bis freitags zwischen 14 und 18 Uhr. Die Probestunde kostet nichts."
                  },
                  {
                    "label": "J",
                    "heading": "Platz für Ihre Musik",
                    "body": "Wir vermieten einen trockenen, warmen Raum im alten Güterbahnhof, 35 Quadratmeter. Es gibt keine Nachbarn, also stört die Lautstärke niemanden. Zugang rund um die Uhr, 180 Euro im Monat."
                  }
                ],
                "matchNone": true,
                "questions": [
                  {
                    "type": "match",
                    "statement": "Frau Sommer sucht für die Hochzeit ihrer Tochter im August eine Band.",
                    "correct": "0",
                    "explanation": {
                      "en": "*Von Juni bis September sind wir leider schon ausgebucht* – band G plays at weddings, but not in August. No other ad offers live music for a party.",
                      "es": "*Von Juni bis September sind wir leider schon ausgebucht*: la banda G toca en bodas, pero no en agosto. Ningún otro anuncio ofrece música en directo para una fiesta.",
                      "it": "*Von Juni bis September sind wir leider schon ausgebucht*: la band G suona ai matrimoni, ma non ad agosto. Nessun altro annuncio offre musica dal vivo per una festa.",
                      "fr": "*Von Juni bis September sind wir leider schon ausgebucht* : le groupe G joue aux mariages, mais pas en août. Aucune autre annonce ne propose de musique live pour une fête.",
                      "pt": "*Von Juni bis September sind wir leider schon ausgebucht*: a banda G toca em casamentos, mas não em agosto. Nenhum outro anúncio oferece música ao vivo para uma festa."
                    }
                  },
                  {
                    "type": "match",
                    "statement": "Nina möchte Klavier lernen, arbeitet aber jede Woche zu anderen Zeiten.",
                    "correct": "E",
                    "explanation": {
                      "en": "*Üben Sie zu Hause, früh am Morgen oder mitten in der Nacht* – with videos she does not need fixed times. Ad F is about selling a piano.",
                      "es": "*Üben Sie zu Hause, früh am Morgen oder mitten in der Nacht*: con vídeos no necesita un horario fijo. El anuncio F es para vender un piano.",
                      "it": "*Üben Sie zu Hause, früh am Morgen oder mitten in der Nacht*: con i video non ha bisogno di orari fissi. L'annuncio F riguarda la vendita di un pianoforte.",
                      "fr": "*Üben Sie zu Hause, früh am Morgen oder mitten in der Nacht* : avec des vidéos, elle n'a pas besoin d'horaires fixes. L'annonce F concerne la vente d'un piano.",
                      "pt": "*Üben Sie zu Hause, früh am Morgen oder mitten in der Nacht*: com vídeos não precisa de um horário fixo. O anúncio F é para vender um piano."
                    }
                  },
                  {
                    "type": "match",
                    "statement": "Herr Adler möchte mit seinen Enkeln (4 und 6 Jahre alt) in ein Konzert gehen.",
                    "correct": "B",
                    "explanation": {
                      "en": "*Das Stadtorchester spielt und erzählt für Kinder ab 4 Jahren* – *ab 4 Jahren* includes the four-year-old.",
                      "es": "*Das Stadtorchester spielt und erzählt für Kinder ab 4 Jahren*: *ab 4 Jahren* incluye al niño de cuatro años.",
                      "it": "*Das Stadtorchester spielt und erzählt für Kinder ab 4 Jahren*: *ab 4 Jahren* comprende anche il bambino di quattro anni.",
                      "fr": "*Das Stadtorchester spielt und erzählt für Kinder ab 4 Jahren* : *ab 4 Jahren* inclut l'enfant de quatre ans.",
                      "pt": "*Das Stadtorchester spielt und erzählt für Kinder ab 4 Jahren*: *ab 4 Jahren* inclui a criança de quatro anos."
                    }
                  },
                  {
                    "type": "match",
                    "statement": "Frau Keller möchte gern in einer Gruppe singen, hat das aber noch nie gemacht.",
                    "correct": "H",
                    "explanation": {
                      "en": "*Kein Vorsingen, keine Noten, nur Spaß* – choir C only takes singers with experience (*mit Chorerfahrung*).",
                      "es": "*Kein Vorsingen, keine Noten, nur Spaß*: el coro C solo admite a personas con experiencia (*mit Chorerfahrung*).",
                      "it": "*Kein Vorsingen, keine Noten, nur Spaß*: il coro C accetta solo persone con esperienza (*mit Chorerfahrung*).",
                      "fr": "*Kein Vorsingen, keine Noten, nur Spaß* : le chœur C n'accepte que des personnes expérimentées (*mit Chorerfahrung*).",
                      "pt": "*Kein Vorsingen, keine Noten, nur Spaß*: o coro C só aceita pessoas com experiência (*mit Chorerfahrung*)."
                    }
                  },
                  {
                    "type": "match",
                    "statement": "Luca und seine Band brauchen einen Raum, in dem sie abends laut spielen können.",
                    "correct": "J",
                    "explanation": {
                      "en": "*Es gibt keine Nachbarn, also stört die Lautstärke niemanden* – and *Zugang rund um die Uhr* means they can also use it in the evening.",
                      "es": "*Es gibt keine Nachbarn, also stört die Lautstärke niemanden*: y *Zugang rund um die Uhr* significa que también pueden usarlo por la noche.",
                      "it": "*Es gibt keine Nachbarn, also stört die Lautstärke niemanden*: e *Zugang rund um die Uhr* significa che possono usarlo anche la sera.",
                      "fr": "*Es gibt keine Nachbarn, also stört die Lautstärke niemanden* : et *Zugang rund um die Uhr* signifie qu'ils peuvent aussi l'utiliser le soir.",
                      "pt": "*Es gibt keine Nachbarn, also stört die Lautstärke niemanden*: e *Zugang rund um die Uhr* significa que também o podem usar à noite."
                    }
                  },
                  {
                    "type": "match",
                    "statement": "Familie Arslan sucht Gitarrenunterricht für ihre neunjährige Tochter.",
                    "correct": "I",
                    "explanation": {
                      "en": "*Unterricht für Kinder und Jugendliche von 6 bis 16 Jahren* – course A also teaches guitar, but only to adults.",
                      "es": "*Unterricht für Kinder und Jugendliche von 6 bis 16 Jahren*: el curso A también es de guitarra, pero solo para adultos.",
                      "it": "*Unterricht für Kinder und Jugendliche von 6 bis 16 Jahren*: anche il corso A è di chitarra, ma solo per adulti.",
                      "fr": "*Unterricht für Kinder und Jugendliche von 6 bis 16 Jahren* : le cours A est aussi un cours de guitare, mais réservé aux adultes.",
                      "pt": "*Unterricht für Kinder und Jugendliche von 6 bis 16 Jahren*: o curso A também é de guitarra, mas só para adultos."
                    }
                  },
                  {
                    "type": "match",
                    "statement": "Herr Brandner hat nächste Woche einen Auftritt, aber seine Geige ist kaputt.",
                    "correct": "D",
                    "explanation": {
                      "en": "*Kleine Schäden beheben wir in zwei bis drei Tagen* – and if the repair takes longer, he gets a replacement violin.",
                      "es": "*Kleine Schäden beheben wir in zwei bis drei Tagen*: y, si la reparación tarda más, le dejan un violín de sustitución.",
                      "it": "*Kleine Schäden beheben wir in zwei bis drei Tagen*: e, se la riparazione richiede più tempo, riceve un violino sostitutivo.",
                      "fr": "*Kleine Schäden beheben wir in zwei bis drei Tagen* : et si la réparation est plus longue, on lui prête un violon de remplacement.",
                      "pt": "*Kleine Schäden beheben wir in zwei bis drei Tagen*: e, se a reparação demorar mais, recebe um violino de substituição."
                    }
                  }
                ]
              }
            ]
          },
          {
            "teil": 4,
            "minutes": 15,
            "task": "Lesen Sie die Kommentare. Möchte die Person das private Feuerwerk verbieten? Wählen Sie ja oder nein.",
            "intro": "Auf der Internetseite einer Zeitung diskutieren Leser über privates Feuerwerk an Silvester. Soll man es verbieten?",
            "example": {
              "type": "yn",
              "statement": "Rolf ist für ein Verbot.",
              "correct": true,
              "text": {
                "heading": "Rolf, 58, Kassel",
                "body": "Jedes Jahr das Gleiche: Am Neujahrsmorgen liegt der ganze Müll auf der Straße, und wir Anwohner dürfen ihn wegräumen. Von mir aus kann damit Schluss sein, und zwar sofort."
              }
            },
            "items": [
              {
                "id": "mk1-l4",
                "title": {
                  "en": "Readers' comments: private fireworks on New Year's Eve",
                  "es": "Comentarios: fuegos artificiales privados en Nochevieja",
                  "it": "Commenti: fuochi d'artificio privati a Capodanno",
                  "fr": "Commentaires : feux d'artifice privés au Nouvel An",
                  "pt": "Comentários: fogo de artifício privado na passagem de ano"
                },
                "topic": "environment",
                "difficulty": "hard",
                "textType": "forum",
                "texts": [
                  {
                    "heading": "Valentina, 29, Graz",
                    "body": "Ich arbeite als Krankenschwester in der Notaufnahme. Was wir in dieser einen Nacht an verletzten Händen und Augen sehen, kann sich niemand vorstellen. Man hat es jahrelang mit Informationen und Warnungen versucht, aber das hat nichts gebracht. Jetzt hilft nur noch ein klares Gesetz."
                  },
                  {
                    "heading": "Dennis, 22, Dortmund",
                    "body": "Einmal im Jahr mit Freunden draußen stehen und Raketen anzünden: Das gehört für mich einfach dazu. Natürlich passiert manchmal etwas, aber beim Skifahren auch, und niemand will das Skifahren abschaffen. Wer vorsichtig ist, hat kein Problem."
                  },
                  {
                    "heading": "Irmgard, 71, Bern",
                    "body": "Mein Hund versteckt sich schon Tage vorher unter dem Bett, und auch ich erschrecke jedes Mal. Trotzdem: Den jungen Leuten immer alles wegzunehmen, finde ich falsch. Ich fahre in dieser Zeit lieber ein paar Tage in die Berge, dort ist es ruhig."
                  },
                  {
                    "heading": "Cem, 35, Hamburg",
                    "body": "Als Kind habe ich Feuerwerk geliebt, und schön finde ich es noch immer. Aber die Luft ist danach so schlecht, dass meine Tochter mit ihrem Asthma nicht aus dem Haus kann. Eine große Show von der Stadt für alle würde völlig reichen. Raketen in privaten Händen braucht kein Mensch."
                  },
                  {
                    "heading": "Annika, 41, Rostock",
                    "body": "Dann kaufen die Leute ihre Raketen eben im Ausland, und die sind oft viel gefährlicher. Die Polizei hat in dieser Nacht schon genug zu tun und kann nicht auch noch jeden Garten kontrollieren. So eine Regel klingt gut, würde aber alles nur schlimmer machen."
                  },
                  {
                    "heading": "Matthias, 50, Innsbruck",
                    "body": "Immer höre ich, dass das eine alte Tradition ist. Na und? Früher hat man auch im Flugzeug geraucht. Wenn etwas anderen Menschen und Tieren schadet, muss man damit aufhören, auch wenn es Spaß macht. Freiwillig tun das leider die wenigsten."
                  },
                  {
                    "heading": "Lea, 19, Leipzig",
                    "body": "In meiner Straße haben letztes Jahr alle zusammen gefeiert, und um ein Uhr haben wir gemeinsam aufgeräumt. Das zeigt doch, dass es auch anders geht. Ich würde lieber feste Plätze und Zeiten bestimmen, dann können die einen feiern und die anderen schlafen."
                  }
                ],
                "questions": [
                  {
                    "type": "yn",
                    "statement": "Valentina ist für ein Verbot.",
                    "correct": true,
                    "explanation": {
                      "en": "*Jetzt hilft nur noch ein klares Gesetz* – information and warnings have not worked, so she wants a law.",
                      "es": "*Jetzt hilft nur noch ein klares Gesetz*: la información y los avisos no han servido, así que quiere una ley.",
                      "it": "*Jetzt hilft nur noch ein klares Gesetz*: informazioni e avvertimenti non sono serviti, quindi vuole una legge.",
                      "fr": "*Jetzt hilft nur noch ein klares Gesetz* : l'information et les mises en garde n'ont rien donné, elle veut donc une loi.",
                      "pt": "*Jetzt hilft nur noch ein klares Gesetz*: a informação e os avisos não resultaram, por isso quer uma lei."
                    }
                  },
                  {
                    "type": "yn",
                    "statement": "Dennis ist für ein Verbot.",
                    "correct": false,
                    "explanation": {
                      "en": "*Das gehört für mich einfach dazu* – for him it is part of New Year's Eve; you just have to be careful.",
                      "es": "*Das gehört für mich einfach dazu*: para él forma parte de la Nochevieja; basta con tener cuidado.",
                      "it": "*Das gehört für mich einfach dazu*: per lui fa parte del Capodanno; basta fare attenzione.",
                      "fr": "*Das gehört für mich einfach dazu* : pour lui, cela fait partie du réveillon ; il suffit d'être prudent.",
                      "pt": "*Das gehört für mich einfach dazu*: para ele faz parte da passagem de ano; basta ter cuidado."
                    }
                  },
                  {
                    "type": "yn",
                    "statement": "Irmgard ist für ein Verbot.",
                    "correct": false,
                    "explanation": {
                      "en": "*Den jungen Leuten immer alles wegzunehmen, finde ich falsch* – the fireworks bother her, but after *Trotzdem* comes her real opinion.",
                      "es": "*Den jungen Leuten immer alles wegzunehmen, finde ich falsch*: los fuegos le molestan, pero después de *Trotzdem* viene su verdadera opinión.",
                      "it": "*Den jungen Leuten immer alles wegzunehmen, finde ich falsch*: i fuochi la disturbano, ma dopo *Trotzdem* arriva la sua vera opinione.",
                      "fr": "*Den jungen Leuten immer alles wegzunehmen, finde ich falsch* : les feux d'artifice la dérangent, mais son véritable avis vient après *Trotzdem*.",
                      "pt": "*Den jungen Leuten immer alles wegzunehmen, finde ich falsch*: o fogo incomoda-a, mas depois de *Trotzdem* vem a sua verdadeira opinião."
                    }
                  },
                  {
                    "type": "yn",
                    "statement": "Cem ist für ein Verbot.",
                    "correct": true,
                    "explanation": {
                      "en": "*Raketen in privaten Händen braucht kein Mensch* – he likes fireworks, but only as one public show by the city.",
                      "es": "*Raketen in privaten Händen braucht kein Mensch*: le gustan los fuegos, pero solo como un espectáculo público del ayuntamiento.",
                      "it": "*Raketen in privaten Händen braucht kein Mensch*: i fuochi gli piacciono, ma solo come spettacolo pubblico organizzato dalla città.",
                      "fr": "*Raketen in privaten Händen braucht kein Mensch* : il aime les feux d'artifice, mais seulement sous forme de spectacle public organisé par la ville.",
                      "pt": "*Raketen in privaten Händen braucht kein Mensch*: gosta de fogo de artifício, mas só como espetáculo público organizado pela cidade."
                    }
                  },
                  {
                    "type": "yn",
                    "statement": "Annika ist für ein Verbot.",
                    "correct": false,
                    "explanation": {
                      "en": "*So eine Regel klingt gut, würde aber alles nur schlimmer machen* – people would buy more dangerous rockets abroad, and the police could not check it.",
                      "es": "*So eine Regel klingt gut, würde aber alles nur schlimmer machen*: la gente compraría en el extranjero cohetes más peligrosos y la policía no podría controlarlo.",
                      "it": "*So eine Regel klingt gut, würde aber alles nur schlimmer machen*: la gente comprerebbe all'estero razzi più pericolosi e la polizia non potrebbe controllare.",
                      "fr": "*So eine Regel klingt gut, würde aber alles nur schlimmer machen* : les gens achèteraient à l'étranger des fusées plus dangereuses et la police ne pourrait pas tout contrôler.",
                      "pt": "*So eine Regel klingt gut, würde aber alles nur schlimmer machen*: as pessoas comprariam no estrangeiro foguetes mais perigosos e a polícia não conseguiria controlar."
                    }
                  },
                  {
                    "type": "yn",
                    "statement": "Matthias ist für ein Verbot.",
                    "correct": true,
                    "explanation": {
                      "en": "*Freiwillig tun das leider die wenigsten* – people should stop, but hardly anyone does so voluntarily, so tradition is no argument for him.",
                      "es": "*Freiwillig tun das leider die wenigsten*: habría que dejarlo, pero casi nadie lo hace por voluntad propia; la tradición no le parece un argumento.",
                      "it": "*Freiwillig tun das leider die wenigsten*: bisognerebbe smettere, ma quasi nessuno lo fa spontaneamente; la tradizione per lui non è un argomento.",
                      "fr": "*Freiwillig tun das leider die wenigsten* : il faudrait arrêter, mais presque personne ne le fait de son plein gré ; la tradition n'est pas un argument pour lui.",
                      "pt": "*Freiwillig tun das leider die wenigsten*: devia-se parar, mas quase ninguém o faz por vontade própria; para ele a tradição não é argumento."
                    }
                  },
                  {
                    "type": "yn",
                    "statement": "Lea ist für ein Verbot.",
                    "correct": false,
                    "explanation": {
                      "en": "*Ich würde lieber feste Plätze und Zeiten bestimmen* – she wants rules, not a ban.",
                      "es": "*Ich würde lieber feste Plätze und Zeiten bestimmen*: quiere normas, no una prohibición.",
                      "it": "*Ich würde lieber feste Plätze und Zeiten bestimmen*: vuole delle regole, non un divieto.",
                      "fr": "*Ich würde lieber feste Plätze und Zeiten bestimmen* : elle veut des règles, pas une interdiction.",
                      "pt": "*Ich würde lieber feste Plätze und Zeiten bestimmen*: quer regras, não uma proibição."
                    }
                  }
                ]
              }
            ]
          },
          {
            "teil": 5,
            "minutes": 10,
            "task": "Lesen Sie die Aufgaben und die Badeordnung. Welche Lösung passt: a, b oder c?",
            "intro": "Sie möchten im Sommer das Freibad „Seewiese“ besuchen und informieren sich vorher über die Regeln.",
            "items": [
              {
                "id": "mk1-l5",
                "title": {
                  "en": "Rules: the open-air swimming pool",
                  "es": "Normas: la piscina al aire libre",
                  "it": "Regolamento: la piscina all'aperto",
                  "fr": "Règlement : la piscine en plein air",
                  "pt": "Regulamento: a piscina ao ar livre"
                },
                "topic": "free-time",
                "difficulty": "medium",
                "textType": "rules",
                "texts": [
                  {
                    "heading": "Badeordnung Freibad Seewiese",
                    "body": "**Öffnungszeiten:** Das Freibad ist von Mai bis September täglich von 9 bis 20 Uhr geöffnet. Die letzten Eintrittskarten werden um 19 Uhr verkauft. Bei Gewitter müssen alle Gäste sofort aus dem Wasser. Bei sehr schlechtem Wetter kann das Bad früher schließen; der Eintritt wird dann nicht erstattet.\n\n**Eintritt:** Einzelkarten gelten nur am Tag des Kaufs und nur für einen Besuch. Wer das Bad verlässt und später wiederkommt, braucht eine neue Karte. Haben Sie Ihre Saisonkarte verloren? Eine neue kostet 5 Euro.\n\n**Kinder:** Kinder unter acht Jahren dürfen das Bad nur zusammen mit einer erwachsenen Person besuchen. Ältere Kinder dürfen allein kommen, müssen aber sicher schwimmen können.\n\n**Sauberkeit:** Duschen Sie bitte, bevor Sie ins Wasser gehen. Auf der Wiese darf man essen und trinken, direkt am Becken nicht. Flaschen und Gläser aus Glas sind auf dem ganzen Gelände verboten. Grillen ist nur auf dem Platz neben dem Kiosk erlaubt, wenn Sie sich vorher an der Kasse angemeldet haben.\n\n**Sport und Spiel:** Ball spielen kann man nur auf dem Sportplatz hinter den Umkleidekabinen. Bälle leihen Sie kostenlos an der Kasse aus.\n\n**Wertsachen:** Für Geld, Handys und Schmuck gibt es Schließfächer. Sie brauchen dafür eine 2-Euro-Münze, die Sie am Ende zurückbekommen. Für gestohlene Gegenstände ist das Freibad nicht verantwortlich. Gefundene Sachen bleiben zwei Wochen an der Kasse."
                  }
                ],
                "questions": [
                  {
                    "type": "mc",
                    "question": "Schließt das Bad wegen schlechten Wetters früher, …",
                    "options": ["gilt die Karte noch am nächsten Tag.", "bekommt man sein Geld nicht zurück.", "darf man bis 19 Uhr bleiben."],
                    "correct": 1,
                    "explanation": {
                      "en": "*der Eintritt wird dann nicht erstattet* – *erstatten* = to refund. Single tickets are only valid on the day you buy them.",
                      "es": "*der Eintritt wird dann nicht erstattet*: *erstatten* = devolver el dinero. Las entradas sueltas solo valen el día de la compra.",
                      "it": "*der Eintritt wird dann nicht erstattet*: *erstatten* = rimborsare. I biglietti singoli valgono solo il giorno dell'acquisto.",
                      "fr": "*der Eintritt wird dann nicht erstattet* : *erstatten* = rembourser. Les billets simples ne sont valables que le jour de l'achat.",
                      "pt": "*der Eintritt wird dann nicht erstattet*: *erstatten* = reembolsar. Os bilhetes simples só valem no dia da compra."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Ein siebenjähriges Kind …",
                    "options": ["braucht im Bad einen erwachsenen Begleiter.", "darf allein kommen, wenn es gut schwimmt.", "muss keinen Eintritt bezahlen."],
                    "correct": 0,
                    "explanation": {
                      "en": "*Kinder unter acht Jahren dürfen das Bad nur zusammen mit einer erwachsenen Person besuchen* – coming alone is only allowed from the age of eight.",
                      "es": "*Kinder unter acht Jahren dürfen das Bad nur zusammen mit einer erwachsenen Person besuchen*: solo se puede ir sin acompañante a partir de los ocho años.",
                      "it": "*Kinder unter acht Jahren dürfen das Bad nur zusammen mit einer erwachsenen Person besuchen*: si può venire da soli solo a partire dagli otto anni.",
                      "fr": "*Kinder unter acht Jahren dürfen das Bad nur zusammen mit einer erwachsenen Person besuchen* : on ne peut venir seul qu'à partir de huit ans.",
                      "pt": "*Kinder unter acht Jahren dürfen das Bad nur zusammen mit einer erwachsenen Person besuchen*: só se pode ir sozinho a partir dos oito anos."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Essen und Trinken ist …",
                    "options": ["im ganzen Bad verboten.", "nur am Kiosk möglich.", "auf der Wiese erlaubt."],
                    "correct": 2,
                    "explanation": {
                      "en": "*Auf der Wiese darf man essen und trinken, direkt am Becken nicht* – at the kiosk there is a special place for barbecues only.",
                      "es": "*Auf der Wiese darf man essen und trinken, direkt am Becken nicht*: junto al quiosco solo está la zona de barbacoa.",
                      "it": "*Auf der Wiese darf man essen und trinken, direkt am Becken nicht*: accanto al chiosco c'è soltanto l'area per il barbecue.",
                      "fr": "*Auf der Wiese darf man essen und trinken, direkt am Becken nicht* : à côté du kiosque, il y a seulement l'espace barbecue.",
                      "pt": "*Auf der Wiese darf man essen und trinken, direkt am Becken nicht*: junto ao quiosque fica apenas a zona de churrasco."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Für ein Schließfach …",
                    "options": [
                      "braucht man eine Münze, die man zurückbekommt.",
                      "zahlt man für jeden Tag zwei Euro Gebühr.",
                      "holt man an der Kasse einen Schlüssel."
                    ],
                    "correct": 0,
                    "explanation": {
                      "en": "*Sie brauchen dafür eine 2-Euro-Münze, die Sie am Ende zurückbekommen* – it is a deposit, so using the locker is free.",
                      "es": "*Sie brauchen dafür eine 2-Euro-Münze, die Sie am Ende zurückbekommen*: es un depósito, así que usar la taquilla es gratis.",
                      "it": "*Sie brauchen dafür eine 2-Euro-Münze, die Sie am Ende zurückbekommen*: è una cauzione, quindi usare l'armadietto è gratis.",
                      "fr": "*Sie brauchen dafür eine 2-Euro-Münze, die Sie am Ende zurückbekommen* : c'est une caution, l'utilisation du casier est donc gratuite.",
                      "pt": "*Sie brauchen dafür eine 2-Euro-Münze, die Sie am Ende zurückbekommen*: é uma caução, por isso usar o cacifo é grátis."
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      "hoeren": {
        "teile": [
          {
            "teil": 1,
            "plays": 2,
            "readSeconds": 15,
            "task": "Sie hören fünf kurze Texte, jeden Text zweimal. Lösen Sie zu jedem Text zwei Aufgaben: zuerst richtig oder falsch, dann a, b oder c.",
            "items": [
              {
                "id": "mk1-h1-1",
                "audioSrc": "audio/mk1/h1-1.mp3",
                "title": {
                  "en": "Voicemail from the optician",
                  "es": "Mensaje de voz de la óptica",
                  "it": "Messaggio in segreteria dell'ottico",
                  "fr": "Message vocal de l'opticien",
                  "pt": "Mensagem de voz da ótica"
                },
                "topic": "shopping",
                "difficulty": "medium",
                "kind": "monologue",
                "situation": {
                  "en": "You hear a message on your voicemail.",
                  "es": "Escuchas un mensaje en el contestador.",
                  "it": "Ascolti un messaggio in segreteria.",
                  "fr": "Tu écoutes un message sur ton répondeur.",
                  "pt": "Ouves uma mensagem no atendedor de chamadas."
                },
                "speakers": [{ "name": "Frau Pohl", "gender": "female" }],
                "script": [
                  { "speaker": "Frau Pohl", "text": "Guten Tag, Frau Winter, hier ist Optik Sander, mein Name ist Pohl." },
                  {
                    "speaker": "Frau Pohl",
                    "text": "Ich rufe mit einer guten Nachricht an: Ihre neue Brille ist schon heute gekommen, also drei Tage früher als geplant. Sie können sie ab morgen bei uns abholen."
                  },
                  {
                    "speaker": "Frau Pohl",
                    "text": "Aber Achtung: Wegen Bauarbeiten erreichen Sie unser Geschäft im Moment nur über den Eingang in der Gartenstraße."
                  },
                  {
                    "speaker": "Frau Pohl",
                    "text": "Bitte bringen Sie auch Ihre alte Brille mit, dann können wir die beiden vergleichen. Bezahlt haben Sie ja schon."
                  },
                  { "speaker": "Frau Pohl", "text": "Wir haben bis 18 Uhr geöffnet, am Samstag nur bis 13 Uhr. Auf Wiederhören!" }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Die Brille ist später fertig als geplant.",
                    "correct": false,
                    "explanation": {
                      "en": "*drei Tage früher als geplant* – earlier, not later.",
                      "es": "*drei Tage früher als geplant*: antes, no después.",
                      "it": "*drei Tage früher als geplant*: prima, non dopo.",
                      "fr": "*drei Tage früher als geplant* : plus tôt, pas plus tard.",
                      "pt": "*drei Tage früher als geplant*: mais cedo, não mais tarde."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Frau Winter soll …",
                    "options": ["ihre alte Brille mitbringen.", "am Eingang warten.", "die neue Brille noch bezahlen."],
                    "correct": 0,
                    "explanation": {
                      "en": "*Bitte bringen Sie auch Ihre alte Brille mit* – the entrance is only a direction, and she has already paid (*Bezahlt haben Sie ja schon*).",
                      "es": "*Bitte bringen Sie auch Ihre alte Brille mit*: la entrada solo se menciona para indicar el camino, y ya ha pagado (*Bezahlt haben Sie ja schon*).",
                      "it": "*Bitte bringen Sie auch Ihre alte Brille mit*: l'ingresso serve solo a indicare la strada, e ha già pagato (*Bezahlt haben Sie ja schon*).",
                      "fr": "*Bitte bringen Sie auch Ihre alte Brille mit* : l'entrée n'est mentionnée que pour indiquer le chemin, et elle a déjà payé (*Bezahlt haben Sie ja schon*).",
                      "pt": "*Bitte bringen Sie auch Ihre alte Brille mit*: a entrada só é referida para indicar o caminho, e ela já pagou (*Bezahlt haben Sie ja schon*)."
                    }
                  }
                ]
              },
              {
                "id": "mk1-h1-2",
                "audioSrc": "audio/mk1/h1-2.mp3",
                "title": {
                  "en": "Airport announcement: flight to Vienna",
                  "es": "Aviso en el aeropuerto: vuelo a Viena",
                  "it": "Annuncio in aeroporto: volo per Vienna",
                  "fr": "Annonce à l'aéroport : vol pour Vienne",
                  "pt": "Aviso no aeroporto: voo para Viena"
                },
                "topic": "travel",
                "difficulty": "medium",
                "kind": "monologue",
                "situation": {
                  "en": "You hear an announcement at the airport.",
                  "es": "Escuchas un aviso en el aeropuerto.",
                  "it": "Ascolti un annuncio in aeroporto.",
                  "fr": "Tu écoutes une annonce à l'aéroport.",
                  "pt": "Ouves um aviso no aeroporto."
                },
                "speakers": [{ "name": "Durchsage", "gender": "male" }],
                "script": [
                  { "speaker": "Durchsage", "text": "Achtung, eine Information für alle Passagiere des Fluges 1482 nach Wien." },
                  {
                    "speaker": "Durchsage",
                    "text": "Weil es in Wien sehr neblig ist, kann Ihr Flugzeug leider nicht pünktlich starten. Der Abflug ist jetzt für 15 Uhr 40 geplant."
                  },
                  { "speaker": "Durchsage", "text": "Bitte beachten Sie auch, dass Sie nicht mehr an Gate B 12, sondern an Gate B 27 einsteigen." },
                  {
                    "speaker": "Durchsage",
                    "text": "An der Information neben dem Zeitungsladen bekommen Sie einen Gutschein für ein Getränk und einen kleinen Snack. Zeigen Sie dort bitte Ihre Bordkarte."
                  },
                  {
                    "speaker": "Durchsage",
                    "text": "Passagiere, die in Wien einen anderen Flug erreichen müssen, melden sich bitte direkt an Schalter 4. Vielen Dank für Ihr Verständnis."
                  }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Das Flugzeug fliegt heute mit Verspätung ab.",
                    "correct": true,
                    "explanation": {
                      "en": "*kann Ihr Flugzeug leider nicht pünktlich starten* – the new departure time is 15:40.",
                      "es": "*kann Ihr Flugzeug leider nicht pünktlich starten*: la nueva hora de salida es las 15:40.",
                      "it": "*kann Ihr Flugzeug leider nicht pünktlich starten*: il nuovo orario di partenza è alle 15:40.",
                      "fr": "*kann Ihr Flugzeug leider nicht pünktlich starten* : la nouvelle heure de départ est 15 h 40.",
                      "pt": "*kann Ihr Flugzeug leider nicht pünktlich starten*: a nova hora de partida é às 15h40."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "An der Information …",
                    "options": ["kann man den Flug ändern.", "bekommt man eine neue Bordkarte.", "gibt es einen Gutschein."],
                    "correct": 2,
                    "explanation": {
                      "en": "*bekommen Sie einen Gutschein für ein Getränk und einen kleinen Snack* – you only have to show your boarding pass there. Questions about other flights go to counter 4.",
                      "es": "*bekommen Sie einen Gutschein für ein Getränk und einen kleinen Snack*: allí solo hay que enseñar la tarjeta de embarque. Para otros vuelos hay que ir al mostrador 4.",
                      "it": "*bekommen Sie einen Gutschein für ein Getränk und einen kleinen Snack*: lì basta mostrare la carta d'imbarco. Per altri voli bisogna andare allo sportello 4.",
                      "fr": "*bekommen Sie einen Gutschein für ein Getränk und einen kleinen Snack* : il suffit d'y montrer sa carte d'embarquement. Pour les autres vols, il faut aller au guichet 4.",
                      "pt": "*bekommen Sie einen Gutschein für ein Getränk und einen kleinen Snack*: lá basta mostrar o cartão de embarque. Para outros voos é no balcão 4."
                    }
                  }
                ]
              },
              {
                "id": "mk1-h1-3",
                "audioSrc": "audio/mk1/h1-3.mp3",
                "title": {
                  "en": "Radio tip: book flea market",
                  "es": "Consejo en la radio: mercadillo de libros",
                  "it": "Consiglio alla radio: mercatino dei libri",
                  "fr": "Bon plan à la radio : brocante de livres",
                  "pt": "Sugestão na rádio: feira de livros usados"
                },
                "topic": "free-time",
                "difficulty": "medium",
                "kind": "monologue",
                "situation": {
                  "en": "You hear a tip on the radio.",
                  "es": "Escuchas una recomendación en la radio.",
                  "it": "Ascolti un consiglio alla radio.",
                  "fr": "Tu écoutes un bon plan à la radio.",
                  "pt": "Ouves uma sugestão na rádio."
                },
                "speakers": [{ "name": "Radiosprecherin", "gender": "female" }],
                "script": [
                  { "speaker": "Radiosprecherin", "text": "Und hier noch ein Tipp für alle, die am Samstag etwas unternehmen möchten:" },
                  {
                    "speaker": "Radiosprecherin",
                    "text": "Der große Bücherflohmarkt findet auch dieses Jahr wieder statt, allerdings nicht im Stadtpark. Weil es stark regnen soll, ziehen die Verkäufer in die Sporthalle der Schillerschule um."
                  },
                  {
                    "speaker": "Radiosprecherin",
                    "text": "Los geht es wie immer um 10 Uhr. Rund sechzig Händler bieten dort Romane, Comics und alte Kochbücher an, viele schon ab 50 Cent."
                  },
                  { "speaker": "Radiosprecherin", "text": "Und das Schöne ist: Das Geld aus dem Kuchenverkauf bekommt die Kinderbibliothek." },
                  {
                    "speaker": "Radiosprecherin",
                    "text": "Parkplätze gibt es an der Schule nur wenige, nehmen Sie also am besten die Straßenbahn. Viel Spaß wünscht Ihnen Radio Regional!"
                  }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Der Flohmarkt findet wegen des Wetters an einem anderen Tag statt.",
                    "correct": false,
                    "explanation": {
                      "en": "*ziehen die Verkäufer in die Sporthalle der Schillerschule um* – the place changes, not the day.",
                      "es": "*ziehen die Verkäufer in die Sporthalle der Schillerschule um*: cambia el lugar, no el día.",
                      "it": "*ziehen die Verkäufer in die Sporthalle der Schillerschule um*: cambia il luogo, non il giorno.",
                      "fr": "*ziehen die Verkäufer in die Sporthalle der Schillerschule um* : c'est le lieu qui change, pas le jour.",
                      "pt": "*ziehen die Verkäufer in die Sporthalle der Schillerschule um*: muda o local, não o dia."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Die Hörer sollen …",
                    "options": ["einen Kuchen mitbringen.", "mit der Straßenbahn kommen.", "alte Bücher spenden."],
                    "correct": 1,
                    "explanation": {
                      "en": "*nehmen Sie also am besten die Straßenbahn* – there are few parking spaces. Cake is sold there; nobody has to bring one.",
                      "es": "*nehmen Sie also am besten die Straßenbahn*: hay pocos aparcamientos. Allí se venden pasteles, nadie tiene que llevarlos.",
                      "it": "*nehmen Sie also am besten die Straßenbahn*: ci sono pochi parcheggi. Le torte si vendono lì, nessuno deve portarle.",
                      "fr": "*nehmen Sie also am besten die Straßenbahn* : il y a peu de places de parking. Les gâteaux sont vendus sur place, personne ne doit en apporter.",
                      "pt": "*nehmen Sie also am besten die Straßenbahn*: há poucos lugares de estacionamento. Os bolos são vendidos lá, ninguém tem de os levar."
                    }
                  }
                ]
              },
              {
                "id": "mk1-h1-4",
                "audioSrc": "audio/mk1/h1-4.mp3",
                "title": {
                  "en": "Voice message from a colleague",
                  "es": "Mensaje de voz de una compañera",
                  "it": "Messaggio vocale di una collega",
                  "fr": "Message vocal d'une collègue",
                  "pt": "Mensagem de voz de uma colega"
                },
                "topic": "work",
                "difficulty": "medium",
                "kind": "monologue",
                "situation": {
                  "en": "You hear a message on your voicemail.",
                  "es": "Escuchas un mensaje en el contestador.",
                  "it": "Ascolti un messaggio in segreteria.",
                  "fr": "Tu écoutes un message sur ton répondeur.",
                  "pt": "Ouves uma mensagem no atendedor de chamadas."
                },
                "speakers": [{ "name": "Britta", "gender": "female" }],
                "script": [
                  {
                    "speaker": "Britta",
                    "text": "Hallo Tarik, hier ist Britta aus dem Büro. Du, mein Zug steht seit einer halben Stunde kurz vor Hannover, und niemand weiß, wann es weitergeht."
                  },
                  {
                    "speaker": "Britta",
                    "text": "Das Gespräch mit der Firma Lenz um elf schaffe ich also auf keinen Fall. Ich habe schon mit Herrn Lenz telefoniert, er ist einverstanden, dass du das übernimmst."
                  },
                  {
                    "speaker": "Britta",
                    "text": "Die Unterlagen liegen auf meinem Schreibtisch, in der blauen Mappe. Mach bitte noch zwei Kopien von der Preisliste, die braucht er unbedingt."
                  },
                  {
                    "speaker": "Britta",
                    "text": "Den Raum habe ich schon reserviert. Ich melde mich, sobald ich da bin. Danke dir, du rettest mich!"
                  }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Britta kann um elf Uhr nicht im Büro sein.",
                    "correct": true,
                    "explanation": {
                      "en": "*Das Gespräch mit der Firma Lenz um elf schaffe ich also auf keinen Fall* – her train is stuck. *auf keinen Fall* = definitely not.",
                      "es": "*Das Gespräch mit der Firma Lenz um elf schaffe ich also auf keinen Fall*: su tren está parado. *auf keinen Fall* = de ninguna manera.",
                      "it": "*Das Gespräch mit der Firma Lenz um elf schaffe ich also auf keinen Fall*: il suo treno è fermo. *auf keinen Fall* = assolutamente no.",
                      "fr": "*Das Gespräch mit der Firma Lenz um elf schaffe ich also auf keinen Fall* : son train est bloqué. *auf keinen Fall* = en aucun cas.",
                      "pt": "*Das Gespräch mit der Firma Lenz um elf schaffe ich also auf keinen Fall*: o comboio dela está parado. *auf keinen Fall* = de maneira nenhuma."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Tarik soll …",
                    "options": ["Herrn Lenz anrufen.", "einen Raum reservieren.", "die Preisliste kopieren."],
                    "correct": 2,
                    "explanation": {
                      "en": "*Mach bitte noch zwei Kopien von der Preisliste* – Britta has already done the other two things.",
                      "es": "*Mach bitte noch zwei Kopien von der Preisliste*: las otras dos cosas ya las ha hecho Britta.",
                      "it": "*Mach bitte noch zwei Kopien von der Preisliste*: le altre due cose le ha già fatte Britta.",
                      "fr": "*Mach bitte noch zwei Kopien von der Preisliste* : Britta a déjà fait les deux autres choses.",
                      "pt": "*Mach bitte noch zwei Kopien von der Preisliste*: as outras duas coisas já a Britta fez."
                    }
                  }
                ]
              },
              {
                "id": "mk1-h1-5",
                "audioSrc": "audio/mk1/h1-5.mp3",
                "title": {
                  "en": "Recorded message: the citizens' office",
                  "es": "Mensaje grabado: la oficina municipal",
                  "it": "Messaggio registrato: l'ufficio comunale",
                  "fr": "Message enregistré : la mairie",
                  "pt": "Mensagem gravada: os serviços municipais"
                },
                "topic": "home",
                "difficulty": "medium",
                "kind": "monologue",
                "situation": {
                  "en": "You hear a recorded message on the telephone.",
                  "es": "Escuchas un mensaje grabado por teléfono.",
                  "it": "Ascolti un messaggio registrato al telefono.",
                  "fr": "Tu écoutes un message enregistré au téléphone.",
                  "pt": "Ouves uma mensagem gravada ao telefone."
                },
                "speakers": [{ "name": "Ansage", "gender": "male" }],
                "script": [
                  {
                    "speaker": "Ansage",
                    "text": "Guten Tag, Sie haben das Bürgeramt der Stadt Lindental angerufen. Leider ist unser Büro im Moment geschlossen."
                  },
                  { "speaker": "Ansage", "text": "Wir sind montags bis donnerstags von 8 bis 16 Uhr für Sie da, freitags nur bis 12 Uhr." },
                  {
                    "speaker": "Ansage",
                    "text": "Für einen neuen Pass oder Personalausweis brauchen Sie einen Termin. Diesen können Sie nur noch im Internet vereinbaren, nicht mehr am Telefon."
                  },
                  {
                    "speaker": "Ansage",
                    "text": "Wenn Ihr Ausweis schon fertig ist, kommen Sie einfach ohne Termin vorbei und ziehen Sie am Eingang eine Nummer. Bitte denken Sie daran, Ihren alten Ausweis mitzubringen."
                  },
                  { "speaker": "Ansage", "text": "Bei allen anderen Fragen schreiben Sie uns bitte eine E-Mail. Vielen Dank für Ihren Anruf." }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Am Freitagnachmittag ist das Amt geschlossen.",
                    "correct": true,
                    "explanation": {
                      "en": "*freitags nur bis 12 Uhr* – on Fridays it closes at noon.",
                      "es": "*freitags nur bis 12 Uhr*: los viernes cierra al mediodía.",
                      "it": "*freitags nur bis 12 Uhr*: il venerdì chiude a mezzogiorno.",
                      "fr": "*freitags nur bis 12 Uhr* : le vendredi, il ferme à midi.",
                      "pt": "*freitags nur bis 12 Uhr*: à sexta-feira fecha ao meio-dia."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Einen Termin für einen neuen Pass …",
                    "options": ["bekommt man nur online.", "kann man telefonisch vereinbaren.", "braucht man nicht mehr."],
                    "correct": 0,
                    "explanation": {
                      "en": "*Diesen können Sie nur noch im Internet vereinbaren, nicht mehr am Telefon* – you only don't need an appointment to pick up a finished document.",
                      "es": "*Diesen können Sie nur noch im Internet vereinbaren, nicht mehr am Telefon*: sin cita solo se puede ir a recoger un documento que ya está listo.",
                      "it": "*Diesen können Sie nur noch im Internet vereinbaren, nicht mehr am Telefon*: senza appuntamento si può solo ritirare un documento già pronto.",
                      "fr": "*Diesen können Sie nur noch im Internet vereinbaren, nicht mehr am Telefon* : sans rendez-vous, on peut seulement retirer un document déjà prêt.",
                      "pt": "*Diesen können Sie nur noch im Internet vereinbaren, nicht mehr am Telefon*: sem marcação só se pode ir levantar um documento já pronto."
                    }
                  }
                ]
              }
            ]
          },
          {
            "teil": 2,
            "plays": 1,
            "readSeconds": 60,
            "task": "Sie hören einen Text einmal. Lösen Sie dazu fünf Aufgaben: Welche Lösung passt, a, b oder c?",
            "intro": "Sie machen eine Führung durch das Stadttheater mit.",
            "items": [
              {
                "id": "mk1-h2",
                "audioSrc": "audio/mk1/h2.mp3",
                "title": {
                  "en": "Guided tour: behind the scenes at the theatre",
                  "es": "Visita guiada: entre bastidores en el teatro",
                  "it": "Visita guidata: dietro le quinte del teatro",
                  "fr": "Visite guidée : dans les coulisses du théâtre",
                  "pt": "Visita guiada: nos bastidores do teatro"
                },
                "topic": "culture",
                "difficulty": "hard",
                "kind": "monologue",
                "situation": {
                  "en": "You are on a guided tour of the town theatre.",
                  "es": "Participas en una visita guiada por el teatro municipal.",
                  "it": "Partecipi a una visita guidata del teatro cittadino.",
                  "fr": "Tu participes à une visite guidée du théâtre municipal.",
                  "pt": "Participas numa visita guiada ao teatro municipal."
                },
                "speakers": [{ "name": "Frau Brehm", "gender": "female" }],
                "script": [
                  {
                    "speaker": "Frau Brehm",
                    "text": "Herzlich willkommen im Stadttheater! Schön, dass Sie an diesem sonnigen Samstag zu uns gefunden haben. Mein Name ist Viola Brehm. Ich arbeite hier seit zwölf Jahren, aber nicht auf der Bühne, sondern dahinter: Ich bin für die Kostüme verantwortlich."
                  },
                  {
                    "speaker": "Frau Brehm",
                    "text": "Normalerweise macht mein Kollege aus der Technik diese Führung, aber er hat heute kurzfristig eine Probe. Deshalb erfahren Sie heute vielleicht etwas mehr über Kleider als über Lampen."
                  },
                  {
                    "speaker": "Frau Brehm",
                    "text": "Zuerst ein paar Worte zu unserem Haus. Das Theater wurde 1908 gebaut, und zwar nicht von der Stadt, sondern von einem reichen Kaufmann, dessen Frau Sängerin war. Nach einem Feuer in den Fünfzigerjahren musste der große Saal komplett neu gebaut werden. Nur die Treppe, auf der Sie gerade stehen, ist noch original."
                  },
                  {
                    "speaker": "Frau Brehm",
                    "text": "Unsere Führung dauert ungefähr neunzig Minuten. Wir beginnen oben in der Schneiderei. Dort arbeiten acht Leute, und wenn Sie Glück haben, dürfen Sie sogar etwas anprobieren."
                  },
                  {
                    "speaker": "Frau Brehm",
                    "text": "Danach gehen wir in den Keller. Dort stehen die Möbel und andere Dinge, die wir für unsere Stücke brauchen, mehr als dreitausend: Sofas, Telefone, sogar ein halbes Auto. Viele Sachen haben uns übrigens Leute aus der Stadt geschenkt. Wenn Sie also zu Hause noch ein altes Radio haben: Wir freuen uns!"
                  },
                  {
                    "speaker": "Frau Brehm",
                    "text": "Zum Schluss kommen wir auf die große Bühne. Dort habe ich aber eine Bitte: Heute Abend ist Premiere, und alles steht schon genau an seinem Platz. Sie dürfen gern schauen, aber fassen Sie dort bitte nichts an. Fotografieren können Sie überall im Haus, nur auf der Bühne nicht, weil vor der Premiere noch niemand das Bühnenbild sehen soll."
                  },
                  {
                    "speaker": "Frau Brehm",
                    "text": "Ich werde oft gefragt, ob die Arbeit am Theater nicht furchtbar stressig ist. Ja, vor einer Premiere schlafen wir alle wenig. Aber früher war ich in einer Modefirma, da habe ich das ganze Jahr die gleichen Hosen genäht. Hier ist jedes Stück anders, und das möchte ich nie wieder gegen einen ruhigen Job tauschen."
                  },
                  {
                    "speaker": "Frau Brehm",
                    "text": "Noch etwas Praktisches: Die Toiletten finden Sie unten neben der Garderobe. Unser Café hat samstags leider erst ab 17 Uhr geöffnet. Aber wir haben eine kleine Überraschung für Sie: Wer heute die Führung mitmacht, bekommt danach an der Kasse Karten für alle Vorstellungen im nächsten Monat zum halben Preis."
                  },
                  {
                    "speaker": "Frau Brehm",
                    "text": "So, dann folgen Sie mir bitte die Treppe hinauf. Vorsicht, die Stufen sind ein bisschen glatt!"
                  }
                ],
                "questions": [
                  {
                    "type": "mc",
                    "question": "Frau Brehm …",
                    "options": ["spielt selbst Theater.", "ist für die Kostüme zuständig.", "arbeitet in der Technik."],
                    "correct": 1,
                    "explanation": {
                      "en": "*Ich bin für die Kostüme verantwortlich* – *verantwortlich* = *zuständig*. It is her colleague who works in the technical department.",
                      "es": "*Ich bin für die Kostüme verantwortlich*: *verantwortlich* = *zuständig*. Es su compañero quien trabaja en el equipo técnico.",
                      "it": "*Ich bin für die Kostüme verantwortlich*: *verantwortlich* = *zuständig*. È il suo collega che lavora nel reparto tecnico.",
                      "fr": "*Ich bin für die Kostüme verantwortlich* : *verantwortlich* = *zuständig*. C'est son collègue qui travaille à la technique.",
                      "pt": "*Ich bin für die Kostüme verantwortlich*: *verantwortlich* = *zuständig*. É o colega dela que trabalha na equipa técnica."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Das Theater …",
                    "options": ["wurde nach einem Feuer zum Teil neu gebaut.", "wurde von einer Sängerin gegründet.", "sieht noch genauso aus wie 1908."],
                    "correct": 0,
                    "explanation": {
                      "en": "*Nach einem Feuer in den Fünfzigerjahren musste der große Saal komplett neu gebaut werden* – only the staircase is still original. The singer was the merchant's wife.",
                      "es": "*Nach einem Feuer in den Fünfzigerjahren musste der große Saal komplett neu gebaut werden*: solo la escalera es original. La cantante era la mujer del comerciante.",
                      "it": "*Nach einem Feuer in den Fünfzigerjahren musste der große Saal komplett neu gebaut werden*: solo la scala è originale. La cantante era la moglie del commerciante.",
                      "fr": "*Nach einem Feuer in den Fünfzigerjahren musste der große Saal komplett neu gebaut werden* : seul l'escalier est d'origine. La chanteuse était la femme du marchand.",
                      "pt": "*Nach einem Feuer in den Fünfzigerjahren musste der große Saal komplett neu gebaut werden*: só a escada é original. A cantora era a mulher do comerciante."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Viele Dinge im Keller …",
                    "options": ["kann man dort kaufen.", "sind älter als das Theater.", "waren Geschenke."],
                    "correct": 2,
                    "explanation": {
                      "en": "*Viele Sachen haben uns übrigens Leute aus der Stadt geschenkt* – that is also why she asks for old radios.",
                      "es": "*Viele Sachen haben uns übrigens Leute aus der Stadt geschenkt*: por eso también pide radios viejas.",
                      "it": "*Viele Sachen haben uns übrigens Leute aus der Stadt geschenkt*: per questo chiede anche vecchie radio.",
                      "fr": "*Viele Sachen haben uns übrigens Leute aus der Stadt geschenkt* : c'est aussi pourquoi elle demande de vieilles radios.",
                      "pt": "*Viele Sachen haben uns übrigens Leute aus der Stadt geschenkt*: por isso também pede rádios velhos."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Auf der großen Bühne …",
                    "options": ["darf man Fotos machen.", "soll man nichts anfassen.", "kann man Kostüme anprobieren."],
                    "correct": 1,
                    "explanation": {
                      "en": "*fassen Sie dort bitte nichts an* – photos are allowed everywhere except on the stage; costumes are in the tailor's workshop.",
                      "es": "*fassen Sie dort bitte nichts an*: se pueden hacer fotos en todas partes menos en el escenario; los trajes están en el taller de costura.",
                      "it": "*fassen Sie dort bitte nichts an*: si possono fare foto ovunque tranne che sul palco; i costumi sono in sartoria.",
                      "fr": "*fassen Sie dort bitte nichts an* : les photos sont permises partout sauf sur la scène ; les costumes sont à l'atelier de couture.",
                      "pt": "*fassen Sie dort bitte nichts an*: pode-se fotografar em todo o lado menos no palco; os fatos estão na oficina de costura."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Nach der Führung …",
                    "options": ["bekommen die Besucher billigere Karten.", "können die Besucher ins Café gehen.", "sehen die Besucher eine Probe."],
                    "correct": 0,
                    "explanation": {
                      "en": "*Karten für alle Vorstellungen im nächsten Monat zum halben Preis* – on Saturdays the café only opens at 5 p.m.",
                      "es": "*Karten für alle Vorstellungen im nächsten Monat zum halben Preis*: los sábados el café no abre hasta las 17.00.",
                      "it": "*Karten für alle Vorstellungen im nächsten Monat zum halben Preis*: il sabato il caffè apre solo alle 17.",
                      "fr": "*Karten für alle Vorstellungen im nächsten Monat zum halben Preis* : le samedi, le café n'ouvre qu'à 17 heures.",
                      "pt": "*Karten für alle Vorstellungen im nächsten Monat zum halben Preis*: ao sábado o café só abre às 17h."
                    }
                  }
                ]
              }
            ]
          },
          {
            "teil": 3,
            "plays": 1,
            "readSeconds": 60,
            "task": "Sie hören ein Gespräch einmal. Lösen Sie dazu sieben Aufgaben: richtig oder falsch?",
            "intro": "Sie sitzen in einem Café. Am Nachbartisch unterhalten sich zwei Bekannte über das Autofahren.",
            "items": [
              {
                "id": "mk1-h3",
                "audioSrc": "audio/mk1/h3.mp3",
                "title": {
                  "en": "Conversation: learning to drive at 39",
                  "es": "Conversación: el carné de conducir a los 39",
                  "it": "Conversazione: la patente a 39 anni",
                  "fr": "Conversation : le permis à 39 ans",
                  "pt": "Conversa: a carta de condução aos 39"
                },
                "topic": "mobility",
                "difficulty": "hard",
                "kind": "dialogue",
                "situation": {
                  "en": "You are in a café. At the next table, two friends are talking about driving.",
                  "es": "Estás en una cafetería. En la mesa de al lado, dos conocidos hablan de conducir.",
                  "it": "Sei in un bar. Al tavolo accanto due conoscenti parlano di guida.",
                  "fr": "Tu es dans un café. À la table voisine, deux connaissances parlent de conduite.",
                  "pt": "Estás num café. Na mesa ao lado, dois conhecidos falam sobre conduzir."
                },
                "speakers": [{ "name": "Oliver", "gender": "male" }, { "name": "Miriam", "gender": "female" }],
                "script": [
                  { "speaker": "Oliver", "text": "Hallo Miriam! Ist hier noch frei?" },
                  { "speaker": "Miriam", "text": "Oliver! Klar, setz dich. Wir haben uns ja ewig nicht gesehen." },
                  { "speaker": "Oliver", "text": "Stimmt, bestimmt seit dem Sommerfest. Sag mal, war das eben dein Auto, das rote da drüben?" },
                  { "speaker": "Miriam", "text": "Nein, das gehört meinem Bruder. Aber gefahren bin ich selbst!" },
                  { "speaker": "Oliver", "text": "Du? Du hast doch immer gesagt, du brauchst keinen Führerschein." },
                  {
                    "speaker": "Miriam",
                    "text": "Das habe ich auch gedacht, solange ich in der Stadt gewohnt habe. Aber seit wir aufs Land gezogen sind, geht es einfach nicht mehr ohne. Der Bus fährt dort nur dreimal am Tag."
                  },
                  { "speaker": "Oliver", "text": "Und da hast du mit, Moment, mit achtunddreißig noch angefangen?" },
                  {
                    "speaker": "Miriam",
                    "text": "Mit neununddreißig, danke! In der Fahrschule saßen lauter Siebzehnjährige. Am ersten Abend dachten sie, ich bin die Lehrerin."
                  },
                  { "speaker": "Oliver", "text": "Oh je, das war dir bestimmt peinlich." },
                  {
                    "speaker": "Miriam",
                    "text": "Überhaupt nicht, ich fand es lustig. Und die waren total nett. Wir haben sogar zusammen gelernt, bei mir in der Küche. Ich habe gekocht, und sie haben mir die Verkehrszeichen erklärt."
                  },
                  { "speaker": "Oliver", "text": "Und die Prüfung? Die ist doch heute viel schwerer als früher." },
                  {
                    "speaker": "Miriam",
                    "text": "Die Theorie war kein Problem, da hatte ich null Fehler. Aber die praktische Prüfung, na ja. Beim ersten Mal bin ich durchgefallen."
                  },
                  { "speaker": "Oliver", "text": "Oh nein, warum denn?" },
                  {
                    "speaker": "Miriam",
                    "text": "Ich bin zu langsam gefahren. Stell dir das vor! Auf der Landstraße mit sechzig, und hinter mir zehn Autos. Der Prüfer hat nur den Kopf geschüttelt."
                  },
                  { "speaker": "Oliver", "text": "Andere fallen durch, weil sie zu schnell sind." },
                  { "speaker": "Miriam", "text": "Genau das hat mein Mann auch gesagt. Drei Wochen später hat es dann geklappt. Das war im März." },
                  { "speaker": "Oliver", "text": "Herzlichen Glückwunsch! Und bist du seitdem viel unterwegs?" },
                  {
                    "speaker": "Miriam",
                    "text": "Ja, jeden Tag zur Arbeit. Und letztes Wochenende bin ich zum ersten Mal eine richtig lange Strecke gefahren, bis an die Ostsee, zu meinen Eltern. Vier Stunden!"
                  },
                  { "speaker": "Oliver", "text": "Etwa ganz allein?" },
                  {
                    "speaker": "Miriam",
                    "text": "Nein, mein Sohn war dabei. Der hat die Musik ausgesucht und die ganze Zeit gesagt: Mama, du machst das super. Angst hatte nur mein Vater. Der hat den ganzen Vormittag am Fenster gestanden und gewartet."
                  },
                  { "speaker": "Oliver", "text": "Typisch Eltern! Und hat alles gut geklappt?" },
                  {
                    "speaker": "Miriam",
                    "text": "Die Fahrt schon. Nur das Parken nicht. Vor dem Haus war bloß eine ganz kleine Lücke. Ich habe es viermal versucht. Am Ende ist die Nachbarin gekommen und hat für mich eingeparkt. Die ist achtzig!"
                  },
                  { "speaker": "Oliver", "text": "Großartig! Weißt du, ich parke auch nicht gern ein. Deshalb fahre ich fast nur noch mit dem Rad." },
                  { "speaker": "Miriam", "text": "Das würde ich auch gern, aber zur Arbeit sind es zwanzig Kilometer. Im Sommer vielleicht mal." },
                  { "speaker": "Oliver", "text": "Und kaufst du dir jetzt ein eigenes Auto?" },
                  {
                    "speaker": "Miriam",
                    "text": "Erst mal nicht. Mein Bruder ist das ganze Jahr im Ausland und braucht seins nicht. Ich bezahle nur die Versicherung und das Benzin."
                  },
                  { "speaker": "Oliver", "text": "Das ist ja praktisch. Und wenn er zurückkommt?" },
                  {
                    "speaker": "Miriam",
                    "text": "Dann sehen wir weiter. Vielleicht teilen wir uns das Auto. Oh, schon halb zwei! Ich muss los. Soll ich dich ein Stück mitnehmen?"
                  },
                  { "speaker": "Oliver", "text": "Hm, wie war das noch mal mit dem Einparken?" },
                  { "speaker": "Miriam", "text": "Sehr witzig! Also, kommst du mit oder nicht?" },
                  { "speaker": "Oliver", "text": "Natürlich komme ich mit. Ich muss nur noch schnell bezahlen." }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Das rote Auto gehört Miriam.",
                    "correct": false,
                    "explanation": {
                      "en": "*Nein, das gehört meinem Bruder* – she drives it, but it is not hers.",
                      "es": "*Nein, das gehört meinem Bruder*: lo conduce ella, pero no es suyo.",
                      "it": "*Nein, das gehört meinem Bruder*: lo guida lei, ma non è suo.",
                      "fr": "*Nein, das gehört meinem Bruder* : elle le conduit, mais il n'est pas à elle.",
                      "pt": "*Nein, das gehört meinem Bruder*: é ela que o conduz, mas não é dela."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Auf dem Land kommt Miriam ohne Auto schlecht zurecht.",
                    "correct": true,
                    "explanation": {
                      "en": "*seit wir aufs Land gezogen sind, geht es einfach nicht mehr ohne* – there are only three buses a day.",
                      "es": "*seit wir aufs Land gezogen sind, geht es einfach nicht mehr ohne*: solo hay tres autobuses al día.",
                      "it": "*seit wir aufs Land gezogen sind, geht es einfach nicht mehr ohne*: ci sono solo tre autobus al giorno.",
                      "fr": "*seit wir aufs Land gezogen sind, geht es einfach nicht mehr ohne* : il n'y a que trois bus par jour.",
                      "pt": "*seit wir aufs Land gezogen sind, geht es einfach nicht mehr ohne*: só há três autocarros por dia."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "In der Fahrschule hat sich Miriam unwohl gefühlt.",
                    "correct": false,
                    "explanation": {
                      "en": "*Überhaupt nicht, ich fand es lustig* – Oliver thinks it was embarrassing; she says the opposite.",
                      "es": "*Überhaupt nicht, ich fand es lustig*: Oliver cree que pasó vergüenza; ella dice lo contrario.",
                      "it": "*Überhaupt nicht, ich fand es lustig*: Oliver pensa che fosse imbarazzante; lei dice il contrario.",
                      "fr": "*Überhaupt nicht, ich fand es lustig* : Oliver pense que c'était gênant ; elle dit le contraire.",
                      "pt": "*Überhaupt nicht, ich fand es lustig*: o Oliver acha que foi embaraçoso; ela diz o contrário."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Die praktische Prüfung hat Miriam sofort bestanden.",
                    "correct": false,
                    "explanation": {
                      "en": "*Beim ersten Mal bin ich durchgefallen* – *durchfallen* = to fail. She only passed the theory test straight away.",
                      "es": "*Beim ersten Mal bin ich durchgefallen*: *durchfallen* = suspender. A la primera solo aprobó el examen teórico.",
                      "it": "*Beim ersten Mal bin ich durchgefallen*: *durchfallen* = essere bocciati. Al primo tentativo ha superato solo la teoria.",
                      "fr": "*Beim ersten Mal bin ich durchgefallen* : *durchfallen* = échouer. Elle n'a réussi du premier coup que la théorie.",
                      "pt": "*Beim ersten Mal bin ich durchgefallen*: *durchfallen* = reprovar. À primeira só passou no exame teórico."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Miriams Sohn ist mit an die Ostsee gefahren.",
                    "correct": true,
                    "explanation": {
                      "en": "*Nein, mein Sohn war dabei* – *dabei sein* = to be there too, to come along.",
                      "es": "*Nein, mein Sohn war dabei*: *dabei sein* = estar presente, ir también.",
                      "it": "*Nein, mein Sohn war dabei*: *dabei sein* = esserci, essere presenti.",
                      "fr": "*Nein, mein Sohn war dabei* : *dabei sein* = être là, être de la partie.",
                      "pt": "*Nein, mein Sohn war dabei*: *dabei sein* = estar presente, ir também."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Bei ihren Eltern hatte Miriam Probleme beim Einparken.",
                    "correct": true,
                    "explanation": {
                      "en": "*Ich habe es viermal versucht* – in the end, the eighty-year-old neighbour parked the car.",
                      "es": "*Ich habe es viermal versucht*: al final aparcó el coche la vecina de ochenta años.",
                      "it": "*Ich habe es viermal versucht*: alla fine ha parcheggiato la vicina di ottant'anni.",
                      "fr": "*Ich habe es viermal versucht* : finalement, c'est la voisine de quatre-vingts ans qui a garé la voiture.",
                      "pt": "*Ich habe es viermal versucht*: no fim foi a vizinha de oitenta anos que estacionou o carro."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Miriam möchte jetzt ein eigenes Auto kaufen.",
                    "correct": false,
                    "explanation": {
                      "en": "*Erst mal nicht* – her brother is abroad, so she can use his car.",
                      "es": "*Erst mal nicht*: su hermano está en el extranjero, así que puede usar el suyo.",
                      "it": "*Erst mal nicht*: suo fratello è all'estero, quindi può usare la sua.",
                      "fr": "*Erst mal nicht* : son frère est à l'étranger, elle peut donc utiliser la sienne.",
                      "pt": "*Erst mal nicht*: o irmão está no estrangeiro, por isso pode usar o dele."
                    }
                  }
                ]
              }
            ]
          },
          {
            "teil": 4,
            "plays": 2,
            "readSeconds": 60,
            "task": "Sie hören eine Diskussion zweimal. Lösen Sie dazu acht Aufgaben: Wer sagt das?",
            "intro": "Im Radio spricht ein Moderator mit der Lehrerin Karin Sanders und dem Vater Jens Lorenz über die Frage: Sollte man Hausaufgaben abschaffen?",
            "example": {
              "type": "mc",
              "question": "Früher konnte man leichter sehen, was die Kinder nicht verstehen.",
              "options": ["Moderator", "Frau Sanders", "Herr Lorenz"],
              "correct": 2
            },
            "items": [
              {
                "id": "mk1-h4",
                "audioSrc": "audio/mk1/h4.mp3",
                "title": {
                  "en": "Radio discussion: should homework be abolished?",
                  "es": "Debate en la radio: ¿habría que eliminar los deberes?",
                  "it": "Dibattito alla radio: bisogna abolire i compiti?",
                  "fr": "Débat à la radio : faut-il supprimer les devoirs ?",
                  "pt": "Debate na rádio: devia-se acabar com os trabalhos de casa?"
                },
                "topic": "studies",
                "difficulty": "hard",
                "kind": "dialogue",
                "situation": {
                  "en": "A radio presenter discusses homework with a teacher and a father.",
                  "es": "Un presentador de radio habla de los deberes con una maestra y un padre.",
                  "it": "Un conduttore radiofonico parla dei compiti con una maestra e un padre.",
                  "fr": "Un animateur radio parle des devoirs avec une institutrice et un père.",
                  "pt": "Um apresentador de rádio fala dos trabalhos de casa com uma professora e um pai."
                },
                "speakers": [
                  { "name": "Moderator", "gender": "male" },
                  { "name": "Frau Sanders", "gender": "female" },
                  { "name": "Herr Lorenz", "gender": "male" }
                ],
                "script": [
                  {
                    "speaker": "Moderator",
                    "text": "Guten Abend, liebe Hörerinnen und Hörer, und willkommen bei „Thema der Woche“. Heute geht es um etwas, das fast jede Familie kennt: Brauchen Kinder eigentlich Hausaufgaben? Oder sollte man sie einfach abschaffen? Im Studio sind zwei Gäste. Karin Sanders unterrichtet seit fünfzehn Jahren an einer Grundschule, und Jens Lorenz ist Vater von drei Kindern. Herr Lorenz, an der Schule Ihrer Kinder gibt es seit einem Jahr keine Hausaufgaben mehr. Wie finden Sie das?"
                  },
                  {
                    "speaker": "Herr Lorenz",
                    "text": "Am Anfang war ich ehrlich gesagt froh, unsere Nachmittage waren plötzlich viel ruhiger. Aber inzwischen sehe ich das anders. Ich weiß überhaupt nicht mehr, was meine Kinder in der Schule lernen. Früher habe ich in die Hefte geschaut und sofort gesehen, wo es Schwierigkeiten gibt."
                  },
                  {
                    "speaker": "Moderator",
                    "text": "Frau Sanders, an Ihrer Schule gibt es auch keine Hausaufgaben mehr, und Sie finden das richtig. Warum?"
                  },
                  {
                    "speaker": "Frau Sanders",
                    "text": "Weil Hausaufgaben ungerecht sind. Manche Kinder haben ein eigenes Zimmer und Eltern, die ihnen alles erklären. Andere sitzen mit zwei kleinen Geschwistern im Wohnzimmer, und niemand hat Zeit für sie. Am nächsten Tag sehe ich dann im Unterricht nicht, was das Kind kann, sondern was die Eltern können."
                  },
                  {
                    "speaker": "Herr Lorenz",
                    "text": "Gut, ganz fair ist das nicht. Aber die Kinder müssen doch lernen, allein zu arbeiten. Wenn meine Tochter später eine Ausbildung macht, sitzt auch niemand neben ihr und sagt ihr jeden Schritt. Das übt man am besten zu Hause, mit Hausaufgaben."
                  },
                  {
                    "speaker": "Frau Sanders",
                    "text": "Das kann man auch in der Schule üben. Bei uns gibt es jeden Tag eine Stunde, in der die Kinder selbst entscheiden, woran sie arbeiten. Ich bin dabei und helfe, wenn jemand eine Frage hat."
                  },
                  { "speaker": "Herr Lorenz", "text": "Und was machen Sie mit den Kindern, die in dieser Stunde lieber aus dem Fenster schauen?" },
                  {
                    "speaker": "Frau Sanders",
                    "text": "Die gibt es, klar. Deshalb hat jedes Kind einen Wochenplan, und am Freitag schauen wir gemeinsam, was fertig ist und was nicht. Am Anfang haben manche fast nichts gemacht, aber nach ein paar Wochen klappt das bei den meisten erstaunlich gut."
                  },
                  {
                    "speaker": "Moderator",
                    "text": "Das klingt gut, aber dafür braucht man natürlich auch mehr Zeit. Bleiben die Kinder dann länger in der Schule?"
                  },
                  {
                    "speaker": "Frau Sanders",
                    "text": "Ja, bis halb vier. Aber danach haben sie wirklich frei. Sie können Freunde treffen, draußen spielen oder sich auch einmal langweilen. Das ist für Kinder genauso wichtig wie Mathematik."
                  },
                  {
                    "speaker": "Herr Lorenz",
                    "text": "Schön wäre es! Meine Kinder setzen sich nach der Schule zuerst einmal vor den Bildschirm. Als es noch Hausaufgaben gab, war das anders. Da haben sie eine halbe Stunde gearbeitet, und danach sind sie rausgegangen. Jetzt fängt der Nachmittag mit Videos an und hört mit Videos auf."
                  },
                  {
                    "speaker": "Moderator",
                    "text": "Aber ist das nicht eher Ihre Aufgabe als die Aufgabe der Schule? Wie lange ein Kind am Computer sitzt, das müssen doch Vater und Mutter entscheiden."
                  },
                  {
                    "speaker": "Herr Lorenz",
                    "text": "Natürlich, und wir haben auch Regeln. Aber meine Frau und ich arbeiten beide, da kann man nicht immer kontrollieren, was gerade passiert."
                  },
                  {
                    "speaker": "Moderator",
                    "text": "Ich habe mich vor der Sendung ein bisschen informiert. In vielen Untersuchungen steht, dass Hausaufgaben in den ersten Schuljahren kaum einen Einfluss auf die Noten haben. Bei Jugendlichen ist das anders, denen helfen sie eher. Frau Sanders, passt das zu Ihren Erfahrungen?"
                  },
                  {
                    "speaker": "Frau Sanders",
                    "text": "Ich kann nur für die Kleinen sprechen, und da stimmt es. Nach sechs Stunden Schule sind sie einfach müde. Dann lernen sie nichts mehr, sondern schreiben nur noch schnell irgendetwas ab. Und noch etwas: Ich habe früher jeden Morgen zwanzig Minuten gebraucht, um die Hefte zu kontrollieren. Diese Zeit nutze ich jetzt lieber für den Unterricht."
                  },
                  {
                    "speaker": "Herr Lorenz",
                    "text": "Aber ohne Übung vergisst man doch alles! Mein ältester Sohn lernt gerade Englisch. Wenn er die neuen Wörter am Nachmittag nicht wiederholt, sind sie am nächsten Tag weg."
                  },
                  {
                    "speaker": "Frau Sanders",
                    "text": "Neue Wörter sind ein gutes Beispiel, da gebe ich Ihnen sogar recht. Zehn Minuten wiederholen oder ein paar Seiten lesen, das schadet niemandem. Ich bin nur gegen lange Arbeitsblätter, die jeder allein zu Hause ausfüllen muss."
                  },
                  {
                    "speaker": "Herr Lorenz",
                    "text": "Mit zehn Minuten wäre ich sofort einverstanden. Ich will ja auch nicht, dass die Kinder bis zum Abendessen am Schreibtisch sitzen."
                  },
                  { "speaker": "Moderator", "text": "Da sind Sie beide ja gar nicht so weit voneinander entfernt!" },
                  {
                    "speaker": "Herr Lorenz",
                    "text": "Nein, vielleicht nicht. Aber eins hat mich wirklich geärgert: wie das bei uns gelaufen ist. Eines Tages kam einfach ein Brief, und fertig. Mit uns Eltern hat vorher niemand gesprochen."
                  },
                  {
                    "speaker": "Frau Sanders",
                    "text": "Das ist schade. Bei uns gab es vorher drei Elternabende. Am Anfang waren trotzdem viele unsicher, aber nach einem halben Jahr wollten fast alle dabei bleiben."
                  },
                  { "speaker": "Moderator", "text": "Und was sagen die Kinder selbst dazu?" },
                  {
                    "speaker": "Frau Sanders",
                    "text": "Die finden es natürlich super. Aber wissen Sie, was mich überrascht hat? Nach ein paar Wochen haben mich einige gefragt, ob sie trotzdem etwas zum Üben mit nach Hause nehmen dürfen."
                  },
                  { "speaker": "Herr Lorenz", "text": "Davon träume ich bei meinen dreien noch!" },
                  {
                    "speaker": "Moderator",
                    "text": "Mit diesem schönen Traum müssen wir leider schon zum Ende kommen. Frau Sanders, Herr Lorenz, vielen Dank für das Gespräch. Und Sie, liebe Hörerinnen und Hörer: Wie ist das bei Ihnen zu Hause? Schreiben Sie uns, wir sind gespannt. Einen schönen Abend noch und bis zur nächsten Woche!"
                  }
                ],
                "questions": [
                  {
                    "type": "mc",
                    "question": "Nicht jedes Kind bekommt zu Hause die gleiche Hilfe.",
                    "options": ["Moderator", "Frau Sanders", "Herr Lorenz"],
                    "correct": 1,
                    "explanation": {
                      "en": "*Manche Kinder haben ein eigenes Zimmer und Eltern, die ihnen alles erklären* – others get no help at all. That is why she calls homework unfair (*ungerecht*).",
                      "es": "*Manche Kinder haben ein eigenes Zimmer und Eltern, die ihnen alles erklären*: otros no reciben ninguna ayuda. Por eso dice que los deberes son injustos (*ungerecht*).",
                      "it": "*Manche Kinder haben ein eigenes Zimmer und Eltern, die ihnen alles erklären*: altri non ricevono alcun aiuto. Per questo dice che i compiti sono ingiusti (*ungerecht*).",
                      "fr": "*Manche Kinder haben ein eigenes Zimmer und Eltern, die ihnen alles erklären* : d'autres n'ont aucune aide. C'est pourquoi elle trouve les devoirs injustes (*ungerecht*).",
                      "pt": "*Manche Kinder haben ein eigenes Zimmer und Eltern, die ihnen alles erklären*: outros não têm ajuda nenhuma. Por isso diz que os trabalhos de casa são injustos (*ungerecht*)."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Durch Hausaufgaben werden Kinder selbstständiger.",
                    "options": ["Moderator", "Frau Sanders", "Herr Lorenz"],
                    "correct": 2,
                    "explanation": {
                      "en": "*Das übt man am besten zu Hause, mit Hausaufgaben* – he means working alone. Frau Sanders thinks they can practise that at school.",
                      "es": "*Das übt man am besten zu Hause, mit Hausaufgaben*: se refiere a trabajar solos. La señora Sanders cree que eso se puede practicar en la escuela.",
                      "it": "*Das übt man am besten zu Hause, mit Hausaufgaben*: intende lavorare da soli. Secondo la signora Sanders si può imparare a scuola.",
                      "fr": "*Das übt man am besten zu Hause, mit Hausaufgaben* : il parle de travailler seul. Pour Mme Sanders, cela peut s'exercer à l'école.",
                      "pt": "*Das übt man am besten zu Hause, mit Hausaufgaben*: refere-se a trabalhar sozinho. A senhora Sanders acha que isso se pode treinar na escola."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Kinder brauchen am Nachmittag freie Zeit.",
                    "options": ["Moderator", "Frau Sanders", "Herr Lorenz"],
                    "correct": 1,
                    "explanation": {
                      "en": "*Das ist für Kinder genauso wichtig wie Mathematik* – she means meeting friends, playing outside or even being bored.",
                      "es": "*Das ist für Kinder genauso wichtig wie Mathematik*: se refiere a ver a los amigos, jugar fuera o incluso aburrirse.",
                      "it": "*Das ist für Kinder genauso wichtig wie Mathematik*: intende vedere gli amici, giocare fuori o anche annoiarsi.",
                      "fr": "*Das ist für Kinder genauso wichtig wie Mathematik* : elle parle de voir ses amis, de jouer dehors ou même de s'ennuyer.",
                      "pt": "*Das ist für Kinder genauso wichtig wie Mathematik*: refere-se a estar com amigos, brincar na rua ou até aborrecer-se."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Ohne Hausaufgaben sehen Kinder mehr Videos.",
                    "options": ["Moderator", "Frau Sanders", "Herr Lorenz"],
                    "correct": 2,
                    "explanation": {
                      "en": "*Jetzt fängt der Nachmittag mit Videos an und hört mit Videos auf* – when there was homework, his children went outside afterwards.",
                      "es": "*Jetzt fängt der Nachmittag mit Videos an und hört mit Videos auf*: cuando había deberes, sus hijos salían después a la calle.",
                      "it": "*Jetzt fängt der Nachmittag mit Videos an und hört mit Videos auf*: quando c'erano i compiti, i suoi figli poi uscivano.",
                      "fr": "*Jetzt fängt der Nachmittag mit Videos an und hört mit Videos auf* : quand il y avait des devoirs, ses enfants sortaient ensuite.",
                      "pt": "*Jetzt fängt der Nachmittag mit Videos an und hört mit Videos auf*: quando havia trabalhos de casa, os filhos dele saíam depois."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Für Computerzeiten sind die Eltern verantwortlich.",
                    "options": ["Moderator", "Frau Sanders", "Herr Lorenz"],
                    "correct": 0,
                    "explanation": {
                      "en": "*das müssen doch Vater und Mutter entscheiden* – the presenter says that it is not the school's job.",
                      "es": "*das müssen doch Vater und Mutter entscheiden*: el presentador dice que eso no es tarea de la escuela.",
                      "it": "*das müssen doch Vater und Mutter entscheiden*: il conduttore dice che non è compito della scuola.",
                      "fr": "*das müssen doch Vater und Mutter entscheiden* : l'animateur dit que ce n'est pas le rôle de l'école.",
                      "pt": "*das müssen doch Vater und Mutter entscheiden*: o apresentador diz que isso não é tarefa da escola."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Älteren Schülern nützen Hausaufgaben mehr als jüngeren.",
                    "options": ["Moderator", "Frau Sanders", "Herr Lorenz"],
                    "correct": 0,
                    "explanation": {
                      "en": "*Bei Jugendlichen ist das anders, denen helfen sie eher* – he read about it in studies. Frau Sanders only talks about the little ones.",
                      "es": "*Bei Jugendlichen ist das anders, denen helfen sie eher*: lo ha leído en estudios. La señora Sanders solo habla de los pequeños.",
                      "it": "*Bei Jugendlichen ist das anders, denen helfen sie eher*: l'ha letto in alcuni studi. La signora Sanders parla solo dei piccoli.",
                      "fr": "*Bei Jugendlichen ist das anders, denen helfen sie eher* : il l'a lu dans des études. Mme Sanders ne parle que des petits.",
                      "pt": "*Bei Jugendlichen ist das anders, denen helfen sie eher*: leu isso em estudos. A senhora Sanders só fala dos mais pequenos."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Die Kontrolle der Hausaufgaben hat viel Zeit gekostet.",
                    "options": ["Moderator", "Frau Sanders", "Herr Lorenz"],
                    "correct": 1,
                    "explanation": {
                      "en": "*Ich habe früher jeden Morgen zwanzig Minuten gebraucht, um die Hefte zu kontrollieren* – now she uses this time for teaching.",
                      "es": "*Ich habe früher jeden Morgen zwanzig Minuten gebraucht, um die Hefte zu kontrollieren*: ahora usa ese tiempo para la clase.",
                      "it": "*Ich habe früher jeden Morgen zwanzig Minuten gebraucht, um die Hefte zu kontrollieren*: ora usa questo tempo per la lezione.",
                      "fr": "*Ich habe früher jeden Morgen zwanzig Minuten gebraucht, um die Hefte zu kontrollieren* : maintenant, elle utilise ce temps pour le cours.",
                      "pt": "*Ich habe früher jeden Morgen zwanzig Minuten gebraucht, um die Hefte zu kontrollieren*: agora usa esse tempo para a aula."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Die Schule hat die Eltern nicht nach ihrer Meinung gefragt.",
                    "options": ["Moderator", "Frau Sanders", "Herr Lorenz"],
                    "correct": 2,
                    "explanation": {
                      "en": "*Mit uns Eltern hat vorher niemand gesprochen* – at Frau Sanders' school, there were three parents' evenings first.",
                      "es": "*Mit uns Eltern hat vorher niemand gesprochen*: en la escuela de la señora Sanders hubo antes tres reuniones de padres.",
                      "it": "*Mit uns Eltern hat vorher niemand gesprochen*: nella scuola della signora Sanders ci sono state prima tre riunioni con i genitori.",
                      "fr": "*Mit uns Eltern hat vorher niemand gesprochen* : à l'école de Mme Sanders, il y a eu d'abord trois réunions de parents.",
                      "pt": "*Mit uns Eltern hat vorher niemand gesprochen*: na escola da senhora Sanders houve antes três reuniões de pais."
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      "schreiben": {
        "tasks": [
          {
            "teil": 1,
            "minutes": 20,
            "maxPoints": 40,
            "item": {
              "id": "mk1-s1",
              "title": {
                "en": "Email to a friend: the cooking course",
                "es": "Correo a una amiga: el curso de cocina",
                "it": "E-mail a un'amica: il corso di cucina",
                "fr": "E-mail à une amie : le cours de cuisine",
                "pt": "E-mail a uma amiga: o curso de cozinha"
              },
              "textType": { "en": "Informal email", "es": "Correo informal", "it": "E-mail informale", "fr": "E-mail informel", "pt": "E-mail informal" },
              "exam": "Goethe B1 Schreiben, Aufgabe 1",
              "difficulty": "medium",
              "register": "informal",
              "wordRange": [80, 100],
              "situation": "Am letzten Wochenende haben Sie einen Kochkurs besucht. Ihre Freundin Nina wollte eigentlich mitkommen, musste aber arbeiten. Schreiben Sie ihr eine E-Mail mit etwa 80 Wörtern. Gehen Sie auf alle drei Punkte ein und vergessen Sie Anrede, Einleitung, Schluss und Gruß nicht.",
              "situationEn": {
                "en": "Last weekend you went to a cooking course. Your friend Nina wanted to come but had to work. Write her an email of about 80 words covering all three points, with a greeting, an opening sentence and a closing.",
                "es": "El fin de semana pasado fuiste a un curso de cocina. Tu amiga Nina quería ir, pero tuvo que trabajar. Escríbele un correo de unas 80 palabras que trate los tres puntos, con saludo, introducción y despedida.",
                "it": "Lo scorso fine settimana hai seguito un corso di cucina. La tua amica Nina voleva venire, ma ha dovuto lavorare. Scrivile un'e-mail di circa 80 parole che tratti i tre punti, con saluto iniziale, introduzione e saluto finale.",
                "fr": "Le week-end dernier, tu as suivi un cours de cuisine. Ton amie Nina voulait venir, mais elle a dû travailler. Écris-lui un e-mail d'environ 80 mots qui traite les trois points, avec une formule d'appel, une introduction et une formule finale.",
                "pt": "No fim de semana passado foste a um curso de cozinha. A tua amiga Nina queria ir, mas teve de trabalhar. Escreve-lhe um e-mail de cerca de 80 palavras que trate os três pontos, com saudação, introdução e despedida."
              },
              "points": [
                "Beschreiben Sie: Was haben Sie in dem Kurs gemacht?",
                "Begründen Sie: Was hat Ihnen am besten gefallen und warum?",
                "Schlagen Sie vor, dass Sie bald zusammen kochen."
              ],
              "greetings": {
                "opening": ["Liebe", "Lieber", "Hallo", "Hi"],
                "closing": ["Liebe Grüße", "Viele Grüße", "Herzliche Grüße", "Bis bald", "Dein", "Deine"]
              },
              "connectors": ["zuerst", "danach", "dann", "zum Schluss", "weil", "dass", "außerdem", "deshalb", "aber"],
              "minConnectors": 4,
              "checklist": [
                {
                  "text": {
                    "en": "Greeting with a comma, next line in lower case (Liebe Nina, …)",
                    "es": "Saludo con coma y línea siguiente en minúscula (Liebe Nina, …)",
                    "it": "Saluto con la virgola e riga successiva in minuscolo (Liebe Nina, …)",
                    "fr": "Formule d'appel avec virgule, ligne suivante en minuscule (Liebe Nina, …)",
                    "pt": "Saudação com vírgula e linha seguinte em minúscula (Liebe Nina, …)"
                  },
                  "auto": "greeting"
                },
                {
                  "text": {
                    "en": "Informal closing + your name",
                    "es": "Despedida informal + tu nombre",
                    "it": "Saluto informale + il tuo nome",
                    "fr": "Formule finale informelle + ton prénom",
                    "pt": "Despedida informal + o teu nome"
                  },
                  "auto": "closing"
                },
                {
                  "text": {
                    "en": "Perfekt for what you did (Wir haben … gekocht)",
                    "es": "Perfekt para lo que hicisteis (Wir haben … gekocht)",
                    "it": "Perfekt per quello che avete fatto (Wir haben … gekocht)",
                    "fr": "Perfekt pour ce que vous avez fait (Wir haben … gekocht)",
                    "pt": "Perfekt para o que fizeram (Wir haben … gekocht)"
                  }
                },
                {
                  "text": {
                    "en": "Reason with weil and the verb at the end",
                    "es": "Razón con weil y el verbo al final",
                    "it": "Motivo con weil e verbo alla fine",
                    "fr": "Raison avec weil et le verbe à la fin",
                    "pt": "Razão com weil e o verbo no fim"
                  }
                },
                {
                  "text": {
                    "en": "Suggestion (Hast du Lust, … zu …? / Wir könnten …)",
                    "es": "Propuesta (Hast du Lust, … zu …? / Wir könnten …)",
                    "it": "Proposta (Hast du Lust, … zu …? / Wir könnten …)",
                    "fr": "Proposition (Hast du Lust, … zu …? / Wir könnten …)",
                    "pt": "Proposta (Hast du Lust, … zu …? / Wir könnten …)"
                  }
                },
                {
                  "text": {
                    "en": "Word count within the target range",
                    "es": "Número de palabras dentro del rango",
                    "it": "Numero di parole nell'intervallo previsto",
                    "fr": "Nombre de mots dans la fourchette demandée",
                    "pt": "Número de palavras dentro do intervalo"
                  },
                  "auto": "wordRange"
                }
              ],
              "model": "Liebe Nina,\n\nschade, dass du am Samstag nicht dabei warst! Der Kochkurs war wirklich toll. Wir waren acht Leute und haben zusammen ein italienisches Menü gekocht: Zuerst haben wir Nudeln selbst gemacht, danach eine Soße mit Gemüse und zum Schluss eine Zitronencreme.\n\nAm besten hat mir das Nudelmachen gefallen, weil es viel einfacher ist, als ich gedacht habe. Außerdem hat der Koch sehr lustige Geschichten erzählt.\n\nHast du Lust, nächsten Freitag zu mir zu kommen? Dann zeige ich dir, was ich gelernt habe. Du könntest den Nachtisch mitbringen.\n\nLiebe Grüße\nAlex"
            }
          },
          {
            "teil": 2,
            "minutes": 25,
            "maxPoints": 40,
            "item": {
              "id": "mk1-s2",
              "title": {
                "en": "Forum post: summer jobs for teenagers",
                "es": "Comentario en un foro: trabajos de verano para jóvenes",
                "it": "Commento in un forum: lavori estivi per ragazzi",
                "fr": "Message sur un forum : les jobs d'été pour les jeunes",
                "pt": "Comentário num fórum: trabalhos de verão para jovens"
              },
              "textType": {
                "en": "Forum comment",
                "es": "Comentario en un foro",
                "it": "Commento in un forum",
                "fr": "Commentaire sur un forum",
                "pt": "Comentário num fórum"
              },
              "exam": "Goethe B1 Schreiben, Aufgabe 2",
              "difficulty": "medium",
              "register": "neutral",
              "wordRange": [80, 100],
              "situation": "Im Radio haben Sie eine Diskussion über Ferienjobs für Jugendliche gehört. Auf der Internetseite des Senders lesen Sie diesen Kommentar. Was denken Sie über das Thema? Antworten Sie mit etwa 80 Wörtern.",
              "situationEn": {
                "en": "You heard a radio discussion about summer jobs for teenagers. On the station's website you read this comment. What do you think? Answer in about 80 words.",
                "es": "En la radio has oído un debate sobre los trabajos de verano para jóvenes. En la página web de la emisora lees este comentario. ¿Qué piensas del tema? Contesta con unas 80 palabras.",
                "it": "Alla radio hai ascoltato un dibattito sui lavori estivi per ragazzi. Sul sito dell'emittente leggi questo commento. Che cosa ne pensi? Rispondi con circa 80 parole.",
                "fr": "À la radio, tu as entendu un débat sur les jobs d'été pour les jeunes. Sur le site de la station, tu lis ce commentaire. Qu'en penses-tu ? Réponds en 80 mots environ.",
                "pt": "Na rádio ouviste um debate sobre trabalhos de verão para jovens. No site da estação lês este comentário. O que pensas do tema? Responde com cerca de 80 palavras."
              },
              "quote": "Petra, 47: Meine Tochter ist 16 und möchte im Sommer vier Wochen in einer Eisdiele arbeiten. Ich finde das falsch. Jugendliche haben in der Schule genug Stress, in den Ferien sollen sie sich erholen. Arbeiten müssen sie später noch lange genug.",
              "points": [],
              "greetings": { "opening": [], "closing": [] },
              "connectors": [
                "meiner Meinung nach",
                "ich finde",
                "weil",
                "denn",
                "obwohl",
                "trotzdem",
                "außerdem",
                "deshalb",
                "zum Beispiel",
                "wenn",
                "dass",
                "aber"
              ],
              "minConnectors": 5,
              "checklist": [
                {
                  "text": {
                    "en": "Your opinion is clear (Meiner Meinung nach … / Ich finde, dass …)",
                    "es": "Tu opinión queda clara (Meiner Meinung nach … / Ich finde, dass …)",
                    "it": "La tua opinione è chiara (Meiner Meinung nach … / Ich finde, dass …)",
                    "fr": "Ton avis est clair (Meiner Meinung nach … / Ich finde, dass …)",
                    "pt": "A tua opinião fica clara (Meiner Meinung nach … / Ich finde, dass …)"
                  }
                },
                {
                  "text": {
                    "en": "You react to what Petra wrote",
                    "es": "Reaccionas a lo que ha escrito Petra",
                    "it": "Reagisci a quello che ha scritto Petra",
                    "fr": "Tu réagis à ce que Petra a écrit",
                    "pt": "Reages ao que a Petra escreveu"
                  }
                },
                {
                  "text": {
                    "en": "At least two reasons and one example",
                    "es": "Al menos dos razones y un ejemplo",
                    "it": "Almeno due motivi e un esempio",
                    "fr": "Au moins deux raisons et un exemple",
                    "pt": "Pelo menos duas razões e um exemplo"
                  }
                },
                {
                  "text": {
                    "en": "At least 2 subordinate clauses",
                    "es": "Al menos 2 oraciones subordinadas",
                    "it": "Almeno 2 frasi subordinate",
                    "fr": "Au moins 2 propositions subordonnées",
                    "pt": "Pelo menos 2 orações subordinadas"
                  },
                  "auto": "subordinate:2"
                },
                {
                  "text": {
                    "en": "At least 5 target connectors",
                    "es": "Al menos 5 conectores de la lista",
                    "it": "Almeno 5 connettori della lista",
                    "fr": "Au moins 5 connecteurs de la liste",
                    "pt": "Pelo menos 5 conectores da lista"
                  },
                  "auto": "connectors"
                },
                {
                  "text": {
                    "en": "Word count within the target range",
                    "es": "Número de palabras dentro del rango",
                    "it": "Numero di parole nell'intervallo previsto",
                    "fr": "Nombre de mots dans la fourchette demandée",
                    "pt": "Número de palavras dentro do intervalo"
                  },
                  "auto": "wordRange"
                }
              ],
              "model": "Ich kann Petra gut verstehen, aber ich bin anderer Meinung. Natürlich brauchen Jugendliche in den Ferien Erholung, denn die Schule ist anstrengend. Trotzdem finde ich einen Ferienjob sinnvoll, wenn er nicht die ganzen Ferien dauert. Man lernt, pünktlich zu sein und mit Kunden zu sprechen. Außerdem versteht man danach besser, was Geld wert ist.\n\nAls ich 17 war, habe ich zum Beispiel zwei Wochen in einer Bäckerei geholfen. Das war hart, aber ich war sehr stolz.\n\nMeiner Meinung nach sollten die beiden einen Kompromiss finden: zwei Wochen arbeiten und danach richtig Urlaub machen."
            }
          },
          {
            "teil": 3,
            "minutes": 15,
            "maxPoints": 20,
            "item": {
              "id": "mk1-s3",
              "title": {
                "en": "Formal email: dinner with the boss",
                "es": "Correo formal: cena con el jefe",
                "it": "E-mail formale: cena con il capo",
                "fr": "E-mail formel : dîner avec le patron",
                "pt": "E-mail formal: jantar com o chefe"
              },
              "textType": {
                "en": "Short formal email",
                "es": "Correo formal corto",
                "it": "E-mail formale breve",
                "fr": "E-mail formel court",
                "pt": "E-mail formal curto"
              },
              "exam": "Goethe B1 Schreiben, Aufgabe 3",
              "difficulty": "easy",
              "register": "formal",
              "wordRange": [40, 60],
              "situation": "Ihr Chef, Herr Lindner, hat das ganze Team für Freitagabend um 19 Uhr in ein Restaurant eingeladen. Sie kommen gern, können aber erst später da sein. Schreiben Sie Herrn Lindner eine höfliche E-Mail: Bedanken Sie sich, entschuldigen Sie sich und erklären Sie, warum Sie später kommen. Schreiben Sie etwa 40 Wörter und denken Sie an Anrede und Gruß.",
              "situationEn": {
                "en": "Your boss, Herr Lindner, has invited the whole team to a restaurant on Friday at 7 p.m. You would like to come but can only be there later. Write him a polite email of about 40 words: thank him, apologise and explain why. Remember greeting and closing.",
                "es": "Tu jefe, el señor Lindner, ha invitado a todo el equipo a un restaurante el viernes a las 19 h. Te gustaría ir, pero solo puedes llegar más tarde. Escríbele un correo educado de unas 40 palabras: dale las gracias, discúlpate y explica por qué. No olvides el saludo y la despedida.",
                "it": "Il tuo capo, il signor Lindner, ha invitato tutto il team al ristorante venerdì alle 19. Verresti volentieri, ma puoi arrivare solo più tardi. Scrivigli un'e-mail cortese di circa 40 parole: ringrazia, scusati e spiega perché. Ricorda i saluti iniziali e finali.",
                "fr": "Ton patron, M. Lindner, a invité toute l'équipe au restaurant vendredi à 19 h. Tu viens avec plaisir, mais tu ne pourras arriver que plus tard. Écris-lui un e-mail poli d'environ 40 mots : remercie-le, excuse-toi et explique pourquoi. N'oublie pas les formules de début et de fin.",
                "pt": "O teu chefe, o senhor Lindner, convidou toda a equipa para um restaurante na sexta-feira às 19h. Gostavas de ir, mas só podes chegar mais tarde. Escreve-lhe um e-mail educado de cerca de 40 palavras: agradece, pede desculpa e explica porquê. Não te esqueças da saudação e da despedida."
              },
              "points": [],
              "greetings": {
                "opening": ["Sehr geehrter Herr", "Sehr geehrte Frau", "Sehr geehrte Damen und Herren", "Lieber Herr", "Guten Tag"],
                "closing": ["Mit freundlichen Grüßen", "Freundliche Grüße", "Viele Grüße"]
              },
              "connectors": ["vielen Dank", "leider", "weil", "da", "deshalb", "aber", "spätestens", "dass"],
              "minConnectors": 3,
              "checklist": [
                {
                  "text": {
                    "en": "Formal greeting (Sehr geehrter Herr Lindner,)",
                    "es": "Saludo formal (Sehr geehrter Herr Lindner,)",
                    "it": "Saluto formale (Sehr geehrter Herr Lindner,)",
                    "fr": "Formule d'appel formelle (Sehr geehrter Herr Lindner,)",
                    "pt": "Saudação formal (Sehr geehrter Herr Lindner,)"
                  },
                  "auto": "greeting"
                },
                {
                  "text": {
                    "en": "Formal closing + full name",
                    "es": "Despedida formal + nombre completo",
                    "it": "Saluto formale + nome e cognome",
                    "fr": "Formule finale + nom complet",
                    "pt": "Despedida formal + nome completo"
                  },
                  "auto": "closing"
                },
                {
                  "text": {
                    "en": "Thanks, apology and reason are all there",
                    "es": "Están el agradecimiento, la disculpa y la razón",
                    "it": "Ci sono ringraziamento, scuse e motivo",
                    "fr": "Remerciement, excuse et raison sont là",
                    "pt": "Estão lá o agradecimento, a desculpa e a razão"
                  }
                },
                {
                  "text": {
                    "en": "Sie-forms used consistently (Sie, Ihnen, Ihr)",
                    "es": "Formas de Sie en todo el texto (Sie, Ihnen, Ihr)",
                    "it": "Forme di cortesia in tutto il testo (Sie, Ihnen, Ihr)",
                    "fr": "Vouvoiement dans tout le texte (Sie, Ihnen, Ihr)",
                    "pt": "Formas de Sie em todo o texto (Sie, Ihnen, Ihr)"
                  }
                },
                {
                  "text": {
                    "en": "Word count within the target range",
                    "es": "Número de palabras dentro del rango",
                    "it": "Numero di parole nell'intervallo previsto",
                    "fr": "Nombre de mots dans la fourchette demandée",
                    "pt": "Número de palavras dentro do intervalo"
                  },
                  "auto": "wordRange"
                }
              ],
              "model": "Sehr geehrter Herr Lindner,\n\nvielen Dank für die Einladung zum Essen am Freitag. Leider kann ich nicht pünktlich kommen, weil ich um 18 Uhr noch zum Zahnarzt muss. Das tut mir sehr leid. Ich bin aber spätestens um 19.45 Uhr im Restaurant. Bitte fangen Sie ruhig ohne mich an.\n\nMit freundlichen Grüßen\nAlex Martín"
            }
          }
        ]
      },
      "sprechen": {
        "prepMinutes": 15,
        "items": [
          {
            "id": "mk1-sp1",
            "part": 1,
            "topic": "neighbours",
            "difficulty": "medium",
            "title": {
              "en": "A film evening in the courtyard",
              "es": "Una noche de cine en el patio",
              "it": "Una serata di cinema in cortile",
              "fr": "Une soirée cinéma dans la cour",
              "pt": "Uma noite de cinema no pátio"
            },
            "situation": "In Ihr Haus sind in diesem Jahr viele neue Leute gezogen. Damit sich alle besser kennenlernen, möchten Sie im Sommer einen Filmabend im Hof machen. Planen Sie den Abend zusammen mit Ihrem Nachbarn.",
            "situationT": {
              "en": "Many new people have moved into your building this year. So that everyone gets to know each other better, you want to hold a film evening in the courtyard in summer. Plan the evening together with your neighbour.",
              "es": "Este año se ha mudado mucha gente nueva a tu edificio. Para que todos se conozcan mejor, queréis hacer en verano una noche de cine en el patio. Planifica la noche con tu vecino.",
              "it": "Quest'anno si sono trasferite molte persone nuove nel tuo palazzo. Perché tutti si conoscano meglio, in estate volete organizzare una serata di cinema in cortile. Pianifica la serata con il tuo vicino.",
              "fr": "Cette année, beaucoup de nouvelles personnes ont emménagé dans ton immeuble. Pour que tout le monde se connaisse mieux, vous voulez organiser en été une soirée cinéma dans la cour. Planifie la soirée avec ton voisin.",
              "pt": "Este ano mudou-se muita gente nova para o teu prédio. Para que todos se conheçam melhor, querem fazer no verão uma noite de cinema no pátio. Planeia a noite com o teu vizinho."
            },
            "points": ["An welchem Tag und um wie viel Uhr?", "Welcher Film?", "Technik und Stühle?", "Essen und Getränke?", "Und bei Regen?"],
            "starts": "partner",
            "partner": { "name": "Jonas", "gender": "male" },
            "turns": [
              {
                "text": "Hallo! Gut, dass wir uns treffen. Wir wollten doch den Filmabend im Hof planen. Wann passt es am besten? Ich denke an einen Abend im August. Was meinst du?",
                "audioSrc": "audio/mk1/s-1.mp3",
                "model": "Hallo Jonas! August finde ich gut, weil es dann abends noch warm ist. Ich schlage vor, dass wir einen Samstag nehmen, denn die meisten müssen am nächsten Tag nicht arbeiten. Wir könnten um neun Uhr beginnen, wenn es langsam dunkel wird."
              },
              {
                "text": "Ja, Samstag ist perfekt. Jetzt brauchen wir noch einen Film, der allen gefällt, auch den Kindern und den älteren Leuten. Hast du eine Idee?",
                "audioSrc": "audio/mk1/s-2.mp3",
                "model": "Das ist nicht so einfach. Wie wäre es mit einer lustigen Komödie, die auch Kinder verstehen? Wir könnten drei Filme vorschlagen, und alle dürfen abstimmen. Dann ist am Ende niemand enttäuscht. Was hältst du davon?"
              },
              {
                "text": "Abstimmen finde ich super. Dann müssen wir noch an die Technik denken. Ich habe einen Beamer, aber keine Leinwand. Und wo sollen die Leute sitzen?",
                "audioSrc": "audio/mk1/s-3.mp3",
                "model": "Toll, dass du einen Beamer hast! Statt einer Leinwand können wir ein großes weißes Tuch an die Wand hängen. So eins habe ich zu Hause. Und jeder bringt einfach einen Stuhl oder eine Decke mit. Kannst du die Technik vorher ausprobieren?"
              },
              {
                "text": "Klar, das mache ich am Tag davor. Und was ist mit Essen und Getränken? Ich möchte ehrlich gesagt nicht alles allein bezahlen.",
                "audioSrc": "audio/mk1/s-4.mp3",
                "model": "Das musst du auch nicht. Ich finde, jede Familie sollte etwas mitbringen, zum Beispiel Salat, Kuchen oder Saft. Ich könnte Popcorn machen, denn das gehört zum Kino. Wir hängen eine Liste im Treppenhaus auf, damit wir nicht zehn Kuchen haben."
              },
              {
                "text": "Gute Idee, dann hängt da auch gleich unsere Einladung. Eine Sache macht mir aber noch Sorgen: Was machen wir, wenn es regnet? Und kannst du am Schluss noch einmal sagen, wer was macht?",
                "audioSrc": "audio/mk1/s-5.mp3",
                "model": "Wenn es regnet, verschieben wir den Abend einfach um eine Woche. Also: Du kümmerst dich um den Beamer. Ich bringe das Tuch mit, mache Popcorn und schreibe heute noch die Einladung und die Liste. Bist du damit einverstanden?"
              }
            ],
            "closing": { "text": "Ja, so machen wir es. Das wird bestimmt ein schöner Abend. Danke dir und bis bald!", "audioSrc": "audio/mk1/s-end.mp3" }
          },
          {
            "id": "mk1-sp2",
            "part": 2,
            "topic": "family",
            "difficulty": "medium",
            "partner": { "name": "Jonas", "gender": "male" },
            "themes": [
              {
                "key": "a",
                "title": "Haustiere für Kinder?",
                "titleT": {
                  "en": "Pets for children?",
                  "es": "¿Mascotas para los niños?",
                  "it": "Animali domestici per i bambini?",
                  "fr": "Des animaux pour les enfants ?",
                  "pt": "Animais de estimação para as crianças?"
                },
                "ideas": [
                  "Hatten Sie als Kind ein Tier? Oder kennen Sie ein Kind, das eins hat?",
                  "Welche Tiere haben Familien in Ihrem Heimatland? Wo leben die Tiere?",
                  "Vorteile und Nachteile: Verantwortung, Zeit, Geld, Urlaub. Was denken Sie?"
                ],
                "model": [
                  "Guten Tag! Mein Thema heute heißt „Haustiere für Kinder?“. Zuerst erzähle ich, was ich selbst als Kind erlebt habe. Danach berichte ich, wie es in meinem Land ist. Dann nenne ich Argumente dafür und dagegen, und am Ende erfahren Sie, was ich darüber denke.",
                  "Als ich neun war, habe ich zum Geburtstag zwei Kaninchen bekommen. Am Anfang war ich total begeistert und habe sie jeden Tag gefüttert. Nach ein paar Monaten musste mich meine Mutter aber oft daran erinnern, den Stall sauber zu machen. Trotzdem war ich sehr traurig, als wir sie später abgeben mussten.",
                  "In meinem Heimatland Portugal haben viele Familien einen Hund oder eine Katze. Auf dem Land leben die Tiere oft draußen im Garten. In Lissabon wohnen die meisten Leute dagegen in kleinen Wohnungen, und manche Vermieter erlauben keine Tiere. Deshalb haben Kinder dort eher Fische oder einen Vogel.",
                  "Mit einem Tier übernehmen Kinder schon früh Verantwortung. Das ist für mich der größte Vorteil. Außerdem sind sie nicht allein, wenn die Eltern arbeiten. Ein Nachteil ist, dass Tiere Geld kosten und viel Zeit brauchen. Auch im Urlaub wird es schwierig. Ich finde Haustiere gut, aber nur, wenn die Eltern das Tier auch wirklich wollen.",
                  "Zusammenfassend kann ich sagen: Ein Tier ist kein Spielzeug, aber es kann ein toller Freund für ein Kind sein. Damit bin ich am Ende. Vielen Dank für Ihre Aufmerksamkeit. Ich beantworte jetzt gern Ihre Fragen."
                ],
                "questions": [
                  {
                    "from": "partner",
                    "text": "Danke, das war interessant! Ab welchem Alter sollte ein Kind deiner Meinung nach ein Tier bekommen?",
                    "audioSrc": "audio/mk1/s-a1.mp3",
                    "model": "Ich denke, ab ungefähr zehn Jahren. Dann kann ein Kind sein Tier schon allein füttern und versteht, dass es auch mal müde ist oder Angst hat. Kleinere Kinder brauchen immer die Hilfe von ihren Eltern."
                  },
                  {
                    "from": "examiner",
                    "text": "Vielen Dank für Ihren Vortrag. Was kann eine Familie machen, wenn das Kind plötzlich keine Lust mehr auf das Tier hat?",
                    "audioSrc": "audio/mk1/s-a2.mp3",
                    "model": "Dann müssen die Eltern mit dem Kind sprechen und feste Aufgaben verteilen. Zum Beispiel füttert das Kind den Hund morgens, und der Vater geht abends mit ihm raus. Wenn das nicht hilft, sollte man eine neue Familie für das Tier suchen. Das ist besser, als wenn es immer allein ist."
                  }
                ]
              },
              {
                "key": "b",
                "title": "Mehrere Generationen in einem Haus?",
                "titleT": {
                  "en": "Several generations in one house?",
                  "es": "¿Varias generaciones en una casa?",
                  "it": "Più generazioni in una casa?",
                  "fr": "Plusieurs générations sous un même toit ?",
                  "pt": "Várias gerações numa casa?"
                },
                "ideas": [
                  "Mit wem haben Sie als Kind zusammengewohnt? Wie war das?",
                  "Leben Großeltern, Eltern und Kinder in Ihrem Heimatland oft zusammen?",
                  "Vorteile und Nachteile: Hilfe im Alltag, Ruhe, Platz, Streit. Möchten Sie so wohnen?"
                ],
                "model": [
                  "Hallo und herzlich willkommen! Ich spreche heute über das Thema „Mehrere Generationen in einem Haus?“. Ich beginne mit meiner eigenen Erfahrung. Danach erzähle ich, wie man in meinem Land wohnt. Zuletzt vergleiche ich Vor- und Nachteile und sage, was mir besser gefällt.",
                  "Bis ich zwölf war, hat meine Oma bei uns gewohnt. Wenn ich aus der Schule gekommen bin, stand das Essen schon auf dem Tisch. Sie hat mir viele Geschichten von früher erzählt. Manchmal gab es aber auch Streit, weil sie den Fernseher immer sehr laut gemacht hat.",
                  "In meinem Heimatland Marokko ist es auf dem Land noch ganz normal, dass Großeltern, Eltern und Kinder zusammenleben. In den Städten ändert sich das langsam, weil die Wohnungen klein und teuer sind. Viele Familien wohnen dann aber in derselben Straße und essen am Freitag zusammen.",
                  "Dafür spricht, dass man sich gegenseitig hilft: Die Großeltern passen auf die Kinder auf, und die Jüngeren gehen für sie einkaufen. Außerdem spart man Geld. Dagegen spricht, dass man weniger Ruhe hat und oft Kompromisse machen muss. Ich würde gern in einem großen Haus wohnen, in dem jede Generation ihre eigene Wohnung hat.",
                  "Ich komme nun zum Schluss. Zusammenleben kann sehr schön sein, wenn jeder auch einen Platz für sich hat. Das war mein Vortrag. Ich bedanke mich fürs Zuhören und freue mich auf Ihre Fragen."
                ],
                "questions": [
                  {
                    "from": "partner",
                    "text": "Danke, das Thema finde ich spannend. Worüber streiten sich alte und junge Leute deiner Meinung nach am meisten?",
                    "audioSrc": "audio/mk1/s-b1.mp3",
                    "model": "Ich glaube, am meisten über Lärm und Ordnung. Jugendliche hören gern laute Musik, und ältere Leute brauchen oft mehr Ruhe. Wenn man zusammen ein paar Regeln macht, funktioniert es aber meistens gut."
                  },
                  {
                    "from": "examiner",
                    "text": "Vielen Dank. Manche älteren Menschen wohnen in einer Wohngemeinschaft mit anderen Senioren. Wie finden Sie das?",
                    "audioSrc": "audio/mk1/s-b2.mp3",
                    "model": "Das finde ich eine gute Lösung, vor allem für Leute, die keine Familie in der Nähe haben. Sie sind nicht allein und können sich die Arbeit teilen. Man muss sich aber gut verstehen, sonst wird es schwierig."
                  }
                ]
              }
            ],
            "talk": {
              "title": "Wie wichtig ist Pünktlichkeit?",
              "titleT": {
                "en": "How important is being on time?",
                "es": "¿Es importante la puntualidad?",
                "it": "Quanto è importante la puntualità?",
                "fr": "La ponctualité, est-ce important ?",
                "pt": "A pontualidade é importante?"
              },
              "text": "Hallo! Ich möchte heute über Pünktlichkeit sprechen. Ich selbst komme fast immer fünf Minuten zu früh, weil mein Vater das sehr wichtig fand. Meine beste Freundin ist ganz anders: Auf sie warte ich oft eine halbe Stunde. In Dänemark, wo ich aufgewachsen bin, soll man bei der Arbeit und auch bei Einladungen pünktlich sein. Nur bei einer großen Party ist es nicht so schlimm, wenn man später kommt. Für Pünktlichkeit spricht, dass niemand Zeit verliert und alle besser planen können. Dagegen spricht, dass man ständig auf die Uhr schaut und Stress hat. Ich finde, dass man im Beruf immer pünktlich sein sollte. Unter Freunden reicht es, wenn man kurz eine Nachricht schreibt. Danke, dass ihr mir zugehört habt!",
              "audioSrc": "audio/mk1/s-talk.mp3",
              "feedback": "Danke für deine Präsentation, Jonas. Das Beispiel mit deiner Freundin hat mir gut gefallen, weil ich auch so eine Freundin habe. Interessant fand ich, dass man in Dänemark auch bei Einladungen pünktlich sein soll.",
              "question": "Mich würde noch interessieren: Was sagst du deiner Freundin, wenn sie wieder einmal zu spät kommt?"
            }
          }
        ]
      }
    }
  ]
};
