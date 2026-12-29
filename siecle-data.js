/* Méridiens · siecle-data.js : événements, fils et vies de « Deux siècles sous tes doigts » (29/12/2026).
   E : id|année.fraction|date|lon,lat|thème|scène:paramètres|fiche bleue|titre|ce qui se passe|pourquoi
   Thèmes : N nations et révolutions, I industrie et société, C colonies, G guerres mondiales, T crises et dictatures, F guerre froide, U Europe unie, R France, A aujourd'hui.
   L : cause>conséquence|la phrase qui les relie */
window.SIECLE={E:`
waterloo|1815.4|18 juin 1815|4.41,50.68|N|bataille|13|Waterloo|Napoléon est battu en Belgique par les Britanniques et les Prussiens. Il part en exil à Sainte-Hélène.|Revenu de l'île d'Elbe en mars, il affronte toute l'Europe coalisée contre lui.
vienne|1815.3|Juin 1815|16.37,48.21|N|traite|18|Le congrès de Vienne|Les vainqueurs de Napoléon redessinent l'Europe : l'Italie est morcelée, la Pologne partagée, l'Allemagne divisée en 39 États.|Les rois veulent effacer la Révolution et empêcher la France de recommencer.
train|1825.7|27 septembre 1825|-1.55,54.53|I|train|10|Le premier train de voyageurs|Entre Stockton et Darlington, une locomotive à vapeur tire des wagons de charbon et des centaines de curieux.|Le Royaume-Uni a le charbon, le fer, les capitaux et de nombreux inventeurs.
grece|1830.1|3 février 1830|23.72,37.98|N|foule:2f6fd0,ffffff,2f6fd0|18|La Grèce indépendante|Après neuf ans de guerre contre l'Empire ottoman, la Grèce devient un État reconnu par les grandes puissances.|C'est l'une des premières victoires de l'idée nationale : un peuple, un État.
alger|1830.5|5 juillet 1830|3.06,36.77|C|voilier|15|La prise d'Alger|L'armée française débarque et s'empare d'Alger. La conquête du pays, très violente, durera des décennies.|Charles X cherche un succès militaire pour sauver un régime impopulaire. Il tombe trois semaines plus tard.
glorieuses|1830.6|27, 28 et 29 juillet 1830|2.35,48.86|N|foule:1f3f94,ffffff,d42e2e|18|Les Trois Glorieuses|Paris se couvre de barricades. Charles X s'enfuit, Louis-Philippe devient roi des Français.|Charles X voulait supprimer la liberté de la presse et réduire encore le droit de vote.
belgique|1830.7|25 août 1830|4.35,50.85|N|foule:1a1a1a,f3c93a,d42e2e|18|Bruxelles se soulève|La révolte part d'un opéra ! Les Belges se séparent des Pays-Bas et proclament leur indépendance.|Vienne les avait unis de force aux Néerlandais. L'exemple de Paris les encourage.
canuts|1831.9|Novembre 1831|4.83,45.78|I|foule:222222,222222,222222|10|La révolte des canuts|À Lyon, les ouvriers de la soie prennent la ville sous un drapeau noir : « Vivre en travaillant ou mourir en combattant. »|Les patrons refusent un tarif minimum alors que les salaires s'effondrent.
irlande|1845.7|1845-1851|-8.5,53.3|I|exode|25|La Grande Famine irlandaise|Une maladie détruit les pommes de terre. Un million de morts, et au moins un million de départs, surtout vers l'Amérique.|Les paysans pauvres ne vivent que de la pomme de terre, et le blé continue d'être exporté.
repub48|1848.15|24 février 1848|2.35,48.86|R|urne|3|La IIe République|Paris chasse Louis-Philippe. Le nouveau régime crée le suffrage universel masculin et abolit l'esclavage.|La crise économique jette les ouvriers dans la rue, et le roi refuse d'élargir le droit de vote.
esclavage|1848.35|27 avril 1848|-61.07,14.6|C|liberte|3|L'esclavage aboli|Victor Schœlcher fait signer le décret. En Martinique, les esclaves se révoltent et obtiennent leur liberté dès le 23 mai.|La République reprend l'idéal de 1789, déjà appliqué en 1794 puis trahi par Bonaparte en 1802.
printemps|1848.25|Mars 1848|13.4,52.52|N|foule:1a1a1a,d42e2e,f3c93a|18|Le printemps des peuples|Berlin, Vienne, Milan, Budapest, Prague : l'Europe se soulève pour la liberté et la nation. Presque tout échoue en 1849.|L'exemple de Paris se répand par la presse et les chemins de fer. Mais les armées des rois restent fidèles.
expo51|1851.4|1er mai 1851|-0.17,51.5|I|usine|10|Londres, atelier du monde|Le Crystal Palace, tout en fer et en verre, accueille la première Exposition universelle.|Le Royaume-Uni montre son avance : il produit alors la moitié du fer mondial.
coup51|1851.9|2 décembre 1851|2.35,48.86|R|chars0|3|Le coup d'État de Louis-Napoléon|Le président fait arrêter les députés. Un an plus tard, il devient Napoléon III.|La Constitution lui interdit de se représenter. La République perd parce que son propre président la trahit.
haussmann|1853.5|À partir de 1853|2.33,48.87|I|ville|11|Haussmann transforme Paris|Le préfet perce de grands boulevards, creuse des égouts et repousse les ouvriers vers l'est et la banlieue.|Il faut une ville plus saine, plus fluide, et plus facile à contrôler en cas d'émeute.
perry|1853.6|Juillet 1853|139.7,35.2|C|navire|23|Les bateaux noirs|L'Américain Perry entre dans la baie d'Edo avec des navires à vapeur et force le Japon à s'ouvrir au commerce.|Les États-Unis cherchent des marchés et des escales dans le Pacifique.
solferino|1859.5|24 juin 1859|10.57,45.37|N|bataille|18|Solférino|Français et Piémontais battent l'Autriche. Le carnage inspire à Henri Dunant la création de la Croix-Rouge.|Cavour s'est allié à Napoléon III pour chasser les Autrichiens d'Italie du Nord.
mille|1860.4|11 mai 1860|12.43,37.8|N|navire|18|Garibaldi et les Mille|Un millier de volontaires en chemise rouge débarquent à Marsala et prennent la Sicile, puis Naples.|Garibaldi veut unir l'Italie par le peuple. Il remet ensuite le Sud au roi du Piémont.
italie|1861.2|17 mars 1861|7.68,45.07|N|foule:1f9a4d,ffffff,d42e2e|18|Le royaume d'Italie|Victor-Emmanuel II devient roi d'Italie à Turin. Il manque encore Venise (1866) et Rome (1870).|Un État, le Piémont, a pris la tête du mouvement national.
secession|1861.3|1861-1865|-79.87,32.75|N|bataille|23|La guerre de Sécession|Le Nord affronte le Sud esclavagiste. Plus de 600 000 morts. L'esclavage est aboli en 1865.|Les États du Sud quittent l'Union après l'élection de Lincoln, opposé à l'extension de l'esclavage.
sadowa|1866.5|3 juillet 1866|15.7,50.3|N|bataille|18|Sadowa|La Prusse écrase l'Autriche en quelques heures et prend la tête de l'Allemagne du Nord.|Bismarck veut unir l'Allemagne « par le fer et par le sang », sans l'Autriche.
meiji|1868.1|Janvier 1868|135.77,35.01|C|usine|23|Le Japon de Meiji|L'empereur reprend le pouvoir. En trente ans, le pays se dote d'usines, d'écoles et d'une armée modernes.|Le Japon s'industrialise pour ne pas être colonisé à son tour.
transcontinental|1869.4|10 mai 1869|-112.55,41.62|I|train|23|D'un océan à l'autre|Dans l'Utah, un clou d'or relie les deux tronçons du premier chemin de fer transcontinental américain.|Le rail ouvre l'Ouest aux colons et crée un immense marché. Les peuples amérindiens en paient le prix.
suez69|1869.9|17 novembre 1869|32.55,29.97|C|navire|21|Le canal de Suez|Ferdinand de Lesseps ouvre un raccourci entre l'Europe et l'Asie : plus besoin de contourner l'Afrique.|Le commerce mondial explose, et la route des Indes devient vitale pour Londres.
sedan|1870.65|2 septembre 1870|4.94,49.7|R|bataille|3|Sedan|Napoléon III est capturé avec son armée. Deux jours après, la République est proclamée à Paris.|Bismarck a poussé la France à déclarer la guerre pour rassembler les Allemands derrière la Prusse.
rome70|1870.72|20 septembre 1870|12.48,41.9|N|bataille|18|Rome devient italienne|Les troupes italiennes entrent par la brèche de la Porta Pia. Rome sera la capitale.|La France, en guerre, a rappelé les soldats qui protégeaient le pape.
reich|1871.05|18 janvier 1871|2.12,48.8|N|discours:111111,ffffff,c8302b|18|L'Empire allemand|Guillaume Ier est proclamé empereur dans la galerie des Glaces, à Versailles.|La victoire contre la France achève l'unité allemande. Le lieu est choisi pour humilier le vaincu.
alsace|1871.36|10 mai 1871|8.68,50.11|N|traite|18|L'Alsace-Moselle perdue|Le traité de Francfort donne l'Alsace et une partie de la Lorraine à l'Allemagne.|Bismarck veut une frontière solide. La France, elle, n'oubliera pas.
commune|1871.3|18 mars - 28 mai 1871|2.38,48.87|R|foule:c8302b,c8302b,c8302b|4|La Commune de Paris|Paris se gouverne seul pendant 72 jours. L'armée reprend la ville lors de la Semaine sanglante.|Les Parisiens, affamés par le siège, refusent la paix et une Assemblée royaliste.
wallon|1875.1|30 janvier 1875|2.13,48.8|R|urne|4|La République à une voix près|L'amendement Wallon, voté par 353 voix contre 352, inscrit le mot « République » dans les lois.|Les royalistes, divisés entre deux prétendants, n'ont pas réussi à s'entendre.
ferry|1882.2|1881-1882|2.32,48.86|R|ecole|4|L'école de Jules Ferry|L'école primaire devient gratuite, obligatoire et laïque.|La République veut former des citoyens et retirer l'enseignement à l'Église.
syndicats|1884.2|21 mars 1884|2.35,48.85|I|foule:c8302b,c8302b,c8302b|10|Les syndicats autorisés|La loi Waldeck-Rousseau permet aux ouvriers de s'organiser librement.|La République cherche à encadrer la question sociale plutôt qu'à la réprimer.
berlin85|1885.1|Novembre 1884 - février 1885|13.38,52.51|C|traite|15|La conférence de Berlin|Quatorze puissances fixent les règles du partage de l'Afrique. Aucun Africain n'est invité.|L'Europe veut des matières premières, des marchés et du prestige, sans se faire la guerre.
eiffel|1889.4|6 mai 1889|2.29,48.86|I|tour|4|La tour Eiffel|Pour les cent ans de la Révolution, Paris expose son industrie et une tour de fer de 300 mètres.|La République célèbre ses origines et prouve qu'elle est moderne.
ellis|1892.1|1er janvier 1892|-74.04,40.7|I|navire|25|Ellis Island|Dans le port de New York, douze millions d'immigrés seront contrôlés ici jusqu'en 1954.|La misère, les persécutions et le rêve américain font partir des millions d'Européens.
jaccuse|1898.05|13 janvier 1898|2.34,48.87|R|journal|4|« J'accuse… ! »|Zola défend le capitaine Dreyfus, condamné à tort pour trahison. La France se déchire en deux camps.|L'antisémitisme et l'honneur de l'armée pèsent plus que les preuves. La République en sort renforcée.
cuba98|1898.3|Avril - août 1898|-82.38,23.13|C|navire|23|Les États-Unis, nouvelle puissance|En quelques mois, ils battent l'Espagne et prennent Porto Rico, Guam et les Philippines.|Première industrie du monde, l'Amérique veut désormais compter hors de son continent.
fachoda|1898.75|Septembre 1898|32.12,9.89|C|discours:1f3f94,ffffff,d42e2e|15|Fachoda|Au Soudan, une petite troupe française tombe face à l'armée britannique. Paris recule.|Londres veut relier Le Cap au Caire, Paris veut relier Dakar à Djibouti. Les deux routes se croisent ici.
tsushima|1905.4|27 et 28 mai 1905|129.9,34.5|C|navire|23|Tsushima|La flotte japonaise détruit celle du tsar. Pour la première fois, une puissance asiatique bat un empire européen.|Russie et Japon se disputent la Corée et la Mandchourie.
laicite|1905.9|9 décembre 1905|2.32,48.86|R|ecole|4|Laïcité|La loi sépare les Églises et l'État : la République garantit la liberté de culte, mais ne paie plus aucun culte.|Après l'affaire Dreyfus, les républicains veulent en finir avec l'influence politique de l'Église.
courrieres|1906.2|10 mars 1906|2.95,50.41|I|mine|10|Courrières|Une explosion tue 1 099 mineurs dans le Pas-de-Calais. La grève s'étend, et le repos du dimanche est voté en juillet.|L'industrie a soif de charbon, et la sécurité passe après la production.
ford|1913.8|1913|-83.1,42.4|I|usine|23|La chaîne de Ford|Près de Detroit, une voiture sort désormais en une heure et demie, au lieu de douze heures.|Chaque ouvrier répète un seul geste. Produire en masse fait baisser le prix.
maroc|1912.3|30 mars 1912|-5,34.03|C|traite|15|Le protectorat sur le Maroc|Le sultan signe à Fès. La France contrôle le pays, l'Espagne le Nord.|Deux crises avec l'Allemagne, en 1905 et 1911, ont failli déclencher la guerre.
sarajevo|1914.5|28 juin 1914|18.43,43.86|G|attentat|12|L'attentat de Sarajevo|Un étudiant serbe de Bosnie tue l'héritier d'Autriche-Hongrie. En cinq semaines, l'Europe est en guerre.|Les alliances jouent comme des dominos : Autriche contre Serbie, Russie, Allemagne, France, Royaume-Uni.
marne|1914.7|6 - 12 septembre 1914|3.4,48.95|G|tranchee|12|La Marne|Les Allemands sont arrêtés à quelques dizaines de kilomètres de Paris. Les armées s'enterrent dans des tranchées.|Le plan allemand misait sur une victoire en six semaines. La guerre courte est finie.
armeniens|1915.3|24 avril 1915|28.98,41.01|G|bougie|12|Le génocide des Arméniens|Le gouvernement ottoman fait arrêter les élites arméniennes, puis déporte et massacre plus d'un million de personnes.|En pleine guerre, le pouvoir nationaliste accuse les Arméniens d'aider la Russie.
verdun|1916.15|21 février - 18 décembre 1916|5.38,49.16|G|tranchee|12|Verdun|Dix mois d'obus, environ 300 000 morts des deux camps, et un front qui n'a presque pas bougé.|L'Allemagne attaque une ville symbole pour user l'armée française. Tous les moyens du pays sont mobilisés.
amerique17|1917.3|6 avril 1917|-77.04,38.9|G|navire|12|L'Amérique entre en guerre|Les États-Unis déclarent la guerre à l'Allemagne. Deux millions de soldats débarqueront en France.|Les sous-marins allemands coulent les navires américains.
octobre|1917.85|7 novembre 1917|30.31,59.94|T|foule:c8302b,c8302b,c8302b|6|La révolution d'Octobre|Lénine et les bolcheviks prennent le pouvoir à Petrograd. La Russie sort de la guerre.|Le peuple veut la paix, le pain et la terre. Le tsar est tombé dès mars, et la guerre continue.
armistice|1918.85|11 novembre 1918|2.91,49.43|G|traite|12|L'armistice|Dans un wagon à Rethondes, l'Allemagne cesse le combat. La guerre a fait près de dix millions de morts chez les soldats.|Épuisée par le blocus et l'arrivée des Américains, l'Allemagne est secouée par une révolution.
versailles|1919.5|28 juin 1919|2.12,48.8|G|traite|12|Le traité de Versailles|L'Allemagne perd un septième de son territoire, ses colonies, et doit payer des réparations. Elle parle de « diktat ».|Les vainqueurs la déclarent responsable de la guerre et veulent l'affaiblir. La rancœur nourrira Hitler.
sdn|1920.05|10 janvier 1920|6.14,46.21|G|discours:4a90d9,4a90d9,4a90d9|12|La Société des Nations|À Genève, une assemblée d'États doit garantir la paix. Mais les États-Unis n'y entrent pas.|Le président Wilson l'avait imaginée. Son propre Sénat la refuse.
rome22|1922.83|28 octobre 1922|12.48,41.9|T|foule:111111,111111,111111|6|La marche sur Rome|Les Chemises noires menacent la capitale. Le roi appelle Mussolini au pouvoir.|Les élites ont peur du communisme, et le pays vit mal une « victoire mutilée ».
urss|1922.99|30 décembre 1922|37.62,55.75|T|discours:c8302b,c8302b,c8302b|6|Naissance de l'URSS|La Russie, l'Ukraine, la Biélorussie et la Transcaucasie forment l'Union soviétique.|Les bolcheviks ont gagné la guerre civile et reconstruisent un empire, au nom du communisme.
ruhr|1923.05|11 janvier 1923|7.01,51.45|T|krach|14|La Ruhr occupée|La France et la Belgique envahissent la région industrielle. En Allemagne, un pain finit par coûter des milliards de marks.|Berlin ne paie plus les réparations. L'hyperinflation ruine les classes moyennes.
krach|1929.81|24 octobre 1929|-74.01,40.71|T|krach|14|Le krach de Wall Street|Un jeudi noir, la Bourse s'effondre. Les banques ferment, les usines s'arrêtent, la crise gagne le monde.|On spéculait à crédit, alors que les usines produisaient plus qu'on ne pouvait acheter.
berlin32|1932.1|1932|13.4,52.52|T|chomage|14|Six millions de chômeurs|En Allemagne, un actif sur trois est sans travail. Les nazis deviennent le premier parti.|Les banques américaines ont rapatrié l'argent prêté à l'Allemagne.
ukraine33|1932.9|1932-1933|32,49|T|bougie|6|La famine en Ukraine|L'État soviétique saisit les récoltes. Plusieurs millions d'Ukrainiens meurent de faim : c'est l'Holodomor.|Staline impose les fermes collectives et brise toute résistance paysanne et nationale.
mandchourie|1931.7|18 septembre 1931|123.43,41.8|T|chars|14|Le Japon prend la Mandchourie|L'armée invente un attentat pour envahir le nord-est de la Chine. La SDN proteste, sans agir.|Frappé par la crise, le Japon cherche des matières premières et de l'espace.
hitler|1933.08|30 janvier 1933|13.38,52.52|T|discours:c8302b,ffffff,111111|6|Hitler chancelier|Nommé légalement, il installe la dictature en six mois : partis interdits, opposants enfermés à Dachau.|Le chômage, l'humiliation de 1919 et la peur des communistes. Les conservateurs croyaient pouvoir le contrôler.
newdeal|1933.18|4 mars 1933|-77.04,38.9|T|usine|14|Le New Deal|Roosevelt lance de grands travaux, encadre les banques et crée des aides pour les chômeurs.|Un quart des Américains est sans emploi. L'État décide d'intervenir dans l'économie.
nuremberg|1935.7|15 septembre 1935|11.08,49.45|T|bougie|6|Les lois de Nuremberg|Les Juifs allemands perdent leur citoyenneté. Le mariage avec des non-Juifs est interdit.|Le racisme est au cœur du nazisme, qui veut une société « pure » et désigne un ennemi.
ethiopie|1935.75|Octobre 1935|38.75,9.03|T|chars|6|L'Italie envahit l'Éthiopie|Mussolini utilise l'aviation et le gaz contre l'un des derniers États africains libres.|Il rêve d'un empire romain. Les sanctions de la SDN sont trop faibles pour l'arrêter.
frontpop|1936.42|Mai - juin 1936|2.35,48.86|R|plage|14|Le Front populaire|La gauche gagne, des millions d'ouvriers font grève dans la joie. Semaine de 40 heures et deux semaines de congés payés.|La gauche s'est unie contre l'extrême droite après l'émeute du 6 février 1934.
espagne|1936.54|18 juillet 1936|-3.7,40.42|T|avions|6|La guerre d'Espagne|Le général Franco se soulève contre la République. Hitler et Mussolini l'aident, Guernica est bombardée en 1937.|Les démocraties choisissent la non-intervention. L'Espagne devient un terrain d'essai.
terreur|1937.6|1937-1938|37.6,55.75|T|bougie|6|La Grande Terreur|En seize mois, la police de Staline fait fusiller environ 700 000 personnes et remplit le Goulag.|Staline voit des ennemis partout, jusque dans son parti et son armée.
munich|1938.75|30 septembre 1938|11.57,48.14|T|traite|7|Les accords de Munich|Paris et Londres laissent Hitler prendre les Sudètes à la Tchécoslovaquie, qui n'est même pas invitée.|Le souvenir de 1914 fait tout accepter pour éviter la guerre. L'Autriche a déjà été annexée en mars.
pacte|1939.64|23 août 1939|37.62,55.75|T|traite|7|Le pacte germano-soviétique|Hitler et Staline promettent de ne pas s'attaquer. En secret, ils se partagent l'Europe de l'Est.|Hitler veut éviter une guerre sur deux fronts, Staline veut gagner du temps et du terrain.
pologne|1939.67|1er septembre 1939|18.65,54.36|G|chars|7|La Pologne envahie|L'Allemagne attaque à l'ouest, l'URSS à l'est le 17. Le 3 septembre, Paris et Londres entrent en guerre.|Hitler veut un « espace vital » à l'Est et pense que les démocraties céderont encore.
juin40|1940.45|14 juin 1940|2.35,48.86|G|exode|7|Paris tombe, l'exode|Huit millions de civils fuient sur les routes. L'armée française est battue en six semaines.|Les chars allemands sont passés par les Ardennes et ont encerclé les meilleures troupes.
appel|1940.47|18 juin 1940|-0.14,51.52|G|radio|8|L'appel du 18 juin|À la BBC, le général de Gaulle appelle à continuer le combat. Presque personne ne l'entend ce jour-là.|Pétain a demandé l'armistice la veille. De Gaulle pense que la guerre sera mondiale.
vichy|1940.53|10 juillet 1940|3.42,46.13|G|discours:1f3f94,ffffff,d42e2e|8|Vichy|569 parlementaires donnent tous les pouvoirs à Pétain. 80 votent contre. La République disparaît.|La défaite a sidéré le pays. Pétain, héros de Verdun, promet un retour à l'ordre.
barbarossa|1941.47|22 juin 1941|27.56,53.9|G|chars|7|Hitler attaque l'URSS|Trois millions de soldats se jettent sur l'Union soviétique. Derrière eux, des unités fusillent les Juifs.|L'espace vital et la haine du communisme sont au centre du projet nazi.
pearl|1941.94|7 décembre 1941|-157.95,21.36|G|avions|7|Pearl Harbor|Les avions japonais surprennent la flotte américaine à Hawaï. La guerre devient mondiale.|Washington a coupé le pétrole au Japon, qui veut conquérir l'Asie du Sud-Est.
auschwitz|1942.06|1942-1945|19.18,50.03|G|bougie|7|La Shoah|Près de six millions de Juifs sont assassinés, par balles à l'Est puis dans des centres de mise à mort comme Auschwitz.|Le 20 janvier 1942, à Wannsee, les nazis organisent à l'échelle de l'Europe un génocide déjà commencé.
veldhiv|1942.54|16 et 17 juillet 1942|2.29,48.85|G|bougie|8|La rafle du Vel d'Hiv|La police française arrête près de 13 000 Juifs à Paris et en banlieue, dont plus de 4 000 enfants.|Vichy collabore. La France ne le reconnaît officiellement qu'en 1995, avec Jacques Chirac.
stalingrad|1943.09|2 février 1943|44.5,48.7|G|chars|7|Stalingrad|L'armée allemande capitule dans les ruines, après six mois de combats. C'est le grand tournant à l'Est.|Hitler voulait le pétrole du Caucase, et a interdit toute retraite.
cnr|1943.4|27 mai 1943|2.33,48.85|G|radio|8|Le Conseil national de la Résistance|Jean Moulin réunit en secret mouvements, partis et syndicats. Il est arrêté moins d'un mois plus tard.|De Gaulle a besoin d'une Résistance unie pour être reconnu par les Alliés.
debarquement|1944.43|6 juin 1944|-0.88,49.37|G|debarquement|7|Le débarquement|Plus de 150 000 soldats arrivent en Normandie le premier jour. Paris est libéré le 25 août.|Staline réclame un deuxième front depuis 1941. L'Allemagne est prise en étau.
yalta|1945.1|4 - 11 février 1945|34.16,44.5|F|traite|5|Yalta|Roosevelt, Churchill et Staline préparent l'après-guerre : Allemagne occupée, ONU, élections libres promises à l'Est.|L'Armée rouge occupe déjà l'Europe de l'Est. Staline ne tiendra pas sa promesse.
onu|1945.48|26 juin 1945|-122.42,37.78|F|discours:4a90d9,4a90d9,4a90d9|5|L'ONU|À San Francisco, cinquante pays signent la Charte des Nations unies.|Il faut faire mieux que la SDN. Cinq grands ont un droit de veto, qui bloquera souvent l'organisation.
huitmai|1945.35|8 mai 1945|13.4,52.52|G|foule:1f3f94,ffffff,d42e2e|7|L'Allemagne capitule|Hitler s'est suicidé le 30 avril dans Berlin en ruines. L'Europe fête la paix et découvre les camps.|L'Armée rouge et les Alliés occidentaux se sont rejoints au cœur du Reich.
setif|1945.36|8 mai 1945|5.41,36.19|C|bougie|15|Sétif|Une manifestation pour l'indépendance tourne à l'émeute. La répression fait des milliers de morts algériens.|Des colonisés ont combattu pour la liberté de la France, et réclament la leur.
hiroshima|1945.6|6 août 1945|132.46,34.39|G|atome|7|Hiroshima|Une seule bombe rase la ville. Nagasaki suit le 9 août. Le Japon capitule, la guerre est finie.|Truman veut éviter un débarquement meurtrier, et impressionner Staline.
secu|1945.76|4 octobre 1945|2.31,48.85|R|sante|8|La Sécurité sociale|Maladie, vieillesse, accidents : les Français sont protégés contre les coups durs de la vie.|C'était dans le programme du CNR : la Libération doit aussi être sociale.
fulton|1946.2|5 mars 1946|-91.95,38.85|F|discours:1f3f94,ffffff,c8302b|5|Le rideau de fer|« De Stettin à Trieste, un rideau de fer est descendu à travers le continent. » Churchill met des mots sur la rupture.|À l'Est, les communistes prennent le pouvoir pays après pays sous l'œil de l'Armée rouge.
truman|1947.3|Mars - juin 1947|-77.04,38.9|F|dollars|5|Truman et le plan Marshall|Les États-Unis promettent d'aider les peuples libres, puis versent 13 milliards de dollars à l'Europe de l'Ouest.|Washington pense que la misère nourrit le communisme. Moscou répond par la doctrine Jdanov.
inde|1947.62|15 août 1947|77.21,28.61|C|drapeau:f08c2e,ffffff,2a8c4a|15|L'Inde indépendante|Gandhi et Nehru ont gagné, mais le pays est coupé en deux : l'Inde et le Pakistan. Des millions de déplacés.|Le Royaume-Uni est ruiné par la guerre, et la désobéissance civile a rendu l'Inde ingouvernable.
israel|1948.37|14 mai 1948|34.78,32.07|F|traite|5|La création d'Israël|Ben Gourion proclame l'État d'Israël. Les pays arabes attaquent. Environ 700 000 Palestiniens fuient ou sont chassés.|L'ONU a voté en 1947 le partage de la Palestine, refusé par les Arabes, après la Shoah et la fin du mandat britannique.
blocus|1948.48|Juin 1948 - mai 1949|13.33,52.48|F|pontaerien|5|Le blocus de Berlin|Staline coupe les routes de Berlin-Ouest. Les Occidentaux ravitaillent la ville par avion pendant près d'un an.|Les Occidentaux ont créé une nouvelle monnaie dans leurs zones. L'Allemagne sera coupée en deux en 1949.
otan|1949.26|4 avril 1949|-77.05,38.89|F|traite|5|L'OTAN|Douze pays promettent de se défendre ensemble. Attaquer l'un, c'est attaquer tous les autres.|Le coup de Prague et le blocus de Berlin ont fait peur à l'Europe de l'Ouest.
pekin|1949.75|1er octobre 1949|116.39,39.91|F|foule:c8302b,c8302b,c8302b|5|La Chine devient communiste|Mao proclame la République populaire à Pékin. Ses adversaires se réfugient à Taïwan.|Après la guerre contre le Japon, les paysans ont soutenu la révolution.
schuman|1950.35|9 mai 1950|2.32,48.86|U|etoiles:6|1|La déclaration Schuman|Robert Schuman propose de mettre en commun le charbon et l'acier français et allemands. La CECA naît en 1951, à six.|Si l'on partage ce qui sert à fabriquer les armes, la guerre devient impossible.
coree|1950.48|25 juin 1950|126.98,37.57|F|chars|5|La guerre de Corée|Le Nord communiste envahit le Sud. Trois ans et plus de deux millions de morts plus tard, la frontière n'a presque pas bougé.|Les deux Grands s'affrontent par pays interposés, sans jamais se faire la guerre directement.
dien|1954.35|7 mai 1954|103.02,21.39|C|tranchee|15|Diên Biên Phu|L'armée française est vaincue par le Viêt Minh. La France quitte l'Indochine, le Viêt Nam est coupé en deux.|Hô Chi Minh a proclamé l'indépendance dès 1945. Il est soutenu par la Chine communiste.
toussaint|1954.84|1er novembre 1954|6.17,35.56|C|maquis|15|La Toussaint rouge|Le FLN lance une série d'attentats en Algérie. Paris parle d'« événements » : c'est une guerre de huit ans.|Un million d'Européens vivent en Algérie. La France refuse de voir ces départements comme une colonie.
bandung|1955.3|18 - 24 avril 1955|107.61,-6.92|C|discours:d42e2e,ffffff,d42e2e|15|Bandung|29 pays d'Asie et d'Afrique condamnent le colonialisme et refusent de choisir entre les deux blocs.|Le tiers-monde veut exister par lui-même. Nehru, Nasser et Zhou Enlai en sont les vedettes.
varsovie|1955.37|14 mai 1955|21.01,52.23|F|traite|5|Le pacte de Varsovie|L'URSS réunit ses alliés dans une alliance militaire. Deux blocs armés se font face.|L'Allemagne de l'Ouest vient d'entrer dans l'OTAN.
suez56|1956.84|Octobre - novembre 1956|32.3,31.26|C|avions|5|La crise de Suez|Français, Britanniques et Israéliens attaquent l'Égypte. Washington et Moscou les obligent à repartir.|Nasser a nationalisé le canal. L'époque des puissances coloniales est terminée.
budapest|1956.85|4 novembre 1956|19.04,47.5|F|chars|5|Budapest écrasée|Les chars soviétiques écrasent la révolution hongroise. Au moins 2 500 morts, 200 000 exilés.|La Hongrie voulait quitter le pacte de Varsovie. L'Occident ne bouge pas.
accra|1957.18|6 mars 1957|-0.19,5.56|C|drapeau:c8302b,f3c93a,2a8c4a|15|Le Ghana ouvre la voie|La Côte-de-l'Or devient le Ghana, première colonie d'Afrique noire indépendante.|Nkrumah a su mobiliser les foules, et Londres préfère négocier.
rome57|1957.23|25 mars 1957|12.48,41.89|U|etoiles:6|1|Les traités de Rome|France, RFA, Italie et Benelux créent la CEE : un marché commun, sans droits de douane entre eux.|L'échec de l'armée européenne en 1954 pousse à avancer par l'économie.
spoutnik|1957.76|4 octobre 1957|63.3,45.92|F|fusee|5|Spoutnik|Bip, bip : un satellite soviétique tourne autour de la Terre. L'Amérique est stupéfaite.|Celui qui lance une fusée dans l'espace peut aussi envoyer une bombe sur un autre continent.
cinquieme|1958.76|4 octobre 1958|2.31,48.87|R|urne|9|La Ve République|Rappelé par la crise d'Alger, de Gaulle fait adopter une Constitution qui renforce le président.|La IVe République changeait de gouvernement tous les six mois et ne trouvait pas d'issue en Algérie.
afrique60|1960.45|1960|-17.44,14.69|C|drapeau:2a8c4a,f3c93a,c8302b|15|L'année de l'Afrique|Dix-sept pays deviennent indépendants en un an, dont quatorze anciens territoires français.|De Gaulle préfère accompagner le mouvement et garder des liens étroits.
mur|1961.61|13 août 1961|13.38,52.52|F|mur|5|Le mur de Berlin|En une nuit, la RDA ferme la frontière avec des barbelés, puis un mur de béton de 155 kilomètres autour de Berlin-Ouest.|Près de trois millions d'Allemands de l'Est sont déjà partis à l'Ouest.
evian|1962.2|18 mars 1962|6.59,46.4|C|traite|15|Les accords d'Évian|La guerre d'Algérie prend fin. L'indépendance arrive le 5 juillet. Près d'un million de pieds-noirs quittent le pays.|La guerre divise la France, et l'autodétermination a été approuvée par référendum.
cuba62|1962.8|16 - 28 octobre 1962|-82.4,22.7|F|missiles|5|La crise de Cuba|Pendant treize jours, le monde frôle la guerre nucléaire. Khrouchtchev retire ses missiles, Kennedy lève le blocus.|L'URSS a installé des missiles à 150 kilomètres de la Floride. Un « téléphone rouge » est créé en 1963.
elysee|1963.06|22 janvier 1963|2.32,48.87|U|traite|1|Le traité de l'Élysée|De Gaulle et Adenauer scellent la réconciliation franco-allemande, moins de vingt ans après la guerre.|Le couple franco-allemand devient le moteur de l'Europe.
sarcelles|1960.6|1955-1973|2.38,49|I|immeubles|11|Les grands ensembles|À Sarcelles et partout en France, des barres et des tours sortent de terre avec eau courante, chauffage et salle de bains.|Il faut loger le baby-boom, l'exode rural, les rapatriés et les travailleurs immigrés.
mai68|1968.37|Mai 1968|2.34,48.85|R|foule:c8302b,111111,c8302b|9|Mai 68|Des barricades étudiantes à la plus grande grève de France : sept millions de grévistes au moins. De Gaulle dissout l'Assemblée et gagne les élections.|La jeunesse du baby-boom étouffe dans une société restée très autoritaire.
prague68|1968.64|21 août 1968|14.42,50.09|F|chars|5|Le printemps de Prague|Dubček voulait un « socialisme à visage humain ». Les troupes du pacte de Varsovie envahissent le pays.|Moscou refuse qu'un pays du bloc sorte du rang : c'est la doctrine Brejnev.
lune|1969.55|21 juillet 1969|-80.6,28.57|F|lune|5|Un homme sur la Lune|Neil Armstrong marche sur la Lune devant des centaines de millions de téléspectateurs.|Kennedy l'avait promis en 1961, pour effacer l'avance spatiale des Soviétiques.
neuf|1973.05|1er janvier 1973|-0.12,51.5|U|etoiles:9|1|L'Europe à neuf|Le Royaume-Uni, l'Irlande et le Danemark entrent dans la CEE.|De Gaulle avait dit non deux fois à Londres. Pompidou dit oui.
petrole|1973.8|Octobre 1973|47.98,29.37|A|petrole|20|Le choc pétrolier|Réunis à Koweït, des pays arabes réduisent leurs livraisons. Le prix du baril quadruple en trois mois.|Ils veulent punir les alliés d'Israël pendant la guerre du Kippour. Les Trente Glorieuses se terminent.
oeillets|1974.32|25 avril 1974|-9.14,38.72|C|foule:2a8c4a,c8302b,c8302b|15|La révolution des Œillets|Des militaires renversent la dictature portugaise, des fleurs dans leurs fusils. Les colonies d'Afrique deviennent libres.|Treize ans de guerres coloniales ont épuisé l'armée et le pays.
immigration|1974.5|3 juillet 1974|5.37,43.3|I|frontiere0|25|L'immigration de travail suspendue|La France ne recrute plus de travailleurs étrangers. Le regroupement familial, lui, est autorisé en 1976.|La crise fait monter le chômage. Ceux qui sont là restent et font venir leur famille.
saigon|1975.33|30 avril 1975|106.7,10.78|F|chars|5|La chute de Saïgon|Les chars du Nord entrent dans la ville. Les derniers Américains fuient en hélicoptère.|Une guerre trop longue, trop meurtrière et rejetée par l'opinion américaine.
helsinki|1975.58|1er août 1975|24.94,60.17|F|traite|5|Les accords d'Helsinki|Trente-cinq États reconnaissent les frontières de l'Europe et promettent de respecter les droits de l'homme.|C'est le sommet de la Détente. À l'Est, les dissidents s'empareront de cette promesse.
strasbourg79|1979.43|Juin 1979|7.77,48.6|U|urne|2|Les Européens votent|Les citoyens élisent pour la première fois leurs députés européens. Simone Veil préside le Parlement.|L'Europe se construisait sans les peuples. Il fallait la rendre plus démocratique.
kaboul|1979.98|27 décembre 1979|69.18,34.53|F|chars|5|L'URSS en Afghanistan|Moscou envoie ses troupes soutenir un gouvernement communiste. Le bourbier durera dix ans.|C'est la fin de la Détente. Les États-Unis arment la résistance et relancent la course aux armements.
gdansk|1980.66|31 août 1980|18.65,54.36|F|foule:ffffff,c8302b,ffffff|5|Solidarność|Aux chantiers navals de Gdańsk, l'ouvrier Lech Wałęsa obtient le premier syndicat libre du bloc de l'Est.|Les prix augmentent, et le pape polonais Jean-Paul II a redonné confiance au pays.
tgv|1981.74|27 septembre 1981|4.86,45.76|I|tgv|21|Le premier TGV|Paris et Lyon se rapprochent : 2 h 40, puis 2 heures en 1983.|L'État veut moderniser le rail et réduire la dépendance au pétrole.
mitterrand|1981.36|10 mai 1981|2.37,48.85|R|foule:e8607a,e8607a,e8607a|9|L'alternance|François Mitterrand est élu. Pour la première fois sous la Ve République, la gauche gouverne. La peine de mort est abolie.|Le chômage a usé la droite, et la gauche s'est rassemblée.
defferre|1982.17|2 mars 1982|2.32,48.86|R|traite|19|La décentralisation|Les lois Defferre donnent de vrais pouvoirs aux communes, aux départements et aux régions.|Paris décidait de tout. Il s'agit de rapprocher les décisions des habitants.
gorbatchev|1985.2|11 mars 1985|37.62,55.75|F|discours:c8302b,c8302b,c8302b|5|Gorbatchev|Le nouveau dirigeant soviétique lance la perestroïka (réformes) et la glasnost (transparence).|L'économie est en panne, ruinée par les armes et l'Afghanistan.
schengen|1985.45|14 juin 1985|6.35,49.47|U|frontiere|1|Schengen|Sur un bateau amarré au Luxembourg, cinq pays décident de supprimer les contrôles à leurs frontières. C'est réel en 1995.|Un marché commun a besoin que les gens circulent aussi librement que les marchandises.
douze|1986.05|1er janvier 1986|-3.7,40.42|U|etoiles:12|1|L'Espagne et le Portugal entrent|Après la Grèce en 1981, la CEE passe à douze.|Les dictatures sont tombées. L'Europe sert à consolider des démocraties toutes neuves.
tchernobyl|1986.32|26 avril 1986|30.1,51.39|A|nucleaire|24|Tchernobyl|Un réacteur explose en Ukraine soviétique. Un nuage radioactif traverse l'Europe.|Un essai mal conduit sur un réacteur mal conçu. Le mensonge des autorités discrédite l'URSS.
tiananmen|1989.42|4 juin 1989|116.39,39.9|F|chars|5|Tian'anmen|À Pékin, l'armée tire sur les étudiants qui demandent la démocratie.|La Chine choisit d'ouvrir son économie, mais pas son régime.
mur89|1989.85|9 novembre 1989|13.38,52.52|F|murchute|5|Le Mur tombe|Une annonce confuse à la télévision, et des milliers de Berlinois franchissent la frontière en pleurant de joie.|Gorbatchev refuse d'employer la force, la Hongrie a ouvert sa frontière, et les Allemands de l'Est manifestent.
mandela|1990.1|11 février 1990|18.97,-33.85|C|liberte|15|Nelson Mandela libre|Après vingt-sept ans de prison, il sort main dans la main avec Winnie. Il sera président en 1994.|L'apartheid est isolé dans le monde, et la fin de la guerre froide lui ôte ses derniers soutiens.
reunif|1990.76|3 octobre 1990|13.38,52.52|F|foule:1a1a1a,d42e2e,f3c93a|1|L'Allemagne réunifiée|Onze mois après la chute du Mur, la RDA rejoint la RFA, et entre dans la CEE.|Helmut Kohl a su convaincre Moscou et rassurer Paris en promettant plus d'Europe.
finurss|1991.98|25 décembre 1991|37.62,55.75|F|baisse|5|La fin de l'URSS|Gorbatchev démissionne, le drapeau rouge est descendu du Kremlin. Quinze États sont nés.|Les réformes ont libéré les nations de l'empire. Les États-Unis restent la seule superpuissance.
maastricht|1992.1|7 février 1992|5.69,50.85|U|etoiles:12|1|Maastricht|L'Union européenne remplace la CEE : citoyenneté européenne et future monnaie unique. La France dit oui à 51 %.|La réunification allemande pousse Mitterrand et Kohl à lier leurs pays encore plus fort.
sarajevo92|1992.26|1992-1996|18.41,43.85|A|bougie|5|Sarajevo assiégée|La Yougoslavie explose. Pendant près de quatre ans, la ville vit sous les tirs. À Srebrenica, 8 000 hommes sont massacrés en 1995.|Le nationalisme a remplacé le communisme. L'Europe se montre impuissante.
rwanda|1994.27|Avril - juillet 1994|30.06,-1.94|A|bougie|15|Le génocide des Tutsi|Au Rwanda, 800 000 à un million de personnes, surtout des Tutsi, sont tuées en cent jours.|Un pouvoir extrémiste a préparé le massacre, en attisant des divisions durcies par la colonisation. L'ONU laisse faire.
euro|2002.02|1er janvier 2002|8.68,50.11|U|euro|1|L'euro dans les poches|Douze pays changent de monnaie en même temps. Les billets sont gérés par la Banque centrale européenne, à Francfort.|Une monnaie unique évite les crises de change et rapproche les économies.
septembre|2001.7|11 septembre 2001|-74.01,40.71|A|bougie|5|Le 11 septembre|Des terroristes d'Al-Qaïda détournent quatre avions. Près de 3 000 morts. Les États-Unis envahissent l'Afghanistan.|Le monde d'après la guerre froide n'est pas pacifié : la menace ne vient plus d'un État.
vingtcinq|2004.33|1er mai 2004|21.01,52.23|U|etoiles:15|1|L'Europe s'ouvre à l'Est|Dix pays entrent d'un coup, dont huit anciens pays communistes. L'Union compte vingt-cinq membres.|Quinze ans après la chute du Mur, l'Europe efface la coupure de la guerre froide.
non2005|2005.41|29 mai 2005|2.35,48.86|U|urne|1|Le non français|55 % des Français rejettent la Constitution européenne. Les Néerlandais aussi, trois jours plus tard.|Peur d'une Europe trop libérale et vote sanction. Le traité de Lisbonne, signé en 2007, en reprend l'essentiel.
lehman|2008.71|15 septembre 2008|-73.98,40.76|A|krach|17|La crise de 2008|La banque Lehman Brothers fait faillite. La crise financière mondiale touche ensuite l'emploi, puis la dette grecque.|Des millions d'Américains ne remboursent plus leur maison, et les banques se sont revendu ces crédits.
xynthia|2010.16|Nuit du 27 au 28 février 2010|-1.32,46.33|A|tempete|24|La tempête Xynthia|En Vendée et en Charente-Maritime, la mer passe par-dessus les digues. 47 morts en France.|Marée haute, tempête et maisons construites en zone inondable : un risque naturel aggravé par l'homme.
tunis|2011.04|14 janvier 2011|10.18,36.81|A|foule:c8302b,ffffff,c8302b|25|Les printemps arabes|En Tunisie, le dictateur Ben Ali s'enfuit. L'Égypte, la Libye et la Syrie se soulèvent à leur tour.|Une jeunesse diplômée, sans emploi, humiliée par la police. En Syrie, la révolte devient une guerre.
lesbos|2015.7|Été 2015|26.5,39.2|A|barque|25|La crise des réfugiés|Plus d'un million de personnes arrivent en Europe, beaucoup par les îles grecques. L'Union se divise.|Elles fuient surtout la guerre en Syrie. L'Allemagne ouvre ses portes, la Hongrie construit une clôture.
cop21|2015.95|12 décembre 2015|2.43,48.94|A|climat|24|L'accord de Paris|195 pays s'engagent à limiter le réchauffement bien en dessous de 2 °C.|Le climat ne connaît pas de frontières. Mais chaque pays fixe lui-même ses objectifs.
brexit|2016.48|23 juin 2016|-0.12,51.5|U|etoilepart|1|Le Brexit|52 % des Britanniques votent pour quitter l'Union. Le départ est effectif le 31 janvier 2020.|Rejet de l'immigration, envie de « reprendre le contrôle ». C'est le premier pays à partir.
covid|2020.3|2020|4.38,50.84|U|sante|2|La pandémie et le plan de relance|Frontières fermées, pays confinés. Puis l'Union emprunte en commun 750 milliards d'euros, une première.|La crise touche tout le monde à la fois. La France et l'Allemagne poussent à la solidarité.
ukraine22|2022.15|24 février 2022|30.52,50.45|A|chars|5|La Russie envahit l'Ukraine|La guerre de haute intensité revient en Europe. Des millions d'Ukrainiens fuient, l'Union les accueille et livre des armes.|Vladimir Poutine refuse que l'Ukraine se tourne vers l'Ouest. Il avait déjà annexé la Crimée en 2014.
`,L:`
vienne>waterloo|Les vainqueurs signent, et neuf jours plus tard Napoléon joue sa dernière carte.
vienne>belgique|Vienne a collé la Belgique aux Pays-Bas. Quinze ans plus tard, ça craque.
vienne>grece|L'ordre de Vienne nie les nations. La première fissure s'ouvre en Grèce.
alger>glorieuses|La victoire d'Alger ne sauve pas Charles X.
glorieuses>belgique|Un mois après Paris, Bruxelles.
glorieuses>repub48|Louis-Philippe est né d'une révolution, il tombe par une autre.
train>expo51|Le rail et la vapeur font du Royaume-Uni l'atelier du monde.
train>transcontinental|L'invention anglaise conquiert l'Amérique.
repub48>printemps|« Quand Paris s'enrhume, l'Europe prend froid. »
repub48>esclavage|La République applique enfin l'égalité aux colonies.
repub48>coup51|Le premier président élu au suffrage universel renverse la République.
printemps>solferino|Après l'échec des peuples, les États prennent l'affaire en main.
irlande>ellis|Le chemin ouvert par la famine sera suivi par toute l'Europe.
coup51>haussmann|L'Empire veut une capitale à sa gloire.
perry>meiji|Humilié par les canons américains, le Japon se transforme.
solferino>mille|Le Nord est libéré, reste le Sud.
mille>italie|Le Sud et le Nord ne font plus qu'un.
italie>rome70|Il manquait une capitale.
sadowa>sedan|L'Autriche écartée, Bismarck a besoin d'un ennemi commun : la France.
sedan>reich|La victoire fait l'Allemagne.
sedan>rome70|Les soldats français partis, Rome est sans défense.
sedan>commune|La défaite et le siège poussent Paris à la révolte.
reich>alsace|L'Empire à peine né prend l'Alsace et la Moselle.
commune>wallon|La Commune écrasée, la République rassure et s'installe.
wallon>eiffel|La République solide fête les cent ans de la Révolution.
train>courrieres|L'industrie se nourrit de charbon, et de mineurs.
urss>terreur|Lénine a créé la police politique, Staline s'en sert contre tous.
auschwitz>israel|Après la Shoah, l'idée d'un État juif s'impose à l'ONU.
neuf>strasbourg79|Une Europe plus grande a besoin d'une voix.
gorbatchev>tiananmen|En mai 1989, Gorbatchev est à Pékin. Les étudiants l'acclament.
mur89>mandela|La guerre froide finie, l'apartheid perd ses soutiens.
berlin85>rwanda|La colonisation a figé et durci des divisions.
wallon>ferry|Un régime fragile a besoin de citoyens instruits.
canuts>syndicats|Cinquante ans de luttes avant d'avoir le droit de s'unir.
suez69>berlin85|Le canal rend l'Afrique stratégique.
berlin85>fachoda|Le partage finit par faire se rencontrer les conquérants.
berlin85>maroc|L'Allemagne arrive tard au partage, et le fait savoir.
secession>cuba98|L'Union sauvée devient un géant industriel.
meiji>tsushima|Trente-sept ans de réformes, et le Japon bat la Russie.
tsushima>mandchourie|Le Japon a pris goût à la conquête du continent.
ferry>laicite|Après l'école, c'est l'État tout entier qui devient laïque.
jaccuse>laicite|L'affaire Dreyfus a soudé le camp républicain.
alsace>sarajevo|La haine et les alliances nées en 1871 transforment un attentat en guerre mondiale.
maroc>sarajevo|De crise en crise, l'Europe s'habitue à l'idée de la guerre.
sarajevo>marne|Cinq semaines après l'attentat, les Allemands foncent sur Paris.
marne>verdun|Le mouvement s'arrête, l'usure commence.
marne>armeniens|La guerre totale sert de prétexte au crime.
verdun>vichy|Le vainqueur de Verdun deviendra le chef de Vichy.
amerique17>armistice|Deux millions d'Américains font pencher la balance.
sarajevo>octobre|Trois ans de guerre ont brisé le tsar.
octobre>urss|La révolution devient un État.
octobre>rome22|La peur des « rouges » ouvre la porte à Mussolini.
armistice>versailles|Sept mois pour écrire la paix, vingt ans pour la voir échouer.
versailles>ruhr|L'Allemagne ne paie pas, la France vient se servir.
versailles>hitler|Hitler promet de déchirer le « diktat ».
versailles>sdn|Le traité crée la SDN en même temps qu'il crée la rancune.
urss>ukraine33|Le pouvoir soviétique écrase la paysannerie.
ford>krach|Produire en masse suppose que tout le monde puisse acheter.
krach>berlin32|L'argent américain repart, l'économie allemande s'écroule.
krach>newdeal|Le pays d'où vient la crise invente un remède.
krach>mandchourie|La crise pousse le Japon vers la guerre.
berlin32>hitler|Le chômage fait grimper le vote nazi de 3 % à 37 % en quatre ans.
hitler>nuremberg|Le racisme devient la loi.
hitler>frontpop|Voyant l'Allemagne, la gauche française s'unit.
hitler>munich|Chaque recul des démocraties l'encourage à aller plus loin.
rome22>ethiopie|La dictature a besoin de conquêtes.
espagne>munich|Personne n'a arrêté les dictateurs en Espagne.
nuremberg>auschwitz|De l'exclusion à l'extermination.
munich>pacte|Staline conclut que l'Ouest ne se battra pas.
pacte>pologne|Neuf jours après la signature, la guerre.
pologne>juin40|La Pologne vaincue, Hitler se tourne vers l'ouest.
juin40>appel|La défaite sépare Pétain et de Gaulle.
juin40>vichy|De la défaite militaire à la fin de la République.
vichy>veldhiv|La collaboration mène au crime.
appel>cnr|De Londres, de Gaulle unifie la Résistance.
cnr>secu|Le programme de la Résistance devient la loi.
barbarossa>stalingrad|L'offensive éclair s'enlise dans les ruines.
barbarossa>auschwitz|À l'Est, les fusillades ouvrent le génocide.
mandchourie>pearl|De la Chine au Pacifique, dix ans d'expansion.
pearl>hiroshima|La guerre commencée par surprise s'achève par la bombe.
pearl>debarquement|L'Amérique met toute son industrie dans la bataille.
stalingrad>yalta|L'Armée rouge avance, et Staline négocie en position de force.
debarquement>huitmai|Pris entre deux fronts, le Reich s'effondre.
yalta>fulton|Les promesses de Yalta ne sont pas tenues.
sdn>onu|On recommence, avec des Casques bleus et un droit de veto.
hiroshima>cuba62|Désormais, une guerre entre Grands pourrait détruire le monde.
setif>toussaint|Pour beaucoup d'Algériens, tout s'est joué à Sétif.
fulton>truman|Aux mots de Churchill, l'Amérique répond par des dollars.
truman>blocus|Staline ne veut pas d'une Allemagne relevée par l'Ouest.
truman>schuman|L'aide américaine oblige les Européens à coopérer.
blocus>otan|La peur de l'URSS crée l'alliance atlantique.
blocus>mur|Berlin reste la vitrine et la plaie de la guerre froide.
otan>varsovie|À une alliance, on oppose une alliance.
pekin>coree|La Chine de Mao entre en guerre pour sauver la Corée du Nord.
pekin>dien|Les armes chinoises passent la frontière du Viêt Nam.
inde>bandung|Nehru veut unir les peuples sortis de la colonisation.
dien>toussaint|Six mois après l'Indochine, l'Algérie.
dien>saigon|Les Américains prennent la suite des Français, et perdent aussi.
bandung>afrique60|L'élan gagne toute l'Afrique.
accra>afrique60|Le Ghana a montré que c'était possible.
suez56>afrique60|Les vieilles puissances ont perdu la main.
toussaint>cinquieme|La guerre d'Algérie emporte la IVe République.
cinquieme>evian|De Gaulle, rappelé pour garder l'Algérie, la rend indépendante.
schuman>rome57|Après le charbon et l'acier, toute l'économie.
rome57>neuf|Le succès des Six attire les voisins.
rome57>elysee|La réconciliation devient une amitié officielle.
spoutnik>lune|Douze ans de course pour rattraper l'affront.
cinquieme>mai68|Dix ans de pouvoir gaullien finissent par lasser.
budapest>prague68|Douze ans après, les mêmes chars.
cuba62>helsinki|Après la grande peur, on se parle.
prague68>gdansk|L'espoir écrasé à Prague renaît en Pologne.
petrole>immigration|Le chômage ferme la porte au travail étranger.
petrole>tgv|Chercher à dépendre moins du pétrole.
sarcelles>immigration|Ceux qui ont bâti les villes s'y installent en famille.
petrole>mitterrand|Le chômage de masse use la droite au pouvoir.
mitterrand>defferre|La grande affaire du septennat.
oeillets>douze|La démocratie ouvre la porte de l'Europe.
helsinki>gdansk|Les droits signés à Helsinki deviennent une arme pour les dissidents.
kaboul>gorbatchev|Une guerre ruineuse oblige l'URSS à changer.
kaboul>septembre|La guerre d'Afghanistan a formé des combattants, dont ceux d'Al-Qaïda.
gdansk>mur89|La première brèche dans le bloc.
gorbatchev>mur89|Cette fois, les chars ne viendront pas.
tchernobyl>finurss|La confiance dans le régime est irradiée.
mur>mur89|Vingt-huit ans plus tard.
mur89>reunif|Onze mois pour refaire un pays.
mur89>finurss|Le bloc parti, l'Union elle-même se défait.
reunif>maastricht|Une Allemagne plus grande, dans une Europe plus forte.
finurss>sarajevo92|La fin du communisme réveille les nationalismes.
finurss>vingtcinq|Libérés de Moscou, ils choisissent Bruxelles.
finurss>ukraine22|Poutine appelle la fin de l'URSS une catastrophe.
schengen>lesbos|Sans frontières intérieures, tout se joue aux frontières extérieures.
maastricht>euro|La monnaie promise arrive dix ans plus tard.
vingtcinq>non2005|Un an après l'élargissement, le doute.
non2005>brexit|La défiance grandit.
lehman>tunis|La crise touche aussi la jeunesse du Sud.
tunis>lesbos|De la révolte syrienne à l'exil.
neuf>brexit|Quarante-sept ans dans l'Europe, puis la porte.
euro>covid|Avec une monnaie commune, on peut aussi emprunter en commun.
xynthia>cop21|Tempêtes, crues, canicules : le climat devient l'affaire de tous.
`,
/* vies : [année, lon, lat, âge, texte] */
V:[
{id:'jeanne',nom:'Jeanne',sous:'Quatre changements de nationalité, une seule ville',ref:18,look:{robe:'#7a3b52',c:'#8f4a63',tab:'#efe4cc',coif:'court',hr:'#7a4a2a'},p:[
[1870,7.75,48.58,0,'Jeanne naît française, à Strasbourg, dans une maison près de la cathédrale. En août, les canons prussiens bombardent la ville.'],
[1871,7.75,48.58,1,'Elle sait à peine marcher et la voilà allemande. Le traité de Francfort vient de donner l\'Alsace au nouvel Empire.'],
[1878,7.75,48.58,8,'À l\'école, on apprend en allemand. Son père lui chuchote des mots français à la maison. Son oncle, lui, est parti vivre à Belfort pour rester français.'],
[1914,7.75,48.58,44,'Son fils Charles est mobilisé dans l\'armée allemande, comme 380 000 Alsaciens et Mosellans. En face, il y a peut-être ses cousins.'],
[1918,7.75,48.58,48,'Les soldats français défilent, on danse dans les rues. Jeanne redevient française. Mais on trie les habitants selon l\'origine de leurs parents.'],
[1939,0.72,45.18,69,'Ordre d\'évacuer ! Strasbourg se vide en quelques jours. Jeanne se retrouve à Périgueux, où l\'on comprend mal son accent.'],
[1940,7.75,48.58,70,'Elle rentre dans une ville annexée. Parler français est interdit, sa rue porte un nom allemand. Troisième changement.'],
[1942,7.75,48.58,72,'Son petit-fils est enrôlé de force et envoyé en Russie. On les appellera les « malgré-nous » : 130 000 jeunes d\'Alsace et de Moselle.'],
[1944,7.75,48.58,74,'Le 23 novembre, les chars du général Leclerc entrent dans Strasbourg. Jeanne est française, encore une fois.'],
[1949,7.77,48.59,79,'Le Conseil de l\'Europe s\'installe dans sa ville. Jeanne a changé quatre fois de nationalité sans changer de ville. La réconciliation commence ici.']]},
{id:'giuseppe',nom:'Giuseppe',sous:'De Milan aux salines du Midi',ref:18,look:{c:'#a3322b',w:'#e9dfc8',pant:'#5a6b7a',coif:'court',hr:'#2f211a',ch:'rond',chc:'#3a2d22'},p:[
[1828,9.19,45.46,0,'Giuseppe naît à Milan, dans un pays qui n\'existe pas : la Lombardie appartient à l\'empereur d\'Autriche.'],
[1848,9.19,45.46,20,'Mars : cinq journées de barricades. Avec ses voisins, il chasse les soldats autrichiens. Ils reviendront en août.'],
[1849,7.68,45.07,21,'La révolution est écrasée. Il se réfugie à Turin, dans le seul État italien qui a gardé sa Constitution.'],
[1859,10.57,45.37,31,'Il combat à Solférino aux côtés des Français. Milan est libre. Il n\'oubliera jamais les cris des blessés.'],
[1860,12.43,37.8,32,'Chemise rouge sur le dos, il débarque en Sicile avec Garibaldi. Les paysans parlent un dialecte qu\'il ne comprend pas.'],
[1861,7.68,45.07,33,'L\'Italie est née ! On dit alors : « Nous avons fait l\'Italie, il reste à faire les Italiens. »'],
[1870,12.48,41.9,42,'Il entre dans Rome par la brèche de la Porta Pia. Le rêve est complet, mais les campagnes restent très pauvres.'],
[1893,4.19,43.57,65,'Son fils est parti travailler dans les marais salants d\'Aigues-Mortes. En août, une foule y massacre des ouvriers italiens accusés de prendre le travail des Français.'],
[1900,5.37,43.3,72,'À Marseille, les Italiens sont des dizaines de milliers. Son petit-fils, né en France, sera français : la loi de 1889 l\'a prévu.']]},
{id:'stanislas',nom:'Stanislas',sous:'De la Pologne aux mines du Nord',ref:25,look:{c:'#4a4f57',w:'#7b8087',pant:'#33373d',coif:'court',hr:'#b48a5a',ch:'rond',chc:'#22252a'},p:[
[1898,16.93,52.41,0,'Stanislas naît près de Poznań. Il est polonais, mais la Pologne a disparu des cartes : il est sujet de l\'Empire allemand.'],
[1910,7.22,51.48,12,'La famille part dans la Ruhr. Son père descend au fond, à Bochum, où l\'on entend parler polonais à chaque coin de rue.'],
[1919,21.01,52.23,21,'La Pologne renaît ! Mais elle est ruinée. La France, elle, manque de bras après la guerre et signe un accord pour recruter.'],
[1923,2.83,50.43,25,'Le voici mineur à Lens. On lui donne une maison de brique, un jardin, et un numéro. Le puits a été rebâti après l\'inondation allemande.'],
[1934,2.83,50.43,36,'La crise. Des mineurs polonais en grève sont expulsés avec leur famille. Il faut boucler ses valises en hâte.'],
[1936,2.83,50.43,38,'Le puits est occupé, on joue de l\'accordéon. L\'été suivant, il voit la mer pour la première fois, à Berck.'],
[1941,2.83,50.43,43,'En mai, 100 000 mineurs du Nord font grève sous l\'occupation. Des centaines sont arrêtés ou déportés. Son frère ne revient pas.'],
[1946,2.83,50.43,48,'Les mines sont nationalisées. Il participe à la « bataille du charbon » : la France a froid et compte sur eux.'],
[1990,2.99,50.47,92,'Il s\'est éteint depuis longtemps, les poumons pleins de poussière. En décembre 1990, à Oignies, son petit-fils assiste à la fermeture du dernier puits du bassin.']]},
{id:'demba',nom:'Demba',sous:'Un tirailleur sénégalais',ref:15,look:{c:'#c9a15a',w:'#c9a15a',pant:'#c9a15a',sk:'#6b4128',coif:'court',hr:'#1b1410',ch:'bonnet2',ceint:'#b3261e',sourc:'#1b1410'},p:[
[1896,-16.93,14.79,0,'Demba naît à Thiès, au Sénégal. Cela fait quarante ans que la France avance dans l\'intérieur du pays.'],
[1915,-17.44,14.69,19,'On recrute dans les villages, parfois de force. Il embarque à Dakar avec un fusil et une chéchia rouge.'],
[1917,3.7,49.44,21,'Avril, Chemin des Dames. Il neige. Les tirailleurs montent à l\'assaut en première ligne. Ils sont environ 15 000. Au moins 1 400 meurent dès le premier jour.'],
[1918,6.74,43.43,22,'L\'hiver, on les envoie dans des camps du Midi, à Fréjus. C\'est là qu\'il apprend la victoire. Près de 30 000 tirailleurs ne rentreront pas.'],
[1923,-8,12.65,27,'De retour, il travaille sur le chemin de fer qui relie enfin Dakar au Niger. Citoyen sur le champ de bataille, « sujet » au pays.'],
[1940,4.77,45.87,44,'Son fils Moussa se bat à son tour. En juin, près de Lyon, des soldats allemands massacrent des tirailleurs prisonniers, parce qu\'ils sont noirs.'],
[1944,-17.38,14.75,48,'Le 1er décembre, au camp de Thiaroye, d\'anciens prisonniers réclament leur solde. L\'armée française tire sur eux.'],
[1947,-16.93,14.79,51,'À Thiès, les cheminots tiennent cinq mois de grève pour avoir les mêmes droits que les Français.'],
[1960,-17.44,14.69,64,'Le drapeau vert, jaune et rouge monte dans le ciel de Dakar. Demba y pense à ceux du Chemin des Dames. Leurs pensions resteront longtemps plus faibles que celles des Français.']]},
{id:'ingrid',nom:'Ingrid',sous:'Berlin, côté Est',ref:5,look:{robe:'#3b6b8f',c:'#4b7ea5',coif:'court',hr:'#d9b26a',fichu:'#f3c93a'},p:[
[1941,13.41,52.52,0,'Ingrid naît à Berlin sous les nazis. Son père est envoyé sur le front russe. Il n\'en reviendra pas.'],
[1945,13.41,52.52,4,'La ville est un champ de ruines. Sa rue se trouve dans le secteur soviétique, celle de sa tante dans le secteur américain. On passe encore de l\'une à l\'autre.'],
[1953,13.42,52.52,12,'Le 17 juin, les ouvriers de Berlin-Est se révoltent contre les cadences. Elle voit passer les chars soviétiques.'],
[1961,13.4,52.53,20,'Dimanche 13 août : des barbelés au bout de la rue. Sa grande sœur était allée dormir à l\'Ouest. Elles ne se toucheront plus avant longtemps.'],
[1972,13.41,52.52,31,'La Détente. Les deux Allemagnes se reconnaissent, les visites de l\'Ouest deviennent plus faciles. Sa sœur apporte du café et des disques.'],
[1989.7,12.37,51.34,48,'Le 9 octobre, à Leipzig, elle marche avec 70 000 personnes : « Nous sommes le peuple ! » La police ne tire pas.'],
[1989.9,13.38,52.52,48,'Le 9 novembre, elle court vers la porte de Brandebourg. Quelqu\'un lui prête un marteau. Elle garde un morceau du Mur dans sa poche.'],
[1991,13.41,52.52,50,'Son usine, privatisée, ferme. Elle est libre, et au chômage. À l\'Est, on parle déjà d\'« Ostalgie ».'],
[2004,21.01,52.23,63,'Elle passe en Pologne sans se soucier de la guerre froide : le pays vient d\'entrer dans l\'Union européenne.']]},
{id:'karim',nom:'Karim',sous:'De Sétif à Nanterre',ref:25,look:{c:'#2f5d50',w:'#d8cdb0',pant:'#3a3f47',sk:'#d9a273',coif:'court',hr:'#1d1512'},p:[
[1932,5.41,36.19,0,'Karim naît près de Sétif, en Algérie. Ses parents ne sont pas citoyens, mais « indigènes ».'],
[1945,5.41,36.19,13,'Le 8 mai, il suit le défilé de la victoire. Un jeune homme brandit un drapeau algérien, un policier tire. Il n\'oubliera jamais les semaines qui suivent.'],
[1953,5.37,43.3,21,'Il prend le bateau pour Marseille. La France reconstruit et manque de bras.'],
[1955,2.23,48.82,23,'Le voilà ouvrier chez Renault, sur l\'île Seguin. Il monte des 4 CV et envoie la moitié de sa paie au village.'],
[1961,2.2,48.89,29,'Il vit dans le bidonville de Nanterre. Le 17 octobre, il manifeste à Paris contre le couvre-feu. La police tue des dizaines d\'Algériens, certains sont jetés dans la Seine.'],
[1962,3.06,36.77,30,'L\'Algérie est indépendante. Il rentre pour la fête, puis repart : le travail est à Paris.'],
[1970,2.2,48.89,38,'Sa femme Fatima l\'a rejoint. Ils quittent la boue pour un appartement HLM : eau chaude, ascenseur, vue sur les tours.'],
[1974,2.2,48.89,42,'Le choc pétrolier. L\'usine n\'embauche plus, la France suspend l\'immigration de travail. Il voulait rentrer un jour. Ses enfants, eux, sont d\'ici.'],
[1983,2.35,48.86,51,'Sa fille Nadia arrive à Paris avec la Marche pour l\'égalité et contre le racisme. Ils étaient quelques dizaines au départ de Marseille, ils sont 100 000.']]},
{id:'ana',nom:'Ana',sous:'Du Portugal à l\'Europe sans frontières',ref:1,look:{robe:'#b5562f',c:'#cf6a3c',coif:'court',hr:'#2b1a12',tab:'#f3ead3'},p:[
[1950,-8.43,41.55,0,'Ana naît dans un village près de Braga. Le Portugal est pauvre et vit sous la dictature de Salazar.'],
[1966,-1.78,43.34,16,'La nuit, avec un passeur, elle franchit les Pyrénées à pied. On appelle ça « le saut ». Son père fuyait la misère, son frère la guerre d\'Angola.'],
[1967,2.51,48.82,17,'Elle arrive à Champigny, dans le plus grand bidonville de France. Plus de 10 000 Portugais y vivent dans des baraques.'],
[1974,-9.14,38.72,24,'Le 25 avril, elle pleure devant la télévision : des œillets dans les fusils. Elle prend le premier train pour Lisbonne.'],
[1986,-9.14,38.72,36,'Le Portugal entre dans la CEE. Près de son village, on construit une autoroute, avec un panneau bleu à étoiles.'],
[1995,-1.78,43.34,45,'Elle repasse par Hendaye, là où elle s\'était cachée. Plus de douanier, plus de contrôle : Schengen est entré en vigueur.'],
[2002,2.35,48.86,52,'Elle range ses derniers escudos et ses derniers francs dans une boîte. L\'euro est le même des deux côtés.'],
[2008,11.34,44.49,58,'Sa fille Inês part étudier un an à Bologne avec Erasmus. Elle prend l\'avion, avec une simple carte d\'identité.']]}
]};
