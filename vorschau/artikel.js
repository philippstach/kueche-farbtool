// Alle Artikel des Farbtools an einer Stelle. Preise, Links und Texte hier ändern.
// Die Reihenfolge steckt in geteilten Links: Neues nur hinten anhängen, Altes nicht löschen.
const STAND='28.12.2026';

// Lack: Name und Farbwert, dazu Preis je Liter. Laut Shop reicht 1 Liter für etwa 10 m² bei zwei Anstrichen.
const TOENE='Weiß mit Schmelz eef0ec,Beige mit Kaschmir ddd8d4,Beige mit Sand d8c5b7,Grau mit Leinen cbc2bb,Blau mit Nebel 899baa,Blau mit Nacht 34526e,Grün mit Salbei bbc5b4,Grün mit Wald 335348,Braun mit Terrakotta bc7a60,Grau mit Schwarz 5a6264,Weiß mit Vanille f0e9d7,Weiß mit Seide e9e1d7,Beige mit Milchkaffee c5b39f,Grau mit Platin c3beb9,Schwarz mit Schwarz 2c3134,Blau mit Brise acc4c6,Blau mit Dämmerung 97adbb,Blau mit Jeans 496573,Grün mit Matcha 9dad88,Grün mit Moos 65776f';
const FARBEN=[['original','Wie jetzt',null],...TOENE.split(',').map(t=>{const n=t.slice(0,-7);return[n.toLowerCase().replace(/[äöüß ]/g,c=>({ä:'ae',ö:'oe',ü:'ue',ß:'ss',' ':'-'})[c]),n,'#'+t.slice(-6)]})];
// Diese Töne stehen zur Auswahl, in dieser Reihenfolge. Abgewählte bleiben oben in der Liste, damit geteilte Links weiter stimmen.
const FARBWAHL=('original weiss-mit-schmelz weiss-mit-vanille weiss-mit-seide beige-mit-kaschmir beige-mit-milchkaffee grau-mit-leinen grau-mit-platin grau-mit-schwarz schwarz-mit-schwarz blau-mit-brise blau-mit-daemmerung blau-mit-nebel blau-mit-jeans gruen-mit-salbei gruen-mit-matcha gruen-mit-moos gruen-mit-wald').split(' ').map(k=>FARBEN.find(f=>f[0]===k));
const lackLink=k=>`https://www.misspompadour.de/p/misspompadour-${k}/der-alles-streichen-lack-1l/`;
const LACK={preis:49,reicht:10};
// Das Set ersetzt die erste Dose und bringt Grundierung, Versiegelung, Reiniger und Werkzeug mit
const SET={name:'Küchen-Streich-Set klein',text:'mit Grundierung, Versiegelung, Reiniger, Rolle und Pinsel',preis:169.8,link:'https://www.misspompadour.de/p/kuechen-streich-set-mit-dem-alles-streichen-lack/kleines-set/'};
// Gestrichene Fläche je Teil in m², aus den Fotos gemessen und mit Kanten aufgerundet
const FLAECHE={o1:.5,o2:.45,o3:.5,ofen:.1,geschirr:.35,schub:.7,ecke:.1,spuele:.85,hoch:.7,sockel:.35,kuehl:1.7};

// Griffe: Schlüssel, Name, Muster, Ebene, Hinweis, Preis, Link, Preis je Stück
const STUECK=14;
const SILBER='linear-gradient(#f4f4f2,#a9aaa8 45%,#d9dad8 55%,#80817f)',SCHWARZ='linear-gradient(#302e2e,#232222)',GRAU='linear-gradient(#7a7c7e,#66686a)';
const GRIFFE=[['silber','Deine Griffe',SILBER,null,'bleiben, wie sie sind'],
['grau','Deine in Grau matt',GRAU,'grau','Sprühlack Maston ONE Staubgrau matt, RAL 7037, 400 ml',9.95,'https://www.hornbach.de/p/spruehlack-maston-one-matt-ral-7037-staubgrau-400-ml/10309096/'],
['schwarz','Deine in Schwarz matt',SCHWARZ,'schwarz','Sprühlack Maston ONE matt, RAL 9005, 400 ml',9.95,'https://www.hornbach.de/p/spruehlack-maston-one-matt-schwarz-400-ml/6005600/'],
['zamak','Bügelgriff schwarz',SCHWARZ,'zamak','172 x 14 x 26 mm, Lochabstand 160 mm, Hornbach',5.95,'https://www.hornbach.de/p/moebelgriff-buegelgriff-metall-zamak-schwarz-172x14x26-mm-lochabstand-160-mm/10262084/',true],
['edge','FormLine Edge Edelstahl','linear-gradient(#e6e5e2,#b9b7b3)','edge','175 x 15 x 35 mm, Lochabstand 160 mm, OBI',3.5,'https://www.obi.de/p/2191158998771/sotech-moebelgriff-formline-edge-ba-160mm-edelstahl',true],
['blackline','Blackline schmal schwarz','linear-gradient(#343232,#1b1a1a)','blackline','170 x 10 x 28 mm, Lochabstand 160 mm, OBI',2.22,'https://www.obi.de/p/2191158987607/sotech-moebelgriff-blackline-i-ba-160-mm-schwarz-matt',true],
['goldbreit','Griff gold geriffelt','linear-gradient(#e0bd6c,#a67c28)','goldbreit','168 x 16 x 40 mm, Lochabstand 160 mm, Hornbach',9.25,'https://www.hornbach.de/p/moebelgriff-alu-metall-gold-lxbxh-168-16-40-mm-lochabstand-160-mm/12382381/',true]];

// Zubehör, das automatisch dazukommt
const GRUND={name:'Metallgrundierung für die Griffe',text:'Maston Haftgrund Spray, 400 ml, reicht für alle Griffe',preis:13.95,link:'https://www.hornbach.de/p/spruehlack-maston-grundierung-alu-zink-grau-400-ml/6005692/'};
const SILIKON={name:'Silikon für die Spüle',text:'Soudal Küche und Bad, transparent, 300 ml',preis:13.45,link:'https://www.hornbach.de/p/soudal-kueche-bad-silikon-transparent-300-ml/8271078/'};

// Böden: Schlüssel, Name, Hinweis, Preis je m², Link. Die Rollen sind 2 m breit, bezahlt wird die ganze Breite.
const ROLLE=2,LAENGE=3.2; // Länge in Metern: Philipp schätzt 1,60 x 3 m, dazu 20 cm zum Zuschneiden
const BOEDEN=[['alt','Alter Boden','bleibt, wie er ist'],
['sherwood','Togo Sherwood blond','Dielen 25 x 133 cm, 2 m breit',11.95,'https://www.hornbach.de/p/pvc-boden-togo-holzdielenoptik-sherwood-blond-fb2013-dielen-25x133-cm-200-cm-breit-meterware/10478777/'],
['helsinki','Helsinki beige','Dielen 16,6 x 100 cm, 2 m breit',8.95,'https://www.hornbach.de/p/pvc-boden-helsinki-holzdielenoptik-beige-fb536-dielen-16-6x100-cm-200-cm-breit-meterware/10557810/'],
['jackson','Jackson Sweet Oak','Dielen 18 x 150 cm, 2 m breit',12.95,'https://www.hornbach.de/p/pvc-boden-jackson-holzdielenoptik-sweet-oak-fb627m-dielen-18x150-cm-200-cm-breit-meterware/10452437/'],
['terni','Terni grau','Dielen 20 x 150 cm, 2 m breit',11.95,'https://www.hornbach.de/p/pvc-boden-terni-holzdielenoptik-grau-fb592-dielen-20x150-cm-200-cm-breit-meterware/10580380/'],
['fisch','Terni Fischgrät','Stäbe 8 x 24 cm, 2 m breit',11.95,'https://www.hornbach.de/p/pvc-boden-terni-fischgraet-optik-braun-fb585-dielen-8x24-cm-200-cm-breit-meterware/10580374/'],
['whiteoak','Sherwood White Oak','Helles Beige, nur im Bauhaus-Markt, 2 m breit',12.95,'https://www.bauhaus.info/vinyl-auslegeware/beauflor-pvc-boden-meterware-sherwood/p/22723693'],
['agedoak','Novo Aged Oak grau','2,4 mm dick, nur im Bauhaus-Markt, 2 m breit',9.95,'https://www.bauhaus.info/vinyl-auslegeware/pvc-bodenbelag-meterware-novo/p/26990958'],
['antique','Atlantic Antique Oak','1,9 mm dick, nur im Bauhaus-Markt, 2 m breit',8.49,'https://www.bauhaus.info/vinyl-auslegeware/beauflor-pvc-boden-meterware-atlantic/p/26983967'],
['taipeh','Taipeh Stabparkett hell','2,8 mm dick, toom, Preis von Oktober, 2 m breit',11.99,'https://toom.de/p/cv-bodenbelag-taipeh-meterware-stabparkettoptik-hell-breite-2-m/10451997']];

// Spülen und Wasserhähne: Schlüssel, Name, Hinweis, Preis, Link, Farbe für das Muster. Solange nur „alt“ drinsteht, zeigt das Tool keinen Reiter dafür.
const SPUELEN=[['alt','Deine Spüle','bleibt, wie sie ist'],
['rigil','Centa Rigil Edelstahl','außen 86 x 43,5 cm, mit Hahnloch, Hornbach',39.95,'https://www.hornbach.de/p/centa-spuele-rigil-860-x-435-mm-edelstahl/12209466/',SILBER],
['cascadaweiss','Cascada 40 Granit weiß','außen 86 x 43,5 cm, Siphon dabei, Kaufland. Vor dem Kauf prüfen, ob das Becken rechts geht',133.89,'https://www.kaufland.de/product/551289763/','linear-gradient(#f6f5f2,#e3e1dc)'],
['cascadaschwarz','Cascada 40 Granit schwarz','außen 86 x 43,5 cm, Siphon dabei, Kaufland. Vor dem Kauf prüfen, ob das Becken rechts geht',151.89,'https://www.kaufland.de/product/551285732/','linear-gradient(#2b2b2c,#1a1a1b)'],
['cascadagrau','Cascada 40 Granit grau','außen 86 x 43,5 cm, Siphon dabei, Kaufland. Vor dem Kauf prüfen, ob das Becken rechts geht',152.1,'https://www.kaufland.de/product/551287094/','linear-gradient(#75777a,#616366)']];
const HAEHNE=[['alt','Dein Wasserhahn','bleibt, wie er ist'],
['concetto','Grohe Concetto chrom','Niederdruck, 36 cm hoch, Auslauf ausziehbar, nur über den Hornbach-Markt bestellbar',223.5,'https://www.hornbach.de/p/grohe-niederdruckarmatur-concetto-chrom-31212003/10020492/','linear-gradient(#fafafa,#8f9294 45%,#dfe1e2 60%,#74777a)'],
['tiber','Series Tiber schwarz matt','Niederdruck, 40 cm hoch, flexibler Auslauf, Hornbach',99,'https://www.hornbach.de/p/series-kuechenarmatur-flexibel-niederdruckarmatur-tiber-schwarz-matt/12241933/',SCHWARZ],
['kalani','Lenz Kalani chrom','Niederdruck, 43,6 cm hoch, Brause abnehmbar, toom',119.99,'https://toom.de/p/niederdruck-kuechenarmatur-kalani-herausziehbar-chromfarben-436-cm/5400806','linear-gradient(#fafafa,#8f9294 45%,#dfe1e2 60%,#74777a)'],
['ilma','KEO Ilma chrom','Niederdruck, 44,2 cm hoch, Brause abnehmbar, Hornbach',109,'https://www.hornbach.de/p/keo-kuechenarmatur-niederdruckarmatur-mit-brause-flexibel-ilma-chrom/12241919/','linear-gradient(#fafafa,#8f9294 45%,#dfe1e2 60%,#74777a)'],
['nova','Lenz Nova schwarz matt','Niederdruck, Brause abnehmbar, Bauhaus. Farbe vor dem Kauf prüfen',99.95,'https://www.bauhaus.info/spueltischarmaturen/lenz-spueltischarmatur-nova/p/32605000',SCHWARZ]];
