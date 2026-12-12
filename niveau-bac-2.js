/* Niveau Vers le bac 2 — Miradas (B1+ / B2, axes de terminale) */
window.NIVEAUX = window.NIVEAUX || {};
window.NIVEAUX['bac-2'] = {
  intro: 'Dernière marche : la terminale. Tu vas faire des hypothèses, rapporter des paroles, comprendre des documents sur les grands axes de terminale (mondes virtuels, mémoire, métissages, fictions et réalités) et présenter un projet de design en espagnol, comme en ETLV.',
  activites: [
    {
      id: 'condicional', type: 'lecon', titre: 'Le conditionnel et le subjonctif imparfait',
      consigne: 'Deux temps pour imaginer et pour exprimer une volonté dans le passé. Lis le mémo, puis écoute les exemples.',
      html: '<p class="memo"><b>Conditionnel</b> = infinitif + <b>-ía, -ías, -ía, -íamos, -íais, -ían</b>. <i>Viajaría, comería, viviría.</i><br>Irréguliers (même radical qu\'au futur) : <b>tendría, haría, podría, diría, saldría, querría, vendría, sabría, pondría, habría</b>.</p>' +
        '<p class="memo"><b>Subjonctif imparfait</b> : on part de la 3e personne du pluriel du passé simple, on enlève <b>-ron</b> et on ajoute <b>-ra, -ras, -ra, -ramos, -rais, -ran</b>.</p>' +
        '<table class="conj"><thead><tr><th>passé simple</th><th>subjonctif imparfait</th></tr></thead><tbody>' +
        '<tr><td>hablaron</td><td>hablara</td></tr><tr><td>tuvieron</td><td>tuviera</td></tr><tr><td>fueron (ir, ser)</td><td>fuera</td></tr>' +
        '<tr><td>hicieron</td><td>hiciera</td></tr><tr><td>pudieron</td><td>pudiera</td></tr><tr><td>dijeron</td><td>dijera</td></tr></tbody></table>' +
        '<p class="memo">Attention : <b>nosotros</b> prend un accent : <i>habláramos, tuviéramos, fuéramos</i>.</p>',
      blocs: [
        { titre: 'Exemples', ex: ['Me gustaría estudiar diseño en Barcelona.', '¿Podrías ayudarme?', 'Mis padres querían que estudiara más.', 'Picasso no quiso que el cuadro volviera a España.'] }
      ]
    },
    {
      id: 'hipotesis', type: 'lecon', titre: 'Faire des hypothèses',
      consigne: 'Deux structures, exactement comme en français mais avec un temps différent après si.',
      html: '<p class="memo"><b>Hypothèse possible</b> : si + présent, futur. <i>Si tengo tiempo, iré a la exposición.</i></p>' +
        '<p class="memo"><b>Hypothèse imaginaire</b> : si + <b>subjonctif imparfait</b>, conditionnel. <i>Si tuviera dinero, viajaría a Bolivia.</i><br>En français on dit « si j\'avais » (imparfait) : en espagnol, c\'est « si tuviera ». Jamais de conditionnel après si.</p>' +
        '<p class="memo">Très utile à l\'oral : <b>Si yo fuera…</b> (si j\'étais…), <b>Si pudiera…</b> (si je pouvais…), <b>Como si…</b> (comme si) + subjonctif imparfait.</p>',
      blocs: [
        { titre: 'Exemples', ex: ['Si yo fuera presidente, protegería la cultura.', 'Si pudiera cambiar algo, cambiaría las redes sociales.', 'Si no existiera internet, leeríamos más.', 'Habla como si fuera un experto.'] }
      ]
    },
    {
      id: 'hipotesis-quiz', type: 'qcm', titre: 'Quiz : conditionnel et hypothèses',
      consigne: 'Choisis la bonne forme.',
      questions: [
        { q: 'Si ___ más tiempo, aprendería a tocar la guitarra. (tener)', choix: ['tendría', 'tuviera', 'tengo'], ok: 1, expl: 'Jamais de conditionnel après si : si tuviera.' },
        { q: 'Si tuviera dinero, ___ a México. (viajar)', choix: ['viajaré', 'viajaría', 'viajara'], ok: 1 },
        { q: 'Si llueve mañana, ___ en casa. (quedarse)', choix: ['me quedaré', 'me quedaría', 'me quedara'], ok: 0, expl: 'Hypothèse possible : si + présent, futur.' },
        { q: 'Si yo ___ tú, no publicaría esa foto. (ser)', choix: ['sería', 'fuera', 'soy'], ok: 1 },
        { q: '¿___ ayudarme con el proyecto? (poder, tú, poli)', choix: ['Podrías', 'Pudieras', 'Puedrías'], ok: 0 },
        { q: 'La profesora quería que nosotros ___ el texto. (leer)', choix: ['leamos', 'leyéramos', 'leeríamos'], ok: 1, expl: 'Volonté au passé (quería que) : subjonctif imparfait.' },
        { q: 'Me gustaría que ___ conmigo. (venir, tú)', choix: ['vengas', 'vinieras', 'vendrías'], ok: 1 }
      ]
    },
    {
      id: 'estilo', type: 'lecon', titre: 'Rapporter des paroles',
      consigne: 'Pour résumer un document ou une interview, on rapporte ce que les gens ont dit. Les temps changent comme en français.',
      html: '<table class="conj"><thead><tr><th>paroles</th><th>rapportées (dijo que…)</th></tr></thead><tbody>' +
        '<tr><td>« Estoy cansada. » (présent)</td><td>Dijo que estaba cansada. (imparfait)</td></tr>' +
        '<tr><td>« Visité el museo. » (passé simple)</td><td>Dijo que había visitado el museo. (plus-que-parfait)</td></tr>' +
        '<tr><td>« Iré a Lima. » (futur)</td><td>Dijo que iría a Lima. (conditionnel)</td></tr>' +
        '<tr><td>« ¡Ven! » (impératif)</td><td>Me pidió que fuera. (subjonctif imparfait)</td></tr></tbody></table>' +
        '<p class="memo">Verbes utiles pour varier : <b>afirmar, explicar, contar, añadir, reconocer, preguntar si…, pedir que…</b></p>',
      blocs: [
        { titre: 'Exemples', ex: ['La artista explicó que quería denunciar la violencia.', 'El periodista preguntó si las redes eran peligrosas.', 'Rosa contó que su abuela le había enseñado a tejer.', 'Nos pidió que respetáramos su trabajo.'] }
      ]
    },
    {
      id: 'estilo-quiz', type: 'qcm', titre: 'Quiz : rapporter des paroles',
      consigne: 'Transforme mentalement la phrase, puis choisis la bonne version.',
      questions: [
        { q: '« Me encanta este mural. » → Dijo que le ___ ese mural.', choix: ['encanta', 'encantaba', 'encantará'], ok: 1 },
        { q: '« Terminé el proyecto. » → Dijo que ___ el proyecto.', choix: ['había terminado', 'terminará', 'terminaba'], ok: 0 },
        { q: '« Expondré mis obras en Madrid. » → Afirmó que ___ sus obras en Madrid.', choix: ['expondrá', 'expondría', 'expuso'], ok: 1 },
        { q: '« ¡Escuchad! » → El profesor nos pidió que ___ .', choix: ['escuchemos', 'escucháramos', 'escucharíamos'], ok: 1 },
        { q: '« ¿Te gusta el diseño? » → Me preguntó ___ me gustaba el diseño.', choix: ['que', 'si', 'cuando'], ok: 1 }
      ]
    },
    {
      id: 'lexico', type: 'cartes', titre: 'Le vocabulaire des axes de terminale',
      consigne: 'Des mots indispensables pour comprendre les documents. Écoute, répète, puis cache le français pour te tester.',
      items: [
        { es: 'las redes sociales', fr: 'les réseaux sociaux' },
        { es: 'un bulo', fr: 'une fausse information' },
        { es: 'la brecha digital', fr: 'la fracture numérique' },
        { es: 'la privacidad', fr: 'la vie privée' },
        { es: 'el espacio público', fr: 'l\'espace public' },
        { es: 'la memoria histórica', fr: 'la mémoire historique' },
        { es: 'los desaparecidos', fr: 'les disparus' },
        { es: 'reivindicar', fr: 'revendiquer' },
        { es: 'el mestizaje', fr: 'le métissage' },
        { es: 'la mezcla', fr: 'le mélange' },
        { es: 'el realismo mágico', fr: 'le réalisme magique' },
        { es: 'la convivencia', fr: 'le vivre-ensemble' }
      ]
    },
    {
      id: 'redes', type: 'dialogue', titre: 'Comprendre : jóvenes y redes sociales',
      consigne: 'Axe « Citoyenneté et mondes virtuels ». Une journaliste interroge Sara, 17 ans, à Valence. Écoute d\'abord sans la traduction.',
      personnes: { 'Periodista': { ton: 1.0 }, 'Sara': { ton: 1.25 } },
      lignes: [
        { qui: 'Periodista', es: 'Sara, ¿cuántas horas pasas al día en las redes sociales?', fr: 'Sara, combien d\'heures par jour passes-tu sur les réseaux sociaux ?' },
        { qui: 'Sara', es: 'Unas cuatro horas, sobre todo por la noche. Reconozco que es demasiado.', fr: 'Environ quatre heures, surtout le soir. Je reconnais que c\'est trop.' },
        { qui: 'Periodista', es: '¿Te informas por las redes?', fr: 'Tu t\'informes par les réseaux ?' },
        { qui: 'Sara', es: 'Sí, pero he aprendido a desconfiar. El año pasado compartí un bulo sin darme cuenta y me sentí fatal.', fr: 'Oui, mais j\'ai appris à me méfier. L\'année dernière, j\'ai partagé une fausse information sans m\'en rendre compte et je me suis sentie très mal.' },
        { qui: 'Periodista', es: '¿Qué haces ahora antes de compartir algo?', fr: 'Que fais-tu maintenant avant de partager quelque chose ?' },
        { qui: 'Sara', es: 'Compruebo la fuente y busco la noticia en otros medios. Si todos hiciéramos lo mismo, habría menos desinformación.', fr: 'Je vérifie la source et je cherche l\'info dans d\'autres médias. Si tout le monde faisait pareil, il y aurait moins de désinformation.' },
        { qui: 'Periodista', es: '¿Y las redes tienen algo positivo?', fr: 'Et les réseaux ont-ils quelque chose de positif ?' },
        { qui: 'Sara', es: 'Claro. Gracias a ellas, mi grupo de amigos organizó una recogida de ropa para personas sin hogar. Las redes pueden unir a la gente.', fr: 'Bien sûr. Grâce à eux, mon groupe d\'amis a organisé une collecte de vêtements pour les sans-abri. Les réseaux peuvent rassembler les gens.' }
      ],
      questions: [
        { q: '¿Cuánto tiempo pasa Sara en las redes?', fr: 'Combien de temps Sara passe-t-elle sur les réseaux ?', choix: ['Una hora', 'Unas cuatro horas', 'Todo el día'], ok: 1 },
        { q: '¿Qué le pasó el año pasado?', fr: 'Que lui est-il arrivé l\'année dernière ?', choix: ['Compartió una noticia falsa.', 'Perdió su móvil.', 'Dejó las redes.'], ok: 0 },
        { q: '¿Qué hace ahora antes de compartir?', fr: 'Que fait-elle maintenant avant de partager ?', choix: ['Pregunta a sus padres.', 'Comprueba la fuente y compara con otros medios.', 'No comparte nunca.'], ok: 1 },
        { q: 'Pour Sara, l\'aspect positif des réseaux, c\'est…', choix: ['qu\'ils peuvent unir les gens pour une action solidaire', 'qu\'ils sont gratuits', 'qu\'ils remplacent l\'école'], ok: 0 },
        { q: '« Si todos hiciéramos lo mismo, habría menos desinformación » est…', choix: ['une hypothèse imaginaire', 'un ordre', 'un souvenir'], ok: 0 },
        { q: 'Résumé correct : Sara explicó que…', choix: ['había aprendido a desconfiar de las redes', 'nunca usaba las redes', 'quería trabajar como periodista'], ok: 0 }
      ]
    },
    {
      id: 'madres', type: 'dialogue', titre: 'Comprendre : las Madres de Plaza de Mayo',
      consigne: 'Axes « Territoire et mémoire » et « Espace privé et espace public ». Écoute le texte, puis réponds.',
      personnes: { 'Narradora': { ton: 1.05 } },
      lignes: [
        { qui: 'Narradora', es: 'Durante la dictadura militar argentina, entre 1976 y 1983, miles de personas desaparecieron.', fr: 'Pendant la dictature militaire argentine, entre 1976 et 1983, des milliers de personnes ont disparu.' },
        { qui: 'Narradora', es: 'En 1977, un grupo de madres empezó a reunirse en la Plaza de Mayo, frente al palacio presidencial de Buenos Aires, para exigir saber dónde estaban sus hijos.', fr: 'En 1977, un groupe de mères commença à se réunir sur la place de Mai, face au palais présidentiel de Buenos Aires, pour exiger de savoir où étaient leurs enfants.' },
        { qui: 'Narradora', es: 'Como estaban prohibidas las reuniones, caminaban en círculo alrededor de la plaza, cada jueves.', fr: 'Comme les rassemblements étaient interdits, elles marchaient en cercle autour de la place, chaque jeudi.' },
        { qui: 'Narradora', es: 'Llevaban un pañuelo blanco en la cabeza, que se convirtió en su símbolo.', fr: 'Elles portaient un foulard blanc sur la tête, qui devint leur symbole.' },
        { qui: 'Narradora', es: 'Así, un dolor privado se transformó en una lucha pública.', fr: 'Ainsi, une douleur privée se transforma en lutte publique.' },
        { qui: 'Narradora', es: 'Hoy, los pañuelos blancos están pintados en el suelo de la plaza, para que nadie olvide.', fr: 'Aujourd\'hui, les foulards blancs sont peints sur le sol de la place, pour que personne n\'oublie.' }
      ],
      questions: [
        { q: '¿Qué buscaban las madres?', fr: 'Que cherchaient les mères ?', choix: ['Trabajo', 'A sus hijos desaparecidos', 'Un nuevo gobierno'], ok: 1 },
        { q: '¿Por qué caminaban en círculo?', fr: 'Pourquoi marchaient-elles en cercle ?', choix: ['Porque las reuniones estaban prohibidas.', 'Porque era una tradición.', 'Para hacer deporte.'], ok: 0 },
        { q: '¿Cuál es su símbolo?', fr: 'Quel est leur symbole ?', choix: ['Una flor roja', 'Un pañuelo blanco', 'Una bandera'], ok: 1 },
        { q: '« Un dolor privado se transformó en una lucha pública » relie ce document à l\'axe…', choix: ['Espace privé et espace public', 'Innovations scientifiques', 'Fictions et réalités'], ok: 0 },
        { q: '« para que nadie olvide » : olvide est…', choix: ['au subjonctif présent (après para que)', 'au futur', 'à l\'impératif'], ok: 0 }
      ]
    },
    {
      id: 'mestizaje', type: 'dialogue', titre: 'Comprendre : el spanglish',
      consigne: 'Axe « La richesse des métissages dans le monde hispanique ». Écoute Daniel, un étudiant de Los Ángeles.',
      personnes: { 'Daniel': { ton: 0.85 } },
      lignes: [
        { qui: 'Daniel', es: 'Mis padres llegaron de México hace veinte años. Yo nací en Los Ángeles.', fr: 'Mes parents sont arrivés du Mexique il y a vingt ans. Moi, je suis né à Los Angeles.' },
        { qui: 'Daniel', es: 'En casa hablamos español, en el instituto hablo inglés, y con mis amigos… hablamos spanglish.', fr: 'À la maison, nous parlons espagnol, au lycée je parle anglais, et avec mes amis… nous parlons spanglish.' },
        { qui: 'Daniel', es: 'Por ejemplo, decimos «voy a parquear el carro» en lugar de «voy a aparcar el coche».', fr: 'Par exemple, nous disons « voy a parquear el carro » au lieu de « voy a aparcar el coche ».' },
        { qui: 'Daniel', es: 'Algunas personas piensan que el spanglish destruye el idioma. Yo no estoy de acuerdo.', fr: 'Certaines personnes pensent que le spanglish détruit la langue. Je ne suis pas d\'accord.' },
        { qui: 'Daniel', es: 'Para mí, es una mezcla creativa que refleja nuestra identidad: no somos ni de aquí ni de allá, somos de los dos lados.', fr: 'Pour moi, c\'est un mélange créatif qui reflète notre identité : nous ne sommes ni d\'ici ni de là-bas, nous sommes des deux côtés.' },
        { qui: 'Daniel', es: 'En Estados Unidos viven más de sesenta millones de hispanos. Si el español desapareciera, perderíamos una parte de nuestra historia.', fr: 'Aux États-Unis vivent plus de soixante millions d\'Hispaniques. Si l\'espagnol disparaissait, nous perdrions une partie de notre histoire.' }
      ],
      questions: [
        { q: '¿Dónde nació Daniel?', fr: 'Où est né Daniel ?', choix: ['En México', 'En Los Ángeles', 'En Madrid'], ok: 1 },
        { q: '¿Qué es el spanglish?', fr: 'Qu\'est-ce que le spanglish ?', choix: ['Una mezcla de español e inglés', 'Un dialecto de España', 'Una lengua indígena'], ok: 0 },
        { q: '¿Qué opina Daniel del spanglish?', fr: 'Que pense Daniel du spanglish ?', choix: ['Que destruye el idioma.', 'Que es una mezcla creativa que refleja su identidad.', 'Que es para los niños.'], ok: 1 },
        { q: '« No somos ni de aquí ni de allá » exprime…', choix: ['une double identité', 'un rejet des deux pays', 'un désir de voyager'], ok: 0 },
        { q: 'Combien d\'Hispaniques vivent aux États-Unis, selon Daniel ?', choix: ['plus de 6 millions', 'plus de 60 millions', 'plus de 600 millions'], ok: 1 }
      ]
    },
    {
      id: 'realismo', type: 'dialogue', titre: 'Comprendre : el realismo mágico',
      consigne: 'Axe « Fictions et réalités ». Une professeure présente un courant littéraire célèbre. Écoute, puis réponds.',
      personnes: { 'Profesora': { ton: 1.1 } },
      lignes: [
        { qui: 'Profesora', es: 'En 1967, el escritor colombiano Gabriel García Márquez publicó «Cien años de soledad».', fr: 'En 1967, l\'écrivain colombien Gabriel García Márquez publia « Cent ans de solitude ».' },
        { qui: 'Profesora', es: 'La novela cuenta la historia de una familia en un pueblo imaginario, Macondo.', fr: 'Le roman raconte l\'histoire d\'une famille dans un village imaginaire, Macondo.' },
        { qui: 'Profesora', es: 'En Macondo pasan cosas extraordinarias: llueve durante años, una mujer sube al cielo… y nadie se sorprende.', fr: 'À Macondo, il se passe des choses extraordinaires : il pleut pendant des années, une femme monte au ciel… et personne ne s\'étonne.' },
        { qui: 'Profesora', es: 'Eso es el realismo mágico: lo fantástico se cuenta como si fuera normal.', fr: 'C\'est cela, le réalisme magique : le fantastique est raconté comme si c\'était normal.' },
        { qui: 'Profesora', es: 'Pero detrás de la magia hay una realidad: la historia violenta de Colombia y de América Latina.', fr: 'Mais derrière la magie, il y a une réalité : l\'histoire violente de la Colombie et de l\'Amérique latine.' },
        { qui: 'Profesora', es: 'García Márquez recibió el Premio Nobel de Literatura en 1982.', fr: 'García Márquez reçut le prix Nobel de littérature en 1982.' }
      ],
      questions: [
        { q: '¿De dónde era García Márquez?', fr: 'D\'où était García Márquez ?', choix: ['De México', 'De Colombia', 'De Argentina'], ok: 1 },
        { q: '¿Qué es Macondo?', fr: 'Qu\'est-ce que Macondo ?', choix: ['Una ciudad real', 'Un pueblo imaginario', 'Un personaje'], ok: 1 },
        { q: 'Le réalisme magique, c\'est…', choix: ['raconter le fantastique comme si c\'était normal', 'raconter uniquement des faits réels', 'écrire pour les enfants'], ok: 0 },
        { q: 'Derrière la magie, il y a…', choix: ['la réalité historique de l\'Amérique latine', 'la vie de l\'auteur à Paris', 'rien du tout'], ok: 0 },
        { q: '« como si fuera normal » : fuera est…', choix: ['un subjonctif imparfait (après como si)', 'un passé simple', 'un conditionnel'], ok: 0, expl: 'Fuera peut aussi être le passé simple d\'ir ou de ser, mais après como si, c\'est toujours le subjonctif imparfait.' }
      ]
    },
    {
      id: 'matices', type: 'lecon', titre: 'Débattre avec nuance (niveau B2)',
      consigne: 'Pour viser B2 à l\'oral, montre que tu peux nuancer, concéder et réagir. Écoute et répète.',
      html: '<p class="memo">Donner son point de vue : <b>Desde mi punto de vista…</b>, <b>A mi modo de ver…</b><br>Concéder : <b>Es cierto que…, pero…</b>, <b>Estoy de acuerdo en que…; sin embargo…</b><br>S\'opposer : <b>No estoy de acuerdo con…</b>, <b>No comparto esa opinión</b><br>Souligner : <b>Cabe destacar que…</b>, <b>Hay que tener en cuenta que…</b><br>Imaginer : <b>Si yo estuviera en su lugar…</b></p>',
      blocs: [
        { titre: 'Exemples', ex: ['Desde mi punto de vista, las redes sociales no son peligrosas en sí mismas.', 'Es cierto que el grafiti puede molestar, pero también embellece la ciudad.', 'Cabe destacar que las Madres nunca usaron la violencia.', 'Si yo estuviera en su lugar, también lucharía.'] }
      ]
    },
    {
      id: 'proyecto', type: 'dialogue', titre: 'ETLV : présenter un projet de design',
      consigne: 'Inès, élève de STD2A, présente son projet à un jury en espagnol. Écoute bien la structure : tu pourras la réutiliser pour ton propre projet.',
      personnes: { 'Inès': { ton: 1.15 }, 'Jurado': { ton: 0.85 } },
      lignes: [
        { qui: 'Inès', es: 'Buenos días. Hoy voy a presentar mi proyecto: el cartel de una exposición sobre los textiles andinos.', fr: 'Bonjour. Aujourd\'hui, je vais présenter mon projet : l\'affiche d\'une exposition sur les textiles andins.' },
        { qui: 'Inès', es: 'El encargo era crear un cartel para un público joven, que diera ganas de visitar la exposición.', fr: 'La commande était de créer une affiche pour un public jeune, qui donne envie de visiter l\'exposition.' },
        { qui: 'Inès', es: 'Me inspiré en los motivos geométricos de los tejidos de Cuzco: rombos, zigzags y líneas.', fr: 'Je me suis inspirée des motifs géométriques des tissages de Cuzco : losanges, zigzags et lignes.' },
        { qui: 'Inès', es: 'Elegí tres colores: el rojo de la cochinilla, un amarillo intenso y el negro, para que el contraste fuera fuerte.', fr: 'J\'ai choisi trois couleurs : le rouge de la cochenille, un jaune intense et le noir, pour que le contraste soit fort.' },
        { qui: 'Inès', es: 'Para la tipografía, dibujé las letras a mano, con la misma estructura que los tejidos.', fr: 'Pour la typographie, j\'ai dessiné les lettres à la main, avec la même structure que les tissages.' },
        { qui: 'Jurado', es: 'Muy interesante. ¿Qué cambiarías si tuvieras más tiempo?', fr: 'Très intéressant. Que changerais-tu si tu avais plus de temps ?' },
        { qui: 'Inès', es: 'Si tuviera más tiempo, trabajaría con una tejedora peruana para que el proyecto fuera más justo y más auténtico.', fr: 'Si j\'avais plus de temps, je travaillerais avec une tisserande péruvienne pour que le projet soit plus juste et plus authentique.' },
        { qui: 'Jurado', es: '¡Excelente respuesta! Muchas gracias.', fr: 'Excellente réponse ! Merci beaucoup.' }
      ],
      questions: [
        { q: '¿Qué ha diseñado Inès?', fr: 'Qu\'a conçu Inès ?', choix: ['Un logo', 'El cartel de una exposición', 'Un vestido'], ok: 1 },
        { q: '¿Para qué público?', fr: 'Pour quel public ?', choix: ['Para un público joven', 'Para los niños', 'Para los turistas'], ok: 0 },
        { q: '¿En qué se inspiró?', fr: 'De quoi s\'est-elle inspirée ?', choix: ['En los murales mexicanos', 'En los motivos de los tejidos de Cuzco', 'En la Alhambra'], ok: 1 },
        { q: '¿Por qué eligió esos colores?', fr: 'Pourquoi a-t-elle choisi ces couleurs ?', choix: ['Para que el contraste fuera fuerte', 'Porque eran baratos', 'Porque se lo pidió el jurado'], ok: 0 },
        { q: '¿Qué haría si tuviera más tiempo?', fr: 'Que ferait-elle avec plus de temps ?', choix: ['Cambiaría los colores.', 'Trabajaría con una tejedora peruana.', 'Haría un vídeo.'], ok: 1 },
        { q: 'Les étapes de la présentation sont…', choix: ['commande, inspiration, choix plastiques, amélioration', 'avis, conclusion, introduction', 'uniquement la description des couleurs'], ok: 0 }
      ]
    },
    {
      id: 'ordenar', type: 'ordre', titre: 'Remettre les mots dans l\'ordre',
      consigne: 'Des phrases de niveau B2. Touche les mots dans le bon ordre.',
      phrases: [
        { es: 'Si tuviera más tiempo trabajaría con una tejedora', fr: 'Si j\'avais plus de temps, je travaillerais avec une tisserande' },
        { es: 'Desde mi punto de vista las redes pueden unir a la gente', fr: 'De mon point de vue, les réseaux peuvent rassembler les gens' },
        { es: 'Dijo que había visitado el museo', fr: 'Il a dit qu\'il avait visité le musée' },
        { es: 'Lo fantástico se cuenta como si fuera normal', fr: 'Le fantastique est raconté comme si c\'était normal' },
        { es: 'Es cierto que es caro pero vale la pena', fr: 'C\'est vrai que c\'est cher, mais ça vaut la peine' }
      ]
    },
    {
      id: 'bilan', type: 'qcm', final: true, titre: 'Bilan final du parcours',
      consigne: 'Douze questions pour valider le dernier niveau. Si tu réussis, tu as gravi tout l\'escalier : ¡enhorabuena!',
      questions: [
        { q: 'Écoute. Que dit-elle ?', audio: 'Si pudiera, viviría en Buenos Aires.', choix: ['Elle vit à Buenos Aires.', 'Si elle pouvait, elle vivrait à Buenos Aires.', 'Elle a vécu à Buenos Aires.'], ok: 1 },
        { q: 'Écoute. Que rapporte-t-il ?', audio: 'Me dijo que estaba muy cansada.', choix: ['Elle lui a dit qu\'elle était très fatiguée.', 'Il est très fatigué.', 'Elle sera fatiguée.'], ok: 0 },
        { q: 'Si ___ rico, ayudaría a mi barrio. (ser)', choix: ['sería', 'fuera', 'soy'], ok: 1 },
        { q: 'Si mañana hace sol, ___ al parque. (ir, nosotros)', choix: ['iremos', 'iríamos', 'fuéramos'], ok: 0 },
        { q: 'Mi madre quería que yo ___ arquitectura. (estudiar)', choix: ['estudie', 'estudiara', 'estudiaría'], ok: 1 },
        { q: '« Lo haré mañana. » → Dijo que lo ___ al día siguiente.', choix: ['hará', 'haría', 'hizo'], ok: 1 },
        { q: '« Un bulo », c\'est…', choix: ['une fausse information', 'un bureau', 'un bijou'], ok: 0 },
        { q: 'Les Madres de Plaza de Mayo réclamaient…', choix: ['des nouvelles de leurs enfants disparus', 'des élections', 'des salaires'], ok: 0 },
        { q: 'Macondo est…', choix: ['une ville du Mexique', 'le village imaginaire de García Márquez', 'un peintre'], ok: 1 },
        { q: 'Pour concéder un point, on dit…', choix: ['Es cierto que…, pero…', 'Ojalá…', 'Se trata de…'], ok: 0 },
        { q: 'Le spanglish est un exemple de…', choix: ['métissage', 'censure', 'propagande'], ok: 0 },
        { q: '¿Qué cambiarías si ___ más tiempo? (tener, tú)', choix: ['tendrías', 'tuvieras', 'tengas'], ok: 1 }
      ]
    }
  ]
};
