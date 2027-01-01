/* Cartes à jouer du fil, écrites à la main. Une ligne = une carte ; la fiche (b = bleue DGFiP, j = jaune douanes) en premier.
   vf : fiche|V ou F|affirmation|explication      int : fiche|consigne|l'intrus|autre;autre;autre|explication
   qui : fiche|réponse|faux;faux;faux|indice 1|indice 2|indice 3      pq : fiche|question|raison 1|raison 2|raison 3
   Chargé par pages-src/build.py (version GitHub). La clé de suivi vient du texte : corriger une ligne remet sa carte à neuf. */
window.CARTES={vf:`
b1|F|Le traité de Rome crée l'Union européenne.|Il crée la CEE, en 1957. L'Union européenne naît avec le traité de Maastricht, signé en 1992.
b1|V|En 1954, c'est la France qui fait échouer l'armée européenne.|Le 30 août 1954, l'Assemblée nationale rejette la CED. L'Europe se relance alors par l'économie.
b1|F|De Gaulle a soutenu l'entrée du Royaume-Uni dans la CEE.|Il s'y oppose deux fois, en 1963 et en 1967. Londres n'entre qu'en 1973.
b1|F|Les dix pays entrés en 2004 étaient tous d'anciens pays communistes.|Chypre et Malte ne l'ont jamais été.
b2|F|Le Conseil de l'Europe est une institution de l'Union.|C'est une autre organisation, née en 1949 à Strasbourg. Elle défend les droits de l'homme.
b2|V|La Commission européenne propose les lois, mais ne les vote pas.|Le Parlement européen et le Conseil de l'Union les adoptent.
b2|F|Tous les pays de l'Union utilisent l'euro.|Ils sont 21 sur 27 depuis l'entrée de la Bulgarie, le 1er janvier 2026.
b3|F|La première République est proclamée en 1789.|Elle l'est en septembre 1792. De 1789 à 1792, la France reste une monarchie.
b3|F|La IIe République est renversée par une armée étrangère.|Elle l'est par son propre président, Louis-Napoléon Bonaparte, le 2 décembre 1851.
b3|V|En 1848, tous les hommes français obtiennent le droit de vote.|Le suffrage universel masculin fait passer le corps électoral d'environ 250 000 à 9 millions d'hommes.
b4|V|En 1875, le mot République s'impose à une seule voix.|L'amendement Wallon passe par 353 voix contre 352, le 30 janvier 1875.
b4|F|La loi de 1905 interdit les religions.|Elle garantit la liberté de conscience et le libre exercice des cultes. L'État cesse de les financer.
b4|V|Jules Ferry a défendu à la fois l'école laïque et la conquête coloniale.|Les deux visages de la même République : l'école de 1881-1882 et le Tonkin.
b5|F|La guerre froide n'a pas fait de morts.|Les deux Grands ne se battent pas entre eux, mais la Corée, le Vietnam et l'Afghanistan comptent des millions de morts.
b5|V|Le mur de Berlin servait à empêcher les gens de sortir.|Près de 3 millions d'Allemands de l'Est étaient partis vers l'Ouest depuis 1949.
b5|F|Le mur de Berlin est construit dès le début de la guerre froide.|Il date d'août 1961, quatorze ans après la rupture de 1947.
b6|F|Hitler arrive au pouvoir par un coup d'État.|Il est nommé chancelier légalement, le 30 janvier 1933. Il détruit ensuite la démocratie de l'intérieur.
b6|V|Staline et Hitler ont été liés par un pacte.|Le pacte germano-soviétique du 23 août 1939, rompu par l'invasion de l'URSS le 22 juin 1941.
b6|V|Mussolini gouverne dix ans avant Hitler.|Il est appelé au pouvoir en octobre 1922, après la marche sur Rome.
b7|F|La Seconde Guerre mondiale se termine le 8 mai 1945.|C'est la fin en Europe. Le Japon signe sa capitulation le 2 septembre 1945.
b7|V|Il y a eu un second débarquement en France en 1944.|Celui de Provence, le 15 août 1944, avec une large part de troupes venues d'Afrique.
b7|V|L'URSS est le pays qui a perdu le plus d'habitants dans la guerre.|Environ 27 millions de morts, civils et militaires.
b8|F|Vichy a attendu un ordre allemand pour exclure les Juifs.|Le premier statut des Juifs, en octobre 1940, est une décision française.
b8|F|L'appel du 18 juin 1940 a été entendu par la plupart des Français.|Très peu l'ont entendu en direct. Il est surtout connu par les journaux et les rediffusions.
b8|V|Les Françaises votent pour la première fois avant la fin de la guerre.|Aux municipales du 29 avril 1945, un an après l'ordonnance d'Alger.
b9|F|L'Assemblée nationale peut renverser le président par une censure.|La motion de censure vise le gouvernement. Le président, lui, peut dissoudre l'Assemblée.
b9|F|Le 49.3 est utilisable sans limite sur toutes les lois.|Depuis 2008 : les textes budgétaires, plus un seul autre texte par session.
b9|V|En 1958, de Gaulle n'est pas élu directement par les Français.|Il l'est par environ 80 000 grands électeurs. Le suffrage universel direct arrive en 1962, pour l'élection de 1965.
b9|F|La Ve République n'a connu qu'une cohabitation.|Trois : 1986-1988, 1993-1995 et 1997-2002.
b10|F|Grève et syndicats sont autorisés la même année en France.|La grève en 1864, sous Napoléon III. Les syndicats en 1884, sous la République.
b10|F|En 1900, la plupart des Français vivent en ville.|Les villes ne deviennent majoritaires qu'au recensement de 1931.
b10|V|En 1841, une loi doit interdire l'usine aux moins de 8 ans.|Souvent vue comme la première loi sociale française. Faute de contrôle, elle est peu appliquée.
b11|F|Les grands ensembles ont été rejetés dès le premier jour.|Chauffage, salle de bains, lumière : pour beaucoup de familles venues de taudis, c'est d'abord un progrès.
b11|V|Plus de neuf Français sur dix vivent sous l'influence d'une ville.|93 % de la population habite une aire d'attraction des villes, campagnes proches comprises.
b12|F|L'attentat de Sarajevo suffit à expliquer la guerre de 1914.|C'est le déclencheur. Les alliances, les rivalités et les plans militaires font le reste.
b12|V|En août 1914, Strasbourg et Metz sont des villes allemandes.|Annexées en 1871, elles reviennent à la France après la victoire de 1918.
b12|F|Le 11 novembre 1918 est la date du traité de paix.|C'est un armistice. Le traité de Versailles est signé le 28 juin 1919.
b13|V|Le 14 juillet 1789, la Bastille ne gardait que sept prisonniers.|On venait chercher de la poudre. La portée est symbolique : l'arbitraire royal tombe.
b13|F|La Révolution donne le droit de vote aux femmes.|Olympe de Gouges réclame l'égalité en 1791. Les Françaises l'obtiennent en 1944.
b13|V|La France a aboli l'esclavage deux fois.|En 1794, puis en 1848. Entre-temps, Bonaparte l'avait rétabli, en 1802.
b14|F|La crise de 1929 frappe la France dès le lendemain du krach.|Elle arrive vers 1931, mais dure plus longtemps qu'ailleurs.
b14|V|Les Français partent en congés payés grâce aux grèves de 1936.|Deux semaines, votées en juin 1936, avec la semaine de 40 heures.
b14|V|Trois femmes entrent au gouvernement alors que les Françaises ne votent pas.|En juin 1936, Irène Joliot-Curie, Cécile Brunschvicg et Suzanne Lacore sont nommées par Léon Blum.
b15|F|Toutes les colonies françaises d'Afrique ont gagné leur indépendance par la guerre.|La plupart l'obtiennent par la négociation, en 1960. L'Algérie est la grande exception.
b15|V|Pour Paris, l'Algérie était composée de départements français.|D'où la violence du conflit, et le mot « guerre » refusé jusqu'à la loi de 1999.
b15|F|À Bandung, les pays présents se rangent derrière l'URSS.|En 1955, 29 pays d'Asie et d'Afrique dénoncent le colonialisme et cherchent leur propre voie.
b16|V|En 2025, la France a compté plus de décès que de naissances.|651 000 décès pour 645 000 naissances. Une première depuis la fin de la guerre.
b16|F|La population de la France a donc commencé à baisser.|Elle atteint 69,1 millions au 1er janvier 2026, grâce au solde migratoire.
b16|F|La France est plus densément peuplée que l'Allemagne.|Environ 120 habitants au km², deux fois moins que l'Allemagne.
b17|F|La plupart des emplois français sont dans l'industrie.|Trois emplois sur quatre sont dans les services.
b17|V|Le Havre est le premier port français pour les conteneurs.|Avec Rouen et Paris, il forme l'ensemble HAROPA, sur l'axe de la Seine.
b17|V|La France est la première puissance agricole de l'Union.|Céréales, vins, produits laitiers, avec l'appui de la PAC depuis 1962.
b18|F|L'Empire allemand est proclamé à Berlin.|Il l'est à Versailles, dans la galerie des Glaces, le 18 janvier 1871.
b18|F|Rome est la capitale de l'Italie dès 1861.|La ville est au pape, protégé par des soldats français. Elle n'est prise qu'en septembre 1870.
b18|V|Nice et la Savoie deviennent françaises grâce à l'unité italienne.|En 1860, en échange de l'aide de Napoléon III contre l'Autriche.
b19|F|La décentralisation commence avec la Constitution de 1958.|Le tournant, ce sont les lois Defferre de 1982.
b19|V|La France métropolitaine est passée de 22 à 13 régions.|Au 1er janvier 2016, après la loi de janvier 2015.
b20|V|Avant 1965, un mari pouvait s'opposer au travail de sa femme.|La loi du 13 juillet 1965 lui retire ce droit. Elle peut aussi ouvrir seule un compte en banque.
b20|F|Mai 68 est seulement une révolte d'étudiants.|Plusieurs millions de salariés font grève, la plus grande de l'histoire du pays.
b20|F|Le plan Monnet est obligatoire, comme un plan soviétique.|Il est indicatif : l'État oriente et finance, les entreprises restent libres.
b21|F|En France, la plupart des marchandises voyagent en train.|Près de neuf tonnes sur dix vont par la route.
b21|V|Certains vols intérieurs sont interdits en France.|Depuis 2023, quand un train relie les villes en moins de 2 h 30.
b22|F|La plus longue frontière terrestre de la France est avec l'Espagne.|C'est avec le Brésil, en Guyane : environ 730 km.
b22|F|Mayotte est un département depuis 1946.|Depuis 2011. En 1946, ce sont la Guadeloupe, la Martinique, la Guyane et La Réunion.
b23|F|Le Japon a été colonisé au XIXe siècle.|Il se modernise à partir de 1868 pour l'éviter, puis colonise à son tour Taïwan et la Corée.
b23|V|Vers 1900, la première puissance industrielle n'est plus européenne.|Les États-Unis ont dépassé le Royaume-Uni.
b24|F|Le premier risque naturel en France est le séisme.|C'est l'inondation : près de 18 millions d'habitants sont exposés.
b24|F|Le nom Seveso vient d'une catastrophe française.|Seveso est une ville italienne, touchée par un nuage de dioxine en 1976.
b24|V|Une digue peut aggraver une inondation.|Elle rassure, donc on construit derrière. Si l'eau passe, le bilan est plus lourd, comme à La Faute-sur-Mer en 2010.
b25|F|Immigré et étranger veulent dire la même chose.|Un immigré est né étranger à l'étranger, il a pu devenir français. Un étranger n'a pas la nationalité.
b25|V|En 1931, la France compte déjà 2,7 millions d'étrangers.|Italiens, Polonais, Belges, Espagnols : il fallait des bras après la saignée de 14-18.
b25|V|Fermer la porte en 1974 a poussé des travailleurs à rester.|Ne pouvant plus aller et venir, beaucoup font venir leur famille.
j6|F|Un droit de douane est payé par le pays qui exporte.|Il est payé à l'entrée par l'importateur, qui le répercute souvent sur ses prix.
j8|V|Fermer Bab el-Mandeb gêne aussi le canal de Suez.|Ce détroit commande l'entrée sud de la mer Rouge, sur la même route.
j11|F|La Chine est le pays le plus peuplé du monde.|L'Inde l'a dépassée en 2023.
j20|F|Dans sa ZEE, un État peut interdire le passage des navires.|Il a des droits sur les ressources, jusqu'à 200 milles. La navigation reste libre.
`,qui:`
b1|Robert Schuman|Jean Monnet;Konrad Adenauer;Jacques Delors|Je suis né au Luxembourg, et j'ai été allemand avant d'être français.|En 1950, je suis ministre des Affaires étrangères.|Ma déclaration du 9 mai propose de mettre en commun le charbon et l'acier.
b1|Jean Monnet|Robert Schuman;Jean Fourastié;Jacques Delors|J'ai vendu du cognac, et je n'ai jamais été élu.|En 1946, je dirige le Plan français.|J'inspire la déclaration Schuman et je préside la première Haute Autorité de la CECA.
b1|Jacques Delors|Valéry Giscard d'Estaing;Jean Monnet;Jacques Chirac|J'ai été ministre de l'Économie de François Mitterrand.|Je préside la Commission européenne pendant dix ans.|Je porte l'Acte unique de 1986, puis je prépare l'euro.
b3|Victor Schœlcher|Alphonse de Lamartine;Victor Hugo;Jules Ferry|Mon père fabriquait de la porcelaine.|En 1848, je deviens sous-secrétaire d'État aux Colonies.|Je prépare le décret du 27 avril qui abolit l'esclavage.
b3|Alphonse de Lamartine|Victor Hugo;Louis Blanc;Adolphe Thiers|Je suis d'abord un poète romantique.|En février 1848, je défends le drapeau tricolore contre le drapeau rouge.|En décembre, je suis écrasé à l'élection présidentielle par un Bonaparte.
b3|Napoléon III|Louis-Philippe;Charles X;Napoléon Ier|J'ai passé des années en prison et en exil.|Je suis le premier président de la République française.|Je deviens empereur en 1852, et je tombe à Sedan.
b3|Louis-Philippe|Charles X;Louis XVIII;Napoléon III|Jeune, j'ai combattu à Valmy.|Une révolution me met sur le trône, une autre m'en chasse.|Je suis le dernier roi à avoir régné en France, de 1830 à 1848.
b4|Léon Gambetta|Jules Ferry;Adolphe Thiers;Jules Grévy|En octobre 1870, je quitte Paris assiégé en ballon.|J'ai participé à la proclamation de la République le 4 septembre.|Orateur du parti républicain, je meurs à 44 ans.
b4|Jules Ferry|Léon Gambetta;Émile Combes;Aristide Briand|Je suis maire de Paris pendant le siège de 1870.|On m'appelle aussi « le Tonkinois ».|Mes lois rendent l'école primaire gratuite, laïque et obligatoire.
b4|Aristide Briand|Jean Jaurès;Émile Combes;Georges Clemenceau|J'ai été onze fois chef du gouvernement.|Je reçois le prix Nobel de la paix en 1926.|Je suis le rapporteur de la loi de 1905.
b4|Émile Zola|Victor Hugo;Anatole France;Jean Jaurès|J'ai raconté la vie des mineurs dans un roman.|Condamné, je m'enfuis à Londres en 1898.|Ma lettre ouverte commence par « J'accuse ».
b5|Mikhaïl Gorbatchev|Nikita Khrouchtchev;Boris Eltsine;Leonid Brejnev|J'ai dirigé un pays qui n'existe plus.|Je reçois le prix Nobel de la paix en 1990.|Mes mots d'ordre : perestroïka et glasnost.
b5|Winston Churchill|Harry Truman;Charles de Gaulle;Clement Attlee|J'ai reçu le prix Nobel de littérature.|En mai 1940, je promets « du sang, de la peine, des larmes et de la sueur ».|En 1946, je parle d'un « rideau de fer » sur l'Europe.
b5|John F. Kennedy|Harry Truman;Ronald Reagan;Dwight Eisenhower|Je promets la Lune avant la fin de la décennie.|J'affronte la crise des missiles de Cuba.|Je me dis berlinois devant le Mur, en juin 1963.
b6|Benito Mussolini|Francisco Franco;António Salazar;Adolf Hitler|J'ai été instituteur, puis journaliste socialiste.|Mes partisans portent des chemises noires.|J'arrive au pouvoir après la marche sur Rome, en 1922.
b6|Joseph Staline|Lénine;Léon Trotski;Nikita Khrouchtchev|Je suis géorgien et j'ai étudié au séminaire.|Mon nom de guerre évoque l'acier.|Je lance les plans quinquennaux et la Grande Terreur de 1937-1938.
b8|Jean Moulin|Pierre Brossolette;Georges Bidault;Henri Frenay|En 1940, je suis préfet à Chartres.|J'unifie les mouvements de Résistance pour de Gaulle.|Je préside la première réunion du CNR, puis je suis arrêté à Caluire.
b8|Pierre Laval|Philippe Pétain;Édouard Daladier;Paul Reynaud|J'ai commencé ma carrière à gauche.|En 1942, je dis souhaiter la victoire de l'Allemagne.|Chef du gouvernement de Vichy, je suis fusillé en octobre 1945.
b8|Lucie Aubrac|Germaine Tillion;Simone Veil;Madeleine Riffaud|Je suis professeure d'histoire à Lyon.|J'aide à fonder le mouvement Libération-Sud.|En octobre 1943, j'organise l'évasion de mon mari.
b9|Georges Pompidou|Michel Debré;Valéry Giscard d'Estaing;Jacques Chaban-Delmas|J'ai été professeur, puis banquier.|Mon gouvernement est renversé en octobre 1962.|Deuxième président de la Ve République, je meurs en fonction en 1974.
b9|Michel Debré|Georges Pompidou;Guy Mollet;René Coty|Je suis l'un des principaux auteurs de la Constitution de 1958.|Je signe la loi de 1959 sur les écoles privées.|Je suis le tout premier Premier ministre de la Ve République.
b11|Georges Haussmann|Gustave Eiffel;Le Corbusier;Émile Aillaud|Je ne suis pas architecte, mais préfet.|On m'accuse de « comptes fantastiques ».|Je perce les grands boulevards de Paris sous Napoléon III.
b12|Georges Clemenceau|Raymond Poincaré;Ferdinand Foch;Aristide Briand|Je suis médecin et j'ai été maire de Montmartre.|J'écris dans le journal qui publie « J'accuse ».|En 1917, on m'appelle « le Tigre », puis « le Père la Victoire ».
b13|Olympe de Gouges|Charlotte Corday;Madame Roland;Théroigne de Méricourt|Fille d'un boucher de Montauban, j'écris des pièces contre l'esclavage.|Je suis guillotinée en novembre 1793.|J'ai écrit la Déclaration des droits de la femme et de la citoyenne.
b13|Maximilien de Robespierre|Georges Danton;Jean-Paul Marat;Saint-Just|Je suis avocat à Arras.|On me surnomme « l'Incorruptible ».|Figure du Comité de salut public, je tombe le 9 thermidor.
b13|Toussaint Louverture|Jean-Jacques Dessalines;Victor Hugues;Louis Delgrès|Je suis né esclave dans la colonie la plus riche de France.|Je deviens général de la République.|Je meurs en 1803 au fort de Joux, avant l'indépendance d'Haïti.
b14|Franklin D. Roosevelt|Herbert Hoover;Woodrow Wilson;Theodore Roosevelt|J'ai été élu quatre fois, un record.|Je parle aux Américains à la radio, au coin du feu.|Mon New Deal veut sortir le pays de la crise.
b15|Hô Chi Minh|Mao Zedong;Ngô Dinh Diêm;Soekarno|J'ai retouché des photos à Paris.|En 1920, je participe au congrès de Tours.|Je proclame l'indépendance du Vietnam le 2 septembre 1945.
b15|Pierre Mendès France|Guy Mollet;Georges Bidault;Edgar Faure|Mon gouvernement dure moins de huit mois.|Je me donne trente jours pour obtenir la paix.|Je signe les accords de Genève sur l'Indochine, en juillet 1954.
b15|Gamal Abdel Nasser|Habib Bourguiba;Jawaharlal Nehru;Ahmed Ben Bella|Je suis officier, et je renverse un roi avec mes camarades.|Je suis à Bandung en 1955.|Je nationalise le canal de Suez en 1956.
b15|Léopold Sédar Senghor|Félix Houphouët-Boigny;Sékou Touré;Modibo Keïta|Je suis agrégé de grammaire.|Poète, j'entre à l'Académie française.|Je suis le premier président du Sénégal, en 1960.
b18|Giuseppe Garibaldi|Cavour;Giuseppe Mazzini;Victor-Emmanuel II|Je suis né à Nice.|J'ai combattu en Amérique du Sud.|Avec mille volontaires en chemise rouge, je débarque en Sicile en 1860.
b18|Otto von Bismarck|Metternich;Guillaume Ier;Cavour|Je veux régler les grandes questions « par le fer et par le sang ».|Je raccourcis une dépêche pour provoquer la France.|Je suis le premier chancelier de l'Empire allemand.
b18|Metternich|Talleyrand;Bismarck;Louis XVIII|J'accueille l'Europe à Vienne en 1814.|Pendant plus de trente ans, je surveille toute idée libérale.|En mars 1848, je m'enfuis de ma propre capitale.
b20|Simone Veil|Lucie Aubrac;Françoise Giroud;Gisèle Halimi|Je suis déportée à Auschwitz à 16 ans.|Ministre de la Santé, je défends une loi devant une Assemblée presque entièrement masculine.|Je suis la première présidente du Parlement européen élu au suffrage direct.
b22|Aimé Césaire|Frantz Fanon;Léopold Sédar Senghor;Félix Éboué|Je suis poète et maire de Fort-de-France.|Avec des amis, j'invente le mot « négritude ».|Je suis le rapporteur de la loi de 1946 sur les départements d'outre-mer.
b23|Theodore Roosevelt|William McKinley;Woodrow Wilson;Abraham Lincoln|L'ours en peluche me doit son nom anglais.|Je reçois le Nobel de la paix pour la fin de la guerre russo-japonaise.|Ma politique du « gros bâton » mène au canal de Panama.
`,int:`
b1|Trois pays fondateurs de la CEE, et un intrus|Espagne|Italie;Belgique;Luxembourg|L'Espagne n'entre qu'en 1986, après la fin de la dictature de Franco.
b2|Trois institutions de l'Union, et un intrus|Conseil de l'Europe|Commission européenne;Parlement européen;Banque centrale européenne|Le Conseil de l'Europe compte 46 États et siège à Strasbourg. Il ne fait pas partie de l'Union.
b4|Trois lois d'avant 1905, et une intruse|Sécurité sociale|Liberté de la presse;Liberté des syndicats;Liberté d'association|1881, 1884 et 1901. La Sécurité sociale, c'est 1945.
b5|Trois membres du pacte de Varsovie, et un intrus|Autriche|Pologne;Hongrie;Bulgarie|L'Autriche devient neutre en 1955, l'année même du pacte.
b6|Trois traits d'un régime totalitaire, et un intrus|Pluralité des partis|Parti unique;Culte du chef;Propagande|Le totalitarisme veut contrôler toute la société. Il n'admet aucune opposition.
b7|Trois alliés en 1942, et un intrus|Japon|URSS;Royaume-Uni;Chine|Le Japon est du côté de l'Axe, avec l'Allemagne et l'Italie.
b8|La devise de Vichy, et un intrus|Liberté|Travail;Famille;Patrie|« Travail, Famille, Patrie » remplace la devise de la République.
b9|Trois pouvoirs du président, et un intrus|Voter la loi|Dissoudre l'Assemblée;Nommer le Premier ministre;Convoquer un référendum|Articles 12, 8 et 11. La loi, elle, est votée par le Parlement.
b9|Trois présidents de la République, et un intrus|Pierre Mendès France|Georges Pompidou;Valéry Giscard d'Estaing;Jacques Chirac|Mendès France a été président du Conseil en 1954-1955, jamais président de la République.
b10|Les moteurs de la première industrialisation, et un intrus|Pétrole|Charbon;Textile;Fer|Le pétrole et l'électricité portent la deuxième industrialisation, à la fin du XIXe siècle.
b12|La Triple-Entente, et un intrus|Autriche-Hongrie|France;Royaume-Uni;Russie|L'Autriche-Hongrie est alliée à l'Allemagne.
b13|Trois créations de Bonaparte, et une intruse|Déclaration des droits de l'homme|Code civil;Préfets;Lycées|La Déclaration date du 26 août 1789. Le reste, de 1800 à 1804.
b14|Trois mesures de 1936, et une intruse|Droit de vote des femmes|Semaine de 40 heures;Congés payés;Conventions collectives|La Chambre a voté plusieurs fois pour le vote des femmes, le Sénat a toujours bloqué.
b15|Trois indépendances de 1960, et une intruse|Algérie|Sénégal;Côte d'Ivoire;Mali|L'Algérie devient indépendante en juillet 1962, après huit ans de guerre.
b16|Trois régions qui attirent, et une intruse|Grand Est|Bretagne;Occitanie;Nouvelle-Aquitaine|L'attrait du soleil et du littoral profite à l'ouest et au sud.
b17|Trois activités de services, et une intruse|Sidérurgie|Tourisme;Banque;Santé|La sidérurgie relève du secteur secondaire. Les services pèsent trois emplois sur quatre.
b18|Les artisans de l'unité italienne, et un intrus|Bismarck|Cavour;Garibaldi;Victor-Emmanuel II|Bismarck fait l'unité allemande, terminée dix ans plus tard, en 1871.
b19|Trois choix de l'État central, et un intrus|Lois Defferre|DATAR;Villes nouvelles;Métropoles d'équilibre|Dans les années 1960, l'État décide. En 1982, les lois Defferre transfèrent des pouvoirs aux élus locaux.
b20|Trois nouveautés des Trente Glorieuses, et une intruse|TGV|2 CV;Caravelle;Hypermarché|1948, 1955 et 1963. Le TGV arrive en 1981, après la crise.
b22|Trois départements d'outre-mer, et un intrus|Polynésie française|Guadeloupe;La Réunion;Mayotte|La Polynésie est une collectivité d'outre-mer, avec une large autonomie.
b23|Trois prises américaines de 1898, et une intruse|Corée|Cuba;Philippines;Porto Rico|La Corée est annexée par le Japon, en 1910.
b24|Trois catastrophes naturelles, et une intruse|AZF, 2001|Xynthia, 2010;Chido, 2024;Montagne Pelée, 1902|AZF, à Toulouse, est un accident industriel : un risque technologique.
b25|Qui vient travailler en France vers 1930 ? Trois oui, un intrus|Portugais|Italiens;Polonais;Belges|L'immigration portugaise est surtout massive dans les années 1960 et au début des années 1970.
j8|Trois détroits, et un intrus|Panama|Ormuz;Malacca;Bab el-Mandeb|Panama est un canal, creusé par l'homme et ouvert en 1914.
j15|Trois monarchies arabes du Golfe, et un intrus|Iran|Arabie saoudite;Qatar;Koweït|L'Iran est une République islamique, ni arabe ni monarchie.
`,pq:`
b1|Pourquoi commencer l'Europe par le charbon et l'acier ?|Ce sont les matières de la guerre : les partager la rend très difficile.|La France et l'Allemagne en ont besoin pour se reconstruire.|Un accord limité passe mieux qu'une Europe politique d'un seul coup.
b1|Pourquoi l'Europe s'élargit-elle à l'Est en 2004 ?|Le bloc soviétique a disparu : les pays de l'Est sont libres de choisir.|Ils cherchent la sécurité et le développement.|L'Union veut stabiliser le continent et agrandir son marché.
b2|En quoi l'Union est-elle plus qu'un marché ?|Une monnaie commune pour 21 pays.|Une citoyenneté : voter, circuler, s'installer.|Des politiques communes : agriculture, commerce, emprunt de 2020.
b3|Pourquoi la IIe République ne dure-t-elle que quatre ans ?|Juin 1848 la coupe des ouvriers.|Les campagnes, attachées à l'ordre, votent Bonaparte.|Le président et l'Assemblée se bloquent, puis le coup d'État tranche.
b4|En quoi l'école enracine-t-elle la République ?|Elle est gratuite et obligatoire : tous les enfants la reçoivent.|Elle est laïque : elle retire ce rôle à l'Église.|Elle apprend la patrie, la langue commune et les devoirs du citoyen.
b4|Pourquoi l'affaire Dreyfus divise-t-elle la France ?|Un innocent est condamné : justice contre honneur de l'armée.|L'antisémitisme se montre au grand jour.|Elle rassemble la gauche et prépare la loi de 1905.
b5|Pourquoi la guerre froide n'est-elle pas devenue une guerre directe ?|L'arme nucléaire rend toute attaque suicidaire.|Les deux Grands s'affrontent par des pays interposés.|Après Cuba, ils installent des règles et un contact direct.
b5|Pourquoi l'URSS s'effondre-t-elle ?|L'économie planifiée est épuisée par la course aux armements.|Les réformes de Gorbatchev libèrent la parole sans sauver le système.|Il refuse d'envoyer les chars : l'Europe de l'Est, puis les républiques, s'en vont.
b6|Qu'est-ce qui rapproche fascisme, nazisme et stalinisme ?|Un chef, un parti unique, une idéologie obligatoire.|La terreur : police politique, camps, procès.|L'embrigadement : jeunesse, propagande, culture sous contrôle.
b6|En quoi le nazisme est-il différent des deux autres ?|Le racisme et l'antisémitisme sont son cœur.|Il vise un « espace vital » à conquérir à l'Est.|Il mène au génocide des Juifs et des Tsiganes.
b7|En quoi est-ce une guerre d'anéantissement ?|Les civils deviennent des cibles : villes bombardées, otages, famines.|À l'Est, le but est de détruire des peuples.|Le génocide : environ 6 millions de Juifs assassinés.
b8|Pourquoi la République disparaît-elle en juillet 1940 ?|La défaite et l'exode créent la panique.|Pétain, vainqueur de Verdun, rassure.|Le Parlement se dessaisit lui-même : il vote les pleins pouvoirs.
b8|En quoi la Libération refonde-t-elle la France ?|Politique : les femmes votent, une nouvelle Constitution en 1946.|Social : la Sécurité sociale en 1945.|Économique : nationalisations et Plan.
b9|Pourquoi changer de République en 1958 ?|Les gouvernements tombent sans cesse : plus de vingt en douze ans.|La guerre d'Algérie paralyse le régime.|La crise du 13 mai fait craindre un coup de force : on appelle de Gaulle.
b9|En quoi la Ve République renforce-t-elle l'exécutif ?|Le président dispose du référendum, de la dissolution et de l'article 16.|Depuis 1962, il tire sa force du suffrage universel direct.|Le Parlement est encadré : domaine de la loi limité, 49.3.
b10|En quoi l'industrie transforme-t-elle la société ?|Une classe ouvrière naît, avec ses quartiers et ses luttes.|La bourgeoisie d'affaires s'impose.|Les villes grossissent, l'État intervient peu à peu : 1841, 1884, 1898.
b11|Pourquoi construire des grands ensembles ?|La guerre a détruit, et l'on construisait peu avant.|Le baby-boom, l'exode rural et l'immigration remplissent les villes.|Il faut aller vite et pas cher : des barres préfabriquées.
b11|En quoi les métropoles creusent-elles les écarts ?|Elles concentrent emplois qualifiés, sièges et universités.|Les prix repoussent les ménages modestes en périphérie.|Les villes petites et moyennes perdent services et habitants.
b12|En quoi 14-18 est-elle une guerre totale ?|Les hommes : 8 millions de mobilisés en France.|L'économie : usines de guerre, femmes au travail, emprunts.|Les esprits : censure et propagande.
b12|Pourquoi le traité de Versailles ne fait-il pas la paix ?|L'Allemagne, tenue pour responsable, parle de « diktat ».|Les réparations pèsent sur son économie.|La Société des Nations est faible, et les États-Unis n'y entrent pas.
b13|Pourquoi la Révolution éclate-t-elle en 1789 ?|L'État est en faillite après la guerre d'Amérique.|Les privilèges révoltent le tiers état, qui paie l'impôt.|Les mauvaises récoltes font flamber le prix du pain.
b13|Napoléon : héritier ou fossoyeur de la Révolution ?|Héritier : Code civil, égalité devant la loi, fin des privilèges.|Fossoyeur : censure, élections vidées de leur sens, Empire en 1804.|Recul : l'esclavage rétabli et la femme mariée soumise à son mari.
b14|Comment la crise de 1929 devient-elle mondiale ?|Les banques américaines retirent leurs capitaux d'Europe.|Les États élèvent leurs droits de douane : le commerce s'effondre.|La déflation réduit salaires et achats.
b14|Pourquoi la crise aide-t-elle Hitler ?|6 millions de chômeurs début 1933.|La classe moyenne a peur de tout perdre.|Il promet du travail et la revanche sur Versailles ; les conservateurs l'appellent au pouvoir.
b15|Pourquoi les empires tombent-ils après 1945 ?|La guerre a détruit le prestige des métropoles.|Les mouvements nationalistes sont organisés.|Les États-Unis, l'URSS et l'ONU poussent dans le même sens.
b16|Pourquoi la France vieillit-elle ?|Les enfants du baby-boom arrivent au grand âge.|On vit plus longtemps.|La fécondité baisse : 1,56 enfant par femme en 2025.
b17|Pourquoi la France s'est-elle désindustrialisée ?|Les chocs pétroliers ont renchéri l'énergie.|Les pays à bas salaires produisent moins cher, et le transport ne coûte presque rien.|Les machines remplacent des emplois, les services prennent le relais.
b18|Pourquoi les révolutions de 1848 échouent-elles ?|Les armées royales reviennent, avec leurs canons.|Libéraux et ouvriers ne veulent pas la même chose.|Les peuples ont des projets nationaux rivaux.
b18|Pourquoi la France de 1871 rêve-t-elle de revanche ?|Elle perd l'Alsace et une partie de la Lorraine.|Elle paie 5 milliards de francs-or.|L'Empire allemand a été proclamé à Versailles, une humiliation.
b19|Pourquoi l'État aménage-t-il le territoire ?|Paris concentre trop : « Paris et le désert français », 1947.|Des régions perdent leurs usines ou leurs services.|L'égalité entre les citoyens passe par l'égalité des territoires.
b20|Pourquoi la croissance est-elle si forte après 1945 ?|L'État investit : nationalisations, Plan, aide Marshall.|La productivité bondit, et les bras arrivent des campagnes et de l'étranger.|Les salaires montent : on consomme en masse.
b21|En quoi le TGV peut-il isoler ?|Il relie les métropoles sans s'arrêter entre elles : l'effet tunnel.|Le réseau reste centré sur Paris.|Les lignes secondaires ont reçu moins de moyens.
b22|Pourquoi l'outre-mer compte-t-il pour la France ?|Mer : 97 % de ses 10,2 millions de km² de ZEE.|Espace : Kourou, tout près de l'équateur.|Influence : une présence dans l'Atlantique, l'Indien et le Pacifique.
b23|Pourquoi le Japon se modernise-t-il si vite ?|Les canons américains de 1853 lui font peur.|L'État dirige tout : usines, armée, école.|Son but est militaire : « pays riche, armée forte ».
b24|Pourquoi un même aléa ne fait-il pas les mêmes dégâts ?|Tout dépend de ce qui est exposé : habitants, usines, routes.|La pauvreté aggrave : à Mayotte, Chido a rasé les maisons de tôle.|La prévention réduit : plans, alertes, normes.
b25|Pourquoi la France a-t-elle fait venir des étrangers ?|Sa natalité est faible depuis le XIXe siècle.|14-18 a tué 1,4 million de soldats.|La reconstruction et la croissance manquent de bras après 1945.
j9|Pourquoi l'Europe reste-t-elle fragile sur l'énergie ?|Elle importe plus de la moitié de ce qu'elle consomme.|Elle a remplacé le gaz russe par d'autres fournisseurs, dont les États-Unis.|Les prix dépendent de crises lointaines, comme à Ormuz.
j12|Pourquoi les câbles sous-marins sont-ils stratégiques ?|Ils portent 99 % des données entre continents.|Ils sont faciles à couper et difficiles à surveiller.|Quelques géants du numérique en financent une part croissante.
`};
