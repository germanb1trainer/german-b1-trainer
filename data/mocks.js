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
    },
    {
      "id": "mk2",
      "title": { "en": "Mock exam 2", "es": "Simulacro 2", "it": "Simulazione 2", "fr": "Examen blanc 2", "pt": "Simulação 2" },
      "lesen": {
        "teile": [
          {
            "teil": 1,
            "minutes": 10,
            "task": "Lesen Sie den Blog und entscheiden Sie bei jeder Aussage: richtig oder falsch?",
            "example": { "type": "tf", "statement": "Finn wohnt ganz oben in einem Haus ohne Aufzug.", "correct": true },
            "items": [
              {
                "id": "mk2-l1",
                "title": {
                  "en": "Blog: a week with my sister's dog",
                  "es": "Blog: una semana con el perro de mi hermana",
                  "it": "Blog: una settimana con il cane di mia sorella",
                  "fr": "Blog : une semaine avec le chien de ma sœur",
                  "pt": "Blog: uma semana com o cão da minha irmã"
                },
                "topic": "family",
                "difficulty": "medium",
                "textType": "blog",
                "texts": [
                  {
                    "heading": "Finn schreibt: Mein Mitbewohner auf vier Beinen",
                    "body": "Samstag, 8. Oktober\n\nMeine Schwester bittet mich nicht oft um Hilfe. Als sie vorletzte Woche anrief, wusste ich also gleich, dass es wichtig war. Sie musste beruflich nach Lissabon, und ihr Hund konnte nicht mit. „Nur sieben Tage, Finn“, sagte sie. „Bruno schläft sowieso die meiste Zeit.“ Ich habe Ja gesagt, obwohl ich noch nie ein Haustier hatte. Und obwohl ich ganz oben im vierten Stock wohne, ohne Aufzug.\n\nDer erste Tag war eine Katastrophe. Ich war nur zehn Minuten beim Bäcker. Als ich zurückkam, lagen meine neuen Kopfhörer in kleinen Stücken auf dem Teppich. Bruno saß daneben und sah sehr zufrieden aus. Am Abend rief ich meine Schwester an. Sie lachte nur und meinte: „Dann war er noch nicht müde genug.“\n\nAlso bin ich am nächsten Morgen um sechs Uhr aufgestanden. Normalerweise sehe ich um diese Zeit höchstens mein Kopfkissen! Wir sind eine Stunde durch den Stadtpark gelaufen, und danach hat Bruno wirklich den ganzen Vormittag unter meinem Schreibtisch geschlafen. Ich arbeite ja von zu Hause aus, das war in dieser Woche ein großes Glück.\n\nWas mich am meisten überrascht hat: Mit einem Hund ist man nie allein. Seit drei Jahren jogge ich in diesem Park, und noch nie hat mich jemand angesprochen. Mit Bruno kannte ich nach vier Tagen schon sechs Leute, und natürlich auch die Namen ihrer Hunde. Eine ältere Dame, Frau Petersen, hat mir sogar gezeigt, wie man einem Hund beibringt, an der Straße stehen zu bleiben. Bei ihr hat es sofort geklappt. Bei mir leider nur, wenn ich ein Stück Käse in der Hand hatte.\n\nGestern hat meine Schwester Bruno wieder abgeholt. Er ist vor Freude fast die Treppe hinuntergefallen. Ich war auch froh, dass ich endlich wieder ausschlafen konnte. Trotzdem bin ich heute um sechs aufgewacht, und die Wohnung war so still, dass ich spazieren gegangen bin. Ganz allein, mit einem Stück Käse in der Jackentasche.\n\nEin eigener Hund? Nein, dafür bin ich zu oft unterwegs. Aber meine Schwester muss im Frühling wieder nach Lissabon. Ich habe ihr schon geschrieben, dass sie niemand anderen fragen soll.\n\nEuer Finn"
                  }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Finn hatte vorher keine Erfahrung mit eigenen Haustieren.",
                    "correct": true,
                    "explanation": {
                      "en": "*Ich habe Ja gesagt, obwohl ich noch nie ein Haustier hatte* – *obwohl* = although: he agreed even though a pet was something new for him.",
                      "es": "*Ich habe Ja gesagt, obwohl ich noch nie ein Haustier hatte*: *obwohl* = aunque: aceptó, aunque nunca había tenido una mascota.",
                      "it": "*Ich habe Ja gesagt, obwohl ich noch nie ein Haustier hatte*: *obwohl* = anche se: ha accettato, anche se non aveva mai avuto un animale.",
                      "fr": "*Ich habe Ja gesagt, obwohl ich noch nie ein Haustier hatte* : *obwohl* = bien que : il a accepté, bien qu'il n'ait jamais eu d'animal.",
                      "pt": "*Ich habe Ja gesagt, obwohl ich noch nie ein Haustier hatte*: *obwohl* = embora: aceitou, embora nunca tivesse tido um animal."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Finns Schwester ärgerte sich über die kaputten Kopfhörer.",
                    "correct": false,
                    "explanation": {
                      "en": "*Sie lachte nur und meinte* – she found it funny and explained that the dog needed more exercise.",
                      "es": "*Sie lachte nur und meinte*: le hizo gracia y le explicó que el perro necesitaba moverse más.",
                      "it": "*Sie lachte nur und meinte*: l'ha trovato divertente e ha spiegato che il cane doveva muoversi di più.",
                      "fr": "*Sie lachte nur und meinte* : elle a trouvé cela drôle et a expliqué que le chien devait bouger davantage.",
                      "pt": "*Sie lachte nur und meinte*: achou graça e explicou que o cão precisava de se mexer mais."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Tagsüber musste Finn den Hund allein lassen, weil er ins Büro ging.",
                    "correct": false,
                    "explanation": {
                      "en": "*Ich arbeite ja von zu Hause aus, das war in dieser Woche ein großes Glück* – he works from home, so the dog could sleep under his desk.",
                      "es": "*Ich arbeite ja von zu Hause aus, das war in dieser Woche ein großes Glück*: trabaja desde casa, así que el perro podía dormir debajo de su escritorio.",
                      "it": "*Ich arbeite ja von zu Hause aus, das war in dieser Woche ein großes Glück*: lavora da casa, quindi il cane poteva dormire sotto la sua scrivania.",
                      "fr": "*Ich arbeite ja von zu Hause aus, das war in dieser Woche ein großes Glück* : il travaille chez lui, le chien pouvait donc dormir sous son bureau.",
                      "pt": "*Ich arbeite ja von zu Hause aus, das war in dieser Woche ein großes Glück*: trabalha a partir de casa, por isso o cão podia dormir debaixo da secretária."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Durch Bruno lernte Finn im Park schnell Leute kennen.",
                    "correct": true,
                    "explanation": {
                      "en": "*Mit Bruno kannte ich nach vier Tagen schon sechs Leute* – before, nobody had spoken to him there in three years.",
                      "es": "*Mit Bruno kannte ich nach vier Tagen schon sechs Leute*: antes, en tres años, nadie había hablado con él allí.",
                      "it": "*Mit Bruno kannte ich nach vier Tagen schon sechs Leute*: prima, in tre anni, nessuno gli aveva mai parlato lì.",
                      "fr": "*Mit Bruno kannte ich nach vier Tagen schon sechs Leute* : avant, en trois ans, personne ne lui avait adressé la parole.",
                      "pt": "*Mit Bruno kannte ich nach vier Tagen schon sechs Leute*: antes, em três anos, ninguém tinha falado com ele ali."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Frau Petersen hatte bei der Übung mit Bruno mehr Erfolg als Finn.",
                    "correct": true,
                    "explanation": {
                      "en": "*Bei ihr hat es sofort geklappt* – *klappen* = to work out. With Finn the dog only obeyed when there was cheese.",
                      "es": "*Bei ihr hat es sofort geklappt*: *klappen* = salir bien. A Finn el perro solo le hacía caso si había queso.",
                      "it": "*Bei ihr hat es sofort geklappt*: *klappen* = riuscire. A Finn il cane ubbidiva solo se c'era del formaggio.",
                      "fr": "*Bei ihr hat es sofort geklappt* : *klappen* = marcher, réussir. Avec Finn, le chien n'obéissait que s'il y avait du fromage.",
                      "pt": "*Bei ihr hat es sofort geklappt*: *klappen* = resultar. Ao Finn o cão só obedecia quando havia queijo."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Finn überlegt, ob er sich bald selbst einen Hund kauft.",
                    "correct": false,
                    "explanation": {
                      "en": "*Nein, dafür bin ich zu oft unterwegs* – he only wants to look after Bruno again in spring.",
                      "es": "*Nein, dafür bin ich zu oft unterwegs*: solo quiere volver a cuidar de Bruno en primavera.",
                      "it": "*Nein, dafür bin ich zu oft unterwegs*: vuole soltanto occuparsi di nuovo di Bruno in primavera.",
                      "fr": "*Nein, dafür bin ich zu oft unterwegs* : il veut seulement garder Bruno à nouveau au printemps.",
                      "pt": "*Nein, dafür bin ich zu oft unterwegs*: só quer voltar a tomar conta do Bruno na primavera."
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
              "question": "Die Bienen leben …",
              "options": ["auf dem Dach der Schule.", "im Garten des Lehrers.", "neben dem Wochenmarkt."],
              "correct": 0
            },
            "items": [
              {
                "id": "mk2-l2a",
                "title": {
                  "en": "Newspaper: a sweet business on the school roof",
                  "es": "Prensa: un negocio dulce en el tejado del colegio",
                  "it": "Giornale: un dolce affare sul tetto della scuola",
                  "fr": "Presse : une affaire sucrée sur le toit de l'école",
                  "pt": "Imprensa: um negócio doce no telhado da escola"
                },
                "topic": "studies",
                "difficulty": "medium",
                "textType": "news",
                "texts": [
                  {
                    "heading": "Süßes Geschäft auf dem Schuldach",
                    "body": "Auf dem Dach der Gesamtschule in Lindheim leben rund 60.000 fleißige Mitarbeiterinnen. Sie arbeiten von früh bis spät, und niemand muss sie bezahlen: Es sind Bienen. Vor vier Jahren stellte der Biologielehrer Tarek Aydin dort den ersten Bienenstock auf, weil er im Unterricht nicht nur Bilder zeigen wollte. Inzwischen sind es drei.\n\nDen Honig verkaufen 14 Jugendliche aus der neunten und zehnten Klasse in ihrer eigenen kleinen Firma. Sie füllen ihn in Gläser, gestalten die Etiketten und stehen einmal im Monat auf dem Wochenmarkt. „Am Anfang haben wir jedes Glas zu billig verkauft“, erzählt die 16-jährige Emma, die sich um das Geld kümmert. „Die Gläser und Etiketten kosten ja auch etwas. Das hatten wir einfach vergessen.“\n\nHeute macht die Firma Gewinn. Die Hälfte davon geht an ein Kinderheim, mit dem Rest fahren die Jugendlichen am Ende des Schuljahres zusammen weg. Eine Note bekommen sie für ihre Arbeit nicht. Trotzdem gibt es jedes Jahr mehr Bewerbungen als freie Plätze."
                  }
                ],
                "questions": [
                  {
                    "type": "mc",
                    "question": "Der Text informiert über …",
                    "options": ["ein neues Schulfach für Jugendliche.", "einen Lehrer, der Honig verkauft.", "ein kleines Unternehmen von Schülern."],
                    "correct": 2,
                    "explanation": {
                      "en": "*Den Honig verkaufen 14 Jugendliche aus der neunten und zehnten Klasse in ihrer eigenen kleinen Firma* – the teacher only brought the bees; the pupils do the selling.",
                      "es": "*Den Honig verkaufen 14 Jugendliche aus der neunten und zehnten Klasse in ihrer eigenen kleinen Firma*: el profesor solo puso las abejas; quienes venden son los alumnos.",
                      "it": "*Den Honig verkaufen 14 Jugendliche aus der neunten und zehnten Klasse in ihrer eigenen kleinen Firma*: l'insegnante ha portato solo le api; a vendere sono gli studenti.",
                      "fr": "*Den Honig verkaufen 14 Jugendliche aus der neunten und zehnten Klasse in ihrer eigenen kleinen Firma* : le professeur a seulement installé les abeilles ; ce sont les élèves qui vendent.",
                      "pt": "*Den Honig verkaufen 14 Jugendliche aus der neunten und zehnten Klasse in ihrer eigenen kleinen Firma*: o professor só trouxe as abelhas; quem vende são os alunos."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Am Anfang hat die Firma …",
                    "options": ["beim Preis einen Fehler gemacht.", "zu wenig Honig für alle Kunden gehabt.", "die Gläser umsonst bekommen."],
                    "correct": 0,
                    "explanation": {
                      "en": "*Am Anfang haben wir jedes Glas zu billig verkauft* – they forgot that jars and labels cost money too.",
                      "es": "*Am Anfang haben wir jedes Glas zu billig verkauft*: se olvidaron de que los tarros y las etiquetas también cuestan dinero.",
                      "it": "*Am Anfang haben wir jedes Glas zu billig verkauft*: avevano dimenticato che anche i vasetti e le etichette costano.",
                      "fr": "*Am Anfang haben wir jedes Glas zu billig verkauft* : ils avaient oublié que les pots et les étiquettes coûtent aussi de l'argent.",
                      "pt": "*Am Anfang haben wir jedes Glas zu billig verkauft*: esqueceram-se de que os frascos e os rótulos também custam dinheiro."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Die Jugendlichen …",
                    "options": [
                      "bekommen für ihre Arbeit gute Noten.",
                      "bezahlen mit dem Geld auch eine Reise.",
                      "spenden ihren ganzen Gewinn einem Kinderheim."
                    ],
                    "correct": 1,
                    "explanation": {
                      "en": "*mit dem Rest fahren die Jugendlichen am Ende des Schuljahres zusammen weg* – only half of the profit (*Gewinn*) goes to the children's home, and there are no marks.",
                      "es": "*mit dem Rest fahren die Jugendlichen am Ende des Schuljahres zusammen weg*: solo la mitad de los beneficios (*Gewinn*) va al hogar infantil, y no hay notas.",
                      "it": "*mit dem Rest fahren die Jugendlichen am Ende des Schuljahres zusammen weg*: solo metà del guadagno (*Gewinn*) va alla casa per bambini, e non ci sono voti.",
                      "fr": "*mit dem Rest fahren die Jugendlichen am Ende des Schuljahres zusammen weg* : seule la moitié du bénéfice (*Gewinn*) va au foyer d'enfants, et il n'y a pas de notes.",
                      "pt": "*mit dem Rest fahren die Jugendlichen am Ende des Schuljahres zusammen weg*: só metade do lucro (*Gewinn*) vai para o lar de crianças, e não há notas."
                    }
                  }
                ]
              },
              {
                "id": "mk2-l2b",
                "title": {
                  "en": "Brochure: a night in the museum",
                  "es": "Folleto: una noche en el museo",
                  "it": "Opuscolo: una notte al museo",
                  "fr": "Brochure : une nuit au musée",
                  "pt": "Folheto: uma noite no museu"
                },
                "topic": "culture",
                "difficulty": "medium",
                "textType": "brochure",
                "texts": [
                  {
                    "heading": "Schlafen neben dem Mammut",
                    "body": "Wenn am Freitagabend die letzten Besucher nach Hause gehen, fängt im Naturmuseum Steinach für 25 Gäste das Abenteuer erst an. Zweimal im Monat dürfen Kinder zwischen 8 und 12 Jahren zusammen mit einem Erwachsenen im Museum übernachten. Geschlafen wird auf Matten auf dem Boden, gleich neben einem Mammut.\n\nZuerst geht es mit Taschenlampen durch die dunklen Räume. Dabei müssen die Kinder Fragen beantworten und Spuren finden. „Viele kennen das Museum schon vom Tag, aber im Dunkeln sehen sie ganz andere Dinge“, erklärt die Biologin Regula Frei, die den Abend leitet. Nach einem kleinen Imbiss wird noch eine Geschichte vorgelesen, und um elf Uhr ist Ruhe. Das klappt allerdings nicht immer.\n\nAm nächsten Morgen gibt es im Museumscafé ein Frühstück, das schon im Preis enthalten ist. Schlafsack und Kissen bringen die Gäste selbst mit. Wer möchte, darf danach kostenlos in der Ausstellung bleiben.\n\nDie Termine sind meist schon Monate vorher ausgebucht. Deshalb plant das Museum ab Januar eine dritte Nacht pro Monat, und zwar nur für Erwachsene."
                  }
                ],
                "questions": [
                  {
                    "type": "mc",
                    "question": "In dem Text wird … vorgestellt.",
                    "options": ["eine Führung für Schulklassen", "eine Nacht für Kinder mit Begleitung", "ein Hotel mit einem kleinen Museum"],
                    "correct": 1,
                    "explanation": {
                      "en": "*Zweimal im Monat dürfen Kinder zwischen 8 und 12 Jahren zusammen mit einem Erwachsenen im Museum übernachten* – *Begleitung* = a person who comes along, here an adult.",
                      "es": "*Zweimal im Monat dürfen Kinder zwischen 8 und 12 Jahren zusammen mit einem Erwachsenen im Museum übernachten*: *Begleitung* = acompañante, aquí una persona adulta.",
                      "it": "*Zweimal im Monat dürfen Kinder zwischen 8 und 12 Jahren zusammen mit einem Erwachsenen im Museum übernachten*: *Begleitung* = accompagnatore, qui una persona adulta.",
                      "fr": "*Zweimal im Monat dürfen Kinder zwischen 8 und 12 Jahren zusammen mit einem Erwachsenen im Museum übernachten* : *Begleitung* = accompagnateur, ici une personne adulte.",
                      "pt": "*Zweimal im Monat dürfen Kinder zwischen 8 und 12 Jahren zusammen mit einem Erwachsenen im Museum übernachten*: *Begleitung* = acompanhante, aqui uma pessoa adulta."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Frau Frei meint, dass die Kinder …",
                    "options": ["im Dunkeln schnell Angst bekommen.", "das Museum meistens noch nicht kennen.", "nachts etwas Neues entdecken."],
                    "correct": 2,
                    "explanation": {
                      "en": "*im Dunkeln sehen sie ganz andere Dinge* – many of them have already been there during the day.",
                      "es": "*im Dunkeln sehen sie ganz andere Dinge*: muchos ya han estado allí durante el día.",
                      "it": "*im Dunkeln sehen sie ganz andere Dinge*: molti ci sono già stati di giorno.",
                      "fr": "*im Dunkeln sehen sie ganz andere Dinge* : beaucoup y sont déjà venus pendant la journée.",
                      "pt": "*im Dunkeln sehen sie ganz andere Dinge*: muitos já lá estiveram durante o dia."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Ab Januar …",
                    "options": ["gibt es im Museum mehr Termine als jetzt.", "kostet das Frühstück extra.", "dürfen nur noch Erwachsene übernachten."],
                    "correct": 0,
                    "explanation": {
                      "en": "*Deshalb plant das Museum ab Januar eine dritte Nacht pro Monat* – only this extra night is for adults; the two children's nights stay.",
                      "es": "*Deshalb plant das Museum ab Januar eine dritte Nacht pro Monat*: solo esta noche adicional es para adultos; las dos noches infantiles se mantienen.",
                      "it": "*Deshalb plant das Museum ab Januar eine dritte Nacht pro Monat*: solo questa notte in più è per adulti; le due notti per bambini restano.",
                      "fr": "*Deshalb plant das Museum ab Januar eine dritte Nacht pro Monat* : seule cette nuit supplémentaire est pour les adultes ; les deux nuits pour enfants restent.",
                      "pt": "*Deshalb plant das Museum ab Januar eine dritte Nacht pro Monat*: só esta noite extra é para adultos; as duas noites para crianças mantêm-se."
                    }
                  }
                ]
              }
            ]
          },
          {
            "teil": 3,
            "minutes": 10,
            "task": "Suchen Sie zu jeder Situation die passende Anzeige (A–J). Jede Anzeige passt nur zu einer Situation, und B ist durch das Beispiel schon vergeben. Zu einer Situation passt keine Anzeige: Wählen Sie dort 0.",
            "intro": "Einige Ihrer Nachbarn brauchen Hilfe im Alltag und suchen einen passenden Service.",
            "example": { "type": "match", "statement": "Familie Winkler zieht nach Köln und möchte die Möbel nicht selbst tragen.", "correct": "B" },
            "items": [
              {
                "id": "mk2-l3",
                "title": {
                  "en": "Ads: help around the house",
                  "es": "Anuncios: ayuda en casa",
                  "it": "Annunci: aiuto in casa",
                  "fr": "Annonces : de l'aide à la maison",
                  "pt": "Anúncios: ajuda em casa"
                },
                "topic": "home",
                "difficulty": "medium",
                "textType": "ads",
                "texts": [
                  {
                    "label": "A",
                    "heading": "Fenster ohne Streifen",
                    "body": "Wir putzen Ihre Fenster, auch im sechsten Stock und bei schlechtem Wetter. Jedes Fenster kostet gleich viel, egal wie groß es ist. Leiter und Putzmittel bringen wir mit. Termine von Montag bis Samstag."
                  },
                  {
                    "label": "B",
                    "heading": "Umziehen ohne Stress",
                    "body": "Wir packen, tragen und fahren Ihre Sachen, in der Stadt und in ganz Deutschland. Auf Wunsch bauen wir Schränke ab und wieder auf. Rufen Sie uns an, der erste Besuch kostet nichts."
                  },
                  {
                    "label": "C",
                    "heading": "Nähstube Nadel und Faden",
                    "body": "Rock zu lang? Reißverschluss kaputt? Wir ändern und reparieren Ihre Kleidung, meist innerhalb von zwei Tagen. Brautkleider bringen Sie uns bitte mindestens vier Wochen vorher."
                  },
                  {
                    "label": "D",
                    "heading": "Ihr Einkauf kommt zu Ihnen",
                    "body": "Rufen Sie uns bis 10 Uhr an und sagen Sie, was Sie brauchen. Am Nachmittag bringen wir Ihnen Brot, Obst, Milch und vieles mehr bis an die Wohnungstür. Nur im Stadtgebiet."
                  },
                  {
                    "label": "E",
                    "heading": "Gärtnerei Grünberg",
                    "body": "Rasen mähen, Bäume schneiden, Blätter wegräumen: Wir kümmern uns um Ihren Garten, einmal oder das ganze Jahr. Im Herbst haben wir sehr viel zu tun, melden Sie sich also bitte früh."
                  },
                  {
                    "label": "F",
                    "heading": "Student hilft am Computer",
                    "body": "Das WLAN geht nicht, der Drucker streikt? Ich komme zu Ihnen nach Hause und erkläre alles in Ruhe, auch abends. Sie zahlen nur, wenn das Problem wirklich gelöst ist."
                  },
                  {
                    "label": "G",
                    "heading": "Schöne Ferien!",
                    "body": "Sie fahren weg? Ich schaue jeden zweiten Tag nach Ihrer Wohnung, leere den Briefkasten und gieße die Blumen. Tiere kann ich wegen einer Allergie leider nicht versorgen."
                  },
                  {
                    "label": "H",
                    "heading": "Malermeister Roth",
                    "body": "Frische Farbe für Ihre Wände! Wir streichen Wohnungen, Treppenhäuser und Büros. Wir arbeiten schnell und lassen alles sauber zurück. Die nächsten freien Termine haben wir erst wieder ab März."
                  },
                  {
                    "label": "I",
                    "heading": "Babysitter gesucht?",
                    "body": "Unsere 40 Babysitterinnen und Babysitter sind alle über 18 und haben einen Erste-Hilfe-Kurs gemacht. Wir finden auch kurzfristig jemanden für Sie, sogar noch am selben Abend."
                  },
                  {
                    "label": "J",
                    "heading": "Notdienst Wasser und Heizung",
                    "body": "Wasser im Keller? Heizung kalt? Wir sind Tag und Nacht für Sie da, auch an Feiertagen, und meistens in einer Stunde bei Ihnen. Nachts und sonntags kostet es etwas mehr."
                  }
                ],
                "matchNone": true,
                "questions": [
                  {
                    "type": "match",
                    "statement": "Frau Albrecht verreist für drei Wochen und macht sich Sorgen um ihre Pflanzen.",
                    "correct": "G",
                    "explanation": {
                      "en": "*Ich schaue jeden zweiten Tag nach Ihrer Wohnung, leere den Briefkasten und gieße die Blumen* – gardener E works in the garden, not in the flat of someone who is away.",
                      "es": "*Ich schaue jeden zweiten Tag nach Ihrer Wohnung, leere den Briefkasten und gieße die Blumen*: el jardinero E trabaja en el jardín, no en el piso de alguien que está de viaje.",
                      "it": "*Ich schaue jeden zweiten Tag nach Ihrer Wohnung, leere den Briefkasten und gieße die Blumen*: il giardiniere E lavora in giardino, non nell'appartamento di chi è in viaggio.",
                      "fr": "*Ich schaue jeden zweiten Tag nach Ihrer Wohnung, leere den Briefkasten und gieße die Blumen* : le jardinier E travaille au jardin, pas dans l'appartement de quelqu'un qui est parti.",
                      "pt": "*Ich schaue jeden zweiten Tag nach Ihrer Wohnung, leere den Briefkasten und gieße die Blumen*: o jardineiro E trabalha no jardim, não na casa de quem está fora."
                    }
                  },
                  {
                    "type": "match",
                    "statement": "Herr Nowak hat sich das Bein gebrochen und kann keine Lebensmittel besorgen.",
                    "correct": "D",
                    "explanation": {
                      "en": "*Am Nachmittag bringen wir Ihnen Brot, Obst, Milch und vieles mehr bis an die Wohnungstür* – *besorgen* = to get, to buy. This service does the shopping for him.",
                      "es": "*Am Nachmittag bringen wir Ihnen Brot, Obst, Milch und vieles mehr bis an die Wohnungstür*: *besorgen* = conseguir, comprar. Este servicio le hace la compra.",
                      "it": "*Am Nachmittag bringen wir Ihnen Brot, Obst, Milch und vieles mehr bis an die Wohnungstür*: *besorgen* = procurarsi, comprare. Questo servizio gli fa la spesa.",
                      "fr": "*Am Nachmittag bringen wir Ihnen Brot, Obst, Milch und vieles mehr bis an die Wohnungstür* : *besorgen* = se procurer, acheter. Ce service fait les courses pour lui.",
                      "pt": "*Am Nachmittag bringen wir Ihnen Brot, Obst, Milch und vieles mehr bis an die Wohnungstür*: *besorgen* = arranjar, comprar. Este serviço faz-lhe as compras."
                    }
                  },
                  {
                    "type": "match",
                    "statement": "Herr und Frau Brandt sind heute zum Essen eingeladen, aber ohne ihre Kinder.",
                    "correct": "I",
                    "explanation": {
                      "en": "*Wir finden auch kurzfristig jemanden für Sie, sogar noch am selben Abend* – *kurzfristig* = at short notice, which is important because the dinner is today.",
                      "es": "*Wir finden auch kurzfristig jemanden für Sie, sogar noch am selben Abend*: *kurzfristig* = con poca antelación; es importante porque la cena es hoy.",
                      "it": "*Wir finden auch kurzfristig jemanden für Sie, sogar noch am selben Abend*: *kurzfristig* = con poco preavviso; è importante perché la cena è oggi.",
                      "fr": "*Wir finden auch kurzfristig jemanden für Sie, sogar noch am selben Abend* : *kurzfristig* = au dernier moment ; c'est important, car le dîner a lieu aujourd'hui.",
                      "pt": "*Wir finden auch kurzfristig jemanden für Sie, sogar noch am selben Abend*: *kurzfristig* = em cima da hora; é importante porque o jantar é hoje."
                    }
                  },
                  {
                    "type": "match",
                    "statement": "Frau Simon sucht jemanden, der in den Ferien ihre Katze füttert.",
                    "correct": "0",
                    "explanation": {
                      "en": "*Tiere kann ich wegen einer Allergie leider nicht versorgen* – ad G looks after flats during the holidays, but not animals. No other ad fits.",
                      "es": "*Tiere kann ich wegen einer Allergie leider nicht versorgen*: el anuncio G cuida pisos en vacaciones, pero no animales. No encaja ningún otro anuncio.",
                      "it": "*Tiere kann ich wegen einer Allergie leider nicht versorgen*: l'annuncio G si occupa di case durante le ferie, ma non di animali. Nessun altro annuncio va bene.",
                      "fr": "*Tiere kann ich wegen einer Allergie leider nicht versorgen* : l'annonce G s'occupe des appartements pendant les vacances, mais pas des animaux. Aucune autre annonce ne convient.",
                      "pt": "*Tiere kann ich wegen einer Allergie leider nicht versorgen*: o anúncio G trata de casas nas férias, mas não de animais. Nenhum outro anúncio serve."
                    }
                  },
                  {
                    "type": "match",
                    "statement": "Bei Herrn Yilmaz ist am Sonntagmorgen plötzlich der Boden im Bad nass.",
                    "correct": "J",
                    "explanation": {
                      "en": "*Wir sind Tag und Nacht für Sie da, auch an Feiertagen* – only this service also comes on Sundays, although it costs a little more.",
                      "es": "*Wir sind Tag und Nacht für Sie da, auch an Feiertagen*: solo este servicio viene también los domingos, aunque cuesta un poco más.",
                      "it": "*Wir sind Tag und Nacht für Sie da, auch an Feiertagen*: solo questo servizio viene anche la domenica, anche se costa un po' di più.",
                      "fr": "*Wir sind Tag und Nacht für Sie da, auch an Feiertagen* : seul ce service vient aussi le dimanche, même si c'est un peu plus cher.",
                      "pt": "*Wir sind Tag und Nacht für Sie da, auch an Feiertagen*: só este serviço vem também ao domingo, embora custe um pouco mais."
                    }
                  },
                  {
                    "type": "match",
                    "statement": "Daniel braucht am Samstag seinen Anzug, aber die Hose ist ihm zu weit.",
                    "correct": "C",
                    "explanation": {
                      "en": "*Wir ändern und reparieren Ihre Kleidung, meist innerhalb von zwei Tagen* – *ändern* here = to alter clothes. The four weeks are only for wedding dresses.",
                      "es": "*Wir ändern und reparieren Ihre Kleidung, meist innerhalb von zwei Tagen*: *ändern* aquí = arreglar ropa. Las cuatro semanas son solo para vestidos de novia.",
                      "it": "*Wir ändern und reparieren Ihre Kleidung, meist innerhalb von zwei Tagen*: *ändern* qui = modificare vestiti. Le quattro settimane valgono solo per gli abiti da sposa.",
                      "fr": "*Wir ändern und reparieren Ihre Kleidung, meist innerhalb von zwei Tagen* : *ändern* ici = retoucher des vêtements. Les quatre semaines ne concernent que les robes de mariée.",
                      "pt": "*Wir ändern und reparieren Ihre Kleidung, meist innerhalb von zwei Tagen*: *ändern* aqui = arranjar roupa. As quatro semanas são só para vestidos de noiva."
                    }
                  },
                  {
                    "type": "match",
                    "statement": "Frau Kern hat einen neuen Laptop, kommt damit aber nicht ins Internet.",
                    "correct": "F",
                    "explanation": {
                      "en": "*Das WLAN geht nicht, der Drucker streikt?* – the student comes to her home. *streiken* (to go on strike) here = to refuse to work.",
                      "es": "*Das WLAN geht nicht, der Drucker streikt?*: el estudiante va a su casa. *streiken* (hacer huelga) aquí = no querer funcionar.",
                      "it": "*Das WLAN geht nicht, der Drucker streikt?*: lo studente va a casa sua. *streiken* (scioperare) qui = non voler funzionare.",
                      "fr": "*Das WLAN geht nicht, der Drucker streikt?* : l'étudiant vient chez elle. *streiken* (faire grève) ici = refuser de marcher.",
                      "pt": "*Das WLAN geht nicht, der Drucker streikt?*: o estudante vai a casa dela. *streiken* (fazer greve) aqui = não querer funcionar."
                    }
                  }
                ]
              }
            ]
          },
          {
            "teil": 4,
            "minutes": 15,
            "task": "Lesen Sie die Kommentare. Möchte die Person das Rauchen an diesen Orten verbieten? Wählen Sie ja oder nein.",
            "intro": "In einem Internetforum geht es um das Rauchen in Parks und auf den Terrassen von Restaurants. Soll man es dort verbieten?",
            "example": {
              "type": "yn",
              "statement": "Gudrun ist für ein Verbot.",
              "correct": false,
              "text": {
                "heading": "Gudrun, 63, Erfurt",
                "body": "Draußen ist doch genug Luft für alle. Wer den Rauch nicht mag, setzt sich eben an einen anderen Tisch. So haben wir das immer gemacht, und es hat gut funktioniert."
              }
            },
            "items": [
              {
                "id": "mk2-l4",
                "title": {
                  "en": "Readers' comments: no more smoking in parks and on terraces?",
                  "es": "Comentarios: ¿prohibir fumar en parques y terrazas?",
                  "it": "Commenti: vietare il fumo nei parchi e ai tavoli all'aperto?",
                  "fr": "Commentaires : interdire de fumer dans les parcs et en terrasse ?",
                  "pt": "Comentários: proibir fumar em parques e esplanadas?"
                },
                "topic": "health",
                "difficulty": "hard",
                "textType": "forum",
                "texts": [
                  {
                    "heading": "Patrick, 33, Linz",
                    "body": "Ich habe selbst nie geraucht, und der Geruch stört mich sogar im Freien. Aber langsam reicht es mir mit neuen Vorschriften. Erwachsene Menschen können doch miteinander reden. Wenn ich jemanden freundlich bitte, macht er seine Zigarette fast immer aus."
                  },
                  {
                    "heading": "Nadine, 38, Mainz",
                    "body": "Mit meinem kleinen Sohn bin ich jeden Tag im Park. Er findet dort mehr Zigarettenreste als Steine und steckt alles in den Mund. Schilder mit der Bitte um Rücksicht hängen da seit Jahren, gelesen hat sie wohl noch niemand. Ohne Strafen ändert sich da gar nichts."
                  },
                  {
                    "heading": "Stefan, 45, Zürich",
                    "body": "Ich rauche seit zwanzig Jahren, deshalb wundert ihr euch vielleicht über meine Meinung. Doch beim Essen möchte auch ich keinen Rauch in der Nase haben. Und je weniger Plätze es für uns gibt, desto leichter fällt es mir hoffentlich, endlich aufzuhören. Also, her mit der neuen Regel!"
                  },
                  {
                    "heading": "Melanie, 52, Bremen",
                    "body": "Ich habe ein kleines Café. Seit man drinnen nicht mehr rauchen darf, sitzen diese Gäste eben draußen, und zwar bei jedem Wetter. Wenn das auch noch wegfällt, bleiben sie zu Hause, und ich kann zumachen. Eine Ecke für Raucher, eine für Nichtraucher: Das genügt völlig."
                  },
                  {
                    "heading": "Karim, 24, Mannheim",
                    "body": "Viele sagen, an der frischen Luft ist das alles nicht so schlimm. Ich habe Asthma und merke das Gegenteil, auf der Wiese genauso wie im Straßencafé. In anderen Ländern gibt es solche Gesetze längst, und die Leute haben sich schnell daran gewöhnt. Worauf warten wir noch?"
                  },
                  {
                    "heading": "Ursula, 67, Salzburg",
                    "body": "Natürlich ist Rauchen ungesund, das weiß heute jedes Kind. Aber ungesund sind auch Alkohol, Zucker und zu wenig Bewegung. Soll das alles bald auch nicht mehr erlaubt sein? Man kann die Leute informieren und ihnen beim Aufhören helfen. Der Rest ist ihre Sache."
                  },
                  {
                    "heading": "Tobias, 29, Freiburg",
                    "body": "Früher fand ich die ganze Diskussion übertrieben. Dann hat letzten Sommer eine einzige Zigarette in unserem Stadtpark ein Feuer verursacht, weil alles so trocken war. Seitdem sehe ich das anders. Zu Hause kann jeder tun, was er will, aber in der Öffentlichkeit sollte damit Schluss sein."
                  }
                ],
                "questions": [
                  {
                    "type": "yn",
                    "statement": "Patrick ist für ein Verbot.",
                    "correct": false,
                    "explanation": {
                      "en": "*Aber langsam reicht es mir mit neuen Vorschriften* – smoke bothers him, but he would rather talk to people than have a new rule.",
                      "es": "*Aber langsam reicht es mir mit neuen Vorschriften*: el humo le molesta, pero prefiere hablar con la gente a tener una norma nueva.",
                      "it": "*Aber langsam reicht es mir mit neuen Vorschriften*: il fumo gli dà fastidio, ma preferisce parlare con le persone piuttosto che avere una nuova regola.",
                      "fr": "*Aber langsam reicht es mir mit neuen Vorschriften* : la fumée le dérange, mais il préfère parler aux gens plutôt que d'avoir une nouvelle règle.",
                      "pt": "*Aber langsam reicht es mir mit neuen Vorschriften*: o fumo incomoda-o, mas prefere falar com as pessoas a ter uma regra nova."
                    }
                  },
                  {
                    "type": "yn",
                    "statement": "Nadine ist für ein Verbot.",
                    "correct": true,
                    "explanation": {
                      "en": "*Ohne Strafen ändert sich da gar nichts* – friendly signs have not helped, so she wants a rule with fines (*Strafen*).",
                      "es": "*Ohne Strafen ändert sich da gar nichts*: los carteles amables no han servido, así que quiere una norma con multas (*Strafen*).",
                      "it": "*Ohne Strafen ändert sich da gar nichts*: i cartelli gentili non sono serviti, quindi vuole una regola con multe (*Strafen*).",
                      "fr": "*Ohne Strafen ändert sich da gar nichts* : les panneaux n'ont servi à rien, elle veut donc une règle avec des amendes (*Strafen*).",
                      "pt": "*Ohne Strafen ändert sich da gar nichts*: os avisos simpáticos não ajudaram, por isso quer uma regra com multas (*Strafen*)."
                    }
                  },
                  {
                    "type": "yn",
                    "statement": "Stefan ist für ein Verbot.",
                    "correct": true,
                    "explanation": {
                      "en": "*Also, her mit der neuen Regel!* – *her mit …* = bring it on, let's have it. He smokes himself but still wants the ban.",
                      "es": "*Also, her mit der neuen Regel!*: *her mit …* = ¡venga, que llegue ya! Él fuma, pero aun así quiere la prohibición.",
                      "it": "*Also, her mit der neuen Regel!*: *her mit …* = ben venga! Lui fuma, eppure vuole il divieto.",
                      "fr": "*Also, her mit der neuen Regel!* : *her mit …* = vivement, qu'elle arrive ! Il fume lui-même, mais il veut l'interdiction.",
                      "pt": "*Also, her mit der neuen Regel!*: *her mit …* = venha ela! Ele próprio fuma, mas quer a proibição."
                    }
                  },
                  {
                    "type": "yn",
                    "statement": "Melanie ist für ein Verbot.",
                    "correct": false,
                    "explanation": {
                      "en": "*Eine Ecke für Raucher, eine für Nichtraucher: Das genügt völlig* – she is afraid of losing guests and suggests separate areas instead.",
                      "es": "*Eine Ecke für Raucher, eine für Nichtraucher: Das genügt völlig*: teme perder clientes y propone, en su lugar, zonas separadas.",
                      "it": "*Eine Ecke für Raucher, eine für Nichtraucher: Das genügt völlig*: ha paura di perdere clienti e propone invece zone separate.",
                      "fr": "*Eine Ecke für Raucher, eine für Nichtraucher: Das genügt völlig* : elle a peur de perdre des clients et propose plutôt des espaces séparés.",
                      "pt": "*Eine Ecke für Raucher, eine für Nichtraucher: Das genügt völlig*: tem medo de perder clientes e propõe antes zonas separadas."
                    }
                  },
                  {
                    "type": "yn",
                    "statement": "Karim ist für ein Verbot.",
                    "correct": true,
                    "explanation": {
                      "en": "*Worauf warten wir noch?* – he praises other countries that already have such laws and wants the same here.",
                      "es": "*Worauf warten wir noch?*: elogia a otros países que ya tienen esas leyes y quiere lo mismo aquí.",
                      "it": "*Worauf warten wir noch?*: apprezza altri Paesi che hanno già queste leggi e vuole lo stesso qui.",
                      "fr": "*Worauf warten wir noch?* : il cite d'autres pays qui ont déjà ces lois et veut la même chose ici.",
                      "pt": "*Worauf warten wir noch?*: elogia outros países que já têm essas leis e quer o mesmo aqui."
                    }
                  },
                  {
                    "type": "yn",
                    "statement": "Ursula ist für ein Verbot.",
                    "correct": false,
                    "explanation": {
                      "en": "*Der Rest ist ihre Sache* – she is for information and help; whether they smoke is for people to decide.",
                      "es": "*Der Rest ist ihre Sache*: está a favor de informar y ayudar; si fuman o no, lo decide cada uno.",
                      "it": "*Der Rest ist ihre Sache*: è per l'informazione e l'aiuto; se fumare o no lo decide ognuno.",
                      "fr": "*Der Rest ist ihre Sache* : elle est pour l'information et l'aide ; fumer ou non, c'est à chacun de décider.",
                      "pt": "*Der Rest ist ihre Sache*: é a favor de informar e ajudar; se fumam ou não, cada um decide."
                    }
                  },
                  {
                    "type": "yn",
                    "statement": "Tobias ist für ein Verbot.",
                    "correct": true,
                    "explanation": {
                      "en": "*in der Öffentlichkeit sollte damit Schluss sein* – *damit ist Schluss* = it must stop. He changed his mind after the fire.",
                      "es": "*in der Öffentlichkeit sollte damit Schluss sein*: *damit ist Schluss* = se tiene que acabar. Cambió de opinión después del incendio.",
                      "it": "*in der Öffentlichkeit sollte damit Schluss sein*: *damit ist Schluss* = deve finire. Ha cambiato idea dopo l'incendio.",
                      "fr": "*in der Öffentlichkeit sollte damit Schluss sein* : *damit ist Schluss* = il faut que cela cesse. Il a changé d'avis après l'incendie.",
                      "pt": "*in der Öffentlichkeit sollte damit Schluss sein*: *damit ist Schluss* = tem de acabar. Mudou de opinião depois do incêndio."
                    }
                  }
                ]
              }
            ]
          },
          {
            "teil": 5,
            "minutes": 10,
            "task": "Lesen Sie die Aufgaben und die Platzordnung. Welche Lösung passt: a, b oder c?",
            "intro": "Sie möchten Ihren Urlaub auf dem Campingplatz „Am Fuchssee“ verbringen und lesen vorher die Platzordnung.",
            "items": [
              {
                "id": "mk2-l5",
                "title": {
                  "en": "Rules: the campsite by the lake",
                  "es": "Normas: el camping junto al lago",
                  "it": "Regolamento: il campeggio sul lago",
                  "fr": "Règlement : le camping au bord du lac",
                  "pt": "Regulamento: o parque de campismo junto ao lago"
                },
                "topic": "travel",
                "difficulty": "medium",
                "textType": "rules",
                "texts": [
                  {
                    "heading": "Platzordnung Camping „Am Fuchssee“",
                    "body": "**Ankunft und Abreise:** Am ersten Tag können Sie Ihren Platz ab 14 Uhr nutzen. Kommen Sie erst nach 20 Uhr, rufen Sie uns bitte vorher an, denn dann ist das Büro geschlossen. Am letzten Tag müssen die Plätze bis 11 Uhr frei sein. Wer länger bleibt, bezahlt einen weiteren Tag.\n\n**Ruhezeiten:** Von 13 bis 15 Uhr und von 22 bis 7 Uhr ist Ruhe. In dieser Zeit darf man auf dem Platz nicht Auto fahren, und die Einfahrt bleibt geschlossen. Ihr Auto können Sie dann auf dem Parkplatz vor dem Eingang abstellen.\n\n**Besuch:** Ihre Gäste sind herzlich willkommen. Bitte melden Sie sie im Büro an. Bis 22 Uhr ist der Besuch kostenlos. Wer über Nacht bleibt, zahlt den normalen Preis.\n\n**Hunde:** Pro Zelt oder Wohnwagen sind höchstens zwei Hunde erlaubt. Sie müssen auf dem ganzen Gelände an der Leine bleiben. Am Badestrand sind sie verboten; für sie gibt es eine eigene Badestelle hinter dem Bootshaus.\n\n**Feuer und Küche:** Offenes Feuer ist nur an der Feuerstelle am See erlaubt. Einen Gasgrill dürfen Sie auch neben Ihrem Zelt benutzen. In der Gemeinschaftsküche finden Sie Herde und Kühlschränke. Schreiben Sie bitte Ihren Namen auf Ihre Lebensmittel. Alles ohne Namen werfen wir montags weg.\n\n**Müll:** Bitte trennen Sie Ihren Müll und bringen Sie ihn zu den Containern am Ausgang. Alte Möbel oder kaputte Zelte gehören nicht hinein. Fragen Sie in diesem Fall im Büro."
                  }
                ],
                "questions": [
                  {
                    "type": "mc",
                    "question": "Wer am letzten Tag erst am Nachmittag abfährt, …",
                    "options": ["muss das vorher im Büro sagen.", "stellt sein Zelt auf einen anderen Platz.", "zahlt für einen Tag mehr."],
                    "correct": 2,
                    "explanation": {
                      "en": "*Wer länger bleibt, bezahlt einen weiteren Tag* – *ein weiterer Tag* = one more day. The place must be free by 11 a.m.",
                      "es": "*Wer länger bleibt, bezahlt einen weiteren Tag*: *ein weiterer Tag* = un día más. La plaza tiene que estar libre a las 11.",
                      "it": "*Wer länger bleibt, bezahlt einen weiteren Tag*: *ein weiterer Tag* = un altro giorno. Il posto deve essere libero entro le 11.",
                      "fr": "*Wer länger bleibt, bezahlt einen weiteren Tag* : *ein weiterer Tag* = un jour de plus. L'emplacement doit être libre à 11 heures.",
                      "pt": "*Wer länger bleibt, bezahlt einen weiteren Tag*: *ein weiterer Tag* = mais um dia. O lugar tem de estar livre até às 11h."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Wenn man erst um 23 Uhr mit dem Auto zurückkommt, …",
                    "options": ["fährt man langsam bis zum Zelt.", "parkt man vor dem Eingang.", "ruft man im Büro an."],
                    "correct": 1,
                    "explanation": {
                      "en": "*Ihr Auto können Sie dann auf dem Parkplatz vor dem Eingang abstellen* – from 10 p.m. nobody may drive on the campsite. You only phone on the day you arrive.",
                      "es": "*Ihr Auto können Sie dann auf dem Parkplatz vor dem Eingang abstellen*: a partir de las 22 h nadie puede circular por el camping. Solo se llama el día de la llegada.",
                      "it": "*Ihr Auto können Sie dann auf dem Parkplatz vor dem Eingang abstellen*: dalle 22 nessuno può guidare nel campeggio. Si telefona solo il giorno dell'arrivo.",
                      "fr": "*Ihr Auto können Sie dann auf dem Parkplatz vor dem Eingang abstellen* : à partir de 22 heures, on ne peut plus circuler dans le camping. On ne téléphone que le jour de l'arrivée.",
                      "pt": "*Ihr Auto können Sie dann auf dem Parkplatz vor dem Eingang abstellen*: a partir das 22h ninguém pode circular no parque. Só se telefona no dia da chegada."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Hunde …",
                    "options": ["dürfen nicht überall ins Wasser.", "sind nur im Wohnwagen erlaubt.", "müssen nur am Strand an die Leine."],
                    "correct": 0,
                    "explanation": {
                      "en": "*Am Badestrand sind sie verboten; für sie gibt es eine eigene Badestelle hinter dem Bootshaus* – they must be on a lead (*Leine*) everywhere on the site.",
                      "es": "*Am Badestrand sind sie verboten; für sie gibt es eine eigene Badestelle hinter dem Bootshaus*: tienen que ir con correa (*Leine*) en todo el recinto.",
                      "it": "*Am Badestrand sind sie verboten; für sie gibt es eine eigene Badestelle hinter dem Bootshaus*: devono stare al guinzaglio (*Leine*) in tutto il campeggio.",
                      "fr": "*Am Badestrand sind sie verboten; für sie gibt es eine eigene Badestelle hinter dem Bootshaus* : ils doivent être en laisse (*Leine*) sur tout le terrain.",
                      "pt": "*Am Badestrand sind sie verboten; für sie gibt es eine eigene Badestelle hinter dem Bootshaus*: têm de andar com trela (*Leine*) em todo o recinto."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "In der Gemeinschaftsküche …",
                    "options": ["kann man Lebensmittel kaufen.", "soll man seinen Namen auf das Essen schreiben.", "darf man am Montag nicht kochen."],
                    "correct": 1,
                    "explanation": {
                      "en": "*Schreiben Sie bitte Ihren Namen auf Ihre Lebensmittel* – food without a name is thrown away (*wegwerfen*) on Mondays.",
                      "es": "*Schreiben Sie bitte Ihren Namen auf Ihre Lebensmittel*: la comida sin nombre se tira (*wegwerfen*) los lunes.",
                      "it": "*Schreiben Sie bitte Ihren Namen auf Ihre Lebensmittel*: il cibo senza nome viene buttato via (*wegwerfen*) il lunedì.",
                      "fr": "*Schreiben Sie bitte Ihren Namen auf Ihre Lebensmittel* : la nourriture sans nom est jetée (*wegwerfen*) le lundi.",
                      "pt": "*Schreiben Sie bitte Ihren Namen auf Ihre Lebensmittel*: a comida sem nome é deitada fora (*wegwerfen*) às segundas-feiras."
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
                "id": "mk2-h1-1",
                "audioSrc": "audio/mk2/h1-1.mp3",
                "title": {
                  "en": "Voicemail from the kindergarten",
                  "es": "Mensaje de voz de la escuela infantil",
                  "it": "Messaggio in segreteria della scuola materna",
                  "fr": "Message vocal de l'école maternelle",
                  "pt": "Mensagem de voz do jardim de infância"
                },
                "topic": "family",
                "difficulty": "medium",
                "kind": "monologue",
                "situation": {
                  "en": "You hear a message on your voicemail.",
                  "es": "Escuchas un mensaje en el contestador.",
                  "it": "Ascolti un messaggio in segreteria.",
                  "fr": "Tu écoutes un message sur ton répondeur.",
                  "pt": "Ouves uma mensagem no atendedor de chamadas."
                },
                "speakers": [{ "name": "Frau Thiel", "gender": "female" }],
                "script": [
                  {
                    "speaker": "Frau Thiel",
                    "text": "Guten Tag, Herr Krüger, hier spricht Silke Thiel vom Kindergarten Regenbogen. Keine Sorge, Ihrer Tochter geht es gut!"
                  },
                  {
                    "speaker": "Frau Thiel",
                    "text": "Es geht um unseren Ausflug in den Wildpark. Wir wollten ja am Mittwoch fahren, aber für diesen Tag ist starker Regen gemeldet. Deshalb machen wir den Ausflug erst am Donnerstag."
                  },
                  {
                    "speaker": "Frau Thiel",
                    "text": "Bitte bringen Sie Lena dann schon um Viertel vor acht, denn der Bus wartet nicht. Mittagessen bekommen die Kinder im Park, geben Sie ihr also nur etwas zu trinken mit."
                  },
                  {
                    "speaker": "Frau Thiel",
                    "text": "Und noch etwas: Wir suchen jemanden, der uns begleitet. Hätten Sie vielleicht Zeit? Dann rufen Sie mich doch bitte zurück!"
                  }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Der Ausflug findet einen Tag später statt.",
                    "correct": true,
                    "explanation": {
                      "en": "*Deshalb machen wir den Ausflug erst am Donnerstag* – it was planned for Wednesday, but the forecast is bad.",
                      "es": "*Deshalb machen wir den Ausflug erst am Donnerstag*: estaba previsto para el miércoles, pero dan mal tiempo.",
                      "it": "*Deshalb machen wir den Ausflug erst am Donnerstag*: era previsto per mercoledì, ma le previsioni sono brutte.",
                      "fr": "*Deshalb machen wir den Ausflug erst am Donnerstag* : elle était prévue mercredi, mais la météo est mauvaise.",
                      "pt": "*Deshalb machen wir den Ausflug erst am Donnerstag*: estava marcado para quarta-feira, mas a previsão é de mau tempo."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Lena braucht für den Ausflug …",
                    "options": ["ein Mittagessen.", "ein Getränk.", "eine Fahrkarte."],
                    "correct": 1,
                    "explanation": {
                      "en": "*geben Sie ihr also nur etwas zu trinken mit* – the children get lunch at the park.",
                      "es": "*geben Sie ihr also nur etwas zu trinken mit*: los niños comen en el parque.",
                      "it": "*geben Sie ihr also nur etwas zu trinken mit*: i bambini pranzano nel parco.",
                      "fr": "*geben Sie ihr also nur etwas zu trinken mit* : les enfants déjeunent au parc.",
                      "pt": "*geben Sie ihr also nur etwas zu trinken mit*: as crianças almoçam no parque."
                    }
                  }
                ]
              },
              {
                "id": "mk2-h1-2",
                "audioSrc": "audio/mk2/h1-2.mp3",
                "title": {
                  "en": "Announcement at the zoo",
                  "es": "Aviso en el zoo",
                  "it": "Annuncio allo zoo",
                  "fr": "Annonce au zoo",
                  "pt": "Aviso no jardim zoológico"
                },
                "topic": "free-time",
                "difficulty": "medium",
                "kind": "monologue",
                "situation": {
                  "en": "You are at the zoo and hear an announcement.",
                  "es": "Estás en el zoo y oyes un aviso.",
                  "it": "Sei allo zoo e senti un annuncio.",
                  "fr": "Tu es au zoo et tu entends une annonce.",
                  "pt": "Estás no jardim zoológico e ouves um aviso."
                },
                "speakers": [{ "name": "Durchsage", "gender": "male" }],
                "script": [
                  {
                    "speaker": "Durchsage",
                    "text": "Liebe Besucherinnen und Besucher, wir haben eine Information zu unserem Programm: Die Fütterung der Seelöwen beginnt heute nicht um drei, sondern erst um halb vier."
                  },
                  {
                    "speaker": "Durchsage",
                    "text": "Der Grund ist sehr erfreulich: Bei den Seelöwen ist gestern ein Baby auf die Welt gekommen, und unsere Tierärztin möchte es vorher noch untersuchen."
                  },
                  { "speaker": "Durchsage", "text": "Das Affenhaus bleibt heute wegen Bauarbeiten leider den ganzen Tag geschlossen." },
                  {
                    "speaker": "Durchsage",
                    "text": "Außerdem suchen wir die Eltern von Paul. Er ist fünf Jahre alt, trägt eine gelbe Mütze und wartet am Kiosk neben dem Spielplatz auf Sie."
                  },
                  { "speaker": "Durchsage", "text": "Unser Zoo schließt um 18 Uhr. Wir wünschen Ihnen noch einen schönen Nachmittag!" }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Die Seelöwen werden heute früher gefüttert als sonst.",
                    "correct": false,
                    "explanation": {
                      "en": "*nicht um drei, sondern erst um halb vier* – that is half an hour later.",
                      "es": "*nicht um drei, sondern erst um halb vier*: es decir, media hora más tarde.",
                      "it": "*nicht um drei, sondern erst um halb vier*: cioè mezz'ora più tardi.",
                      "fr": "*nicht um drei, sondern erst um halb vier* : c'est-à-dire une demi-heure plus tard.",
                      "pt": "*nicht um drei, sondern erst um halb vier*: ou seja, meia hora mais tarde."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Das Affenhaus …",
                    "options": ["öffnet um halb vier.", "ist neben dem Spielplatz.", "kann man heute nicht besuchen."],
                    "correct": 2,
                    "explanation": {
                      "en": "*Das Affenhaus bleibt heute wegen Bauarbeiten leider den ganzen Tag geschlossen* – it is the kiosk that is next to the playground.",
                      "es": "*Das Affenhaus bleibt heute wegen Bauarbeiten leider den ganzen Tag geschlossen*: lo que está junto al parque infantil es el quiosco.",
                      "it": "*Das Affenhaus bleibt heute wegen Bauarbeiten leider den ganzen Tag geschlossen*: accanto al parco giochi c'è il chiosco.",
                      "fr": "*Das Affenhaus bleibt heute wegen Bauarbeiten leider den ganzen Tag geschlossen* : c'est le kiosque qui se trouve à côté de l'aire de jeux.",
                      "pt": "*Das Affenhaus bleibt heute wegen Bauarbeiten leider den ganzen Tag geschlossen*: o que fica ao lado do parque infantil é o quiosque."
                    }
                  }
                ]
              },
              {
                "id": "mk2-h1-3",
                "audioSrc": "audio/mk2/h1-3.mp3",
                "title": {
                  "en": "Radio: the closed bridge",
                  "es": "Radio: el puente cortado",
                  "it": "Radio: il ponte chiuso",
                  "fr": "Radio : le pont fermé",
                  "pt": "Rádio: a ponte fechada"
                },
                "topic": "mobility",
                "difficulty": "medium",
                "kind": "monologue",
                "situation": {
                  "en": "You hear some information on local radio.",
                  "es": "Escuchas una información en la radio local.",
                  "it": "Ascolti un'informazione alla radio locale.",
                  "fr": "Tu entends une information à la radio locale.",
                  "pt": "Ouves uma informação na rádio local."
                },
                "speakers": [{ "name": "Radiosprecherin", "gender": "female" }],
                "script": [
                  {
                    "speaker": "Radiosprecherin",
                    "text": "Guten Morgen! Wer heute durch die Innenstadt möchte, braucht etwas Geduld. Die Schillerbrücke ist bis Freitagabend für Autos gesperrt."
                  },
                  {
                    "speaker": "Radiosprecherin",
                    "text": "Diesmal ist aber keine Baustelle schuld: Auf der Brücke wird ein Krimi fürs Fernsehen gedreht!"
                  },
                  {
                    "speaker": "Radiosprecherin",
                    "text": "Autofahrer nehmen am besten die Hafenbrücke. Dort ist allerdings viel Verkehr, planen Sie also zwanzig Minuten mehr ein."
                  },
                  {
                    "speaker": "Radiosprecherin",
                    "text": "Fußgänger und Radfahrer dürfen weiter über die Schillerbrücke, müssen aber manchmal kurz warten."
                  },
                  {
                    "speaker": "Radiosprecherin",
                    "text": "Und wenn Sie immer schon einmal ins Fernsehen wollten: Die Filmfirma sucht für morgen noch Leute mit Regenschirm. Rufen Sie uns einfach an!"
                  }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Auf der Schillerbrücke entsteht gerade ein Film.",
                    "correct": true,
                    "explanation": {
                      "en": "*Auf der Brücke wird ein Krimi fürs Fernsehen gedreht!* – *einen Film drehen* = to shoot a film.",
                      "es": "*Auf der Brücke wird ein Krimi fürs Fernsehen gedreht!*: *einen Film drehen* = rodar una película.",
                      "it": "*Auf der Brücke wird ein Krimi fürs Fernsehen gedreht!*: *einen Film drehen* = girare un film.",
                      "fr": "*Auf der Brücke wird ein Krimi fürs Fernsehen gedreht!* : *einen Film drehen* = tourner un film.",
                      "pt": "*Auf der Brücke wird ein Krimi fürs Fernsehen gedreht!*: *einen Film drehen* = rodar um filme."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Über die Schillerbrücke kommt man zurzeit …",
                    "options": ["zu Fuß oder mit dem Rad.", "mit dem Auto nur am Abend.", "überhaupt nicht."],
                    "correct": 0,
                    "explanation": {
                      "en": "*Fußgänger und Radfahrer dürfen weiter über die Schillerbrücke* – only cars have to take another bridge until Friday evening.",
                      "es": "*Fußgänger und Radfahrer dürfen weiter über die Schillerbrücke*: solo los coches tienen que ir por otro puente hasta el viernes por la noche.",
                      "it": "*Fußgänger und Radfahrer dürfen weiter über die Schillerbrücke*: solo le auto devono usare un altro ponte fino a venerdì sera.",
                      "fr": "*Fußgänger und Radfahrer dürfen weiter über die Schillerbrücke* : seules les voitures doivent prendre un autre pont jusqu'à vendredi soir.",
                      "pt": "*Fußgänger und Radfahrer dürfen weiter über die Schillerbrücke*: só os carros têm de ir por outra ponte até sexta-feira à noite."
                    }
                  }
                ]
              },
              {
                "id": "mk2-h1-4",
                "audioSrc": "audio/mk2/h1-4.mp3",
                "title": {
                  "en": "Voicemail from a friend: the concert",
                  "es": "Mensaje de un amigo: el concierto",
                  "it": "Messaggio di un amico: il concerto",
                  "fr": "Message d'un ami : le concert",
                  "pt": "Mensagem de um amigo: o concerto"
                },
                "topic": "culture",
                "difficulty": "medium",
                "kind": "monologue",
                "situation": {
                  "en": "You hear a message on your voicemail.",
                  "es": "Escuchas un mensaje en el contestador.",
                  "it": "Ascolti un messaggio in segreteria.",
                  "fr": "Tu écoutes un message sur ton répondeur.",
                  "pt": "Ouves uma mensagem no atendedor de chamadas."
                },
                "speakers": [{ "name": "Timo", "gender": "male" }],
                "script": [
                  {
                    "speaker": "Timo",
                    "text": "Hallo Sandra, hier ist Timo. Es geht um das Konzert am Samstag. Ich habe eine schlechte und eine gute Nachricht."
                  },
                  {
                    "speaker": "Timo",
                    "text": "Die schlechte zuerst: Im Internet gibt es nur noch Stehplätze, und die kosten 38 Euro. Das ist mir zu teuer."
                  },
                  {
                    "speaker": "Timo",
                    "text": "Und jetzt die gute: Meine Cousine arbeitet in der Konzerthalle und kann uns zwei Sitzplätze für 25 Euro besorgen. Sie muss es aber heute noch wissen. Ich nehme auf jeden Fall einen. Und du?"
                  },
                  {
                    "speaker": "Timo",
                    "text": "Schreib mir bitte kurz eine Nachricht. Anrufen kannst du mich nicht, ich gehe nämlich gleich ins Kino. Ach ja, am Samstag hole ich dich gern mit dem Auto ab. Bis dann!"
                  }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Karten für das Konzert gibt es nur noch bei Timos Cousine.",
                    "correct": false,
                    "explanation": {
                      "en": "*Im Internet gibt es nur noch Stehplätze, und die kosten 38 Euro* – so you can still buy tickets online, but they are too expensive for Timo.",
                      "es": "*Im Internet gibt es nur noch Stehplätze, und die kosten 38 Euro*: así que en internet todavía quedan entradas, pero a Timo le parecen caras.",
                      "it": "*Im Internet gibt es nur noch Stehplätze, und die kosten 38 Euro*: quindi in internet ci sono ancora biglietti, ma per Timo costano troppo.",
                      "fr": "*Im Internet gibt es nur noch Stehplätze, und die kosten 38 Euro* : on peut donc encore acheter des billets en ligne, mais Timo les trouve trop chers.",
                      "pt": "*Im Internet gibt es nur noch Stehplätze, und die kosten 38 Euro*: portanto ainda há bilhetes na internet, mas o Timo acha-os caros."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Sandra soll Timo …",
                    "options": ["noch heute schreiben.", "nach dem Kino anrufen.", "am Samstag abholen."],
                    "correct": 0,
                    "explanation": {
                      "en": "*Schreib mir bitte kurz eine Nachricht* – his cousin needs the answer today. It is Timo who will pick Sandra up.",
                      "es": "*Schreib mir bitte kurz eine Nachricht*: su prima necesita la respuesta hoy. Es Timo quien recogerá a Sandra.",
                      "it": "*Schreib mir bitte kurz eine Nachricht*: sua cugina ha bisogno della risposta oggi. È Timo che passerà a prendere Sandra.",
                      "fr": "*Schreib mir bitte kurz eine Nachricht* : sa cousine a besoin de la réponse aujourd'hui. C'est Timo qui ira chercher Sandra.",
                      "pt": "*Schreib mir bitte kurz eine Nachricht*: a prima precisa da resposta hoje. É o Timo que vai buscar a Sandra."
                    }
                  }
                ]
              },
              {
                "id": "mk2-h1-5",
                "audioSrc": "audio/mk2/h1-5.mp3",
                "title": {
                  "en": "Answering machine: the dentist is on holiday",
                  "es": "Contestador: el dentista está de vacaciones",
                  "it": "Segreteria telefonica: il dentista è in ferie",
                  "fr": "Répondeur : le dentiste est en vacances",
                  "pt": "Atendedor de chamadas: o dentista está de férias"
                },
                "topic": "health",
                "difficulty": "medium",
                "kind": "monologue",
                "situation": {
                  "en": "You call your dentist and hear a recorded message.",
                  "es": "Llamas a tu dentista y oyes un mensaje grabado.",
                  "it": "Chiami il tuo dentista e senti un messaggio registrato.",
                  "fr": "Tu appelles ton dentiste et tu entends un message enregistré.",
                  "pt": "Ligas para o teu dentista e ouves uma mensagem gravada."
                },
                "speakers": [{ "name": "Ansage", "gender": "female" }],
                "script": [
                  {
                    "speaker": "Ansage",
                    "text": "Guten Tag, Sie sind mit der Zahnarztpraxis Doktor Wieland verbunden. Vom fünften bis zum neunzehnten August machen wir Urlaub. Danach sind wir wieder wie gewohnt für Sie da."
                  },
                  {
                    "speaker": "Ansage",
                    "text": "Wenn Sie in dieser Zeit starke Schmerzen haben, hilft Ihnen die Praxis Doktor Kaya in der Bahnhofstraße. Dort brauchen Sie keinen Termin, müssen aber vielleicht etwas warten."
                  },
                  {
                    "speaker": "Ansage",
                    "text": "Sie möchten einen Termin verschieben oder haben eine Frage zu Ihrer Rechnung? Dann schicken Sie uns bitte eine E-Mail."
                  },
                  {
                    "speaker": "Ansage",
                    "text": "Nachrichten auf diesem Anrufbeantworter können wir im Moment leider nicht abhören. Wir wünschen Ihnen einen schönen Sommer!"
                  }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Bei starken Schmerzen soll man eine Nachricht auf den Anrufbeantworter sprechen.",
                    "correct": false,
                    "explanation": {
                      "en": "*hilft Ihnen die Praxis Doktor Kaya in der Bahnhofstraße* – nobody listens to the answering machine during the holiday.",
                      "es": "*hilft Ihnen die Praxis Doktor Kaya in der Bahnhofstraße*: durante las vacaciones nadie escucha el contestador.",
                      "it": "*hilft Ihnen die Praxis Doktor Kaya in der Bahnhofstraße*: durante le ferie nessuno ascolta la segreteria.",
                      "fr": "*hilft Ihnen die Praxis Doktor Kaya in der Bahnhofstraße* : pendant les vacances, personne n'écoute le répondeur.",
                      "pt": "*hilft Ihnen die Praxis Doktor Kaya in der Bahnhofstraße*: durante as férias ninguém ouve o atendedor."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Wer einen Termin ändern möchte, …",
                    "options": ["geht in die Bahnhofstraße.", "schreibt eine E-Mail.", "ruft nach dem Urlaub an."],
                    "correct": 1,
                    "explanation": {
                      "en": "*Dann schicken Sie uns bitte eine E-Mail* – *einen Termin verschieben* = to move an appointment to another day.",
                      "es": "*Dann schicken Sie uns bitte eine E-Mail*: *einen Termin verschieben* = cambiar una cita a otro día.",
                      "it": "*Dann schicken Sie uns bitte eine E-Mail*: *einen Termin verschieben* = spostare un appuntamento a un altro giorno.",
                      "fr": "*Dann schicken Sie uns bitte eine E-Mail* : *einen Termin verschieben* = déplacer un rendez-vous à un autre jour.",
                      "pt": "*Dann schicken Sie uns bitte eine E-Mail*: *einen Termin verschieben* = mudar uma consulta para outro dia."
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
            "intro": "Sie sind auf einem Elternabend. Ein Lehrer informiert über die Klassenfahrt.",
            "items": [
              {
                "id": "mk2-h2",
                "audioSrc": "audio/mk2/h2.mp3",
                "title": {
                  "en": "Parents' evening: the class trip to the North Sea",
                  "es": "Reunión de padres: el viaje de clase al mar del Norte",
                  "it": "Riunione dei genitori: la gita scolastica al Mare del Nord",
                  "fr": "Réunion de parents : le voyage de classe à la mer du Nord",
                  "pt": "Reunião de pais: a viagem da turma ao mar do Norte"
                },
                "topic": "travel",
                "difficulty": "hard",
                "kind": "monologue",
                "situation": {
                  "en": "You are at a parents' evening. A teacher gives information about the class trip.",
                  "es": "Estás en una reunión de padres. Un profesor informa sobre el viaje de la clase.",
                  "it": "Sei a una riunione dei genitori. Un insegnante informa sulla gita scolastica.",
                  "fr": "Tu es à une réunion de parents. Un professeur donne des informations sur le voyage de classe.",
                  "pt": "Estás numa reunião de pais. Um professor dá informações sobre a viagem da turma."
                },
                "speakers": [{ "name": "Herr Reuter", "gender": "male" }],
                "script": [
                  {
                    "speaker": "Herr Reuter",
                    "text": "Guten Abend, liebe Eltern! Schön, dass so viele von Ihnen gekommen sind, obwohl heute Abend Fußball im Fernsehen läuft. Für alle, die mich noch nicht kennen: Mein Name ist Axel Reuter, ich unterrichte in der 6b Sport und Erdkunde. Ich vertrete heute Frau Lang, die Klassenlehrerin. Sie ist leider krank, aber wir haben alles gemeinsam vorbereitet."
                  },
                  {
                    "speaker": "Herr Reuter",
                    "text": "Wie Sie wissen, fährt die 6b im Juni für fünf Tage an die Nordsee, auf eine kleine Insel. Eigentlich wollten wir wieder mit dem Zug fahren. Aber mit dreimal Umsteigen und den vielen Koffern war das im letzten Jahr sehr anstrengend. Deshalb nehmen wir diesmal einen Bus, der uns direkt bis zum Schiff bringt. Wir treffen uns am Montag um sechs Uhr morgens hinter der Sporthalle. Ja, ich weiß, das ist früh!"
                  },
                  {
                    "speaker": "Herr Reuter",
                    "text": "Wir wohnen in einer Jugendherberge, zehn Minuten vom Strand entfernt. Die Kinder schlafen in Zimmern mit vier oder sechs Betten. Wer mit wem in ein Zimmer kommt, haben sie schon selbst entschieden. Das ging besser, als wir gedacht hatten."
                  },
                  {
                    "speaker": "Herr Reuter",
                    "text": "Nun zum Programm: Am Dienstag wandern wir mit einer Biologin am Meer entlang. Am Mittwoch leihen wir Fahrräder aus und fahren einmal um die Insel. Und am Donnerstag, darauf freuen sich die Kinder am meisten, drehen sie in kleinen Gruppen selbst einen kurzen Film über die Insel. Die Ergebnisse zeigen wir Ihnen dann nach der Reise hier in der Schule."
                  },
                  {
                    "speaker": "Herr Reuter",
                    "text": "Jetzt zu einem schwierigen Thema: dem Handy. Im letzten Jahr haben einige Kinder bis zwei Uhr nachts gespielt und waren am nächsten Tag todmüde. Ganz verbieten wollen wir die Handys nicht. Aber wir sammeln sie jeden Abend um acht ein, und nach dem Frühstück bekommen die Kinder sie zurück. Bitte rufen Sie abends also nicht an. Wenn etwas passiert, melden wir uns sofort bei Ihnen."
                  },
                  {
                    "speaker": "Herr Reuter",
                    "text": "Was gehört in den Koffer? Eine Liste bekommen Sie gleich von mir. Am wichtigsten sind feste Schuhe und eine Jacke gegen den Regen, denn an der Nordsee kann sich das Wetter jede Stunde ändern. Bettwäsche brauchen Sie nicht einzupacken, die gibt es dort."
                  },
                  {
                    "speaker": "Herr Reuter",
                    "text": "Die Fahrt kostet 240 Euro pro Kind. Bitte überweisen Sie das Geld bis Ende April. Wenn das für Sie im Moment schwierig ist, sprechen Sie ruhig mit mir, wir finden eine Lösung."
                  },
                  {
                    "speaker": "Herr Reuter",
                    "text": "Eine Bitte habe ich noch: Wir suchen eine Mutter oder einen Vater, der mitfährt und uns bei den Fahrrädern hilft. Wer Lust auf eine Woche Nordsee hat, kommt bitte nachher zu mir. Kuchen backen müssen Sie dieses Mal nicht!"
                  },
                  { "speaker": "Herr Reuter", "text": "So, und jetzt beantworte ich gern Ihre Fragen." }
                ],
                "questions": [
                  {
                    "type": "mc",
                    "question": "Herr Reuter …",
                    "options": ["spricht heute für eine Kollegin.", "ist der Klassenlehrer der 6b.", "war letzte Woche krank."],
                    "correct": 0,
                    "explanation": {
                      "en": "*Ich vertrete heute Frau Lang, die Klassenlehrerin* – *jemanden vertreten* = to stand in for somebody. She is the one who is ill.",
                      "es": "*Ich vertrete heute Frau Lang, die Klassenlehrerin*: *jemanden vertreten* = sustituir a alguien. La que está enferma es ella.",
                      "it": "*Ich vertrete heute Frau Lang, die Klassenlehrerin*: *jemanden vertreten* = sostituire qualcuno. È lei che è malata.",
                      "fr": "*Ich vertrete heute Frau Lang, die Klassenlehrerin* : *jemanden vertreten* = remplacer quelqu'un. C'est elle qui est malade.",
                      "pt": "*Ich vertrete heute Frau Lang, die Klassenlehrerin*: *jemanden vertreten* = substituir alguém. Quem está doente é ela."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Die Klasse nimmt dieses Jahr den Bus, weil …",
                    "options": ["das Schiff sonst nicht wartet.", "die Zugfahrt zu teuer ist.", "man mit dem Zug oft umsteigen muss."],
                    "correct": 2,
                    "explanation": {
                      "en": "*mit dreimal Umsteigen und den vielen Koffern war das im letzten Jahr sehr anstrengend* – *umsteigen* = to change trains. He says nothing about the price of the train.",
                      "es": "*mit dreimal Umsteigen und den vielen Koffern war das im letzten Jahr sehr anstrengend*: *umsteigen* = hacer transbordo. Del precio del tren no dice nada.",
                      "it": "*mit dreimal Umsteigen und den vielen Koffern war das im letzten Jahr sehr anstrengend*: *umsteigen* = cambiare treno. Del prezzo del treno non parla.",
                      "fr": "*mit dreimal Umsteigen und den vielen Koffern war das im letzten Jahr sehr anstrengend* : *umsteigen* = changer de train. Il ne parle pas du prix du train.",
                      "pt": "*mit dreimal Umsteigen und den vielen Koffern war das im letzten Jahr sehr anstrengend*: *umsteigen* = mudar de comboio. Do preço do comboio não diz nada."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Am Donnerstag …",
                    "options": ["machen die Kinder eine Radtour.", "arbeiten die Kinder an einem Film.", "gehen die Kinder ins Kino."],
                    "correct": 1,
                    "explanation": {
                      "en": "*drehen sie in kleinen Gruppen selbst einen kurzen Film über die Insel* – the bike tour is on Wednesday, and the parents will see the films later at school.",
                      "es": "*drehen sie in kleinen Gruppen selbst einen kurzen Film über die Insel*: la excursión en bici es el miércoles, y los padres verán las películas después en el colegio.",
                      "it": "*drehen sie in kleinen Gruppen selbst einen kurzen Film über die Insel*: il giro in bici è mercoledì, e i genitori vedranno i film dopo, a scuola.",
                      "fr": "*drehen sie in kleinen Gruppen selbst einen kurzen Film über die Insel* : le tour à vélo a lieu le mercredi, et les parents verront les films plus tard à l'école.",
                      "pt": "*drehen sie in kleinen Gruppen selbst einen kurzen Film über die Insel*: o passeio de bicicleta é na quarta-feira, e os pais verão os filmes depois na escola."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Ihre Handys …",
                    "options": ["müssen die Kinder zu Hause lassen.", "dürfen die Kinder immer benutzen.", "geben die Kinder am Abend ab."],
                    "correct": 2,
                    "explanation": {
                      "en": "*wir sammeln sie jeden Abend um acht ein* – *einsammeln* = to collect. The children get them back after breakfast.",
                      "es": "*wir sammeln sie jeden Abend um acht ein*: *einsammeln* = recoger. Los niños los recuperan después del desayuno.",
                      "it": "*wir sammeln sie jeden Abend um acht ein*: *einsammeln* = raccogliere, ritirare. I bambini li riavranno dopo colazione.",
                      "fr": "*wir sammeln sie jeden Abend um acht ein* : *einsammeln* = ramasser. Les enfants les récupèrent après le petit déjeuner.",
                      "pt": "*wir sammeln sie jeden Abend um acht ein*: *einsammeln* = recolher. As crianças recebem-nos de volta depois do pequeno-almoço."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Die Eltern sollen …",
                    "options": ["eine Regenjacke in den Koffer packen.", "Bettwäsche für die Kinder mitgeben.", "für die Reise einen Kuchen backen."],
                    "correct": 0,
                    "explanation": {
                      "en": "*Am wichtigsten sind feste Schuhe und eine Jacke gegen den Regen* – bed linen is provided by the hostel, and no cake is needed this time.",
                      "es": "*Am wichtigsten sind feste Schuhe und eine Jacke gegen den Regen*: la ropa de cama la pone el albergue, y esta vez no hace falta pastel.",
                      "it": "*Am wichtigsten sind feste Schuhe und eine Jacke gegen den Regen*: le lenzuola ci sono all'ostello, e questa volta non serve la torta.",
                      "fr": "*Am wichtigsten sind feste Schuhe und eine Jacke gegen den Regen* : les draps sont fournis par l'auberge, et cette fois il ne faut pas de gâteau.",
                      "pt": "*Am wichtigsten sind feste Schuhe und eine Jacke gegen den Regen*: a roupa de cama é da pousada, e desta vez não é preciso bolo."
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
            "intro": "Sie sitzen im Zug. Neben Ihnen treffen sich eine Frau und ein Mann, die sich lange nicht gesehen haben.",
            "items": [
              {
                "id": "mk2-h3",
                "audioSrc": "audio/mk2/h3.mp3",
                "title": {
                  "en": "Conversation: from the bank to the bakery",
                  "es": "Conversación: del banco a la panadería",
                  "it": "Conversazione: dalla banca al panificio",
                  "fr": "Conversation : de la banque à la boulangerie",
                  "pt": "Conversa: do banco à padaria"
                },
                "topic": "work",
                "difficulty": "hard",
                "kind": "dialogue",
                "situation": {
                  "en": "You are on a train. Next to you, a woman and a man meet who have not seen each other for a long time.",
                  "es": "Estás en el tren. A tu lado se encuentran una mujer y un hombre que hace mucho que no se ven.",
                  "it": "Sei in treno. Accanto a te si incontrano una donna e un uomo che non si vedono da molto tempo.",
                  "fr": "Tu es dans le train. À côté de toi, une femme et un homme qui ne se sont pas vus depuis longtemps se rencontrent.",
                  "pt": "Estás no comboio. Ao teu lado encontram-se uma mulher e um homem que não se veem há muito tempo."
                },
                "speakers": [{ "name": "Anja", "gender": "female" }, { "name": "Robert", "gender": "male" }],
                "script": [
                  { "speaker": "Anja", "text": "Entschuldigung, bist du nicht Robert? Robert Falk?" },
                  { "speaker": "Robert", "text": "Anja! Das gibt es doch nicht! Wie lange ist das her?" },
                  { "speaker": "Anja", "text": "Das letzte Mal war beim Klassentreffen, also vor sechs Jahren. Fährst du auch nach Hannover?" },
                  { "speaker": "Robert", "text": "Nein, ich steige schon in Göttingen aus. Ich war zwei Tage auf einer Messe." },
                  { "speaker": "Anja", "text": "Ach so, für deine Bank?" },
                  { "speaker": "Robert", "text": "Nein, bei der Bank bin ich schon lange nicht mehr. Ich bin jetzt Bäcker." },
                  { "speaker": "Anja", "text": "Bäcker? Du machst Witze!" },
                  { "speaker": "Robert", "text": "Überhaupt nicht. Ich habe mit sechsunddreißig noch einmal eine Ausbildung gemacht." },
                  { "speaker": "Anja", "text": "Aber du hast doch so gut verdient! Hat man dir gekündigt?" },
                  {
                    "speaker": "Robert",
                    "text": "Nein, ich bin von selbst gegangen. Mein Chef war völlig überrascht. Weißt du, ich saß jeden Tag zehn Stunden vor irgendwelchen Zahlen, und abends wusste ich nicht, was ich eigentlich gemacht hatte."
                  },
                  { "speaker": "Anja", "text": "Das Gefühl kenne ich. Aber warum gerade Bäcker?" },
                  {
                    "speaker": "Robert",
                    "text": "Am Wochenende habe ich schon immer Brot gebacken, einfach so, zum Entspannen. Irgendwann haben die Nachbarn gefragt, ob sie eins kaufen können."
                  },
                  { "speaker": "Anja", "text": "Und deine Frau? Was hat die dazu gesagt?" },
                  {
                    "speaker": "Robert",
                    "text": "Claudia war sofort einverstanden. Sie hat nur gemeint: Dann hast du abends endlich wieder gute Laune! Meine Eltern dagegen haben wochenlang kaum mit mir gesprochen."
                  },
                  { "speaker": "Anja", "text": "Das kann ich mir vorstellen. Und hast du jetzt ein eigenes Geschäft?" },
                  {
                    "speaker": "Robert",
                    "text": "Ja, seit letztem Sommer. Nichts Großes, wir arbeiten zu dritt. Die Bäckerei gibt es schon seit neunzig Jahren, aber der alte Besitzer wollte in Rente gehen. Das war mein Glück."
                  },
                  { "speaker": "Anja", "text": "Dann stehst du also jeden Tag um zwei Uhr auf, du Armer!" },
                  {
                    "speaker": "Robert",
                    "text": "Das denken alle! Nein, unser Brot braucht viel Zeit und liegt die ganze Nacht im Kühlschrank. Wir backen es erst am Vormittag. Vor sieben Uhr bin ich fast nie in der Bäckerei."
                  },
                  { "speaker": "Anja", "text": "Das klingt ja richtig gut. Und kann man davon leben?" },
                  {
                    "speaker": "Robert",
                    "text": "Na ja, reich werde ich nicht. Ich bekomme ungefähr halb so viel wie früher. Das Auto haben wir verkauft, und statt nach Amerika fliegen wir jetzt eben an die Ostsee. Also, wir fahren. Aber uns fehlt nichts."
                  },
                  { "speaker": "Anja", "text": "Du siehst auch viel zufriedener aus als damals." },
                  { "speaker": "Robert", "text": "Danke! Und wie geht es dir? Arbeitest du noch im Krankenhaus?" },
                  {
                    "speaker": "Anja",
                    "text": "Ja, immer noch auf derselben Station. Ich mag meine Arbeit, aber die Nachtdienste werden mir langsam zu viel. Deshalb überlege ich gerade, ob ich an die Pflegeschule gehe und junge Leute unterrichte."
                  },
                  { "speaker": "Robert", "text": "Das passt doch perfekt zu dir! Du hast uns früher immer alles erklärt." },
                  { "speaker": "Anja", "text": "Stimmt, vor allem Mathe. Und zwar dir, dem späteren Banker!" },
                  { "speaker": "Robert", "text": "Ohne dich hätte ich das Abitur nie geschafft. Warte, ich habe hier etwas für dich. Probier mal!" },
                  { "speaker": "Anja", "text": "Hm, das riecht wunderbar. Ist das mit Nüssen?" },
                  { "speaker": "Robert", "text": "Mit Nüssen und Honig. Davon haben wir auf der Messe am meisten verkauft." },
                  { "speaker": "Anja", "text": "Köstlich! Wenn ich das nächste Mal in Göttingen bin, komme ich bei dir vorbei." },
                  { "speaker": "Robert", "text": "Unbedingt! Aber nicht am Montag, da haben wir zu. Oh, wir sind ja schon da. Ich muss raus!" },
                  { "speaker": "Anja", "text": "Halt, deine Jacke!" },
                  { "speaker": "Robert", "text": "Danke! Siehst du, du passt immer noch auf mich auf." }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Anja und Robert sind früher zusammen zur Schule gegangen.",
                    "correct": true,
                    "explanation": {
                      "en": "*Das letzte Mal war beim Klassentreffen, also vor sechs Jahren* – *das Klassentreffen* = class reunion.",
                      "es": "*Das letzte Mal war beim Klassentreffen, also vor sechs Jahren*: *das Klassentreffen* = reunión de antiguos alumnos.",
                      "it": "*Das letzte Mal war beim Klassentreffen, also vor sechs Jahren*: *das Klassentreffen* = rimpatriata di ex compagni di classe.",
                      "fr": "*Das letzte Mal war beim Klassentreffen, also vor sechs Jahren* : *das Klassentreffen* = réunion d'anciens élèves.",
                      "pt": "*Das letzte Mal war beim Klassentreffen, also vor sechs Jahren*: *das Klassentreffen* = encontro de antigos colegas de turma."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Robert hat seine Stelle bei der Bank verloren.",
                    "correct": false,
                    "explanation": {
                      "en": "*Nein, ich bin von selbst gegangen* – it was his own decision, and his boss was surprised.",
                      "es": "*Nein, ich bin von selbst gegangen*: fue decisión suya, y su jefe se quedó sorprendido.",
                      "it": "*Nein, ich bin von selbst gegangen*: è stata una sua decisione, e il capo è rimasto sorpreso.",
                      "fr": "*Nein, ich bin von selbst gegangen* : c'était sa propre décision, et son chef a été surpris.",
                      "pt": "*Nein, ich bin von selbst gegangen*: foi decisão dele, e o chefe ficou surpreendido."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Roberts Frau war zuerst gegen den neuen Beruf.",
                    "correct": false,
                    "explanation": {
                      "en": "*Claudia war sofort einverstanden* – it was his parents who were angry.",
                      "es": "*Claudia war sofort einverstanden*: los que se enfadaron fueron sus padres.",
                      "it": "*Claudia war sofort einverstanden*: ad arrabbiarsi sono stati i suoi genitori.",
                      "fr": "*Claudia war sofort einverstanden* : ce sont ses parents qui étaient fâchés.",
                      "pt": "*Claudia war sofort einverstanden*: quem se zangou foram os pais dele."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Robert hat eine alte Bäckerei übernommen.",
                    "correct": true,
                    "explanation": {
                      "en": "*Die Bäckerei gibt es schon seit neunzig Jahren, aber der alte Besitzer wollte in Rente gehen* – *ein Geschäft übernehmen* = to take over a business.",
                      "es": "*Die Bäckerei gibt es schon seit neunzig Jahren, aber der alte Besitzer wollte in Rente gehen*: *ein Geschäft übernehmen* = hacerse cargo de un negocio.",
                      "it": "*Die Bäckerei gibt es schon seit neunzig Jahren, aber der alte Besitzer wollte in Rente gehen*: *ein Geschäft übernehmen* = rilevare un'attività.",
                      "fr": "*Die Bäckerei gibt es schon seit neunzig Jahren, aber der alte Besitzer wollte in Rente gehen* : *ein Geschäft übernehmen* = reprendre un commerce.",
                      "pt": "*Die Bäckerei gibt es schon seit neunzig Jahren, aber der alte Besitzer wollte in Rente gehen*: *ein Geschäft übernehmen* = ficar com um negócio."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Robert muss mitten in der Nacht anfangen zu arbeiten.",
                    "correct": false,
                    "explanation": {
                      "en": "*Vor sieben Uhr bin ich fast nie in der Bäckerei* – everyone thinks so, but his bread is only baked in the morning.",
                      "es": "*Vor sieben Uhr bin ich fast nie in der Bäckerei*: todos lo creen, pero su pan no se hornea hasta la mañana.",
                      "it": "*Vor sieben Uhr bin ich fast nie in der Bäckerei*: lo pensano tutti, ma il suo pane si cuoce solo al mattino.",
                      "fr": "*Vor sieben Uhr bin ich fast nie in der Bäckerei* : tout le monde le croit, mais son pain n'est cuit que le matin.",
                      "pt": "*Vor sieben Uhr bin ich fast nie in der Bäckerei*: toda a gente pensa isso, mas o pão dele só é cozido de manhã."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Robert verdient heute weniger als früher.",
                    "correct": true,
                    "explanation": {
                      "en": "*Ich bekomme ungefähr halb so viel wie früher* – that is why they sold the car and take cheaper holidays.",
                      "es": "*Ich bekomme ungefähr halb so viel wie früher*: por eso vendieron el coche y hacen vacaciones más baratas.",
                      "it": "*Ich bekomme ungefähr halb so viel wie früher*: per questo hanno venduto l'auto e fanno vacanze più economiche.",
                      "fr": "*Ich bekomme ungefähr halb so viel wie früher* : c'est pourquoi ils ont vendu la voiture et passent des vacances moins chères.",
                      "pt": "*Ich bekomme ungefähr halb so viel wie früher*: por isso venderam o carro e fazem férias mais baratas."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Anja denkt darüber nach, etwas anderes zu arbeiten.",
                    "correct": true,
                    "explanation": {
                      "en": "*Deshalb überlege ich gerade, ob ich an die Pflegeschule gehe und junge Leute unterrichte* – *überlegen, ob …* = to think about whether … The night shifts are getting too much for her.",
                      "es": "*Deshalb überlege ich gerade, ob ich an die Pflegeschule gehe und junge Leute unterrichte*: *überlegen, ob …* = pensar si … Los turnos de noche se le hacen pesados.",
                      "it": "*Deshalb überlege ich gerade, ob ich an die Pflegeschule gehe und junge Leute unterrichte*: *überlegen, ob …* = riflettere se … I turni di notte le pesano.",
                      "fr": "*Deshalb überlege ich gerade, ob ich an die Pflegeschule gehe und junge Leute unterrichte* : *überlegen, ob …* = se demander si … Les gardes de nuit deviennent trop lourdes pour elle.",
                      "pt": "*Deshalb überlege ich gerade, ob ich an die Pflegeschule gehe und junge Leute unterrichte*: *überlegen, ob …* = pensar se … Os turnos da noite começam a ser demais para ela."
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
            "intro": "Im Radio spricht eine Moderatorin mit dem Supermarktleiter Uwe Dorn und der Kundin Rita Kessler über die Frage: Brauchen wir mehr Kassen, an denen man selbst scannt und bezahlt?",
            "example": {
              "type": "mc",
              "question": "An den neuen Kassen geht es schneller.",
              "options": ["Moderatorin", "Herr Dorn", "Frau Kessler"],
              "correct": 1
            },
            "items": [
              {
                "id": "mk2-h4",
                "audioSrc": "audio/mk2/h4.mp3",
                "title": {
                  "en": "Radio discussion: self-service checkouts",
                  "es": "Debate en la radio: cajas de autopago",
                  "it": "Dibattito alla radio: le casse automatiche",
                  "fr": "Débat à la radio : les caisses automatiques",
                  "pt": "Debate na rádio: caixas automáticas"
                },
                "topic": "shopping",
                "difficulty": "hard",
                "kind": "dialogue",
                "situation": {
                  "en": "A radio presenter discusses self-service checkouts with a supermarket manager and a customer.",
                  "es": "Una presentadora de radio habla de las cajas de autopago con el encargado de un supermercado y una clienta.",
                  "it": "Una conduttrice radiofonica parla delle casse automatiche con il direttore di un supermercato e una cliente.",
                  "fr": "Une animatrice radio parle des caisses automatiques avec le directeur d'un supermarché et une cliente.",
                  "pt": "Uma apresentadora de rádio fala das caixas automáticas com o gerente de um supermercado e uma cliente."
                },
                "speakers": [
                  { "name": "Moderatorin", "gender": "female" },
                  { "name": "Herr Dorn", "gender": "male" },
                  { "name": "Frau Kessler", "gender": "female" }
                ],
                "script": [
                  {
                    "speaker": "Moderatorin",
                    "text": "Guten Tag und willkommen bei „Mittags im Gespräch“. Sie kennen das sicher: Man steht im Supermarkt, die Schlange ist lang, und daneben stehen Kassen, an denen man seine Einkäufe selbst scannt und bezahlt. Ist das ein Fortschritt oder ein Problem? Darüber sprechen wir heute mit Uwe Dorn, der einen Supermarkt in Kassel leitet, und mit Rita Kessler. Sie kauft seit dreißig Jahren dort ein und hat mehr als sechshundert Unterschriften gegen die neuen Kassen gesammelt. Herr Dorn, warum haben Sie diese Kassen aufgestellt?"
                  },
                  {
                    "speaker": "Herr Dorn",
                    "text": "Weil unsere Kunden weniger Zeit haben als früher. Viele kommen in der Mittagspause und kaufen nur ein Brötchen und einen Joghurt. Die wollen nicht zehn Minuten warten. An den neuen Kassen sind sie in einer Minute fertig."
                  },
                  { "speaker": "Moderatorin", "text": "Frau Kessler, das klingt doch praktisch. Was stört Sie daran?" },
                  {
                    "speaker": "Frau Kessler",
                    "text": "Für jemanden mit einem Brötchen mag das stimmen. Aber ich denke an meine Nachbarin. Sie ist 84 und lebt allein. An manchen Tagen ist die Kassiererin der einzige Mensch, mit dem sie ein paar Worte wechselt. Mit einem Bildschirm kann man nicht über das Wetter sprechen."
                  },
                  {
                    "speaker": "Herr Dorn",
                    "text": "Das verstehe ich, und ich unterhalte mich selbst gern mit unseren Kunden. Aber es ist nun einmal so: Ich suche seit acht Monaten zwei Leute für die Kasse, und es meldet sich fast niemand. Ohne die neuen Kassen müssten wir abends früher schließen."
                  },
                  { "speaker": "Frau Kessler", "text": "Vielleicht meldet sich niemand, weil die Arbeit schlecht bezahlt ist?" },
                  {
                    "speaker": "Herr Dorn",
                    "text": "Wir zahlen mehr als die meisten anderen Geschäfte in der Stadt. Das Problem sind die Arbeitszeiten. Wer möchte schon gern am Samstagabend an der Kasse sitzen?"
                  },
                  {
                    "speaker": "Moderatorin",
                    "text": "Viele Menschen haben Angst, dass es irgendwann nur noch Automaten gibt. Haben sie recht, Herr Dorn?"
                  },
                  {
                    "speaker": "Herr Dorn",
                    "text": "Nein. Wir haben sechs Kassen mit Personal, und daran ändert sich nichts. Die vier neuen stehen dort, wo früher die Zeitschriften waren. Jeder kann selbst wählen, was er lieber mag."
                  },
                  {
                    "speaker": "Frau Kessler",
                    "text": "Das glaube ich Ihnen sogar. Aber von den sechs Kassen sind oft nur zwei geöffnet. Dann ist die Schlange so lang, dass man eigentlich gar keine Wahl hat."
                  },
                  { "speaker": "Herr Dorn", "text": "Am Nachmittag sind es mindestens drei. Aber gut, das schaue ich mir noch einmal genau an." },
                  { "speaker": "Moderatorin", "text": "Und wie viele Kunden benutzen die neuen Kassen überhaupt?" },
                  {
                    "speaker": "Herr Dorn",
                    "text": "Im ersten Monat waren es nur wenige, vielleicht jeder zehnte. Inzwischen ist es fast jeder dritte, vor allem morgens und in der Mittagspause. Am Samstag, wenn die Familien ihren großen Einkauf machen, gehen die meisten lieber zu den normalen Kassen."
                  },
                  {
                    "speaker": "Moderatorin",
                    "text": "Ich musste bei diesem Thema an meine Großmutter denken. Sie war empört, als plötzlich am Bahnhof Fahrkartenautomaten standen. Und wer holt sein Geld heute noch am Schalter? Das macht kaum noch jemand, und wir finden es alle normal. Wird es im Supermarkt nicht genauso sein?"
                  },
                  {
                    "speaker": "Frau Kessler",
                    "text": "Möglich. Aber am Geldautomaten spare ich Zeit. Im Supermarkt dagegen scanne ich die Waren, ich packe sie ein, ich suche die Nummer für die Bananen. Das alles hat früher jemand gemacht, der dafür bezahlt wurde. Und billiger wird mein Einkauf dadurch auch nicht."
                  },
                  {
                    "speaker": "Herr Dorn",
                    "text": "Die Preise steigen, weil wir selbst mehr bezahlen müssen, zum Beispiel für Strom. Ohne die neuen Kassen wären sie wahrscheinlich noch höher."
                  },
                  { "speaker": "Moderatorin", "text": "Eine andere Frage, Herr Dorn: Wird an diesen Kassen nicht viel gestohlen?" },
                  {
                    "speaker": "Herr Dorn",
                    "text": "Das fragen mich alle! Natürlich vergisst mancher, etwas zu scannen, mit Absicht oder ohne. Aber wir haben die Zahlen verglichen: Im letzten Jahr hat kaum mehr gefehlt als in den Jahren davor. Es steht ja immer eine Mitarbeiterin daneben."
                  },
                  {
                    "speaker": "Frau Kessler",
                    "text": "Und diese Mitarbeiterin läuft dann von einem zum anderen, weil ständig irgendwo ein rotes Licht blinkt. Das sind übrigens nicht nur Leute in meinem Alter. Mein Enkel ist zwanzig und studiert Informatik. Neulich hat er fünf Minuten lang versucht, eine Melone zu bezahlen!"
                  },
                  {
                    "speaker": "Herr Dorn",
                    "text": "Ja, die Melonen! Das lag an unserem Computerprogramm. Den Fehler haben wir inzwischen gefunden."
                  },
                  {
                    "speaker": "Moderatorin",
                    "text": "Ich habe gelesen, dass einige Supermärkte in den Niederlanden eine besondere Kasse für Kunden haben, die es nicht eilig haben. Dort darf man sich so viel Zeit nehmen, wie man möchte, und mit der Kassiererin plaudern. Wäre das nicht etwas für Sie beide?"
                  },
                  { "speaker": "Frau Kessler", "text": "Das ist ja wunderbar! Dafür würde ich sofort wieder Unterschriften sammeln." },
                  {
                    "speaker": "Herr Dorn",
                    "text": "Lieber nicht, Frau Kessler! Aber im Ernst: Die Idee gefällt mir. Vielleicht können wir das an einem Vormittag in der Woche ausprobieren. Da ist bei uns nicht so viel los."
                  },
                  { "speaker": "Frau Kessler", "text": "Am besten am Dienstag, da gehe ich immer mit meiner Nachbarin einkaufen." },
                  { "speaker": "Herr Dorn", "text": "Gut, dann reden wir nach der Sendung darüber. Ich bringe auch den Kaffee mit." },
                  {
                    "speaker": "Moderatorin",
                    "text": "Das ist doch ein schönes Ergebnis. Vielen Dank, dass Sie beide hier waren. Und was machen Sie, liebe Hörerinnen und Hörer? Stellen Sie sich in die Schlange, oder scannen Sie lieber selbst? Rufen Sie uns an, gleich nach der Musik!"
                  }
                ],
                "questions": [
                  {
                    "type": "mc",
                    "question": "Für manche Menschen ist das Gespräch an der Kasse sehr wichtig.",
                    "options": ["Moderatorin", "Herr Dorn", "Frau Kessler"],
                    "correct": 2,
                    "explanation": {
                      "en": "*An manchen Tagen ist die Kassiererin der einzige Mensch, mit dem sie ein paar Worte wechselt* – she is talking about her 84-year-old neighbour, who lives alone.",
                      "es": "*An manchen Tagen ist die Kassiererin der einzige Mensch, mit dem sie ein paar Worte wechselt*: habla de su vecina de 84 años, que vive sola.",
                      "it": "*An manchen Tagen ist die Kassiererin der einzige Mensch, mit dem sie ein paar Worte wechselt*: parla della sua vicina di 84 anni, che vive da sola.",
                      "fr": "*An manchen Tagen ist die Kassiererin der einzige Mensch, mit dem sie ein paar Worte wechselt* : elle parle de sa voisine de 84 ans, qui vit seule.",
                      "pt": "*An manchen Tagen ist die Kassiererin der einzige Mensch, mit dem sie ein paar Worte wechselt*: fala da vizinha de 84 anos, que vive sozinha."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Es ist schwierig, neue Mitarbeiter zu finden.",
                    "options": ["Moderatorin", "Herr Dorn", "Frau Kessler"],
                    "correct": 1,
                    "explanation": {
                      "en": "*Ich suche seit acht Monaten zwei Leute für die Kasse, und es meldet sich fast niemand* – *sich melden* = to get in touch, here to apply for the job.",
                      "es": "*Ich suche seit acht Monaten zwei Leute für die Kasse, und es meldet sich fast niemand*: *sich melden* = ponerse en contacto, aquí presentarse para el puesto.",
                      "it": "*Ich suche seit acht Monaten zwei Leute für die Kasse, und es meldet sich fast niemand*: *sich melden* = farsi vivo, qui candidarsi per il posto.",
                      "fr": "*Ich suche seit acht Monaten zwei Leute für die Kasse, und es meldet sich fast niemand* : *sich melden* = se manifester, ici poser sa candidature.",
                      "pt": "*Ich suche seit acht Monaten zwei Leute für die Kasse, und es meldet sich fast niemand*: *sich melden* = dar notícias, aqui candidatar-se ao lugar."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Die normalen Kassen wird es weiterhin geben.",
                    "options": ["Moderatorin", "Herr Dorn", "Frau Kessler"],
                    "correct": 1,
                    "explanation": {
                      "en": "*Wir haben sechs Kassen mit Personal, und daran ändert sich nichts* – Frau Kessler believes him, but she says that too few of them are open.",
                      "es": "*Wir haben sechs Kassen mit Personal, und daran ändert sich nichts*: la señora Kessler le cree, pero dice que hay muy pocas abiertas.",
                      "it": "*Wir haben sechs Kassen mit Personal, und daran ändert sich nichts*: la signora Kessler gli crede, ma dice che ne sono aperte troppo poche.",
                      "fr": "*Wir haben sechs Kassen mit Personal, und daran ändert sich nichts* : Mme Kessler le croit, mais elle dit que trop peu d'entre elles sont ouvertes.",
                      "pt": "*Wir haben sechs Kassen mit Personal, und daran ändert sich nichts*: a senhora Kessler acredita nele, mas diz que há poucas abertas."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "An andere Automaten haben wir uns längst gewöhnt.",
                    "options": ["Moderatorin", "Herr Dorn", "Frau Kessler"],
                    "correct": 0,
                    "explanation": {
                      "en": "*Das macht kaum noch jemand, und wir finden es alle normal* – the presenter compares the checkouts with ticket machines and cash machines.",
                      "es": "*Das macht kaum noch jemand, und wir finden es alle normal*: la presentadora compara las cajas con las máquinas de billetes y los cajeros automáticos.",
                      "it": "*Das macht kaum noch jemand, und wir finden es alle normal*: la conduttrice confronta le casse con le biglietterie automatiche e i bancomat.",
                      "fr": "*Das macht kaum noch jemand, und wir finden es alle normal* : l'animatrice compare les caisses aux distributeurs de billets de train et d'argent.",
                      "pt": "*Das macht kaum noch jemand, und wir finden es alle normal*: a apresentadora compara as caixas com as máquinas de bilhetes e o multibanco."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Die Kunden machen jetzt die Arbeit der Angestellten.",
                    "options": ["Moderatorin", "Herr Dorn", "Frau Kessler"],
                    "correct": 2,
                    "explanation": {
                      "en": "*Das alles hat früher jemand gemacht, der dafür bezahlt wurde* – she means scanning, packing and looking for the number of the bananas.",
                      "es": "*Das alles hat früher jemand gemacht, der dafür bezahlt wurde*: se refiere a escanear, embolsar y buscar el número de los plátanos.",
                      "it": "*Das alles hat früher jemand gemacht, der dafür bezahlt wurde*: intende scansionare, imbustare e cercare il numero delle banane.",
                      "fr": "*Das alles hat früher jemand gemacht, der dafür bezahlt wurde* : elle parle de scanner, d'emballer et de chercher le numéro des bananes.",
                      "pt": "*Das alles hat früher jemand gemacht, der dafür bezahlt wurde*: refere-se a digitalizar, ensacar e procurar o número das bananas."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Es wird nicht viel mehr gestohlen als früher.",
                    "options": ["Moderatorin", "Herr Dorn", "Frau Kessler"],
                    "correct": 1,
                    "explanation": {
                      "en": "*Im letzten Jahr hat kaum mehr gefehlt als in den Jahren davor* – *kaum mehr* = hardly more. The presenter only asks the question.",
                      "es": "*Im letzten Jahr hat kaum mehr gefehlt als in den Jahren davor*: *kaum mehr* = apenas más. La presentadora solo hace la pregunta.",
                      "it": "*Im letzten Jahr hat kaum mehr gefehlt als in den Jahren davor*: *kaum mehr* = appena di più. La conduttrice fa solo la domanda.",
                      "fr": "*Im letzten Jahr hat kaum mehr gefehlt als in den Jahren davor* : *kaum mehr* = à peine plus. L'animatrice pose seulement la question.",
                      "pt": "*Im letzten Jahr hat kaum mehr gefehlt als in den Jahren davor*: *kaum mehr* = quase nada mais. A apresentadora só faz a pergunta."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Auch junge Leute haben mit den neuen Kassen Probleme.",
                    "options": ["Moderatorin", "Herr Dorn", "Frau Kessler"],
                    "correct": 2,
                    "explanation": {
                      "en": "*Neulich hat er fünf Minuten lang versucht, eine Melone zu bezahlen!* – she is talking about her grandson, a twenty-year-old computer science student.",
                      "es": "*Neulich hat er fünf Minuten lang versucht, eine Melone zu bezahlen!*: habla de su nieto, un estudiante de informática de veinte años.",
                      "it": "*Neulich hat er fünf Minuten lang versucht, eine Melone zu bezahlen!*: parla di suo nipote, uno studente di informatica di vent'anni.",
                      "fr": "*Neulich hat er fünf Minuten lang versucht, eine Melone zu bezahlen!* : elle parle de son petit-fils, un étudiant en informatique de vingt ans.",
                      "pt": "*Neulich hat er fünf Minuten lang versucht, eine Melone zu bezahlen!*: fala do neto, um estudante de informática de vinte anos."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "In einem anderen Land gibt es Kassen für Leute mit viel Zeit.",
                    "options": ["Moderatorin", "Herr Dorn", "Frau Kessler"],
                    "correct": 0,
                    "explanation": {
                      "en": "*Dort darf man sich so viel Zeit nehmen, wie man möchte, und mit der Kassiererin plaudern* – *plaudern* = to chat. The presenter read about this idea; the guests hear it for the first time.",
                      "es": "*Dort darf man sich so viel Zeit nehmen, wie man möchte, und mit der Kassiererin plaudern*: *plaudern* = charlar. La presentadora leyó sobre esta idea; los invitados la oyen por primera vez.",
                      "it": "*Dort darf man sich so viel Zeit nehmen, wie man möchte, und mit der Kassiererin plaudern*: *plaudern* = chiacchierare. La conduttrice ha letto di questa idea; gli ospiti la sentono per la prima volta.",
                      "fr": "*Dort darf man sich so viel Zeit nehmen, wie man möchte, und mit der Kassiererin plaudern* : *plaudern* = bavarder. L'animatrice a lu quelque chose sur cette idée ; les invités la découvrent.",
                      "pt": "*Dort darf man sich so viel Zeit nehmen, wie man möchte, und mit der Kassiererin plaudern*: *plaudern* = conversar. A apresentadora leu sobre esta ideia; os convidados ouvem-na pela primeira vez."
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
              "id": "mk2-s1",
              "title": {
                "en": "Email to a friend: back from Salzburg",
                "es": "Correo a un amigo: de vuelta de Salzburgo",
                "it": "E-mail a un amico: ritorno da Salisburgo",
                "fr": "E-mail à un ami : retour de Salzbourg",
                "pt": "E-mail a um amigo: de volta de Salzburgo"
              },
              "textType": { "en": "Informal email", "es": "Correo informal", "it": "E-mail informale", "fr": "E-mail informel", "pt": "E-mail informal" },
              "exam": "Goethe B1 Schreiben, Aufgabe 1",
              "difficulty": "medium",
              "register": "informal",
              "wordRange": [80, 100],
              "situation": "Sie waren ein paar Tage in Salzburg. Ihr Freund Paul kennt die Stadt gut und hatte Ihnen vor der Reise Tipps gegeben. Jetzt sind Sie wieder zu Hause. Schreiben Sie ihm eine E-Mail mit etwa 80 Wörtern. Gehen Sie auf alle drei Punkte ein und vergessen Sie Anrede, Einleitung, Schluss und Gruß nicht.",
              "situationEn": {
                "en": "You spent a few days in Salzburg. Your friend Paul knows the city well and gave you tips before the trip. Now you are back home. Write him an email of about 80 words covering all three points, with a greeting, an opening sentence and a closing.",
                "es": "Has pasado unos días en Salzburgo. Tu amigo Paul conoce bien la ciudad y te dio consejos antes del viaje. Ahora ya estás en casa. Escríbele un correo de unas 80 palabras que trate los tres puntos, con saludo, introducción y despedida.",
                "it": "Hai passato qualche giorno a Salisburgo. Il tuo amico Paul conosce bene la città e ti aveva dato dei consigli prima del viaggio. Ora sei di nuovo a casa. Scrivigli un'e-mail di circa 80 parole che tratti i tre punti, con saluto iniziale, introduzione e saluto finale.",
                "fr": "Tu as passé quelques jours à Salzbourg. Ton ami Paul connaît bien la ville et t'avait donné des conseils avant le voyage. Maintenant, tu es rentré. Écris-lui un e-mail d'environ 80 mots qui traite les trois points, avec une formule d'appel, une introduction et une formule finale.",
                "pt": "Passaste uns dias em Salzburgo. O teu amigo Paul conhece bem a cidade e deu-te dicas antes da viagem. Agora já estás em casa. Escreve-lhe um e-mail de cerca de 80 palavras que trate os três pontos, com saudação, introdução e despedida."
              },
              "points": [
                "Beschreiben Sie: Was haben Sie in Salzburg gemacht?",
                "Begründen Sie: Welcher Tipp von Paul war besonders gut und warum?",
                "Schlagen Sie Paul eine gemeinsame Reise vor."
              ],
              "greetings": {
                "opening": ["Liebe", "Lieber", "Hallo", "Hi"],
                "closing": ["Liebe Grüße", "Viele Grüße", "Herzliche Grüße", "Bis bald", "Dein", "Deine"]
              },
              "connectors": ["zuerst", "danach", "am ersten Tag", "leider", "weil", "dass", "außerdem", "deshalb", "aber", "denn"],
              "minConnectors": 4,
              "checklist": [
                {
                  "text": {
                    "en": "Greeting with a comma, next line in lower case (Lieber Paul, …)",
                    "es": "Saludo con coma y línea siguiente en minúscula (Lieber Paul, …)",
                    "it": "Saluto con la virgola e riga successiva in minuscolo (Lieber Paul, …)",
                    "fr": "Formule d'appel avec virgule, ligne suivante en minuscule (Lieber Paul, …)",
                    "pt": "Saudação com vírgula e linha seguinte em minúscula (Lieber Paul, …)"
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
                    "en": "Perfekt for what you did (Ich bin … gelaufen, ich habe … besucht)",
                    "es": "Perfekt para lo que hiciste (Ich bin … gelaufen, ich habe … besucht)",
                    "it": "Perfekt per quello che hai fatto (Ich bin … gelaufen, ich habe … besucht)",
                    "fr": "Perfekt pour ce que tu as fait (Ich bin … gelaufen, ich habe … besucht)",
                    "pt": "Perfekt para o que fizeste (Ich bin … gelaufen, ich habe … besucht)"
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
              "model": "Lieber Paul,\n\nseit gestern bin ich wieder zu Hause. Vielen Dank noch einmal für deine Tipps! Salzburg hat mir sehr gut gefallen. Am ersten Tag bin ich durch die Altstadt gelaufen und auf die Festung gestiegen. Danach hat es leider nur noch geregnet, deshalb war ich viel im Museum.\n\nDein bester Tipp war das kleine Café am Fluss, weil es dort den leckersten Apfelstrudel gibt und kaum Touristen kommen. Ich war gleich dreimal da!\n\nHast du Lust, im Herbst mit mir nach Graz zu fahren? Dort waren wir beide noch nie.\n\nLiebe Grüße\nAlex"
            }
          },
          {
            "teil": 2,
            "minutes": 25,
            "maxPoints": 40,
            "item": {
              "id": "mk2-s2",
              "title": {
                "en": "Forum post: no more Christmas presents?",
                "es": "Comentario en un foro: ¿Navidad sin regalos?",
                "it": "Commento in un forum: Natale senza regali?",
                "fr": "Message sur un forum : Noël sans cadeaux ?",
                "pt": "Comentário num fórum: Natal sem presentes?"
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
              "situation": "In einer Zeitschrift haben Sie einen Artikel über Weihnachtsgeschenke gelesen. Auf der Internetseite der Zeitschrift finden Sie dazu diesen Kommentar. Was denken Sie über das Thema? Antworten Sie mit etwa 80 Wörtern.",
              "situationEn": {
                "en": "You read an article about Christmas presents in a magazine. On the magazine's website you find this comment. What do you think? Answer in about 80 words.",
                "es": "En una revista has leído un artículo sobre los regalos de Navidad. En la página web de la revista encuentras este comentario. ¿Qué piensas del tema? Contesta con unas 80 palabras.",
                "it": "In una rivista hai letto un articolo sui regali di Natale. Sul sito della rivista trovi questo commento. Che cosa ne pensi? Rispondi con circa 80 parole.",
                "fr": "Dans un magazine, tu as lu un article sur les cadeaux de Noël. Sur le site du magazine, tu trouves ce commentaire. Qu'en penses-tu ? Réponds en 80 mots environ.",
                "pt": "Numa revista leste um artigo sobre presentes de Natal. No site da revista encontras este comentário. O que pensas do tema? Responde com cerca de 80 palavras."
              },
              "quote": "Bernd, 55: In unserer Familie schenken wir uns zu Weihnachten nichts mehr. Wir haben alle schon genug Sachen, und der Stress im Dezember ist endlich vorbei. Nur die Kinder bekommen noch eine Kleinigkeit. Ich finde, so sollte es jede Familie machen.",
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
                    "en": "You react to what Bernd wrote",
                    "es": "Reaccionas a lo que ha escrito Bernd",
                    "it": "Reagisci a quello che ha scritto Bernd",
                    "fr": "Tu réagis à ce que Bernd a écrit",
                    "pt": "Reages ao que Bernd escreveu"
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
              "model": "Ich finde Bernds Idee interessant, aber ich würde es nicht genauso machen. Natürlich haben viele Leute im Dezember Stress, weil sie für jeden etwas kaufen müssen. Außerdem landen manche Geschenke später nur im Keller. Trotzdem gehört das Schenken für mich zu Weihnachten, denn ich freue mich, wenn ich jemanden überraschen kann.\n\nIn meiner Familie haben wir zum Beispiel eine gute Lösung gefunden: Jeder zieht einen Namen und besorgt nur ein einziges Geschenk. Es darf höchstens zwanzig Euro kosten. So spart man Zeit und Geld, und am Ende hat doch jeder etwas zum Auspacken."
            }
          },
          {
            "teil": 3,
            "minutes": 15,
            "maxPoints": 20,
            "item": {
              "id": "mk2-s3",
              "title": {
                "en": "Formal email: you can't help at the party",
                "es": "Correo formal: no puedes ayudar en la fiesta",
                "it": "E-mail formale: non puoi aiutare alla festa",
                "fr": "E-mail formel : tu ne peux pas aider à la fête",
                "pt": "E-mail formal: não podes ajudar na festa"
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
              "situation": "Ihre Deutschlehrerin, Frau Hartwig, organisiert für Samstag ein Sommerfest. Sie wollten ihr beim Vorbereiten helfen und Ihre Musikbox mitbringen, aber jetzt haben Sie doch keine Zeit. Schreiben Sie Frau Hartwig eine höfliche E-Mail: Entschuldigen Sie sich, erklären Sie den Grund und sagen Sie, wie sie die Musikbox trotzdem bekommt. Schreiben Sie etwa 40 Wörter und denken Sie an Anrede und Gruß.",
              "situationEn": {
                "en": "Your German teacher, Frau Hartwig, is organising a summer party for Saturday. You wanted to help her prepare it and bring your speaker, but now you have no time. Write her a polite email of about 40 words: apologise, explain why and say how she can still get the speaker. Remember greeting and closing.",
                "es": "Tu profesora de alemán, la señora Hartwig, organiza una fiesta de verano para el sábado. Querías ayudarla a prepararla y llevar tu altavoz, pero ahora no tienes tiempo. Escríbele un correo educado de unas 40 palabras: discúlpate, explica el motivo y di cómo recibirá el altavoz de todos modos. No olvides el saludo y la despedida.",
                "it": "La tua insegnante di tedesco, la signora Hartwig, organizza per sabato una festa d'estate. Volevi aiutarla nei preparativi e portare la tua cassa, ma ora non hai tempo. Scrivile un'e-mail gentile di circa 40 parole: scusati, spiega il motivo e di' come riceverà comunque la cassa. Non dimenticare saluto iniziale e finale.",
                "fr": "Ta professeure d'allemand, Mme Hartwig, organise une fête d'été pour samedi. Tu voulais l'aider à la préparer et apporter ton enceinte, mais tu n'as finalement pas le temps. Écris-lui un e-mail poli d'environ 40 mots : excuse-toi, explique pourquoi et dis comment elle aura quand même l'enceinte. N'oublie pas les formules de début et de fin.",
                "pt": "A tua professora de alemão, a senhora Hartwig, organiza uma festa de verão para sábado. Querias ajudá-la a preparar tudo e levar a tua coluna, mas agora não tens tempo. Escreve-lhe um e-mail educado de cerca de 40 palavras: pede desculpa, explica porquê e diz como é que ela recebe a coluna na mesma. Não te esqueças da saudação e da despedida."
              },
              "points": [],
              "greetings": {
                "opening": ["Sehr geehrter Herr", "Sehr geehrte Frau", "Sehr geehrte Damen und Herren", "Liebe Frau", "Lieber Herr", "Guten Tag"],
                "closing": ["Mit freundlichen Grüßen", "Freundliche Grüße", "Viele Grüße"]
              },
              "connectors": ["leider", "weil", "da", "deshalb", "aber", "trotzdem", "schon", "dass"],
              "minConnectors": 3,
              "checklist": [
                {
                  "text": {
                    "en": "Formal greeting (Sehr geehrte Frau Hartwig,)",
                    "es": "Saludo formal (Sehr geehrte Frau Hartwig,)",
                    "it": "Saluto formale (Sehr geehrte Frau Hartwig,)",
                    "fr": "Formule d'appel formelle (Sehr geehrte Frau Hartwig,)",
                    "pt": "Saudação formal (Sehr geehrte Frau Hartwig,)"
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
                    "en": "Apology, reason and the solution for the speaker are all there",
                    "es": "Están la disculpa, el motivo y la solución para el altavoz",
                    "it": "Ci sono le scuse, il motivo e la soluzione per la cassa",
                    "fr": "Excuse, raison et solution pour l'enceinte sont là",
                    "pt": "Estão lá a desculpa, o motivo e a solução para a coluna"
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
              "model": "Sehr geehrte Frau Hartwig,\n\nleider kann ich Ihnen am Samstag doch nicht helfen, weil meine Kollegin krank ist und ich für sie arbeiten muss. Das tut mir wirklich leid. Die Musikbox bekommen Sie aber trotzdem: Ich bringe sie am Freitag in den Unterricht mit. Ich wünsche Ihnen allen ein schönes Fest!\n\nMit freundlichen Grüßen\nAlex Martín"
            }
          }
        ]
      },
      "sprechen": {
        "prepMinutes": 15,
        "items": [
          {
            "id": "mk2-sp1",
            "part": 1,
            "topic": "family",
            "difficulty": "medium",
            "title": {
              "en": "A day out with two children",
              "es": "Un día con dos niños",
              "it": "Una giornata con due bambini",
              "fr": "Une journée avec deux enfants",
              "pt": "Um dia com duas crianças"
            },
            "situation": "Ihre gemeinsame Freundin Eva muss am Samstag arbeiten. Sie beide haben ihr versprochen, sich an diesem Tag um ihre Kinder zu kümmern. Der Sohn ist fünf, die Tochter neun Jahre alt. Planen Sie den Tag zusammen mit Ihrer Bekannten.",
            "situationT": {
              "en": "Your friend Eva has to work on Saturday. The two of you have promised to look after her children that day. Her son is five, her daughter nine. Plan the day together with the other friend.",
              "es": "Vuestra amiga Eva tiene que trabajar el sábado. Los dos le habéis prometido cuidar de sus hijos ese día. El hijo tiene cinco años y la hija, nueve. Planifica el día con la otra amiga.",
              "it": "La vostra amica Eva sabato deve lavorare. Voi due le avete promesso di occuparvi dei suoi figli quel giorno. Il figlio ha cinque anni, la figlia nove. Pianifica la giornata con l'altra amica.",
              "fr": "Votre amie Eva doit travailler samedi. Vous lui avez promis tous les deux de vous occuper de ses enfants ce jour-là. Son fils a cinq ans, sa fille neuf. Planifie la journée avec l'autre amie.",
              "pt": "A vossa amiga Eva tem de trabalhar no sábado. Vocês os dois prometeram-lhe tomar conta dos filhos nesse dia. O filho tem cinco anos e a filha nove. Planeia o dia com a outra amiga."
            },
            "points": ["Wann und wo abholen?", "Was am Vormittag machen?", "Mittagessen?", "Und bei schlechtem Wetter?", "Was mitnehmen, wer macht was?"],
            "starts": "partner",
            "partner": { "name": "Carolin", "gender": "female" },
            "turns": [
              {
                "text": "Hallo! Schön, dass du auch mitmachst. Eva muss am Samstag schon um acht bei der Arbeit sein. Wann und wo sollen wir die Kinder abholen? Was schlägst du vor?",
                "audioSrc": "audio/mk2/s-1.mp3",
                "model": "Hallo Carolin! Am besten sind wir schon um halb acht bei Eva zu Hause. Dann kann sie uns noch alles Wichtige erklären, und die Kinder können in Ruhe frühstücken. Wir beide könnten uns vorher an der Haltestelle treffen. Passt dir das?"
              },
              {
                "text": "Ja, das passt gut. Und was machen wir am Vormittag? Der Kleine ist fünf und die Große schon neun. Wir brauchen etwas, das beiden Spaß macht.",
                "audioSrc": "audio/mk2/s-2.mp3",
                "model": "Wie wäre es mit dem Bauernhof hinter dem Stadtwald? Dort darf man die Tiere füttern, und es gibt auch einen großen Spielplatz. Der Eintritt ist kostenlos, und wir können mit dem Bus hinfahren. Oder hast du eine bessere Idee?"
              },
              {
                "text": "Nein, das klingt super! Dann haben mittags sicher alle Hunger. Sollen wir etwas kochen oder lieber essen gehen? Eva hat gesagt, dass der Kleine fast nur Nudeln mag.",
                "audioSrc": "audio/mk2/s-3.mp3",
                "model": "Ich bin fürs Kochen, weil das billiger ist und die Kinder mithelfen können. Wir machen einfach Nudeln mit zwei Soßen. Dann findet jeder etwas, das ihm schmeckt. Nach dem Essen kann sich der Kleine ein bisschen ausruhen. Bist du einverstanden?"
              },
              {
                "text": "Klar, so machen wir es. Aber hast du schon den Wetterbericht gesehen? Vielleicht regnet es am Samstag den ganzen Tag. Was machen wir dann?",
                "audioSrc": "audio/mk2/s-4.mp3",
                "model": "Dann bleiben wir lieber drinnen. Wir könnten am Vormittag ins Schwimmbad gehen oder zu Hause Plätzchen backen. Ich habe auch ein paar Spiele, die schon für Fünfjährige geeignet sind. Am besten entscheiden wir das am Freitagabend, oder was denkst du?"
              },
              {
                "text": "Gut, dann telefonieren wir am Freitag noch einmal. Was müssen wir denn alles mitnehmen? Und wer kümmert sich worum? Fass doch bitte noch einmal kurz alles zusammen!",
                "audioSrc": "audio/mk2/s-5.mp3",
                "model": "Wir brauchen Getränke, etwas Obst und Pflaster, falls jemand hinfällt. Also: Wir holen die Kinder um halb acht ab und fahren zum Bauernhof. Ich kaufe die Nudeln und bringe die Spiele mit. Du kümmerst dich um Getränke, Obst und Pflaster. Habe ich etwas vergessen?"
              }
            ],
            "closing": {
              "text": "Nein, ich glaube, wir haben an alles gedacht. Das wird bestimmt ein lustiger Tag. Bis Freitag!",
              "audioSrc": "audio/mk2/s-end.mp3"
            }
          },
          {
            "id": "mk2-sp2",
            "part": 2,
            "topic": "studies",
            "difficulty": "medium",
            "partner": { "name": "Carolin", "gender": "female" },
            "themes": [
              {
                "key": "a",
                "title": "Neben dem Studium arbeiten?",
                "titleT": {
                  "en": "Working while studying?",
                  "es": "¿Trabajar durante la carrera?",
                  "it": "Lavorare durante gli studi?",
                  "fr": "Travailler pendant ses études ?",
                  "pt": "Trabalhar durante o curso?"
                },
                "ideas": [
                  "Haben Sie schon einmal neben der Schule oder dem Studium gearbeitet? Oder jemand, den Sie kennen?",
                  "Haben Studierende in Ihrem Heimatland oft einen Job? Was machen sie?",
                  "Vorteile und Nachteile: Geld, Erfahrung, Zeit zum Lernen, Stress. Wie viele Stunden sind gut?"
                ],
                "model": [
                  "Guten Tag! Von den beiden Themen habe ich „Neben dem Studium arbeiten?“ gewählt. Mein Vortrag hat vier Teile: Zuerst spreche ich über meine eigenen Erfahrungen und dann über mein Heimatland. Danach geht es um die Vorteile und Nachteile. Zum Schluss sage ich, was ich für richtig halte.",
                  "Während meines Studiums habe ich zwei Jahre lang in einer Buchhandlung gearbeitet, immer freitags und samstags. Das hat mir Spaß gemacht, weil ich Bücher liebe und nette Kollegen hatte. Nur vor den Prüfungen war es schwierig. Einmal habe ich nachts gelernt und bin am nächsten Morgen fast an der Kasse eingeschlafen.",
                  "In Italien, meinem Heimatland, wohnen viele Studierende noch bei ihren Eltern. Deshalb brauchen sie nicht so viel Geld und arbeiten seltener. Wer in einer teuren Stadt wie Mailand studiert, sucht sich aber oft einen Job, zum Beispiel in einer Bar oder als Nachhilfelehrer.",
                  "Ein großer Vorteil ist, dass man eigenes Geld verdient und Erfahrungen sammelt. Das hilft später bei der Bewerbung. Andererseits hat man weniger Zeit zum Lernen, und das Studium dauert vielleicht länger. Meiner Meinung nach ist ein kleiner Job ideal, aber mehr als zehn Stunden pro Woche sollten es nicht sein.",
                  "Damit komme ich zum Ende meines Vortrags. Arbeiten neben dem Studium lohnt sich, wenn man seine Zeit gut plant. Ich danke Ihnen fürs Zuhören. Haben Sie noch Fragen an mich?"
                ],
                "questions": [
                  {
                    "from": "partner",
                    "text": "Danke für deinen Vortrag! Welcher Job passt deiner Meinung nach am besten zu einem Studium?",
                    "audioSrc": "audio/mk2/s-a1.mp3",
                    "model": "Am besten ist ein Job, der etwas mit dem Studium zu tun hat. Wer zum Beispiel Sprachen studiert, kann Nachhilfe geben oder Texte übersetzen. Aber auch ein Job im Café ist gut, weil man dort lernt, freundlich zu bleiben, wenn es stressig wird."
                  },
                  {
                    "from": "examiner",
                    "text": "Vielen Dank. Sollte Ihrer Meinung nach der Staat allen Studierenden Geld geben, damit sie nicht arbeiten müssen?",
                    "audioSrc": "audio/mk2/s-a2.mp3",
                    "model": "Das ist eine schwierige Frage. Ich finde es gut, wenn der Staat denen hilft, deren Familien wenig Geld haben. Aber für alle wäre das sehr teuer. Außerdem schadet es niemandem, ein paar Stunden pro Woche zu arbeiten."
                  }
                ]
              },
              {
                "key": "b",
                "title": "Ein Leben ohne eigenes Auto?",
                "titleT": {
                  "en": "A life without your own car?",
                  "es": "¿Vivir sin coche propio?",
                  "it": "Vivere senza un'auto propria?",
                  "fr": "Vivre sans voiture ?",
                  "pt": "Viver sem carro próprio?"
                },
                "ideas": [
                  "Haben Sie oder hat Ihre Familie ein Auto? Wie oft benutzen Sie es?",
                  "Wie fahren die Leute in Ihrem Heimatland zur Arbeit? Gibt es gute Busse und Bahnen?",
                  "Vorteile und Nachteile: Kosten, Umwelt, Freiheit, Leben auf dem Land. Könnten Sie ohne Auto leben?"
                ],
                "model": [
                  "Hallo zusammen! In meiner Präsentation geht es darum, ob man heute noch ein eigenes Auto braucht. Ich erzähle Ihnen zuerst von mir und dann von meiner Heimatstadt. Anschließend nenne ich ein paar Gründe für und gegen das Auto und sage, wie ich darüber denke.",
                  "Ich selbst habe seit drei Jahren kein Auto mehr. Mein altes ist kaputtgegangen, und die Reparatur war zu teuer. Am Anfang habe ich es oft vermisst, vor allem beim Einkaufen. Inzwischen mache ich fast alles mit dem Rad. Nur wenn ich Möbel kaufe, leihe ich mir das Auto meiner Schwester.",
                  "Ich komme aus Bogotá in Kolumbien. Dort gibt es jeden Tag lange Staus, obwohl viele Familien gar kein Auto haben. Die meisten Leute nehmen den Bus, aber der ist oft sehr voll. Eine Sache finde ich toll: Sonntags sind viele große Straßen für Autos gesperrt, und alle fahren Rad oder gehen spazieren.",
                  "Ohne Auto spart man viel Geld, man bewegt sich mehr und schützt die Umwelt. Auf dem Land ist es aber schwierig, weil dort nur selten ein Bus fährt. Auch für Familien mit kleinen Kindern ist ein Auto praktisch. Ich bin der Meinung, dass man in einer großen Stadt gut darauf verzichten kann.",
                  "Am Ende habe ich noch einen Tipp für Sie: Probieren Sie es einen Monat lang aus! Vielleicht merken Sie, dass Sie das Auto gar nicht so oft brauchen. So viel zu meinem Thema. Was möchten Sie noch wissen?"
                ],
                "questions": [
                  {
                    "from": "partner",
                    "text": "Danke, das war spannend! Wie machst du das im Winter, wenn es kalt ist und schneit?",
                    "audioSrc": "audio/mk2/s-b1.mp3",
                    "model": "Dann ziehe ich mich warm an und fahre langsamer. Wenn wirklich viel Schnee liegt, nehme ich lieber die Straßenbahn. Das dauert zwar etwas länger, aber dafür kann ich unterwegs lesen oder Musik hören."
                  },
                  {
                    "from": "examiner",
                    "text": "Danke schön, das war interessant. Was müsste sich auf dem Land ändern, damit die Leute dort weniger Auto fahren?",
                    "audioSrc": "audio/mk2/s-b2.mp3",
                    "model": "Es müsste mehr Busse geben, auch abends und am Wochenende. Außerdem braucht man sichere Radwege zwischen den Dörfern. Ich fände es auch gut, wenn sich mehrere Nachbarn ein Auto teilen würden. Dann müsste nicht jeder ein eigenes kaufen."
                  }
                ]
              }
            ],
            "talk": {
              "title": "Mittagsschlaf: gute Idee oder verlorene Zeit?",
              "titleT": {
                "en": "An afternoon nap: good idea or a waste of time?",
                "es": "La siesta: ¿buena idea o tiempo perdido?",
                "it": "Il pisolino dopo pranzo: buona idea o tempo perso?",
                "fr": "La sieste : bonne idée ou perte de temps ?",
                "pt": "A sesta: boa ideia ou tempo perdido?"
              },
              "text": "Hallo! Mein Thema ist der Mittagsschlaf. Früher habe ich darüber gelacht, weil ich dachte, das ist nur etwas für kleine Kinder. Dann habe ich ein Jahr in Griechenland gearbeitet. Dort war es im Sommer mittags so heiß, dass viele Geschäfte bis zum Abend geschlossen waren. Meine Kollegen haben sich einfach hingelegt, und nach zwei Wochen habe ich das auch gemacht. Hier in Deutschland ist das bei der Arbeit eher selten. Ein Vorteil ist, dass man sich danach wieder besser konzentrieren kann. Ein Nachteil ist, dass manche Leute abends nicht einschlafen können, wenn sie mittags zu lange geschlafen haben. Meiner Meinung nach sind zwanzig Minuten perfekt, und jede Firma sollte dafür einen ruhigen Raum haben. Vielen Dank! Ich bin gespannt, was ihr dazu sagt.",
              "audioSrc": "audio/mk2/s-talk.mp3",
              "feedback": "Vielen Dank, Carolin. Dein Vortrag war klar und auch lustig. Besonders interessant fand ich, was du über deine Kollegen in Griechenland erzählt hast. Ich selbst schlafe mittags nur am Wochenende.",
              "question": "Eine Frage habe ich noch: Wo könnte man bei der Arbeit schlafen, wenn es keinen ruhigen Raum gibt?"
            }
          }
        ]
      }
    },
    {
      "id": "mk3",
      "title": { "en": "Mock exam 3", "es": "Simulacro 3", "it": "Simulazione 3", "fr": "Examen blanc 3", "pt": "Simulação 3" },
      "lesen": {
        "teile": [
          {
            "teil": 1,
            "minutes": 10,
            "task": "Lesen Sie den Blog und entscheiden Sie bei jeder Aussage: richtig oder falsch?",
            "example": { "type": "tf", "statement": "Vor einem Jahr war Laura nicht besonders fit.", "correct": true },
            "items": [
              {
                "id": "mk3-l1",
                "title": {
                  "en": "Blog: my first half marathon",
                  "es": "Blog: mi primera media maratón",
                  "it": "Blog: la mia prima mezza maratona",
                  "fr": "Blog : mon premier semi-marathon",
                  "pt": "Blog: a minha primeira meia maratona"
                },
                "topic": "sport",
                "difficulty": "medium",
                "textType": "blog",
                "texts": [
                  {
                    "heading": "Lauras Laufblog: 21 Kilometer und ein dummer Fehler",
                    "body": "Montag, 22. April\n\nVor einem Jahr bin ich zum Bus gerannt und musste danach zehn Minuten lang husten. An diesem Tag habe ich beschlossen, dass sich etwas ändern muss. Heute hängt neben meinem Schreibtisch eine Medaille: Gestern habe ich meinen ersten Halbmarathon geschafft!\n\nAllein hätte ich das nie durchgehalten. Zum Glück gibt es meinen Kollegen Erkan. Er läuft seit Jahren und hat mich dreimal pro Woche in der Mittagspause mitgenommen, auch im Januar bei minus fünf Grad. In den ersten Wochen bin ich mehr gegangen als gelaufen. Er hat nie etwas dazu gesagt, sondern ist einfach langsam neben mir geblieben und hat von seinem Urlaub erzählt.\n\nAm Samstag habe ich dann einen dummen Fehler gemacht: Ich habe mir neue Schuhe gekauft, weil sie so schön leicht waren. „Zieh lieber die alten an“, hat Erkan noch gewarnt. Natürlich wusste ich es besser. Nach acht Kilometern taten mir die Füße so weh, dass ich aufhören wollte. Ich saß schon am Straßenrand, als ein älterer Mann stehen blieb und ein Pflaster aus der Tasche holte. „Das habe ich immer dabei“, sagte er. „Mit zweiundsiebzig weiß man, was man braucht.“\n\nDanach konnte ich doch nicht mehr aufgeben! Die letzten drei Kilometer waren schrecklich, aber überall standen Leute, die laut klatschten. Ein paar Kinder haben mir Orangen gegeben. Meine Kollegen warteten mit einem großen Schild am Ziel: „Laura, der Bus ist schon weg!“ Da musste ich gleichzeitig lachen und weinen.\n\nMeine Zeit? Zwei Stunden und sechsunddreißig Minuten. Der Mann mit dem Pflaster war übrigens zwanzig Minuten schneller als ich, und Erkan sowieso. Aber ich bin angekommen, und das war alles, was ich wollte.\n\nHeute kann ich keine Treppe hinuntergehen, ohne mich festzuhalten. Trotzdem habe ich mich schon für den Herbstlauf im Oktober angemeldet. Mit den alten Schuhen, versprochen! Wer von euch läuft mit? Anfänger sind herzlich willkommen, denn ich weiß ja jetzt, wie man langsam anfängt.\n\nEure Laura"
                  }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Erkan ärgerte sich, weil Laura am Anfang so langsam war.",
                    "correct": false,
                    "explanation": {
                      "en": "*Er hat nie etwas dazu gesagt, sondern ist einfach langsam neben mir geblieben* – he was patient and talked about his holidays.",
                      "es": "*Er hat nie etwas dazu gesagt, sondern ist einfach langsam neben mir geblieben*: tuvo paciencia y le hablaba de sus vacaciones.",
                      "it": "*Er hat nie etwas dazu gesagt, sondern ist einfach langsam neben mir geblieben*: è stato paziente e le raccontava delle sue vacanze.",
                      "fr": "*Er hat nie etwas dazu gesagt, sondern ist einfach langsam neben mir geblieben* : il a été patient et lui parlait de ses vacances.",
                      "pt": "*Er hat nie etwas dazu gesagt, sondern ist einfach langsam neben mir geblieben*: teve paciência e falava-lhe das férias dele."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Die beiden trainierten auch im Winter draußen.",
                    "correct": true,
                    "explanation": {
                      "en": "*auch im Januar bei minus fünf Grad* – they ran three times a week in their lunch break, even when it was freezing.",
                      "es": "*auch im Januar bei minus fünf Grad*: corrían tres veces por semana en la pausa del mediodía, incluso con temperaturas bajo cero.",
                      "it": "*auch im Januar bei minus fünf Grad*: correvano tre volte alla settimana nella pausa pranzo, anche sotto zero.",
                      "fr": "*auch im Januar bei minus fünf Grad* : ils couraient trois fois par semaine pendant la pause de midi, même par temps de gel.",
                      "pt": "*auch im Januar bei minus fünf Grad*: corriam três vezes por semana na pausa do almoço, mesmo com temperaturas negativas."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Laura bekam beim Lauf Probleme, weil sie nicht auf Erkan gehört hatte.",
                    "correct": true,
                    "explanation": {
                      "en": "*„Zieh lieber die alten an“, hat Erkan noch gewarnt* – she wore the new shoes anyway, and after eight kilometres her feet hurt.",
                      "es": "*„Zieh lieber die alten an“, hat Erkan noch gewarnt*: aun así se puso las zapatillas nuevas, y a los ocho kilómetros le dolían los pies.",
                      "it": "*„Zieh lieber die alten an“, hat Erkan noch gewarnt*: lei ha messo lo stesso le scarpe nuove, e dopo otto chilometri le facevano male i piedi.",
                      "fr": "*„Zieh lieber die alten an“, hat Erkan noch gewarnt* : elle a quand même mis ses chaussures neuves, et au bout de huit kilomètres elle avait mal aux pieds.",
                      "pt": "*„Zieh lieber die alten an“, hat Erkan noch gewarnt*: mesmo assim calçou as sapatilhas novas, e ao fim de oito quilómetros doíam-lhe os pés."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Der ältere Mann kam erst nach Laura ins Ziel.",
                    "correct": false,
                    "explanation": {
                      "en": "*Der Mann mit dem Pflaster war übrigens zwanzig Minuten schneller als ich* – he is 72 but finished well before her.",
                      "es": "*Der Mann mit dem Pflaster war übrigens zwanzig Minuten schneller als ich*: tiene 72 años, pero llegó bastante antes que ella.",
                      "it": "*Der Mann mit dem Pflaster war übrigens zwanzig Minuten schneller als ich*: ha 72 anni, ma è arrivato molto prima di lei.",
                      "fr": "*Der Mann mit dem Pflaster war übrigens zwanzig Minuten schneller als ich* : il a 72 ans, mais il est arrivé bien avant elle.",
                      "pt": "*Der Mann mit dem Pflaster war übrigens zwanzig Minuten schneller als ich*: tem 72 anos, mas chegou bastante antes dela."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Laura ist enttäuscht, weil sie so lange gebraucht hat.",
                    "correct": false,
                    "explanation": {
                      "en": "*Aber ich bin angekommen, und das war alles, was ich wollte* – her time is not important to her; finishing was her goal.",
                      "es": "*Aber ich bin angekommen, und das war alles, was ich wollte*: el tiempo no le importa; su objetivo era llegar.",
                      "it": "*Aber ich bin angekommen, und das war alles, was ich wollte*: il tempo per lei non è importante; il suo obiettivo era arrivare.",
                      "fr": "*Aber ich bin angekommen, und das war alles, was ich wollte* : son temps n'est pas important pour elle ; son but était d'arriver.",
                      "pt": "*Aber ich bin angekommen, und das war alles, was ich wollte*: o tempo não é importante para ela; o objetivo era chegar ao fim."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Laura möchte in diesem Jahr noch an einem anderen Lauf teilnehmen.",
                    "correct": true,
                    "explanation": {
                      "en": "*Trotzdem habe ich mich schon für den Herbstlauf im Oktober angemeldet* – *trotzdem* = in spite of that: her legs hurt, but she has already signed up again.",
                      "es": "*Trotzdem habe ich mich schon für den Herbstlauf im Oktober angemeldet*: *trotzdem* = a pesar de eso: le duelen las piernas, pero ya se ha vuelto a inscribir.",
                      "it": "*Trotzdem habe ich mich schon für den Herbstlauf im Oktober angemeldet*: *trotzdem* = nonostante ciò: le fanno male le gambe, ma si è già iscritta di nuovo.",
                      "fr": "*Trotzdem habe ich mich schon für den Herbstlauf im Oktober angemeldet* : *trotzdem* = malgré cela : elle a mal aux jambes, mais elle s'est déjà réinscrite.",
                      "pt": "*Trotzdem habe ich mich schon für den Herbstlauf im Oktober angemeldet*: *trotzdem* = apesar disso: doem-lhe as pernas, mas já se inscreveu outra vez."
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
              "question": "Birte Olsen hatte die Idee, weil …",
              "options": ["ihr Keller zu voll war.", "sie keine Arbeit hatte.", "ihr Werkzeug kaputt war."],
              "correct": 0
            },
            "items": [
              {
                "id": "mk3-l2a",
                "title": {
                  "en": "Newspaper: a shop where nothing is sold",
                  "es": "Prensa: una tienda donde no se vende nada",
                  "it": "Giornale: un negozio in cui non si vende nulla",
                  "fr": "Presse : un magasin où rien n'est à vendre",
                  "pt": "Imprensa: uma loja onde nada se vende"
                },
                "topic": "shopping",
                "difficulty": "medium",
                "textType": "news",
                "texts": [
                  {
                    "heading": "Ein Laden, in dem nichts verkauft wird",
                    "body": "Die Bohrmaschine, das Zelt, das Waffeleisen: Viele Dinge braucht man nur ein- oder zweimal im Jahr. „Warum soll dann jeder alles kaufen?“, fragte sich Birte Olsen vor drei Jahren, als in ihrem Keller kein Platz mehr war. Zusammen mit vier Freunden eröffnete sie in Nordheim einen Leihladen. Dort stehen heute 900 Gegenstände in den Regalen, vom Werkzeugkoffer bis zum Schlitten.\n\nSo funktioniert es: Man bezahlt drei Euro im Monat und darf dafür bis zu fünf Dinge gleichzeitig ausleihen, höchstens zwei Wochen lang. Geht etwas kaputt, muss man es nicht gleich ersetzen. Zuerst versucht nämlich ein pensionierter Elektriker, der jeden Donnerstag kommt, den Schaden zu beheben. „Das gelingt ihm meistens“, sagt Olsen.\n\nInzwischen hat der Laden 650 Mitglieder. Einige Geschäftsleute in der Straße hatten am Anfang Angst, dass sie weniger verkaufen. Doch das Gegenteil ist passiert: Viele probieren ein Gerät zuerst aus und kaufen es dann im Geschäft nebenan. Nur eine Sorge hat Olsen noch: Der Laden ist zu klein geworden. Sie sucht deshalb neue Räume."
                  }
                ],
                "questions": [
                  {
                    "type": "mc",
                    "question": "Das Thema des Textes ist …",
                    "options": ["ein Elektriker, der alte Geräte sammelt.", "die Situation der Geschäfte in Nordheim.", "ein Ort, an dem man Dinge leihen kann."],
                    "correct": 2,
                    "explanation": {
                      "en": "*Zusammen mit vier Freunden eröffnete sie in Nordheim einen Leihladen* – *leihen* = to borrow or lend. The electrician and the shops are only details.",
                      "es": "*Zusammen mit vier Freunden eröffnete sie in Nordheim einen Leihladen*: *leihen* = prestar o tomar prestado. El electricista y las tiendas son solo detalles.",
                      "it": "*Zusammen mit vier Freunden eröffnete sie in Nordheim einen Leihladen*: *leihen* = prestare o prendere in prestito. L'elettricista e i negozi sono solo dettagli.",
                      "fr": "*Zusammen mit vier Freunden eröffnete sie in Nordheim einen Leihladen* : *leihen* = prêter ou emprunter. L'électricien et les magasins ne sont que des détails.",
                      "pt": "*Zusammen mit vier Freunden eröffnete sie in Nordheim einen Leihladen*: *leihen* = emprestar ou pedir emprestado. O eletricista e as lojas são só pormenores."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Wenn etwas kaputtgeht, …",
                    "options": ["muss man drei Euro bezahlen.", "wird zuerst eine Reparatur versucht.", "kauft der Laden sofort etwas Neues."],
                    "correct": 1,
                    "explanation": {
                      "en": "*Zuerst versucht nämlich ein pensionierter Elektriker, der jeden Donnerstag kommt, den Schaden zu beheben* – *einen Schaden beheben* = to repair damage. Three euros is the monthly fee.",
                      "es": "*Zuerst versucht nämlich ein pensionierter Elektriker, der jeden Donnerstag kommt, den Schaden zu beheben*: *einen Schaden beheben* = reparar un daño. Los tres euros son la cuota mensual.",
                      "it": "*Zuerst versucht nämlich ein pensionierter Elektriker, der jeden Donnerstag kommt, den Schaden zu beheben*: *einen Schaden beheben* = riparare un danno. I tre euro sono la quota mensile.",
                      "fr": "*Zuerst versucht nämlich ein pensionierter Elektriker, der jeden Donnerstag kommt, den Schaden zu beheben* : *einen Schaden beheben* = réparer un dommage. Les trois euros sont la cotisation mensuelle.",
                      "pt": "*Zuerst versucht nämlich ein pensionierter Elektriker, der jeden Donnerstag kommt, den Schaden zu beheben*: *einen Schaden beheben* = reparar um dano. Os três euros são a quota mensal."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Den Geschäften in der Straße …",
                    "options": ["hat der Leihladen nicht geschadet.", "fehlen inzwischen viele Kunden.", "gehören auch die Räume des Leihladens."],
                    "correct": 0,
                    "explanation": {
                      "en": "*Doch das Gegenteil ist passiert* – people try something out first and then buy it in the shop next door.",
                      "es": "*Doch das Gegenteil ist passiert*: la gente prueba primero el aparato y luego lo compra en la tienda de al lado.",
                      "it": "*Doch das Gegenteil ist passiert*: la gente prova prima l'apparecchio e poi lo compra nel negozio accanto.",
                      "fr": "*Doch das Gegenteil ist passiert* : les gens essaient d'abord l'appareil, puis l'achètent dans le magasin d'à côté.",
                      "pt": "*Doch das Gegenteil ist passiert*: as pessoas experimentam primeiro o aparelho e depois compram-no na loja ao lado."
                    }
                  }
                ]
              },
              {
                "id": "mk3-l2b",
                "title": {
                  "en": "Brochure: the village of stars",
                  "es": "Folleto: el pueblo de las estrellas",
                  "it": "Opuscolo: il paese delle stelle",
                  "fr": "Brochure : le village des étoiles",
                  "pt": "Folheto: a aldeia das estrelas"
                },
                "topic": "travel",
                "difficulty": "medium",
                "textType": "brochure",
                "texts": [
                  {
                    "heading": "Wo die Nacht noch dunkel ist",
                    "body": "In den meisten Städten sieht man nachts nur noch wenige Sterne, weil Lampen und Werbung den Himmel hell machen. Im österreichischen Bergdorf Hinterau ist das anders. Hier gehen um 22 Uhr alle Straßenlampen aus, und dann leuchten über den Dächern Tausende von Sternen.\n\nJeden Freitag führt die Astronomin Klara Wieser bis zu fünfzehn Gäste auf eine Wiese oberhalb der Kirche. Dort liegen Decken bereit, und es gibt heißen Tee. Auch zwei große Fernrohre stehen da. „Aber in den ersten zwanzig Minuten benutzen wir sie gar nicht“, sagt Wieser. „Die Augen müssen sich erst an die Dunkelheit gewöhnen. Deshalb bleiben auch alle Handys in der Tasche.“\n\nNicht alle Einwohner waren sofort begeistert. Manche hatten Angst, dass es auf den dunklen Straßen gefährlich wird. Passiert ist bisher aber nichts, und im Winter kommen heute doppelt so viele Urlauber wie früher.\n\nDie Führung dauert zwei Stunden und kostet 18 Euro, für Kinder die Hälfte. Wenn Wolken am Himmel sind, findet stattdessen ein Vortrag im Gemeindehaus statt. Warme Kleidung ist auch im August wichtig."
                  }
                ],
                "questions": [
                  {
                    "type": "mc",
                    "question": "Der Text beschreibt …",
                    "options": ["ein besonderes Angebot für Gäste.", "die Arbeit an einer Universität.", "Probleme mit dem Verkehr im Dorf."],
                    "correct": 0,
                    "explanation": {
                      "en": "*Jeden Freitag führt die Astronomin Klara Wieser bis zu fünfzehn Gäste auf eine Wiese oberhalb der Kirche* – it is a guided evening for tourists who want to see the stars.",
                      "es": "*Jeden Freitag führt die Astronomin Klara Wieser bis zu fünfzehn Gäste auf eine Wiese oberhalb der Kirche*: es una velada guiada para turistas que quieren ver las estrellas.",
                      "it": "*Jeden Freitag führt die Astronomin Klara Wieser bis zu fünfzehn Gäste auf eine Wiese oberhalb der Kirche*: è una serata guidata per turisti che vogliono vedere le stelle.",
                      "fr": "*Jeden Freitag führt die Astronomin Klara Wieser bis zu fünfzehn Gäste auf eine Wiese oberhalb der Kirche* : c'est une soirée guidée pour les touristes qui veulent voir les étoiles.",
                      "pt": "*Jeden Freitag führt die Astronomin Klara Wieser bis zu fünfzehn Gäste auf eine Wiese oberhalb der Kirche*: é uma noite guiada para turistas que querem ver as estrelas."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Am Anfang der Führung …",
                    "options": ["fotografieren die Gäste den Himmel.", "schauen die Gäste ohne Fernrohr nach oben.", "hören die Gäste einen Vortrag."],
                    "correct": 1,
                    "explanation": {
                      "en": "*Aber in den ersten zwanzig Minuten benutzen wir sie gar nicht* – *sie* are the telescopes: the eyes must get used to the dark first.",
                      "es": "*Aber in den ersten zwanzig Minuten benutzen wir sie gar nicht*: *sie* son los telescopios: los ojos tienen que acostumbrarse primero a la oscuridad.",
                      "it": "*Aber in den ersten zwanzig Minuten benutzen wir sie gar nicht*: *sie* sono i telescopi: gli occhi devono prima abituarsi al buio.",
                      "fr": "*Aber in den ersten zwanzig Minuten benutzen wir sie gar nicht* : *sie*, ce sont les télescopes : les yeux doivent d'abord s'habituer à l'obscurité.",
                      "pt": "*Aber in den ersten zwanzig Minuten benutzen wir sie gar nicht*: *sie* são os telescópios: os olhos têm de se habituar primeiro ao escuro."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Bei schlechtem Wetter …",
                    "options": ["bekommt man die Hälfte zurück.", "beginnt die Führung später.", "gibt es ein anderes Programm."],
                    "correct": 2,
                    "explanation": {
                      "en": "*Wenn Wolken am Himmel sind, findet stattdessen ein Vortrag im Gemeindehaus statt* – *stattdessen* = instead. Half price is only for children.",
                      "es": "*Wenn Wolken am Himmel sind, findet stattdessen ein Vortrag im Gemeindehaus statt*: *stattdessen* = en lugar de eso. La mitad del precio es solo para niños.",
                      "it": "*Wenn Wolken am Himmel sind, findet stattdessen ein Vortrag im Gemeindehaus statt*: *stattdessen* = invece. La metà del prezzo vale solo per i bambini.",
                      "fr": "*Wenn Wolken am Himmel sind, findet stattdessen ein Vortrag im Gemeindehaus statt* : *stattdessen* = à la place. Le demi-tarif est seulement pour les enfants.",
                      "pt": "*Wenn Wolken am Himmel sind, findet stattdessen ein Vortrag im Gemeindehaus statt*: *stattdessen* = em vez disso. Metade do preço é só para crianças."
                    }
                  }
                ]
              }
            ]
          },
          {
            "teil": 3,
            "minutes": 10,
            "task": "Suchen Sie zu jeder Situation die passende Anzeige (A–J). Jede Anzeige passt nur zu einer Situation, und H ist durch das Beispiel schon vergeben. Zu einer Situation passt keine Anzeige: Wählen Sie dort 0.",
            "intro": "Bei Ihren Bekannten geht es gerade viel ums Essen, und jeder sucht etwas anderes.",
            "example": { "type": "match", "statement": "Julian möchte am Wochenende in einem Restaurant etwas Geld verdienen.", "correct": "H" },
            "items": [
              {
                "id": "mk3-l3",
                "title": {
                  "en": "Ads: food and drink",
                  "es": "Anuncios: comer y beber",
                  "it": "Annunci: mangiare e bere",
                  "fr": "Annonces : manger et boire",
                  "pt": "Anúncios: comer e beber"
                },
                "topic": "shopping",
                "difficulty": "medium",
                "textType": "ads",
                "texts": [
                  {
                    "label": "A",
                    "heading": "Das Frühstück kommt!",
                    "body": "Warme Brötchen, Marmelade, Käse und Kaffee: Wir bringen samstags und sonntags zwischen 7 und 10 Uhr alles an Ihre Tür. Bestellen Sie bis 18 Uhr am Tag davor. Auch als Geschenk!"
                  },
                  {
                    "label": "B",
                    "heading": "Backen wie in Paris",
                    "body": "In unserem Tageskurs lernen Sie, wie man Croissants und Baguette macht. Samstag, 9 bis 16 Uhr, höchstens acht Personen. Was Sie gebacken haben, nehmen Sie natürlich mit nach Hause."
                  },
                  {
                    "label": "C",
                    "heading": "Gasthof Sonnenhof",
                    "body": "Feiern Sie bei uns! In unserem Saal ist Platz für 80 Gäste, und im Garten können die Kinder spielen. Menüs ab 28 Euro. Montags und dienstags bleibt unsere Küche geschlossen."
                  },
                  {
                    "label": "D",
                    "heading": "Vom Feld auf den Tisch",
                    "body": "Jede Woche packen wir für Sie eine Kiste mit Obst und Gemüse, das gerade in unserer Region wächst. Sie können sie freitags auf unserem Hof abholen, oder wir bringen sie zu Ihnen."
                  },
                  {
                    "label": "E",
                    "heading": "Nur für mich!",
                    "body": "Unser neues Kochbuch: 70 leichte Rezepte für Leute, die allein leben. Alles steht nach zwanzig Minuten auf dem Tisch, und es bleibt nichts übrig. In jeder Buchhandlung, 19 Euro."
                  },
                  {
                    "label": "F",
                    "heading": "Café Pause",
                    "body": "Hausgemachte Suppen und Kuchen, direkt gegenüber vom Rathaus. Montag bis Freitag gibt es zwischen 12 und 14 Uhr ein schnelles Mittagessen für 8,50 Euro. Sie brauchen nicht zu reservieren."
                  },
                  {
                    "label": "G",
                    "heading": "Grillplatz am Fluss",
                    "body": "Sie können unseren Platz mit Tischen und Bänken für 30 Personen von April bis Oktober mieten, 25 Euro pro Tag. Kohle, Essen und Getränke bringen Sie selbst mit. Anmeldung bei der Stadt."
                  },
                  {
                    "label": "H",
                    "heading": "Hilfe in der Küche gesucht",
                    "body": "Unsere Pizzeria braucht Unterstützung, immer freitags bis sonntags von 17 bis 22 Uhr. Erfahrung ist nicht nötig, gute Laune schon. Rufen Sie uns an, oder kommen Sie einfach vorbei."
                  },
                  {
                    "label": "I",
                    "heading": "Kochschule Pfanne und Co.",
                    "body": "Lecker ohne Fleisch! An vier Abenden zeigen wir Ihnen Gerichte aus Indien, Mexiko und dem Libanon. Der nächste Kurs beginnt am 3. November um 18.30 Uhr. Auch für Anfänger."
                  },
                  {
                    "label": "J",
                    "heading": "Partyservice Lindemann",
                    "body": "Wir bringen warme und kalte Speisen zu Ihrer Feier, auf Wunsch auch Geschirr und Gläser. Für 20 bis 100 Personen. Bitte bestellen Sie mindestens zwei Wochen vorher."
                  }
                ],
                "matchNone": true,
                "questions": [
                  {
                    "type": "match",
                    "statement": "Herr Vogt wohnt seit Kurzem allein und möchte schnell etwas für sich kochen.",
                    "correct": "E",
                    "explanation": {
                      "en": "*70 leichte Rezepte für Leute, die allein leben* – every dish in this book is ready in twenty minutes.",
                      "es": "*70 leichte Rezepte für Leute, die allein leben*: todos los platos de este libro están listos en veinte minutos.",
                      "it": "*70 leichte Rezepte für Leute, die allein leben*: tutti i piatti di questo libro sono pronti in venti minuti.",
                      "fr": "*70 leichte Rezepte für Leute, die allein leben* : tous les plats de ce livre sont prêts en vingt minutes.",
                      "pt": "*70 leichte Rezepte für Leute, die allein leben*: todos os pratos deste livro ficam prontos em vinte minutos."
                    }
                  },
                  {
                    "type": "match",
                    "statement": "Marie möchte ihre Eltern am Sonntagmorgen mit etwas Leckerem überraschen.",
                    "correct": "A",
                    "explanation": {
                      "en": "*Wir bringen samstags und sonntags zwischen 7 und 10 Uhr alles an Ihre Tür* – you can order the breakfast as a present for somebody else.",
                      "es": "*Wir bringen samstags und sonntags zwischen 7 und 10 Uhr alles an Ihre Tür*: el desayuno se puede encargar como regalo para otra persona.",
                      "it": "*Wir bringen samstags und sonntags zwischen 7 und 10 Uhr alles an Ihre Tür*: la colazione si può ordinare come regalo per qualcun altro.",
                      "fr": "*Wir bringen samstags und sonntags zwischen 7 und 10 Uhr alles an Ihre Tür* : on peut commander le petit déjeuner comme cadeau pour quelqu'un d'autre.",
                      "pt": "*Wir bringen samstags und sonntags zwischen 7 und 10 Uhr alles an Ihre Tür*: o pequeno-almoço pode ser encomendado como presente para outra pessoa."
                    }
                  },
                  {
                    "type": "match",
                    "statement": "Frau Berger hat übermorgen 25 Gäste zu Hause und möchte Essen bestellen.",
                    "correct": "0",
                    "explanation": {
                      "en": "*Bitte bestellen Sie mindestens zwei Wochen vorher* – service J would be right, but the day after tomorrow (*übermorgen*) is too soon.",
                      "es": "*Bitte bestellen Sie mindestens zwei Wochen vorher*: el servicio J sería el adecuado, pero pasado mañana (*übermorgen*) es demasiado pronto.",
                      "it": "*Bitte bestellen Sie mindestens zwei Wochen vorher*: il servizio J sarebbe giusto, ma dopodomani (*übermorgen*) è troppo presto.",
                      "fr": "*Bitte bestellen Sie mindestens zwei Wochen vorher* : le service J conviendrait, mais après-demain (*übermorgen*), c'est trop tôt.",
                      "pt": "*Bitte bestellen Sie mindestens zwei Wochen vorher*: o serviço J seria o certo, mas depois de amanhã (*übermorgen*) é cedo demais."
                    }
                  },
                  {
                    "type": "match",
                    "statement": "Ein Fußballverein möchte im Juli draußen essen und alles selbst mitbringen.",
                    "correct": "G",
                    "explanation": {
                      "en": "*Kohle, Essen und Getränke bringen Sie selbst mit* – at restaurant C, the food comes from the kitchen of the house.",
                      "es": "*Kohle, Essen und Getränke bringen Sie selbst mit*: en el restaurante C la comida la prepara la cocina de la casa.",
                      "it": "*Kohle, Essen und Getränke bringen Sie selbst mit*: nel ristorante C il cibo lo prepara la cucina del locale.",
                      "fr": "*Kohle, Essen und Getränke bringen Sie selbst mit* : au restaurant C, c'est la cuisine de la maison qui prépare le repas.",
                      "pt": "*Kohle, Essen und Getränke bringen Sie selbst mit*: no restaurante C a comida é feita pela cozinha da casa."
                    }
                  },
                  {
                    "type": "match",
                    "statement": "Herr Okoye arbeitet im Rathaus und hat mittags nur eine kurze Pause.",
                    "correct": "F",
                    "explanation": {
                      "en": "*ein schnelles Mittagessen für 8,50 Euro* – the café is right opposite the town hall (*gegenüber vom Rathaus*).",
                      "es": "*ein schnelles Mittagessen für 8,50 Euro*: el café está justo enfrente del ayuntamiento (*gegenüber vom Rathaus*).",
                      "it": "*ein schnelles Mittagessen für 8,50 Euro*: il caffè è proprio di fronte al municipio (*gegenüber vom Rathaus*).",
                      "fr": "*ein schnelles Mittagessen für 8,50 Euro* : le café est juste en face de la mairie (*gegenüber vom Rathaus*).",
                      "pt": "*ein schnelles Mittagessen für 8,50 Euro*: o café fica mesmo em frente à câmara municipal (*gegenüber vom Rathaus*)."
                    }
                  },
                  {
                    "type": "match",
                    "statement": "Familie Lang möchte öfter Gemüse essen, das nicht von weit her kommt.",
                    "correct": "D",
                    "explanation": {
                      "en": "*Obst und Gemüse, das gerade in unserer Region wächst* – the box comes every week from a farm nearby.",
                      "es": "*Obst und Gemüse, das gerade in unserer Region wächst*: la caja llega cada semana de una granja cercana.",
                      "it": "*Obst und Gemüse, das gerade in unserer Region wächst*: la cassetta arriva ogni settimana da una fattoria vicina.",
                      "fr": "*Obst und Gemüse, das gerade in unserer Region wächst* : le panier vient chaque semaine d'une ferme voisine.",
                      "pt": "*Obst und Gemüse, das gerade in unserer Region wächst*: o cabaz vem todas as semanas de uma quinta próxima."
                    }
                  },
                  {
                    "type": "match",
                    "statement": "Sabine ist seit einem Monat Vegetarierin und möchte neue Gerichte lernen.",
                    "correct": "I",
                    "explanation": {
                      "en": "*Lecker ohne Fleisch!* – the cooking school offers a four-evening course. In course B you only bake bread.",
                      "es": "*Lecker ohne Fleisch!*: la escuela de cocina ofrece un curso de cuatro tardes. En el curso B solo se hace pan.",
                      "it": "*Lecker ohne Fleisch!*: la scuola di cucina offre un corso di quattro serate. Nel corso B si fa solo il pane.",
                      "fr": "*Lecker ohne Fleisch!* : l'école de cuisine propose un cours de quatre soirées. Au cours B, on ne fait que du pain.",
                      "pt": "*Lecker ohne Fleisch!*: a escola de cozinha oferece um curso de quatro noites. No curso B só se faz pão."
                    }
                  }
                ]
              }
            ]
          },
          {
            "teil": 4,
            "minutes": 15,
            "task": "Lesen Sie die Kommentare. Findet die Person Hotels nur für Erwachsene gut? Wählen Sie ja oder nein.",
            "intro": "In einer Reisezeitschrift schreiben Leser über Hotels, in denen keine Kinder übernachten dürfen. Soll es solche Hotels geben?",
            "example": {
              "type": "yn",
              "statement": "Holger findet solche Hotels gut.",
              "correct": true,
              "text": {
                "heading": "Holger, 49, Ulm",
                "body": "Zwei Wochen ohne Geschrei am Frühstückstisch, davon träume ich das ganze Jahr. Ich wusste gar nicht, dass es solche Häuser gibt. Im nächsten Sommer probiere ich das sofort aus."
              }
            },
            "items": [
              {
                "id": "mk3-l4",
                "title": {
                  "en": "Readers' letters: hotels for adults only",
                  "es": "Cartas de lectores: hoteles solo para adultos",
                  "it": "Lettere dei lettori: hotel solo per adulti",
                  "fr": "Courrier des lecteurs : des hôtels réservés aux adultes",
                  "pt": "Cartas dos leitores: hotéis só para adultos"
                },
                "topic": "travel",
                "difficulty": "hard",
                "textType": "forum",
                "texts": [
                  {
                    "heading": "Sonja, 36, Kiel",
                    "body": "Meine Zwillinge sind vier, und natürlich sind sie manchmal laut. Aber Kinder gehören zum Leben wie Sonne und Regen. Was kommt als Nächstes, Hotels ohne alte Leute? Wer absolute Ruhe braucht, soll sich eben eine Hütte im Wald mieten."
                  },
                  {
                    "heading": "Jochen, 58, Basel",
                    "body": "Ich habe drei Enkel und spiele gern mit ihnen. Im Urlaub möchten meine Frau und ich aber auch einmal ungestört lesen. Für Familien gibt es Tausende von Hotels mit Rutsche und Kinderdisco. Da dürfen ein paar Häuser ruhig anders sein."
                  },
                  {
                    "heading": "Aylin, 27, Stuttgart",
                    "body": "Ich habe keine Kinder und schlafe im Urlaub gern lange. Trotzdem würde ich nie so ein Hotel buchen. Die lautesten Gäste in meinem letzten Urlaub waren nämlich fünf Männer um die fünfzig! Ob jemand stört, hat mit dem Alter überhaupt nichts zu tun."
                  },
                  {
                    "heading": "Markus, 44, Klagenfurt",
                    "body": "Wir hatten ein kleines Hotel am See. Einmal haben wir überlegt, nur noch Erwachsene aufzunehmen, denn das bringt mehr Geld. Zum Glück haben wir es nicht getan. Viele unserer treuesten Gäste kamen zuerst als Kinder und später mit der eigenen Familie. Ohne Kinderlachen ist ein Hotel für mich kein Urlaubsort."
                  },
                  {
                    "heading": "Beate, 51, Göttingen",
                    "body": "Viele regen sich darüber auf, und zuerst ging es mir genauso. Dann hat mir eine Freundin erzählt, warum sie so ein Haus sucht: Sie ist Erzieherin und hat jeden Tag 25 Kinder um sich. Das hat mich überzeugt. Niemand verliert etwas, wenn es auch diese Möglichkeit gibt."
                  },
                  {
                    "heading": "Florian, 31, München",
                    "body": "Unsere Tochter ist zwei. Nächsten Monat passt meine Mutter auf sie auf, und wir fahren zum ersten Mal wieder zu zweit weg. Genau dann möchte ich keine fremden Kinder hören! Mit der Kleinen buchen wir danach wieder etwas anderes. So findet jeder das Richtige."
                  },
                  {
                    "heading": "Helene, 66, Wien",
                    "body": "Ruhe ist etwas Schönes, da gebe ich allen recht. Man erreicht sie aber auch anders: zum Beispiel mit zwei Speiseräumen oder mit festen Zeiten am Pool. Eine ganze Gruppe von Menschen schon an der Tür wegzuschicken, das passt nicht in unsere Zeit."
                  }
                ],
                "questions": [
                  {
                    "type": "yn",
                    "statement": "Sonja findet solche Hotels gut.",
                    "correct": false,
                    "explanation": {
                      "en": "*Was kommt als Nächstes, Hotels ohne alte Leute?* – the question is ironic: she thinks it is wrong to shut a group out.",
                      "es": "*Was kommt als Nächstes, Hotels ohne alte Leute?*: la pregunta es irónica: le parece mal excluir a un grupo.",
                      "it": "*Was kommt als Nächstes, Hotels ohne alte Leute?*: la domanda è ironica: secondo lei è sbagliato escludere un gruppo.",
                      "fr": "*Was kommt als Nächstes, Hotels ohne alte Leute?* : la question est ironique : pour elle, exclure un groupe est une erreur.",
                      "pt": "*Was kommt als Nächstes, Hotels ohne alte Leute?*: a pergunta é irónica: ela acha errado excluir um grupo."
                    }
                  },
                  {
                    "type": "yn",
                    "statement": "Jochen findet solche Hotels gut.",
                    "correct": true,
                    "explanation": {
                      "en": "*Da dürfen ein paar Häuser ruhig anders sein* – *ruhig* here = there is no problem with it. There are enough family hotels.",
                      "es": "*Da dürfen ein paar Häuser ruhig anders sein*: *ruhig* aquí = sin problema, tranquilamente. Ya hay suficientes hoteles familiares.",
                      "it": "*Da dürfen ein paar Häuser ruhig anders sein*: *ruhig* qui = tranquillamente, senza problemi. Di hotel per famiglie ce ne sono abbastanza.",
                      "fr": "*Da dürfen ein paar Häuser ruhig anders sein* : *ruhig* ici = sans problème. Il y a assez d'hôtels pour les familles.",
                      "pt": "*Da dürfen ein paar Häuser ruhig anders sein*: *ruhig* aqui = à vontade, sem problema. Já há hotéis suficientes para famílias."
                    }
                  },
                  {
                    "type": "yn",
                    "statement": "Aylin findet solche Hotels gut.",
                    "correct": false,
                    "explanation": {
                      "en": "*Trotzdem würde ich nie so ein Hotel buchen* – adults can be just as loud as children, she says.",
                      "es": "*Trotzdem würde ich nie so ein Hotel buchen*: dice que los adultos pueden ser tan ruidosos como los niños.",
                      "it": "*Trotzdem würde ich nie so ein Hotel buchen*: dice che gli adulti possono essere rumorosi quanto i bambini.",
                      "fr": "*Trotzdem würde ich nie so ein Hotel buchen* : elle dit que les adultes peuvent être aussi bruyants que les enfants.",
                      "pt": "*Trotzdem würde ich nie so ein Hotel buchen*: diz que os adultos podem ser tão barulhentos como as crianças."
                    }
                  },
                  {
                    "type": "yn",
                    "statement": "Markus findet solche Hotels gut.",
                    "correct": false,
                    "explanation": {
                      "en": "*Zum Glück haben wir es nicht getan* – *zum Glück* = luckily: he once thought about it because of the money, but he is glad he decided against it.",
                      "es": "*Zum Glück haben wir es nicht getan*: *zum Glück* = por suerte: lo pensó una vez por el dinero, pero se alegra de no haberlo hecho.",
                      "it": "*Zum Glück haben wir es nicht getan*: *zum Glück* = per fortuna: ci ha pensato una volta per i soldi, ma è contento di non averlo fatto.",
                      "fr": "*Zum Glück haben wir es nicht getan* : *zum Glück* = heureusement : il y a pensé une fois pour l'argent, mais il est content de ne pas l'avoir fait.",
                      "pt": "*Zum Glück haben wir es nicht getan*: *zum Glück* = felizmente: pensou nisso uma vez por causa do dinheiro, mas ficou contente por não o ter feito."
                    }
                  },
                  {
                    "type": "yn",
                    "statement": "Beate findet solche Hotels gut.",
                    "correct": true,
                    "explanation": {
                      "en": "*Das hat mich überzeugt* – at first she was against it, but her friend's story changed her mind.",
                      "es": "*Das hat mich überzeugt*: al principio estaba en contra, pero la historia de su amiga la hizo cambiar de opinión.",
                      "it": "*Das hat mich überzeugt*: all'inizio era contraria, ma la storia della sua amica le ha fatto cambiare idea.",
                      "fr": "*Das hat mich überzeugt* : au début, elle était contre, mais l'histoire de son amie l'a fait changer d'avis.",
                      "pt": "*Das hat mich überzeugt*: no início era contra, mas a história da amiga fê-la mudar de opinião."
                    }
                  },
                  {
                    "type": "yn",
                    "statement": "Florian findet solche Hotels gut.",
                    "correct": true,
                    "explanation": {
                      "en": "*So findet jeder das Richtige* – he has a child himself, but he likes having the choice.",
                      "es": "*So findet jeder das Richtige*: él mismo tiene una hija, pero le gusta poder elegir.",
                      "it": "*So findet jeder das Richtige*: anche lui ha una figlia, ma gli piace poter scegliere.",
                      "fr": "*So findet jeder das Richtige* : il a lui-même un enfant, mais il aime avoir le choix.",
                      "pt": "*So findet jeder das Richtige*: ele próprio tem uma filha, mas gosta de poder escolher."
                    }
                  },
                  {
                    "type": "yn",
                    "statement": "Helene findet solche Hotels gut.",
                    "correct": false,
                    "explanation": {
                      "en": "*das passt nicht in unsere Zeit* – she likes quiet too, but she suggests other solutions.",
                      "es": "*das passt nicht in unsere Zeit*: a ella también le gusta la tranquilidad, pero propone otras soluciones.",
                      "it": "*das passt nicht in unsere Zeit*: anche a lei piace la tranquillità, ma propone altre soluzioni.",
                      "fr": "*das passt nicht in unsere Zeit* : elle aime aussi le calme, mais elle propose d'autres solutions.",
                      "pt": "*das passt nicht in unsere Zeit*: ela também gosta de sossego, mas propõe outras soluções."
                    }
                  }
                ]
              }
            ]
          },
          {
            "teil": 5,
            "minutes": 10,
            "task": "Lesen Sie die Aufgaben und die Regeln. Welche Lösung passt: a, b oder c?",
            "intro": "Sie haben kein eigenes Auto und möchten ab und zu eins bei „Fahrbereit“ leihen. Vorher lesen Sie die Regeln.",
            "items": [
              {
                "id": "mk3-l5",
                "title": {
                  "en": "Rules: car sharing",
                  "es": "Normas: el carsharing",
                  "it": "Regolamento: il car sharing",
                  "fr": "Règlement : l'autopartage",
                  "pt": "Regulamento: o carsharing"
                },
                "topic": "mobility",
                "difficulty": "medium",
                "textType": "rules",
                "texts": [
                  {
                    "heading": "So funktioniert „Fahrbereit“",
                    "body": "**Anmeldung:** Mitmachen können alle, die mindestens 21 Jahre alt sind und seit einem Jahr einen Führerschein haben. Kommen Sie mit Führerschein und Ausweis in unser Büro. Ihre Kundenkarte bekommen Sie dann sofort.\n\n**Buchen und abholen:** Sie buchen im Internet oder am Telefon. Mit der Kundenkarte öffnen Sie das Auto, der Schlüssel liegt darin. Sehen Sie sich das Auto zuerst genau an. Hat es einen Schaden, rufen Sie uns bitte an, bevor Sie losfahren.\n\n**Ändern und absagen:** Bis 24 Stunden vor der Fahrt können Sie kostenlos absagen. Danach zahlen Sie die Hälfte des Preises. Brauchen Sie das Auto länger? Sagen Sie uns rechtzeitig Bescheid. Wer einfach zu spät zurückkommt, zahlt 20 Euro extra.\n\n**Unterwegs:** Es dürfen auch andere Personen fahren, wenn sie bei uns angemeldet sind. Rauchen ist in allen Autos verboten. Tiere müssen in einer Transportbox sitzen. Möchten Sie ins Ausland fahren? Das ist möglich, aber fragen Sie uns vorher.\n\n**Tanken:** Das Benzin ist im Preis enthalten. Ist der Tank nur noch zu einem Viertel voll, tanken Sie bitte, bevor Sie das Auto zurückbringen. Bezahlen Sie dann mit unserer Tankkarte, die im Auto liegt.\n\n**Zurückbringen:** Stellen Sie das Auto wieder auf den Parkplatz, von dem Sie es abgeholt haben. Bitte nehmen Sie Ihren Müll mit. Ist das Auto innen sehr schmutzig, müssen Sie die Reinigung bezahlen."
                  }
                ],
                "questions": [
                  {
                    "type": "mc",
                    "question": "Wenn man am Auto einen Schaden entdeckt, soll man …",
                    "options": ["noch vor der Fahrt anrufen.", "das Auto zum Büro bringen.", "ein anderes Auto buchen."],
                    "correct": 0,
                    "explanation": {
                      "en": "*Hat es einen Schaden, rufen Sie uns bitte an, bevor Sie losfahren* – *Hat es …, …* without *wenn* is also a condition: if it is damaged.",
                      "es": "*Hat es einen Schaden, rufen Sie uns bitte an, bevor Sie losfahren*: *Hat es …, …* sin *wenn* también expresa una condición: si tiene un daño.",
                      "it": "*Hat es einen Schaden, rufen Sie uns bitte an, bevor Sie losfahren*: *Hat es …, …* senza *wenn* esprime anche una condizione: se ha un danno.",
                      "fr": "*Hat es einen Schaden, rufen Sie uns bitte an, bevor Sie losfahren* : *Hat es …, …* sans *wenn* exprime aussi une condition : s'il est abîmé.",
                      "pt": "*Hat es einen Schaden, rufen Sie uns bitte an, bevor Sie losfahren*: *Hat es …, …* sem *wenn* também exprime uma condição: se tiver um dano."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Wer erst am Tag der Fahrt absagt, …",
                    "options": ["bezahlt nichts.", "bezahlt immer 20 Euro.", "bezahlt einen Teil des Preises."],
                    "correct": 2,
                    "explanation": {
                      "en": "*Danach zahlen Sie die Hälfte des Preises* – cancelling is only free up to 24 hours before. The 20 euros are for people who come back late.",
                      "es": "*Danach zahlen Sie die Hälfte des Preises*: anular solo es gratis hasta 24 horas antes. Los 20 euros son para quien vuelve tarde.",
                      "it": "*Danach zahlen Sie die Hälfte des Preises*: annullare è gratis solo fino a 24 ore prima. I 20 euro sono per chi torna in ritardo.",
                      "fr": "*Danach zahlen Sie die Hälfte des Preises* : annuler n'est gratuit que jusqu'à 24 heures avant. Les 20 euros sont pour ceux qui rentrent en retard.",
                      "pt": "*Danach zahlen Sie die Hälfte des Preises*: cancelar só é grátis até 24 horas antes. Os 20 euros são para quem volta atrasado."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Eine Freundin darf auch mit dem Auto fahren, wenn sie …",
                    "options": ["einen Ausweis dabeihat.", "selbst Kundin bei Fahrbereit ist.", "Ihre Kundenkarte benutzt."],
                    "correct": 1,
                    "explanation": {
                      "en": "*Es dürfen auch andere Personen fahren, wenn sie bei uns angemeldet sind* – *angemeldet sein* = to be registered; you need your ID only to register.",
                      "es": "*Es dürfen auch andere Personen fahren, wenn sie bei uns angemeldet sind*: *angemeldet sein* = estar registrado; el documento de identidad solo hace falta para registrarse.",
                      "it": "*Es dürfen auch andere Personen fahren, wenn sie bei uns angemeldet sind*: *angemeldet sein* = essere iscritto; il documento serve solo per iscriversi.",
                      "fr": "*Es dürfen auch andere Personen fahren, wenn sie bei uns angemeldet sind* : *angemeldet sein* = être inscrit ; la pièce d'identité ne sert que pour s'inscrire.",
                      "pt": "*Es dürfen auch andere Personen fahren, wenn sie bei uns angemeldet sind*: *angemeldet sein* = estar inscrito; o documento de identificação só é preciso para a inscrição."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Das Benzin …",
                    "options": ["bezahlt man zuerst selbst.", "muss man nach jeder Fahrt nachfüllen.", "kostet nichts extra."],
                    "correct": 2,
                    "explanation": {
                      "en": "*Das Benzin ist im Preis enthalten* – you only fill up when the tank is nearly empty, and you pay with the company's card.",
                      "es": "*Das Benzin ist im Preis enthalten*: solo se reposta cuando el depósito está casi vacío, y se paga con la tarjeta de la empresa.",
                      "it": "*Das Benzin ist im Preis enthalten*: si fa benzina solo quando il serbatoio è quasi vuoto, e si paga con la carta dell'azienda.",
                      "fr": "*Das Benzin ist im Preis enthalten* : on ne fait le plein que si le réservoir est presque vide, et on paie avec la carte de l'entreprise.",
                      "pt": "*Das Benzin ist im Preis enthalten*: só se abastece quando o depósito está quase vazio, e paga-se com o cartão da empresa."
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
                "id": "mk3-h1-1",
                "audioSrc": "audio/mk3/h1-1.mp3",
                "title": {
                  "en": "Voicemail from the furniture shop",
                  "es": "Mensaje de voz de la tienda de muebles",
                  "it": "Messaggio in segreteria del negozio di mobili",
                  "fr": "Message vocal du magasin de meubles",
                  "pt": "Mensagem de voz da loja de móveis"
                },
                "topic": "home",
                "difficulty": "medium",
                "kind": "monologue",
                "situation": {
                  "en": "You hear a message on your voicemail.",
                  "es": "Escuchas un mensaje en el contestador.",
                  "it": "Ascolti un messaggio in segreteria.",
                  "fr": "Tu écoutes un message sur ton répondeur.",
                  "pt": "Ouves uma mensagem no atendedor de chamadas."
                },
                "speakers": [{ "name": "Herr Petzold", "gender": "male" }],
                "script": [
                  {
                    "speaker": "Herr Petzold",
                    "text": "Guten Tag, Frau Arndt, hier ist das Möbelhaus Hansmann, Petzold am Apparat. Ihr neues Sofa ist da!"
                  },
                  {
                    "speaker": "Herr Petzold",
                    "text": "Wir möchten es Ihnen gern am Dienstag zwischen acht und zwölf Uhr bringen. Genauer kann ich es leider nicht sagen, aber der Fahrer ruft Sie eine halbe Stunde vorher an."
                  },
                  {
                    "speaker": "Herr Petzold",
                    "text": "Eine Frage habe ich noch: Sie wohnen ja im dritten Stock. Gibt es bei Ihnen im Haus einen Aufzug? Wenn nicht, müssen wir nämlich drei Leute schicken."
                  },
                  {
                    "speaker": "Herr Petzold",
                    "text": "Ihr altes Sofa nehmen wir gern mit, das kostet Sie nichts. Bitte rufen Sie uns bis Montagmittag zurück. Vielen Dank!"
                  }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Das Sofa wird an einem Vormittag geliefert.",
                    "correct": true,
                    "explanation": {
                      "en": "*am Dienstag zwischen acht und zwölf Uhr* – *liefern* = to deliver. The driver will phone half an hour before.",
                      "es": "*am Dienstag zwischen acht und zwölf Uhr*: *liefern* = entregar a domicilio. El conductor llamará media hora antes.",
                      "it": "*am Dienstag zwischen acht und zwölf Uhr*: *liefern* = consegnare. L'autista chiamerà mezz'ora prima.",
                      "fr": "*am Dienstag zwischen acht und zwölf Uhr* : *liefern* = livrer. Le chauffeur appellera une demi-heure avant.",
                      "pt": "*am Dienstag zwischen acht und zwölf Uhr*: *liefern* = entregar. O motorista telefona meia hora antes."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Herr Petzold möchte wissen, …",
                    "options": ["ob Frau Arndt das alte Sofa behält.", "in welchem Stock Frau Arndt wohnt.", "ob das Haus einen Aufzug hat."],
                    "correct": 2,
                    "explanation": {
                      "en": "*Gibt es bei Ihnen im Haus einen Aufzug?* – he already knows the floor. Without a lift he has to send more people.",
                      "es": "*Gibt es bei Ihnen im Haus einen Aufzug?*: el piso ya lo sabe. Si no hay ascensor, tiene que mandar a más gente.",
                      "it": "*Gibt es bei Ihnen im Haus einen Aufzug?*: il piano lo sa già. Senza ascensore deve mandare più persone.",
                      "fr": "*Gibt es bei Ihnen im Haus einen Aufzug?* : il connaît déjà l'étage. Sans ascenseur, il doit envoyer plus de monde.",
                      "pt": "*Gibt es bei Ihnen im Haus einen Aufzug?*: o andar já o sabe. Sem elevador, tem de mandar mais pessoas."
                    }
                  }
                ]
              },
              {
                "id": "mk3-h1-2",
                "audioSrc": "audio/mk3/h1-2.mp3",
                "title": {
                  "en": "Announcement on the ferry",
                  "es": "Aviso en el ferri",
                  "it": "Annuncio sul traghetto",
                  "fr": "Annonce sur le ferry",
                  "pt": "Aviso no ferry"
                },
                "topic": "travel",
                "difficulty": "medium",
                "kind": "monologue",
                "situation": {
                  "en": "You are on a ferry and hear an announcement.",
                  "es": "Estás en un ferri y oyes un aviso.",
                  "it": "Sei su un traghetto e senti un annuncio.",
                  "fr": "Tu es sur un ferry et tu entends une annonce.",
                  "pt": "Estás num ferry e ouves um aviso."
                },
                "speakers": [{ "name": "Durchsage", "gender": "female" }],
                "script": [
                  { "speaker": "Durchsage", "text": "Meine Damen und Herren, herzlich willkommen an Bord! In wenigen Minuten fahren wir los." },
                  {
                    "speaker": "Durchsage",
                    "text": "Weil es heute sehr windig ist, dauert die Fahrt etwas länger als sonst. Wir erreichen die Insel gegen 11.40 Uhr."
                  },
                  {
                    "speaker": "Durchsage",
                    "text": "Unser Restaurant auf Deck zwei öffnet in zehn Minuten. Dort bekommen Sie warme und kalte Gerichte. Auf dem oberen Deck ist Rauchen nicht erlaubt."
                  },
                  {
                    "speaker": "Durchsage",
                    "text": "Und noch eine Information für die Autofahrer: In einem blauen Kombi aus Hamburg brennt noch das Licht. Bitte gehen Sie jetzt gleich noch einmal zu Ihrem Wagen, denn während der Fahrt ist das Autodeck geschlossen. Vielen Dank!"
                  }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Das Schiff kommt heute schneller auf der Insel an als sonst.",
                    "correct": false,
                    "explanation": {
                      "en": "*Weil es heute sehr windig ist, dauert die Fahrt etwas länger als sonst* – it takes longer because of the wind.",
                      "es": "*Weil es heute sehr windig ist, dauert die Fahrt etwas länger als sonst*: tarda más a causa del viento.",
                      "it": "*Weil es heute sehr windig ist, dauert die Fahrt etwas länger als sonst*: ci mette di più a causa del vento.",
                      "fr": "*Weil es heute sehr windig ist, dauert die Fahrt etwas länger als sonst* : le trajet est plus long à cause du vent.",
                      "pt": "*Weil es heute sehr windig ist, dauert die Fahrt etwas länger als sonst*: demora mais por causa do vento."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Der Besitzer des blauen Autos soll …",
                    "options": ["das Licht ausmachen.", "an einem anderen Platz parken.", "bis zur Ankunft warten."],
                    "correct": 0,
                    "explanation": {
                      "en": "*In einem blauen Kombi aus Hamburg brennt noch das Licht* – he has to go now, because the car deck will be closed during the crossing.",
                      "es": "*In einem blauen Kombi aus Hamburg brennt noch das Licht*: tiene que ir ahora, porque la cubierta de coches estará cerrada durante el viaje.",
                      "it": "*In einem blauen Kombi aus Hamburg brennt noch das Licht*: deve andarci subito, perché il ponte auto resta chiuso durante la traversata.",
                      "fr": "*In einem blauen Kombi aus Hamburg brennt noch das Licht* : il doit y aller maintenant, car le pont des voitures sera fermé pendant la traversée.",
                      "pt": "*In einem blauen Kombi aus Hamburg brennt noch das Licht*: tem de ir já, porque o convés dos carros fica fechado durante a viagem."
                    }
                  }
                ]
              },
              {
                "id": "mk3-h1-3",
                "audioSrc": "audio/mk3/h1-3.mp3",
                "title": {
                  "en": "Radio: a product recall",
                  "es": "Radio: retirada de un producto",
                  "it": "Radio: ritiro di un prodotto",
                  "fr": "Radio : rappel d'un produit",
                  "pt": "Rádio: recolha de um produto"
                },
                "topic": "shopping",
                "difficulty": "medium",
                "kind": "monologue",
                "situation": {
                  "en": "You hear some information on the radio.",
                  "es": "Escuchas una información en la radio.",
                  "it": "Ascolti un'informazione alla radio.",
                  "fr": "Tu entends une information à la radio.",
                  "pt": "Ouves uma informação na rádio."
                },
                "speakers": [{ "name": "Radiosprecher", "gender": "male" }],
                "script": [
                  { "speaker": "Radiosprecher", "text": "Und jetzt eine wichtige Information für alle, die in dieser Woche Käse gekauft haben." },
                  {
                    "speaker": "Radiosprecher",
                    "text": "Die Käserei Bergmann ruft ihren Frischkäse mit Kräutern zurück, weil man in einigen Packungen kleine Plastikteile gefunden hat. Es geht nur um die Packungen, die bis zum vierzehnten Mai haltbar sind."
                  },
                  {
                    "speaker": "Radiosprecher",
                    "text": "Bitte essen Sie diesen Käse nicht! Bringen Sie ihn einfach in den Supermarkt. Dort bekommen Sie Ihr Geld zurück, auch ohne Kassenzettel."
                  },
                  { "speaker": "Radiosprecher", "text": "Alle anderen Produkte der Käserei sind in Ordnung." },
                  {
                    "speaker": "Radiosprecher",
                    "text": "Haben Sie noch Fragen? Eine Telefonnummer finden Sie auf unserer Internetseite. Und nun geht es weiter mit Musik!"
                  }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Zurzeit soll man gar keinen Käse von dieser Firma essen.",
                    "correct": false,
                    "explanation": {
                      "en": "*Alle anderen Produkte der Käserei sind in Ordnung* – it is only about one cream cheese with a certain date.",
                      "es": "*Alle anderen Produkte der Käserei sind in Ordnung*: solo se trata de un queso fresco con una fecha concreta.",
                      "it": "*Alle anderen Produkte der Käserei sind in Ordnung*: si tratta solo di un formaggio fresco con una certa data.",
                      "fr": "*Alle anderen Produkte der Käserei sind in Ordnung* : il s'agit seulement d'un fromage frais avec une certaine date.",
                      "pt": "*Alle anderen Produkte der Käserei sind in Ordnung*: trata-se só de um queijo fresco com uma determinada data."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Wer den Käse in den Supermarkt bringt, …",
                    "options": ["braucht einen Kassenzettel.", "bekommt sein Geld wieder.", "erhält eine neue Packung."],
                    "correct": 1,
                    "explanation": {
                      "en": "*Dort bekommen Sie Ihr Geld zurück, auch ohne Kassenzettel* – *der Kassenzettel* = the receipt; it is not necessary here.",
                      "es": "*Dort bekommen Sie Ihr Geld zurück, auch ohne Kassenzettel*: *der Kassenzettel* = el tique de compra; aquí no hace falta.",
                      "it": "*Dort bekommen Sie Ihr Geld zurück, auch ohne Kassenzettel*: *der Kassenzettel* = lo scontrino; qui non serve.",
                      "fr": "*Dort bekommen Sie Ihr Geld zurück, auch ohne Kassenzettel* : *der Kassenzettel* = le ticket de caisse ; ici, il n'est pas nécessaire.",
                      "pt": "*Dort bekommen Sie Ihr Geld zurück, auch ohne Kassenzettel*: *der Kassenzettel* = o talão de compra; aqui não é preciso."
                    }
                  }
                ]
              },
              {
                "id": "mk3-h1-4",
                "audioSrc": "audio/mk3/h1-4.mp3",
                "title": {
                  "en": "Voicemail from your sister: paint for the kitchen",
                  "es": "Mensaje de tu hermana: pintura para la cocina",
                  "it": "Messaggio di tua sorella: la vernice per la cucina",
                  "fr": "Message de ta sœur : la peinture pour la cuisine",
                  "pt": "Mensagem da tua irmã: tinta para a cozinha"
                },
                "topic": "home",
                "difficulty": "medium",
                "kind": "monologue",
                "situation": {
                  "en": "You hear a message on your voicemail.",
                  "es": "Escuchas un mensaje en el contestador.",
                  "it": "Ascolti un messaggio in segreteria.",
                  "fr": "Tu écoutes un message sur ton répondeur.",
                  "pt": "Ouves uma mensagem no atendedor de chamadas."
                },
                "speakers": [{ "name": "Vera", "gender": "female" }],
                "script": [
                  { "speaker": "Vera", "text": "Hallo Moritz, hier ist Vera. Ich stehe gerade im Baumarkt und suche die Farbe für Omas Küche." },
                  {
                    "speaker": "Vera",
                    "text": "Das helle Grün, das sie sich gewünscht hat, gibt es leider nicht mehr. Hier steht nur noch ein dunkles, und das gefällt ihr bestimmt nicht. Ich würde lieber Gelb nehmen, dann sieht die Küche auch größer aus."
                  },
                  { "speaker": "Vera", "text": "Fragst du sie bitte mal? Du bist ja gerade bei ihr, und ihr Telefon ist die ganze Zeit besetzt." },
                  {
                    "speaker": "Vera",
                    "text": "Pinsel und alles andere habe ich schon im Wagen. Ach ja, am Samstag fangen wir erst um zehn an, nicht um neun, Oma möchte in Ruhe frühstücken. Melde dich schnell, ja?"
                  }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Die Farbe, die die Großmutter wollte, ist nicht mehr zu bekommen.",
                    "correct": true,
                    "explanation": {
                      "en": "*Das helle Grün, das sie sich gewünscht hat, gibt es leider nicht mehr* – only a dark green is left, so Vera suggests yellow.",
                      "es": "*Das helle Grün, das sie sich gewünscht hat, gibt es leider nicht mehr*: solo queda un verde oscuro, por eso Vera propone el amarillo.",
                      "it": "*Das helle Grün, das sie sich gewünscht hat, gibt es leider nicht mehr*: è rimasto solo un verde scuro, quindi Vera propone il giallo.",
                      "fr": "*Das helle Grün, das sie sich gewünscht hat, gibt es leider nicht mehr* : il ne reste qu'un vert foncé, Vera propose donc du jaune.",
                      "pt": "*Das helle Grün, das sie sich gewünscht hat, gibt es leider nicht mehr*: só há um verde-escuro, por isso a Vera propõe amarelo."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Moritz soll …",
                    "options": ["in den Baumarkt kommen.", "mit der Großmutter sprechen.", "noch einen Pinsel kaufen."],
                    "correct": 1,
                    "explanation": {
                      "en": "*Fragst du sie bitte mal?* – he is at their grandmother's place; Vera already has the brushes.",
                      "es": "*Fragst du sie bitte mal?*: él está en casa de la abuela; los pinceles ya los tiene Vera.",
                      "it": "*Fragst du sie bitte mal?*: lui è dalla nonna; i pennelli li ha già Vera.",
                      "fr": "*Fragst du sie bitte mal?* : il est chez leur grand-mère ; Vera a déjà les pinceaux.",
                      "pt": "*Fragst du sie bitte mal?*: ele está em casa da avó; os pincéis já a Vera os tem."
                    }
                  }
                ]
              },
              {
                "id": "mk3-h1-5",
                "audioSrc": "audio/mk3/h1-5.mp3",
                "title": {
                  "en": "Recorded message: the snow report",
                  "es": "Mensaje grabado: el parte de nieve",
                  "it": "Messaggio registrato: il bollettino della neve",
                  "fr": "Message enregistré : le bulletin d'enneigement",
                  "pt": "Mensagem gravada: o boletim da neve"
                },
                "topic": "sport",
                "difficulty": "medium",
                "kind": "monologue",
                "situation": {
                  "en": "You call a ski resort and hear a recorded message.",
                  "es": "Llamas a una estación de esquí y oyes un mensaje grabado.",
                  "it": "Chiami una località sciistica e senti un messaggio registrato.",
                  "fr": "Tu appelles une station de ski et tu entends un message enregistré.",
                  "pt": "Ligas para uma estância de esqui e ouves uma mensagem gravada."
                },
                "speakers": [{ "name": "Ansage", "gender": "male" }],
                "script": [
                  {
                    "speaker": "Ansage",
                    "text": "Guten Morgen und willkommen beim Schneetelefon vom Skigebiet Sonnkogel. Heute ist Donnerstag, der neunte Februar."
                  },
                  { "speaker": "Ansage", "text": "In der Nacht sind zwanzig Zentimeter Schnee gefallen, auf unseren Pisten liegt also genug davon." },
                  {
                    "speaker": "Ansage",
                    "text": "Und so wird das Wetter: Am Vormittag scheint die Sonne, ab Mittag gibt es starken Wind. Der große Sessellift fährt deshalb heute nur bis 13 Uhr. Alle anderen Lifte sind wie immer bis 16 Uhr geöffnet."
                  },
                  {
                    "speaker": "Ansage",
                    "text": "Unser Tipp für Familien: Kinder unter zehn Jahren fahren in dieser Woche kostenlos. Fragen Sie an der Kasse danach!"
                  },
                  { "speaker": "Ansage", "text": "Die Straße zum Parkplatz ist frei, Sie brauchen aber Winterreifen. Viel Spaß im Schnee!" }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "In der letzten Nacht hat es geschneit.",
                    "correct": true,
                    "explanation": {
                      "en": "*In der Nacht sind zwanzig Zentimeter Schnee gefallen* – *es schneit – es hat geschneit*: snow fell last night.",
                      "es": "*In der Nacht sind zwanzig Zentimeter Schnee gefallen*: *es schneit – es hat geschneit*: anoche cayó nieve.",
                      "it": "*In der Nacht sind zwanzig Zentimeter Schnee gefallen*: *es schneit – es hat geschneit*: stanotte è caduta la neve.",
                      "fr": "*In der Nacht sind zwanzig Zentimeter Schnee gefallen* : *es schneit – es hat geschneit* : il a neigé cette nuit.",
                      "pt": "*In der Nacht sind zwanzig Zentimeter Schnee gefallen*: *es schneit – es hat geschneit*: ontem à noite caiu neve."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Am Nachmittag …",
                    "options": ["sind nicht mehr alle Lifte offen.", "wird das Wetter besser.", "ist die Straße zum Parkplatz gesperrt."],
                    "correct": 0,
                    "explanation": {
                      "en": "*Der große Sessellift fährt deshalb heute nur bis 13 Uhr* – because of the strong wind; the other lifts run until 4 p.m.",
                      "es": "*Der große Sessellift fährt deshalb heute nur bis 13 Uhr*: por el viento fuerte; los demás remontes funcionan hasta las 16 h.",
                      "it": "*Der große Sessellift fährt deshalb heute nur bis 13 Uhr*: per il forte vento; gli altri impianti restano aperti fino alle 16.",
                      "fr": "*Der große Sessellift fährt deshalb heute nur bis 13 Uhr* : à cause du vent fort ; les autres remontées fonctionnent jusqu'à 16 heures.",
                      "pt": "*Der große Sessellift fährt deshalb heute nur bis 13 Uhr*: por causa do vento forte; os outros teleféricos funcionam até às 16h."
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
            "intro": "Sie besuchen mit einer Gruppe eine Schokoladenfabrik.",
            "items": [
              {
                "id": "mk3-h2",
                "audioSrc": "audio/mk3/h2.mp3",
                "title": {
                  "en": "Guided tour: the chocolate factory",
                  "es": "Visita guiada: la fábrica de chocolate",
                  "it": "Visita guidata: la fabbrica di cioccolato",
                  "fr": "Visite guidée : la chocolaterie",
                  "pt": "Visita guiada: a fábrica de chocolate"
                },
                "topic": "work",
                "difficulty": "hard",
                "kind": "monologue",
                "situation": {
                  "en": "You are visiting a chocolate factory with a group.",
                  "es": "Visitas una fábrica de chocolate con un grupo.",
                  "it": "Visiti una fabbrica di cioccolato con un gruppo.",
                  "fr": "Tu visites une chocolaterie avec un groupe.",
                  "pt": "Visitas uma fábrica de chocolate com um grupo."
                },
                "speakers": [{ "name": "Frau Seifert", "gender": "female" }],
                "script": [
                  {
                    "speaker": "Frau Seifert",
                    "text": "Guten Morgen und herzlich willkommen in unserer Schokoladenfabrik! Ich bin Nora Seifert. Eigentlich arbeite ich im Labor und denke mir neue Sorten aus. Aber jeden Mittwoch zeige ich Besuchern unser Haus, und darauf freue ich mich immer besonders."
                  },
                  {
                    "speaker": "Frau Seifert",
                    "text": "Unsere Firma gibt es seit 1921. Angefangen hat alles mit einer Apotheke hier in der Stadt. Der Apotheker mischte Kakao in seine Medizin, damit die Kinder sie lieber nahmen. Bald kamen die Leute aber nur noch wegen der Schokolade, und da hat er die Apotheke einfach geschlossen."
                  },
                  {
                    "speaker": "Frau Seifert",
                    "text": "Heute arbeiten hier 140 Menschen, und wir machen jeden Tag ungefähr sechzigtausend Tafeln. Das klingt nach viel, aber im Vergleich mit den großen Firmen sind wir klein. Dafür kennen wir die Bauern, von denen unser Kakao kommt. Mein Chef besucht sie jedes Jahr in Ecuador."
                  },
                  {
                    "speaker": "Frau Seifert",
                    "text": "Bevor wir anfangen, muss ich Ihnen ein paar Regeln erklären. Alle tragen einen weißen Mantel und eine Haube über den Haaren, auch wer keine Haare mehr hat! Bitte legen Sie Ringe, Uhren und Ketten ab. Ihre Taschen und Jacken lassen Sie am besten gleich hier im Schrank. Fotos dürfen Sie gern machen, nur bitte nicht von unseren Mitarbeitern."
                  },
                  {
                    "speaker": "Frau Seifert",
                    "text": "Zuerst sehen wir, wie die Kakaobohnen geröstet werden. Dort ist es sehr laut und fast vierzig Grad heiß. Wem das zu viel ist, der kann auch draußen am Fenster zuschauen. Danach gehen wir in die Halle, in der die Schokolade gerührt wird, und zwar bis zu drei Tage lang. Nur so wird sie richtig weich."
                  },
                  {
                    "speaker": "Frau Seifert",
                    "text": "Am Ende wartet unser Probierraum auf Sie. Dort dürfen Sie so viel essen, wie Sie möchten. Und ich brauche Ihre Hilfe: Wir haben drei neue Sorten entwickelt, die es noch nirgends zu kaufen gibt. Sie probieren alle drei und schreiben auf einen Zettel, welche Ihnen am besten schmeckt. Die Sorte mit den meisten Punkten kommt im Herbst in die Geschäfte."
                  },
                  {
                    "speaker": "Frau Seifert",
                    "text": "Oft werde ich gefragt, ob ich selbst überhaupt noch Schokolade mag. Ehrlich gesagt: Im ersten Jahr habe ich jeden Tag eine ganze Tafel gegessen. Heute nehme ich abends lieber ein Stück Käse. Nur zu unserer Nussschokolade kann ich immer noch nicht Nein sagen."
                  },
                  {
                    "speaker": "Frau Seifert",
                    "text": "Nach der Führung können Sie in unserem Laden im Erdgeschoss einkaufen. Dort finden Sie auch Tafeln, die beim Verpacken zerbrochen sind. Sie schmecken genauso gut wie die anderen und kosten nur die Hälfte."
                  },
                  { "speaker": "Frau Seifert", "text": "So, hier sind die Mäntel. Wenn alle fertig sind, gehen wir los!" }
                ],
                "questions": [
                  {
                    "type": "mc",
                    "question": "Frau Seifert …",
                    "options": ["verkauft im Laden Schokolade.", "ist die Chefin der Fabrik.", "entwickelt neue Schokoladensorten."],
                    "correct": 2,
                    "explanation": {
                      "en": "*Eigentlich arbeite ich im Labor und denke mir neue Sorten aus* – *sich etwas ausdenken* = to think something up. The guided tours are only on Wednesdays.",
                      "es": "*Eigentlich arbeite ich im Labor und denke mir neue Sorten aus*: *sich etwas ausdenken* = idear algo. Las visitas guiadas son solo los miércoles.",
                      "it": "*Eigentlich arbeite ich im Labor und denke mir neue Sorten aus*: *sich etwas ausdenken* = inventare qualcosa. Le visite guidate sono solo il mercoledì.",
                      "fr": "*Eigentlich arbeite ich im Labor und denke mir neue Sorten aus* : *sich etwas ausdenken* = imaginer quelque chose. Les visites guidées n'ont lieu que le mercredi.",
                      "pt": "*Eigentlich arbeite ich im Labor und denke mir neue Sorten aus*: *sich etwas ausdenken* = inventar algo. As visitas guiadas são só às quartas-feiras."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Der Gründer der Firma …",
                    "options": ["war Apotheker.", "kam aus Ecuador.", "hatte ein Café."],
                    "correct": 0,
                    "explanation": {
                      "en": "*Angefangen hat alles mit einer Apotheke hier in der Stadt* – he used cocoa to make his medicine taste better. The cocoa comes from Ecuador.",
                      "es": "*Angefangen hat alles mit einer Apotheke hier in der Stadt*: usaba cacao para que su medicina supiera mejor. Lo que viene de Ecuador es el cacao.",
                      "it": "*Angefangen hat alles mit einer Apotheke hier in der Stadt*: usava il cacao per dare un sapore migliore alla medicina. Dall'Ecuador arriva il cacao.",
                      "fr": "*Angefangen hat alles mit einer Apotheke hier in der Stadt* : il utilisait le cacao pour donner meilleur goût à ses médicaments. C'est le cacao qui vient d'Équateur.",
                      "pt": "*Angefangen hat alles mit einer Apotheke hier in der Stadt*: usava cacau para o remédio saber melhor. O que vem do Equador é o cacau."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Bei der Führung darf man …",
                    "options": ["keine Fotos machen.", "keinen Schmuck tragen.", "seine Tasche nicht abgeben."],
                    "correct": 1,
                    "explanation": {
                      "en": "*Bitte legen Sie Ringe, Uhren und Ketten ab* – *ablegen* = to take off. You may take photos, just not of the staff.",
                      "es": "*Bitte legen Sie Ringe, Uhren und Ketten ab*: *ablegen* = quitarse. Se pueden hacer fotos, pero no de los empleados.",
                      "it": "*Bitte legen Sie Ringe, Uhren und Ketten ab*: *ablegen* = togliersi. Si possono fare foto, ma non ai dipendenti.",
                      "fr": "*Bitte legen Sie Ringe, Uhren und Ketten ab* : *ablegen* = enlever. On peut faire des photos, mais pas des employés.",
                      "pt": "*Bitte legen Sie Ringe, Uhren und Ketten ab*: *ablegen* = tirar. Pode-se tirar fotos, mas não aos funcionários."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Im Probierraum sollen die Besucher …",
                    "options": ["höchstens drei Stücke essen.", "ihre Meinung zu neuen Sorten sagen.", "eine eigene Schokolade machen."],
                    "correct": 1,
                    "explanation": {
                      "en": "*Sie probieren alle drei und schreiben auf einen Zettel, welche Ihnen am besten schmeckt* – they may eat as much as they like. The winner will be sold in autumn.",
                      "es": "*Sie probieren alle drei und schreiben auf einen Zettel, welche Ihnen am besten schmeckt*: pueden comer todo lo que quieran. La ganadora se venderá en otoño.",
                      "it": "*Sie probieren alle drei und schreiben auf einen Zettel, welche Ihnen am besten schmeckt*: possono mangiare quanto vogliono. La vincitrice sarà venduta in autunno.",
                      "fr": "*Sie probieren alle drei und schreiben auf einen Zettel, welche Ihnen am besten schmeckt* : ils peuvent manger autant qu'ils veulent. La gagnante sera vendue en automne.",
                      "pt": "*Sie probieren alle drei und schreiben auf einen Zettel, welche Ihnen am besten schmeckt*: podem comer quanto quiserem. A vencedora será vendida no outono."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Im Laden …",
                    "options": ["kosten alle Tafeln die Hälfte.", "gibt es schon die neuen Sorten.", "kann man zerbrochene Schokolade kaufen."],
                    "correct": 2,
                    "explanation": {
                      "en": "*Dort finden Sie auch Tafeln, die beim Verpacken zerbrochen sind* – only the broken bars are half price.",
                      "es": "*Dort finden Sie auch Tafeln, die beim Verpacken zerbrochen sind*: solo las tabletas rotas están a mitad de precio.",
                      "it": "*Dort finden Sie auch Tafeln, die beim Verpacken zerbrochen sind*: solo le tavolette rotte costano la metà.",
                      "fr": "*Dort finden Sie auch Tafeln, die beim Verpacken zerbrochen sind* : seules les tablettes cassées sont à moitié prix.",
                      "pt": "*Dort finden Sie auch Tafeln, die beim Verpacken zerbrochen sind*: só as tabletes partidas custam metade."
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
            "intro": "Sie sitzen in der Kantine. Am Nachbartisch sprechen ein Kollege und eine Kollegin über den Urlaub.",
            "items": [
              {
                "id": "mk3-h3",
                "audioSrc": "audio/mk3/h3.mp3",
                "title": {
                  "en": "Conversation: swapping houses for the holidays",
                  "es": "Conversación: intercambio de casas en vacaciones",
                  "it": "Conversazione: scambio di case in vacanza",
                  "fr": "Conversation : un échange de maisons pour les vacances",
                  "pt": "Conversa: troca de casas nas férias"
                },
                "topic": "travel",
                "difficulty": "hard",
                "kind": "dialogue",
                "situation": {
                  "en": "You are in the canteen. At the next table, two colleagues are talking about their holidays.",
                  "es": "Estás en el comedor de la empresa. En la mesa de al lado, dos compañeros hablan de las vacaciones.",
                  "it": "Sei in mensa. Al tavolo accanto due colleghi parlano delle vacanze.",
                  "fr": "Tu es à la cantine. À la table voisine, deux collègues parlent des vacances.",
                  "pt": "Estás na cantina. Na mesa ao lado, dois colegas falam das férias."
                },
                "speakers": [{ "name": "Lukas", "gender": "male" }, { "name": "Nadja", "gender": "female" }],
                "script": [
                  { "speaker": "Lukas", "text": "Nadja, du bist ja wieder da! Und so braun! Wie war es in Norwegen?" },
                  { "speaker": "Nadja", "text": "Wunderbar! Drei Wochen in einem Haus am Wasser, mit Sauna und Boot." },
                  { "speaker": "Lukas", "text": "Oh, das war sicher furchtbar teuer." },
                  { "speaker": "Nadja", "text": "Nein, das Haus hat uns gar nichts gekostet. Nur die Fahrt und das Essen mussten wir bezahlen." },
                  { "speaker": "Lukas", "text": "Wie geht denn das? Hast du dort Verwandte?" },
                  {
                    "speaker": "Nadja",
                    "text": "Nein, wir haben getauscht. Eine Familie aus Bergen hat in unserer Wohnung gewohnt, und wir in ihrem Haus."
                  },
                  { "speaker": "Lukas", "text": "Fremde Leute in deiner Wohnung? In deinem Bett? Also, ich könnte das nicht." },
                  {
                    "speaker": "Nadja",
                    "text": "Das hat mein Mann zuerst auch gesagt. Aber wir haben vorher ein paarmal mit ihnen telefoniert, mit Video. Danach waren sie uns gar nicht mehr so fremd."
                  },
                  { "speaker": "Lukas", "text": "Und wo hast du die gefunden?" },
                  { "speaker": "Nadja", "text": "Im Internet. Da gibt es eine Seite, auf der Familien aus der ganzen Welt ihre Wohnungen anbieten." },
                  { "speaker": "Lukas", "text": "Aber wer will denn im Urlaub hierher? Wir haben hier weder Berge noch Meer." },
                  {
                    "speaker": "Nadja",
                    "text": "Das dachte ich auch! Aber die Kinder wollten unbedingt in den Freizeitpark, und der Vater ist Fußballfan. Die fanden es hier großartig."
                  },
                  { "speaker": "Lukas", "text": "Und ist nichts kaputtgegangen?" },
                  {
                    "speaker": "Nadja",
                    "text": "Doch, eine Lampe. Aber sie haben gleich eine neue gekauft, und die ist sogar schöner als die alte. Bei uns in Norwegen ist etwas viel Schlimmeres passiert."
                  },
                  { "speaker": "Lukas", "text": "Was denn?" },
                  { "speaker": "Nadja", "text": "Unser Sohn hat den Schlüssel vom Boot ins Wasser fallen lassen. Gleich am zweiten Tag!" },
                  { "speaker": "Lukas", "text": "Oje! Und dann?" },
                  {
                    "speaker": "Nadja",
                    "text": "Ich habe ganz nervös angerufen, aber die Besitzer haben nur gelacht. Beim Nachbarn lag noch ein zweiter Schlüssel. Der Nachbar hat uns dann auch gezeigt, wie man richtig angelt."
                  },
                  { "speaker": "Lukas", "text": "Und, habt ihr etwas gefangen?" },
                  { "speaker": "Nadja", "text": "Mein Sohn fast jeden Tag. Ich kann erst einmal keinen Fisch mehr sehen!" },
                  { "speaker": "Lukas", "text": "Das klingt wirklich gut. Aber musstest du vorher nicht die ganze Wohnung putzen?" },
                  {
                    "speaker": "Nadja",
                    "text": "Und wie! Zwei Tage lang. Und zwei Schränke mussten wir auch leer machen, für die Sachen der Gäste. Das war der einzige Teil, der keinen Spaß gemacht hat."
                  },
                  {
                    "speaker": "Lukas",
                    "text": "Wir fahren seit zwölf Jahren in dasselbe Hotel auf Mallorca. Meine Frau findet das inzwischen ein bisschen langweilig."
                  },
                  {
                    "speaker": "Nadja",
                    "text": "Dann probiert es doch auch einmal! Ihr habt ein Haus und einen großen Garten. Da findet ihr sofort jemanden."
                  },
                  { "speaker": "Lukas", "text": "Meinst du? Und wer füttert dann meine Hühner?" },
                  { "speaker": "Nadja", "text": "Die Gäste natürlich! Für Kinder aus der Stadt ist das doch ein Abenteuer." },
                  { "speaker": "Lukas", "text": "Hm, stimmt eigentlich. Und wohin fahrt ihr nächstes Jahr?" },
                  {
                    "speaker": "Nadja",
                    "text": "Eine Familie aus Portugal hat uns geschrieben und eine aus Kanada. Ich möchte ja am liebsten nach Kanada, aber der Flug ist für vier Personen so teuer. Mal sehen."
                  },
                  { "speaker": "Lukas", "text": "Schick mir doch mal den Link zu dieser Seite. Nur aus Neugier!" },
                  { "speaker": "Nadja", "text": "Gern. Ich schicke ihn auch gleich deiner Frau." },
                  { "speaker": "Lukas", "text": "Bloß nicht! Dann sitze ich im Sommer in Kanada, und jemand anders isst meine Eier." }
                ],
                "questions": [
                  {
                    "type": "tf",
                    "statement": "Nadja hat im Urlaub bei Verwandten gewohnt.",
                    "correct": false,
                    "explanation": {
                      "en": "*Eine Familie aus Bergen hat in unserer Wohnung gewohnt, und wir in ihrem Haus* – they swapped homes (*tauschen*) with people they did not know before.",
                      "es": "*Eine Familie aus Bergen hat in unserer Wohnung gewohnt, und wir in ihrem Haus*: intercambiaron casa (*tauschen*) con gente que antes no conocían.",
                      "it": "*Eine Familie aus Bergen hat in unserer Wohnung gewohnt, und wir in ihrem Haus*: hanno scambiato casa (*tauschen*) con persone che prima non conoscevano.",
                      "fr": "*Eine Familie aus Bergen hat in unserer Wohnung gewohnt, und wir in ihrem Haus* : ils ont échangé leur logement (*tauschen*) avec des gens qu'ils ne connaissaient pas.",
                      "pt": "*Eine Familie aus Bergen hat in unserer Wohnung gewohnt, und wir in ihrem Haus*: trocaram de casa (*tauschen*) com pessoas que não conheciam."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Nadjas Mann war sofort für diese Art von Urlaub.",
                    "correct": false,
                    "explanation": {
                      "en": "*Das hat mein Mann zuerst auch gesagt* – like Lukas, he did not want strangers in the flat at first.",
                      "es": "*Das hat mein Mann zuerst auch gesagt*: como Lukas, al principio no quería tener extraños en casa.",
                      "it": "*Das hat mein Mann zuerst auch gesagt*: come Lukas, all'inizio non voleva estranei in casa.",
                      "fr": "*Das hat mein Mann zuerst auch gesagt* : comme Lukas, il ne voulait d'abord pas d'inconnus dans l'appartement.",
                      "pt": "*Das hat mein Mann zuerst auch gesagt*: tal como o Lukas, no início não queria estranhos em casa."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Der Familie aus Norwegen hat es in Nadjas Stadt gefallen.",
                    "correct": true,
                    "explanation": {
                      "en": "*Die fanden es hier großartig* – they liked the theme park and the football.",
                      "es": "*Die fanden es hier großartig*: les gustaron el parque de atracciones y el fútbol.",
                      "it": "*Die fanden es hier großartig*: a loro sono piaciuti il parco divertimenti e il calcio.",
                      "fr": "*Die fanden es hier großartig* : ils ont aimé le parc d'attractions et le football.",
                      "pt": "*Die fanden es hier großartig*: gostaram do parque de diversões e do futebol."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "In Nadjas Wohnung ist etwas kaputtgegangen.",
                    "correct": true,
                    "explanation": {
                      "en": "*Doch, eine Lampe* – *doch* contradicts a negative question: yes, something did break.",
                      "es": "*Doch, eine Lampe*: *doch* contradice una pregunta negativa: sí, algo se rompió.",
                      "it": "*Doch, eine Lampe*: *doch* contraddice una domanda negativa: sì, qualcosa si è rotto.",
                      "fr": "*Doch, eine Lampe* : *doch* contredit une question négative : si, quelque chose s'est cassé.",
                      "pt": "*Doch, eine Lampe*: *doch* contradiz uma pergunta negativa: sim, partiu-se uma coisa."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Wegen des Schlüssels gab es Ärger mit den Besitzern.",
                    "correct": false,
                    "explanation": {
                      "en": "*die Besitzer haben nur gelacht* – there was a second key at the neighbour's.",
                      "es": "*die Besitzer haben nur gelacht*: había una segunda llave en casa del vecino.",
                      "it": "*die Besitzer haben nur gelacht*: c'era una seconda chiave dal vicino.",
                      "fr": "*die Besitzer haben nur gelacht* : il y avait une deuxième clé chez le voisin.",
                      "pt": "*die Besitzer haben nur gelacht*: havia uma segunda chave em casa do vizinho."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Vor der Reise hatte Nadja zu Hause viel zu tun.",
                    "correct": true,
                    "explanation": {
                      "en": "*Zwei Tage lang* – that is how long she cleaned the flat, and she also had to empty two cupboards.",
                      "es": "*Zwei Tage lang*: ese tiempo estuvo limpiando el piso, y además tuvo que vaciar dos armarios.",
                      "it": "*Zwei Tage lang*: per tanto tempo ha pulito l'appartamento, e ha dovuto anche svuotare due armadi.",
                      "fr": "*Zwei Tage lang* : c'est le temps qu'elle a passé à nettoyer, et elle a aussi dû vider deux armoires.",
                      "pt": "*Zwei Tage lang*: foi esse o tempo que passou a limpar a casa, e ainda teve de esvaziar dois armários."
                    }
                  },
                  {
                    "type": "tf",
                    "statement": "Nadja würde im nächsten Jahr am liebsten nach Portugal fahren.",
                    "correct": false,
                    "explanation": {
                      "en": "*Ich möchte ja am liebsten nach Kanada* – the only problem is the price of the flight.",
                      "es": "*Ich möchte ja am liebsten nach Kanada*: el único problema es el precio del vuelo.",
                      "it": "*Ich möchte ja am liebsten nach Kanada*: l'unico problema è il prezzo del volo.",
                      "fr": "*Ich möchte ja am liebsten nach Kanada* : le seul problème est le prix du vol.",
                      "pt": "*Ich möchte ja am liebsten nach Kanada*: o único problema é o preço do voo."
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
            "intro": "Im Radio spricht ein Moderator mit der Stadtführerin Claudia Rieder und dem Anwohner Helmut Kolb über die Frage: Kommen zu viele Touristen in unsere Altstadt?",
            "example": {
              "type": "mc",
              "question": "In der Altstadt gibt es kaum noch normale Geschäfte.",
              "options": ["Moderator", "Frau Rieder", "Herr Kolb"],
              "correct": 2
            },
            "items": [
              {
                "id": "mk3-h4",
                "audioSrc": "audio/mk3/h4.mp3",
                "title": {
                  "en": "Radio discussion: too many tourists?",
                  "es": "Debate en la radio: ¿demasiados turistas?",
                  "it": "Dibattito alla radio: troppi turisti?",
                  "fr": "Débat à la radio : trop de touristes ?",
                  "pt": "Debate na rádio: demasiados turistas?"
                },
                "topic": "travel",
                "difficulty": "hard",
                "kind": "dialogue",
                "situation": {
                  "en": "A radio presenter discusses tourism in the old town with a city guide and a resident.",
                  "es": "Un presentador de radio habla del turismo en el casco antiguo con una guía y un vecino.",
                  "it": "Un conduttore radiofonico parla del turismo nel centro storico con una guida e un residente.",
                  "fr": "Un animateur radio parle du tourisme dans la vieille ville avec une guide et un habitant.",
                  "pt": "Um apresentador de rádio fala do turismo na zona histórica com uma guia e um morador."
                },
                "speakers": [{ "name": "Moderator", "gender": "male" }, { "name": "Frau Rieder", "gender": "female" }, { "name": "Herr Kolb", "gender": "male" }],
                "script": [
                  {
                    "speaker": "Moderator",
                    "text": "Guten Abend und herzlich willkommen beim „Stadtgespräch“. Unser Thema heute ist die Altstadt von Lindenburg. Vor zehn Jahren kamen achthunderttausend Gäste im Jahr, heute sind es mehr als zwei Millionen. Die einen freuen sich darüber, die anderen haben genug davon. Im Studio begrüße ich Claudia Rieder, die seit achtzehn Jahren als Stadtführerin arbeitet, und Helmut Kolb, der seit seiner Geburt in der Altstadt wohnt. Herr Kolb, was hat sich dort verändert?"
                  },
                  {
                    "speaker": "Herr Kolb",
                    "text": "Fast alles. Früher gab es in meiner Straße einen Bäcker, einen Schuster und einen kleinen Lebensmittelladen. Heute kann ich dort zwölf Sorten Eis und Magnete für den Kühlschrank kaufen, aber keinen Liter Milch mehr. Dafür muss ich mit dem Bus fahren."
                  },
                  { "speaker": "Moderator", "text": "Frau Rieder, verstehen Sie diesen Ärger?" },
                  {
                    "speaker": "Frau Rieder",
                    "text": "Ja, sehr gut sogar. Aber man darf nicht vergessen, wie viele Familien hier von den Gästen leben: nicht nur wir Stadtführer, auch Kellner, Taxifahrer und Handwerker. Als vor ein paar Jahren plötzlich niemand mehr reisen durfte, war die Altstadt zwar ruhig, aber viele hatten Angst um ihre Arbeit."
                  },
                  {
                    "speaker": "Herr Kolb",
                    "text": "Das stimmt schon. Nur wohnen die meisten von ihnen nicht hier. Sie hören nicht, wenn um ein Uhr nachts zwanzig Koffer über die Steine rollen oder wenn unter meinem Fenster jemand singt. Im Sommer schlafe ich kaum eine Nacht durch."
                  },
                  { "speaker": "Moderator", "text": "Kann da nicht die Polizei helfen?" },
                  {
                    "speaker": "Herr Kolb",
                    "text": "Die kommt, dann ist es zehn Minuten still, und dann geht es weiter. Aber der Lärm ist gar nicht das Schlimmste. In unserem Haus gab es früher acht Mieter. Heute sind fünf Wohnungen Ferienwohnungen, weil das mehr Geld bringt. Meine Tochter hat zwei Jahre lang gesucht und ist am Ende aufs Land gezogen. Eine normale Familie kann hier gar nichts mehr bezahlen."
                  },
                  {
                    "speaker": "Frau Rieder",
                    "text": "Da bin ich ganz auf Ihrer Seite. Gegen diese vielen Ferienwohnungen muss die Stadt etwas tun, und zwar bald. Eine Altstadt, in der niemand mehr wohnt, möchten auch meine Gäste nicht sehen."
                  },
                  { "speaker": "Moderator", "text": "Sie sind sich ja einig! Frau Rieder, was sind das eigentlich für Gäste, die zu uns kommen?" },
                  {
                    "speaker": "Frau Rieder",
                    "text": "Das ist genau der Punkt. Die meisten steigen vormittags aus dem Bus, machen ein paar Fotos, essen ein Eis und fahren nach drei Stunden weiter. Sie sehen wenig, und sie geben hier auch kaum Geld aus. Mir wären halb so viele Gäste lieber, wenn sie dafür zwei oder drei Tage hier wären."
                  },
                  { "speaker": "Herr Kolb", "text": "Das höre ich gern! Und wie wollen Sie das schaffen?" },
                  {
                    "speaker": "Moderator",
                    "text": "Dazu habe ich ein Beispiel gefunden: In Venedig müssen Gäste, die nur für einen Tag kommen, an manchen Tagen Eintritt bezahlen, fünf Euro oder mehr. Wäre das auch etwas für Lindenburg?"
                  },
                  { "speaker": "Herr Kolb", "text": "Warum nicht? Im Museum bezahlt man ja auch." },
                  {
                    "speaker": "Frau Rieder",
                    "text": "Da bin ich skeptisch. Wegen fünf Euro bleibt niemand zu Hause. Und eine Stadt ist kein Museum, dort soll jeder frei herumlaufen können. Ich würde lieber weniger Busse in die Stadt lassen. Zwanzig am Tag, mehr nicht."
                  },
                  {
                    "speaker": "Herr Kolb",
                    "text": "Im Moment sind es samstags sechzig! Neulich stand einer direkt vor unserer Haustür, und der Motor lief eine halbe Stunde."
                  },
                  { "speaker": "Moderator", "text": "Herr Kolb, jetzt einmal ehrlich: Machen Sie selbst nie Urlaub?" },
                  {
                    "speaker": "Herr Kolb",
                    "text": "Doch, natürlich. Letztes Jahr war ich mit meiner Frau in Prag, und da habe ich auch mit dem Fotoapparat vor fremden Häusern gestanden. Ich bin also nicht besser als die anderen, das gebe ich zu. Aber um ein Uhr nachts lag ich im Bett!"
                  },
                  { "speaker": "Frau Rieder", "text": "Und die Leute in Prag haben sich bestimmt über Sie gefreut!" },
                  { "speaker": "Herr Kolb", "text": "Da bin ich nicht so sicher." },
                  { "speaker": "Moderator", "text": "Frau Rieder, achten Sie bei Ihren Touren eigentlich auf die Anwohner?" },
                  {
                    "speaker": "Frau Rieder",
                    "text": "Natürlich. In meinen Gruppen sind höchstens zwanzig Personen, und wir bleiben nie direkt vor einer Haustür stehen. Leider machen das nicht alle so. Manche Kollegen kommen mit fünfzig Leuten und laufen mit einem Lautsprecher durch die engsten Straßen."
                  },
                  { "speaker": "Herr Kolb", "text": "Ihre Gruppen kenne ich, über die habe ich mich noch nie geärgert." },
                  { "speaker": "Moderator", "text": "Was könnte man denn sofort tun, Frau Rieder, ohne auf neue Gesetze zu warten?" },
                  {
                    "speaker": "Frau Rieder",
                    "text": "Alle laufen immer durch dieselben drei Straßen. Dabei gibt es am Hafen und im Norden der Stadt so viel zu entdecken: alte Fabriken, kleine Theater, wunderbare Cafés. Seit dem Frühling mache ich eine Tour dorthin, und die Leute sind begeistert. Davon brauchen wir viel mehr."
                  },
                  { "speaker": "Herr Kolb", "text": "Am Hafen ist wirklich viel Platz. Dann nehmen Sie aber bitte auch gleich die Eisverkäufer mit!" },
                  { "speaker": "Frau Rieder", "text": "Kommen Sie doch einmal mit, Herr Kolb! Für Sie kostet es nichts." },
                  { "speaker": "Herr Kolb", "text": "Das mache ich vielleicht wirklich. Am Hafen war ich bestimmt seit zehn Jahren nicht mehr." },
                  {
                    "speaker": "Moderator",
                    "text": "Dann haben wir heute ja schon einen neuen Touristen gewonnen. Vielen Dank Ihnen beiden! Und was denken Sie, liebe Hörerinnen und Hörer? Schreiben Sie uns, die interessantesten Briefe lesen wir nächste Woche vor. Auf Wiederhören!"
                  }
                ],
                "questions": [
                  {
                    "type": "mc",
                    "question": "Heute kommen mehr als doppelt so viele Besucher wie früher.",
                    "options": ["Moderator", "Frau Rieder", "Herr Kolb"],
                    "correct": 0,
                    "explanation": {
                      "en": "*Vor zehn Jahren kamen achthunderttausend Gäste im Jahr, heute sind es mehr als zwei Millionen* – the presenter gives these figures at the beginning.",
                      "es": "*Vor zehn Jahren kamen achthunderttausend Gäste im Jahr, heute sind es mehr als zwei Millionen*: el presentador da estas cifras al principio.",
                      "it": "*Vor zehn Jahren kamen achthunderttausend Gäste im Jahr, heute sind es mehr als zwei Millionen*: il conduttore dà queste cifre all'inizio.",
                      "fr": "*Vor zehn Jahren kamen achthunderttausend Gäste im Jahr, heute sind es mehr als zwei Millionen* : l'animateur donne ces chiffres au début.",
                      "pt": "*Vor zehn Jahren kamen achthunderttausend Gäste im Jahr, heute sind es mehr als zwei Millionen*: o apresentador dá estes números no início."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Viele Menschen in der Stadt verdienen ihr Geld mit den Touristen.",
                    "options": ["Moderator", "Frau Rieder", "Herr Kolb"],
                    "correct": 1,
                    "explanation": {
                      "en": "*Aber man darf nicht vergessen, wie viele Familien hier von den Gästen leben* – *von etwas leben* = to make a living from something.",
                      "es": "*Aber man darf nicht vergessen, wie viele Familien hier von den Gästen leben*: *von etwas leben* = vivir de algo, ganarse la vida con algo.",
                      "it": "*Aber man darf nicht vergessen, wie viele Familien hier von den Gästen leben*: *von etwas leben* = vivere di qualcosa.",
                      "fr": "*Aber man darf nicht vergessen, wie viele Familien hier von den Gästen leben* : *von etwas leben* = vivre de quelque chose.",
                      "pt": "*Aber man darf nicht vergessen, wie viele Familien hier von den Gästen leben*: *von etwas leben* = viver de alguma coisa."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Im Sommer ist es nachts zu laut.",
                    "options": ["Moderator", "Frau Rieder", "Herr Kolb"],
                    "correct": 2,
                    "explanation": {
                      "en": "*Im Sommer schlafe ich kaum eine Nacht durch* – *durchschlafen* = to sleep through. Suitcases and singing wake him up.",
                      "es": "*Im Sommer schlafe ich kaum eine Nacht durch*: *durchschlafen* = dormir de un tirón. Lo despiertan las maletas y la gente que canta.",
                      "it": "*Im Sommer schlafe ich kaum eine Nacht durch*: *durchschlafen* = dormire tutta la notte. Lo svegliano le valigie e chi canta.",
                      "fr": "*Im Sommer schlafe ich kaum eine Nacht durch* : *durchschlafen* = dormir d'une traite. Les valises et les chants le réveillent.",
                      "pt": "*Im Sommer schlafe ich kaum eine Nacht durch*: *durchschlafen* = dormir a noite toda. Acordam-no as malas e as cantorias."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Wohnungen in der Altstadt sind zu teuer geworden.",
                    "options": ["Moderator", "Frau Rieder", "Herr Kolb"],
                    "correct": 2,
                    "explanation": {
                      "en": "*Eine normale Familie kann hier gar nichts mehr bezahlen* – Frau Rieder agrees that something must be done, but it is Herr Kolb who says this.",
                      "es": "*Eine normale Familie kann hier gar nichts mehr bezahlen*: la señora Rieder está de acuerdo en que hay que hacer algo, pero quien lo dice es el señor Kolb.",
                      "it": "*Eine normale Familie kann hier gar nichts mehr bezahlen*: la signora Rieder è d'accordo che bisogna fare qualcosa, ma a dirlo è il signor Kolb.",
                      "fr": "*Eine normale Familie kann hier gar nichts mehr bezahlen* : Mme Rieder est d'accord pour agir, mais c'est M. Kolb qui le dit.",
                      "pt": "*Eine normale Familie kann hier gar nichts mehr bezahlen*: a senhora Rieder concorda que é preciso fazer algo, mas quem o diz é o senhor Kolb."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Es wäre besser, wenn die Gäste länger bleiben würden.",
                    "options": ["Moderator", "Frau Rieder", "Herr Kolb"],
                    "correct": 1,
                    "explanation": {
                      "en": "*Mir wären halb so viele Gäste lieber, wenn sie dafür zwei oder drei Tage hier wären* – *mir wäre … lieber* = I would prefer. Now most of them leave after three hours.",
                      "es": "*Mir wären halb so viele Gäste lieber, wenn sie dafür zwei oder drei Tage hier wären*: *mir wäre … lieber* = preferiría. Ahora la mayoría se va después de tres horas.",
                      "it": "*Mir wären halb so viele Gäste lieber, wenn sie dafür zwei oder drei Tage hier wären*: *mir wäre … lieber* = preferirei. Ora la maggior parte riparte dopo tre ore.",
                      "fr": "*Mir wären halb so viele Gäste lieber, wenn sie dafür zwei oder drei Tage hier wären* : *mir wäre … lieber* = je préférerais. Aujourd'hui, la plupart repartent au bout de trois heures.",
                      "pt": "*Mir wären halb so viele Gäste lieber, wenn sie dafür zwei oder drei Tage hier wären*: *mir wäre … lieber* = eu preferia. Agora a maioria vai-se embora ao fim de três horas."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "In einer anderen Stadt kostet der Besuch manchmal Geld.",
                    "options": ["Moderator", "Frau Rieder", "Herr Kolb"],
                    "correct": 0,
                    "explanation": {
                      "en": "*In Venedig müssen Gäste, die nur für einen Tag kommen, an manchen Tagen Eintritt bezahlen* – the presenter gives this example; the two guests only react to it.",
                      "es": "*In Venedig müssen Gäste, die nur für einen Tag kommen, an manchen Tagen Eintritt bezahlen*: el presentador pone este ejemplo; los dos invitados solo reaccionan.",
                      "it": "*In Venedig müssen Gäste, die nur für einen Tag kommen, an manchen Tagen Eintritt bezahlen*: il conduttore fa questo esempio; i due ospiti si limitano a reagire.",
                      "fr": "*In Venedig müssen Gäste, die nur für einen Tag kommen, an manchen Tagen Eintritt bezahlen* : l'animateur donne cet exemple ; les deux invités ne font que réagir.",
                      "pt": "*In Venedig müssen Gäste, die nur für einen Tag kommen, an manchen Tagen Eintritt bezahlen*: o apresentador dá este exemplo; os dois convidados só reagem."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Auf Reisen macht man selbst die gleichen Dinge wie die Touristen hier.",
                    "options": ["Moderator", "Frau Rieder", "Herr Kolb"],
                    "correct": 2,
                    "explanation": {
                      "en": "*Ich bin also nicht besser als die anderen, das gebe ich zu* – *etwas zugeben* = to admit something. He took photos of other people's houses in Prague.",
                      "es": "*Ich bin also nicht besser als die anderen, das gebe ich zu*: *etwas zugeben* = admitir algo. En Praga hizo fotos de casas ajenas.",
                      "it": "*Ich bin also nicht besser als die anderen, das gebe ich zu*: *etwas zugeben* = ammettere qualcosa. A Praga ha fotografato le case degli altri.",
                      "fr": "*Ich bin also nicht besser als die anderen, das gebe ich zu* : *etwas zugeben* = avouer quelque chose. À Prague, il a photographié les maisons des autres.",
                      "pt": "*Ich bin also nicht besser als die anderen, das gebe ich zu*: *etwas zugeben* = admitir algo. Em Praga fotografou casas alheias."
                    }
                  },
                  {
                    "type": "mc",
                    "question": "Man sollte den Gästen auch andere Teile der Stadt zeigen.",
                    "options": ["Moderator", "Frau Rieder", "Herr Kolb"],
                    "correct": 1,
                    "explanation": {
                      "en": "*Dabei gibt es am Hafen und im Norden der Stadt so viel zu entdecken* – she already offers a tour there. Herr Kolb only makes a joke about it.",
                      "es": "*Dabei gibt es am Hafen und im Norden der Stadt so viel zu entdecken*: ella ya ofrece una visita por allí. El señor Kolb solo hace una broma.",
                      "it": "*Dabei gibt es am Hafen und im Norden der Stadt so viel zu entdecken*: lei offre già un giro in quella zona. Il signor Kolb fa solo una battuta.",
                      "fr": "*Dabei gibt es am Hafen und im Norden der Stadt so viel zu entdecken* : elle propose déjà une visite là-bas. M. Kolb fait seulement une plaisanterie.",
                      "pt": "*Dabei gibt es am Hafen und im Norden der Stadt so viel zu entdecken*: ela já oferece uma visita por lá. O senhor Kolb só faz uma piada."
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
              "id": "mk3-s1",
              "title": {
                "en": "Email to a friend: Saturdays at the animal shelter",
                "es": "Correo a una amiga: los sábados en la protectora de animales",
                "it": "E-mail a un'amica: il sabato al rifugio per animali",
                "fr": "E-mail à une amie : le samedi au refuge pour animaux",
                "pt": "E-mail a uma amiga: os sábados no abrigo de animais"
              },
              "textType": { "en": "Informal email", "es": "Correo informal", "it": "E-mail informale", "fr": "E-mail informel", "pt": "E-mail informal" },
              "exam": "Goethe B1 Schreiben, Aufgabe 1",
              "difficulty": "medium",
              "register": "informal",
              "wordRange": [80, 100],
              "situation": "Seit einem Monat helfen Sie jeden Samstag kostenlos in einem Tierheim. Ihre Freundin Julia mag Tiere auch sehr, weiß aber noch nichts davon. Schreiben Sie ihr eine E-Mail mit etwa 80 Wörtern. Gehen Sie auf alle drei Punkte ein und vergessen Sie Anrede, Einleitung, Schluss und Gruß nicht.",
              "situationEn": {
                "en": "For a month you have been helping at an animal shelter every Saturday without pay. Your friend Julia loves animals too but does not know about it yet. Write her an email of about 80 words covering all three points, with a greeting, an opening sentence and a closing.",
                "es": "Desde hace un mes ayudas gratis todos los sábados en una protectora de animales. A tu amiga Julia también le gustan mucho los animales, pero todavía no lo sabe. Escríbele un correo de unas 80 palabras que trate los tres puntos, con saludo, introducción y despedida.",
                "it": "Da un mese aiuti gratis ogni sabato in un rifugio per animali. Anche la tua amica Julia ama gli animali, ma non lo sa ancora. Scrivile un'e-mail di circa 80 parole che tratti i tre punti, con saluto iniziale, introduzione e saluto finale.",
                "fr": "Depuis un mois, tu aides bénévolement tous les samedis dans un refuge pour animaux. Ton amie Julia aime aussi beaucoup les animaux, mais elle ne le sait pas encore. Écris-lui un e-mail d'environ 80 mots qui traite les trois points, avec une formule d'appel, une introduction et une formule finale.",
                "pt": "Há um mês que ajudas de graça todos os sábados num abrigo de animais. A tua amiga Julia também gosta muito de animais, mas ainda não sabe disso. Escreve-lhe um e-mail de cerca de 80 palavras que trate os três pontos, com saudação, introdução e despedida."
              },
              "points": [
                "Beschreiben Sie: Was machen Sie im Tierheim?",
                "Begründen Sie: Warum haben Sie sich für diese Aufgabe entschieden?",
                "Laden Sie Julia ein, Sie dort einmal zu besuchen."
              ],
              "greetings": {
                "opening": ["Liebe", "Lieber", "Hallo", "Hi"],
                "closing": ["Liebe Grüße", "Viele Grüße", "Herzliche Grüße", "Bis bald", "Dein", "Deine"]
              },
              "connectors": ["zuerst", "dann", "danach", "am Nachmittag", "weil", "dass", "außerdem", "deshalb", "aber", "denn"],
              "minConnectors": 4,
              "checklist": [
                {
                  "text": {
                    "en": "Greeting with a comma, next line in lower case (Liebe Julia, …)",
                    "es": "Saludo con coma y línea siguiente en minúscula (Liebe Julia, …)",
                    "it": "Saluto con la virgola e riga successiva in minuscolo (Liebe Julia, …)",
                    "fr": "Formule d'appel avec virgule, ligne suivante en minuscule (Liebe Julia, …)",
                    "pt": "Saudação com vírgula e linha seguinte em minúscula (Liebe Julia, …)"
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
                    "en": "Präsens for what you do every week, with the verb in second position (Zuerst mache ich …)",
                    "es": "Präsens para lo que haces cada semana, con el verbo en segunda posición (Zuerst mache ich …)",
                    "it": "Präsens per quello che fai ogni settimana, con il verbo in seconda posizione (Zuerst mache ich …)",
                    "fr": "Präsens pour ce que tu fais chaque semaine, avec le verbe en deuxième position (Zuerst mache ich …)",
                    "pt": "Präsens para o que fazes todas as semanas, com o verbo na segunda posição (Zuerst mache ich …)"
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
              "model": "Liebe Julia,\n\nstell dir vor, was ich seit vier Wochen jeden Samstag mache: Ich helfe im Tierheim! Zuerst mache ich die Käfige sauber, dann füttere ich die Katzen, und am Nachmittag gehe ich mit den Hunden spazieren.\n\nIch habe mich dafür entschieden, weil ich die ganze Woche nur am Computer sitze und zu Hause leider kein Tier haben darf. Außerdem sind die Leute dort sehr nett.\n\nMöchtest du mal mitkommen? Nächsten Samstag ist Tag der offenen Tür. Wir könnten uns um zehn Uhr am Eingang treffen.\n\nViele Grüße\nAlex"
            }
          },
          {
            "teil": 2,
            "minutes": 25,
            "maxPoints": 40,
            "item": {
              "id": "mk3-s2",
              "title": {
                "en": "Forum post: still living with your parents at 27?",
                "es": "Comentario en un foro: ¿vivir con los padres a los 27?",
                "it": "Commento in un forum: ancora dai genitori a 27 anni?",
                "fr": "Message sur un forum : encore chez ses parents à 27 ans ?",
                "pt": "Comentário num fórum: viver com os pais aos 27?"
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
              "situation": "Ein Fernsehsender hat über junge Erwachsene berichtet, die noch bei ihren Eltern wohnen. Auf der Internetseite des Senders schreibt eine Zuschauerin diesen Kommentar. Was denken Sie über das Thema? Antworten Sie mit etwa 80 Wörtern.",
              "situationEn": {
                "en": "A TV channel reported on young adults who still live with their parents. On the channel's website a viewer writes this comment. What do you think? Answer in about 80 words.",
                "es": "Un canal de televisión ha emitido un reportaje sobre jóvenes adultos que todavía viven con sus padres. En la página web del canal, una espectadora escribe este comentario. ¿Qué piensas del tema? Contesta con unas 80 palabras.",
                "it": "Un canale televisivo ha parlato di giovani adulti che vivono ancora con i genitori. Sul sito del canale una spettatrice scrive questo commento. Che cosa ne pensi? Rispondi con circa 80 parole.",
                "fr": "Une chaîne de télévision a parlé des jeunes adultes qui vivent encore chez leurs parents. Sur le site de la chaîne, une téléspectatrice écrit ce commentaire. Qu'en penses-tu ? Réponds en 80 mots environ.",
                "pt": "Um canal de televisão falou de jovens adultos que ainda vivem com os pais. No site do canal, uma espectadora escreve este comentário. O que pensas do tema? Responde com cerca de 80 palavras."
              },
              "quote": "Marlies, 60: Mein Sohn ist 27 und wohnt noch bei uns. Er hat eine gute Arbeit, aber warum soll er ausziehen? Hier bekommt er warmes Essen und saubere Wäsche, und wir sind nicht allein. Ich finde, Kinder sollten so lange bleiben, wie sie möchten.",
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
                    "en": "You react to what Marlies wrote",
                    "es": "Reaccionas a lo que ha escrito Marlies",
                    "it": "Reagisci a quello che ha scritto Marlies",
                    "fr": "Tu réagis à ce que Marlies a écrit",
                    "pt": "Reages ao que Marlies escreveu"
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
              "model": "Ich kann Marlies verstehen, denn sie hat ihren Sohn gern bei sich. Trotzdem finde ich, dass man mit 27 Jahren selbstständig sein sollte. Wer nie allein gewohnt hat, lernt viele Dinge nicht, zum Beispiel kochen oder Rechnungen bezahlen.\n\nMeiner Meinung nach ist es aber in Ordnung, wenn jemand noch studiert oder keine günstige Wohnung findet. Mein Bruder ist bis 25 zu Hause geblieben, weil die Mieten in unserer Stadt sehr hoch sind. Er hat allerdings jede Woche eingekauft und selbst geputzt. Saubere Wäsche von Mama, das geht mit 27 wirklich nicht mehr!"
            }
          },
          {
            "teil": 3,
            "minutes": 15,
            "maxPoints": 20,
            "item": {
              "id": "mk3-s3",
              "title": {
                "en": "Formal email: asking for your internship certificate",
                "es": "Correo formal: pedir el certificado de prácticas",
                "it": "E-mail formale: chiedere il certificato di tirocinio",
                "fr": "E-mail formel : demander ton certificat de stage",
                "pt": "E-mail formal: pedir o certificado de estágio"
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
              "situation": "Sie haben zwei Monate lang ein Praktikum in der Firma von Frau Doktor Seidel gemacht. Jetzt brauchen Sie schnell Ihr Praktikumszeugnis. Schreiben Sie Frau Doktor Seidel eine höfliche E-Mail: Bedanken Sie sich für das Praktikum, bitten Sie um das Zeugnis und erklären Sie, warum es eilig ist. Schreiben Sie etwa 40 Wörter und denken Sie an Anrede und Gruß.",
              "situationEn": {
                "en": "You did a two-month internship in Frau Doktor Seidel's company. Now you need your internship certificate quickly. Write her a polite email of about 40 words: thank her for the internship, ask for the certificate and explain why it is urgent. Remember greeting and closing.",
                "es": "Has hecho unas prácticas de dos meses en la empresa de la doctora Seidel. Ahora necesitas rápido tu certificado de prácticas. Escríbele un correo educado de unas 40 palabras: dale las gracias por las prácticas, pide el certificado y explica por qué es urgente. No olvides el saludo y la despedida.",
                "it": "Hai fatto un tirocinio di due mesi nell'azienda della dottoressa Seidel. Ora ti serve in fretta il certificato di tirocinio. Scrivile un'e-mail gentile di circa 40 parole: ringraziala per il tirocinio, chiedi il certificato e spiega perché è urgente. Non dimenticare saluto iniziale e finale.",
                "fr": "Tu as fait un stage de deux mois dans l'entreprise de Mme Seidel. Maintenant, tu as vite besoin de ton certificat de stage. Écris-lui un e-mail poli d'environ 40 mots : remercie-la pour le stage, demande le certificat et explique pourquoi c'est urgent. N'oublie pas les formules de début et de fin.",
                "pt": "Fizeste um estágio de dois meses na empresa da doutora Seidel. Agora precisas rapidamente do certificado de estágio. Escreve-lhe um e-mail educado de cerca de 40 palavras: agradece o estágio, pede o certificado e explica porque é urgente. Não te esqueças da saudação e da despedida."
              },
              "points": [],
              "greetings": {
                "opening": ["Sehr geehrter Herr", "Sehr geehrte Frau", "Sehr geehrte Damen und Herren", "Liebe Frau", "Lieber Herr", "Guten Tag"],
                "closing": ["Mit freundlichen Grüßen", "Freundliche Grüße", "Viele Grüße"]
              },
              "connectors": ["vielen Dank", "könnten Sie", "weil", "da", "deshalb", "bis", "denn", "dass"],
              "minConnectors": 3,
              "checklist": [
                {
                  "text": {
                    "en": "Formal greeting (Sehr geehrte Frau Doktor Seidel,)",
                    "es": "Saludo formal (Sehr geehrte Frau Doktor Seidel,)",
                    "it": "Saluto formale (Sehr geehrte Frau Doktor Seidel,)",
                    "fr": "Formule d'appel formelle (Sehr geehrte Frau Doktor Seidel,)",
                    "pt": "Saudação formal (Sehr geehrte Frau Doktor Seidel,)"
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
                    "en": "Thanks, a polite request (Könnten Sie …?) and the reason are all there",
                    "es": "Están el agradecimiento, una petición educada (Könnten Sie …?) y el motivo",
                    "it": "Ci sono il ringraziamento, una richiesta gentile (Könnten Sie …?) e il motivo",
                    "fr": "Remerciement, demande polie (Könnten Sie … ?) et raison sont là",
                    "pt": "Estão lá o agradecimento, um pedido educado (Könnten Sie …?) e o motivo"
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
              "model": "Sehr geehrte Frau Doktor Seidel,\n\nvielen Dank noch einmal für die zwei Monate in Ihrer Firma. Ich habe sehr viel gelernt. Heute habe ich eine Bitte: Könnten Sie mir mein Zeugnis bis Freitag per E-Mail schicken? Es ist leider eilig, weil ich mich am Montag für eine neue Stelle bewerben möchte.\n\nMit freundlichen Grüßen\nAlex Martín"
            }
          }
        ]
      },
      "sprechen": {
        "prepMinutes": 15,
        "items": [
          {
            "id": "mk3-sp1",
            "part": 1,
            "topic": "work",
            "difficulty": "medium",
            "title": {
              "en": "A party for the company's tenth birthday",
              "es": "Una fiesta por los diez años de la empresa",
              "it": "Una festa per i dieci anni dell'azienda",
              "fr": "Une fête pour les dix ans de l'entreprise",
              "pt": "Uma festa pelos dez anos da empresa"
            },
            "situation": "Ihre Firma wird zehn Jahre alt. An einem Freitag im September soll es ein Fest für die zwanzig Mitarbeiter und ihre Familien geben. Ihre Chefin hat Sie und einen Kollegen gebeten, es zu organisieren. Planen Sie das Fest zusammen.",
            "situationT": {
              "en": "Your company is turning ten. On a Friday in September there will be a party for the twenty employees and their families. Your boss has asked you and a colleague to organise it. Plan the party together.",
              "es": "Tu empresa cumple diez años. Un viernes de septiembre habrá una fiesta para los veinte empleados y sus familias. Tu jefa os ha pedido a ti y a un compañero que la organicéis. Planificad juntos la fiesta.",
              "it": "La tua azienda compie dieci anni. Un venerdì di settembre ci sarà una festa per i venti dipendenti e le loro famiglie. La tua responsabile ha chiesto a te e a un collega di organizzarla. Pianificate insieme la festa.",
              "fr": "Ton entreprise fête ses dix ans. Un vendredi de septembre, il y aura une fête pour les vingt employés et leurs familles. Ta cheffe vous a demandé, à toi et à un collègue, de l'organiser. Planifiez la fête ensemble.",
              "pt": "A tua empresa faz dez anos. Numa sexta-feira de setembro vai haver uma festa para os vinte funcionários e as famílias. A tua chefe pediu-te a ti e a um colega para a organizarem. Planeiem a festa juntos."
            },
            "points": ["Wo feiern?", "Beginn und Ende?", "Essen und Trinken?", "Programm und Musik?", "Wer macht was?"],
            "starts": "partner",
            "partner": { "name": "Malte", "gender": "male" },
            "turns": [
              {
                "text": "Hallo! Hast du kurz Zeit? Wir sollen ja das Firmenfest organisieren. Zuerst brauchen wir einen Ort. Feiern wir hier im Büro oder lieber irgendwo draußen? Was meinst du?",
                "audioSrc": "audio/mk3/s-1.mp3",
                "model": "Hallo Malte! Ich bin für draußen, weil im Büro nicht genug Platz für alle Familien ist. Wir könnten den Garten vom Sportverein mieten. Dort gibt es auch einen großen Raum, falls es regnet. Was hältst du davon?"
              },
              {
                "text": "Der Garten ist eine tolle Idee, das ist auch nicht so weit. Und wann soll es losgehen? Einige arbeiten freitags bis fünf, und die kleinen Kinder müssen früh ins Bett.",
                "audioSrc": "audio/mk3/s-2.mp3",
                "model": "Dann schlage ich vor, dass wir um halb sechs anfangen. So können alle direkt nach der Arbeit kommen. Familien mit kleinen Kindern gehen vielleicht gegen acht nach Hause, und die anderen bleiben bis elf. Ist das nicht zu spät für die Nachbarn?"
              },
              {
                "text": "Nein, bis elf ist das in Ordnung. Jetzt das Wichtigste: das Essen! Sollen wir etwas bestellen, oder grillen wir selbst? Die Chefin gibt uns sechshundert Euro für alles.",
                "audioSrc": "audio/mk3/s-3.mp3",
                "model": "Selbst grillen ist billiger und macht mehr Spaß. Wir kaufen Würstchen, Gemüse und Brot, und die Kollegen bringen Salate mit. Wichtig ist, dass es auch etwas für Vegetarier gibt. Mit dem Rest vom Geld bezahlen wir die Getränke. Bist du damit einverstanden?"
              },
              {
                "text": "Ja, ich grille sehr gern! Aber nur essen ist ein bisschen langweilig. Wir brauchen auch ein Programm, am besten für Kinder und Erwachsene. Fällt dir etwas ein?",
                "audioSrc": "audio/mk3/s-4.mp3",
                "model": "Wie wäre es mit einem Quiz über unsere Firma? Wir zeigen alte Fotos, und die Gäste müssen raten, wer das ist. Für die Kinder organisieren wir Spiele auf der Wiese. Und Musik brauchen wir natürlich auch. Kennst du jemanden, der Gitarre spielt?"
              },
              {
                "text": "Ja, meine Schwester spielt in einer Band, die frage ich heute Abend. Das mit den Fotos finde ich super. Dann lass uns noch die Aufgaben verteilen. Was übernimmst du, und was soll ich machen?",
                "audioSrc": "audio/mk3/s-5.mp3",
                "model": "Gut. Ich rufe beim Sportverein an, schreibe die Einladungen und sammle die alten Fotos. Du fragst deine Schwester und kümmerst dich um den Grill und die Getränke. Die Liste für die Salate hängen wir in der Küche auf. Sollen wir uns nächsten Mittwoch noch einmal treffen?"
              }
            ],
            "closing": {
              "text": "Mittwoch passt mir gut. Ich glaube, das wird ein richtig schönes Fest. Danke und bis dann!",
              "audioSrc": "audio/mk3/s-end.mp3"
            }
          },
          {
            "id": "mk3-sp2",
            "part": 2,
            "topic": "culture",
            "difficulty": "medium",
            "partner": { "name": "Malte", "gender": "male" },
            "themes": [
              {
                "key": "a",
                "title": "Familienfeste: zu Hause oder im Restaurant?",
                "titleT": {
                  "en": "Family parties: at home or in a restaurant?",
                  "es": "Fiestas familiares: ¿en casa o en un restaurante?",
                  "it": "Feste di famiglia: a casa o al ristorante?",
                  "fr": "Fêtes de famille : à la maison ou au restaurant ?",
                  "pt": "Festas de família: em casa ou no restaurante?"
                },
                "ideas": [
                  "Welches Fest haben Sie zuletzt gefeiert? Wo war das, und wie war es?",
                  "Wie und wo feiert man in Ihrem Heimatland Geburtstage und Hochzeiten?",
                  "Vorteile und Nachteile: Arbeit, Kosten, Platz, Stimmung. Wo feiern Sie lieber?"
                ],
                "model": [
                  "Schönen guten Tag! Ich möchte Ihnen heute etwas über Familienfeste erzählen und darüber, wo man sie am besten feiert. Am Anfang steht ein Erlebnis von mir. Dann folgt ein Blick in mein Heimatland. Danach geht es um Vor- und Nachteile, und ganz am Ende kommt meine Meinung.",
                  "Letztes Jahr ist meine Mutter sechzig geworden. Wir waren dreißig Leute in einer Wohnung mit drei Zimmern! Meine Schwester und ich haben zwei Tage lang gekocht und danach bis zwei Uhr nachts aufgeräumt. Es war sehr gemütlich, aber mit den Gästen habe ich fast nicht gesprochen, weil ich immer in der Küche war.",
                  "In der Türkei, wo meine Familie herkommt, sind Gäste sehr wichtig. Geburtstage und religiöse Feste feiert man meistens zu Hause, und viele bringen etwas zu essen mit. Für Hochzeiten mietet man aber oft einen großen Saal, denn manchmal kommen mehrere Hundert Gäste.",
                  "Zu Hause ist es persönlicher und billiger, und man kann so lange bleiben, wie man will. Dafür hat man viel Arbeit. Im Restaurant kann man sich mit allen unterhalten, und niemand muss spülen. Leider ist das ziemlich teuer. Ich würde kleine Feste zu Hause feiern und große lieber im Restaurant.",
                  "Das war mein kleiner Vortrag über Familienfeste. Egal, wo man feiert: Am wichtigsten sind die Menschen, die kommen. Schön, dass Sie mir zugehört haben. Gibt es Fragen dazu?"
                ],
                "questions": [
                  {
                    "from": "partner",
                    "text": "Danke! Dreißig Leute in einer kleinen Wohnung wären mir zu viel. Wie viele Gäste sind für dich ideal, und warum?",
                    "audioSrc": "audio/mk3/s-a1.mp3",
                    "model": "Für mich sind zehn bis zwölf Gäste ideal. Dann passen alle an einen Tisch, und man kann mit jedem sprechen. Bei einem runden Geburtstag dürfen es natürlich mehr sein, aber dann brauche ich Hilfe beim Kochen."
                  },
                  {
                    "from": "examiner",
                    "text": "Vielen Dank für Ihren Vortrag. Manche Menschen feiern ihren Geburtstag überhaupt nicht. Können Sie das verstehen?",
                    "audioSrc": "audio/mk3/s-a2.mp3",
                    "model": "Ja, das kann ich verstehen. Nicht jeder steht gern im Mittelpunkt, und manche möchten nicht daran denken, dass sie älter werden. Ich selbst fände es aber schade, weil ein Geburtstag ein guter Grund ist, seine Freunde wiederzusehen."
                  }
                ]
              },
              {
                "key": "b",
                "title": "Soll jedes Kind ein Instrument lernen?",
                "titleT": {
                  "en": "Should every child learn an instrument?",
                  "es": "¿Debería todo niño aprender un instrumento?",
                  "it": "Ogni bambino dovrebbe imparare uno strumento?",
                  "fr": "Chaque enfant devrait-il apprendre un instrument ?",
                  "pt": "Todas as crianças deviam aprender um instrumento?"
                },
                "ideas": [
                  "Haben Sie als Kind ein Instrument gelernt? Wollten Sie das selbst oder Ihre Eltern?",
                  "Gibt es in Ihrem Heimatland viel Musikunterricht an den Schulen?",
                  "Vorteile und Nachteile: Spaß, Üben, Kosten, Freizeit. Sollte es ein Pflichtfach sein?"
                ],
                "model": [
                  "Guten Tag! Mein Vortrag handelt von Kindern und Musik. Sollte jedes Kind ein Instrument lernen? Dazu berichte ich erst von meiner eigenen Kindheit und dann von den Schulen in meinem Land. Später zeige ich Ihnen die guten und die schwierigen Seiten. Am Schluss sage ich Ihnen, was ich selbst richtig finde.",
                  "Ich musste als Kind vier Jahre lang Klavier spielen, weil meine Eltern das so wollten. Jeden Dienstag hatte ich Unterricht, und zu Hause habe ich fast nie geübt. Erst mit fünfzehn habe ich die Gitarre entdeckt. Die wollte ich wirklich lernen, und ich spiele heute noch mit Freunden zusammen.",
                  "In Ungarn, woher ich komme, hat Musik in der Schule eine lange Tradition. Schon die Kleinen singen dort viel. In vielen Städten gibt es staatliche Musikschulen, und der Unterricht kostet nicht viel. Deshalb können auch Kinder aus Familien mit wenig Geld ein Instrument lernen.",
                  "Wer ein Instrument spielt, lernt, regelmäßig zu üben und nicht gleich aufzugeben. Außerdem macht es Spaß, mit anderen zusammen Musik zu machen. Allerdings sind Instrumente teuer, und manche Kinder haben schon genug Termine. Ich denke, jedes Kind sollte es ausprobieren dürfen, aber niemand sollte es müssen.",
                  "Ich fasse kurz zusammen: Musik ist etwas Wunderbares für Kinder, wenn sie selbst Lust darauf haben. Das war alles von mir. Herzlichen Dank für Ihr Interesse. Nun bin ich gespannt auf Ihre Fragen."
                ],
                "questions": [
                  {
                    "from": "partner",
                    "text": "Vielen Dank, das hat mir gefallen. Was sollen Eltern tun, wenn ihr Kind nach drei Monaten nicht mehr üben will?",
                    "audioSrc": "audio/mk3/s-b1.mp3",
                    "model": "Zuerst sollten sie fragen, was der Grund ist. Vielleicht passt nur das Instrument oder die Lehrerin nicht. Ich würde eine Pause von ein paar Wochen machen. Wenn das Kind dann immer noch nicht will, darf es aufhören."
                  },
                  {
                    "from": "examiner",
                    "text": "Danke schön. Kann man ein Instrument auch als Erwachsener noch gut lernen, oder ist es dann zu spät?",
                    "audioSrc": "audio/mk3/s-b2.mp3",
                    "model": "Dafür ist es nie zu spät. Meine Tante hat mit fünfzig angefangen, Flöte zu spielen, und ist heute in einem kleinen Orchester. Erwachsene lernen vielleicht langsamer als Kinder, aber sie wissen genau, was sie wollen."
                  }
                ]
              }
            ],
            "talk": {
              "title": "Am Meer oder in den Bergen leben?",
              "titleT": {
                "en": "Living by the sea or in the mountains?",
                "es": "¿Vivir en el mar o en la montaña?",
                "it": "Vivere al mare o in montagna?",
                "fr": "Vivre à la mer ou à la montagne ?",
                "pt": "Viver à beira-mar ou na montanha?"
              },
              "text": "Guten Tag! Ich spreche heute über die Frage, ob man lieber am Meer oder in den Bergen leben sollte. Ich bin an der Ostsee aufgewachsen und war als Kind nach der Schule fast jeden Tag am Strand. Später habe ich zwei Jahre in der Schweiz gearbeitet, in einem kleinen Dorf in den Bergen. In Norddeutschland kann man im Sommer baden und segeln, aber oft ist es windig und grau. In den Bergen hat man eine tolle Aussicht, und im Winter kann man direkt vor der Tür Ski fahren. Dafür ist im Dorf wenig los, und zum nächsten Krankenhaus fährt man lange. Ich persönlich brauche das Wasser. In der Schweiz hatte ich richtig Heimweh nach dem Meer. Das war meine Präsentation, danke fürs Zuhören!",
              "audioSrc": "audio/mk3/s-talk.mp3",
              "feedback": "Danke, Malte, das war ein schöner Vortrag. Man hat gemerkt, dass du beides gut kennst. Mir hat besonders gefallen, was du über deine Kindheit am Strand erzählt hast, denn ich komme aus einer Stadt ohne Wasser.",
              "question": "Ich möchte gern noch wissen: Was vermisst du heute am meisten aus deiner Zeit in der Schweiz?"
            }
          }
        ]
      }
    }
  ]
};
