// Alle Artikel des Farbtools an einer Stelle. Preise, Links und Texte hier ändern.
// Die Reihenfolge steckt in geteilten Links: Neues nur hinten anhängen, Altes nicht löschen.
const STAND='28.12.2026';

// Lack: Name und Farbwert, dazu Preis je Liter. Laut Shop reicht 1 Liter für etwa 10 m² bei zwei Anstrichen.
const TOENE='Weiß mit Schmelz eef0ec,Beige mit Kaschmir ddd8d4,Beige mit Sand d8c5b7,Grau mit Leinen cbc2bb,Blau mit Nebel 899baa,Blau mit Nacht 34526e,Grün mit Salbei bbc5b4,Grün mit Wald 335348,Braun mit Terrakotta bc7a60,Grau mit Schwarz 5a6264';
const FARBEN=[['original','Wie jetzt',null],...TOENE.split(',').map(t=>{const n=t.slice(0,-7);return[n.toLowerCase().replace(/[äöüß ]/g,c=>({ä:'ae',ö:'oe',ü:'ue',ß:'ss',' ':'-'})[c]),n,'#'+t.slice(-6)]})];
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
['schwarz','Deine in Schwarz matt',SCHWARZ,'schwarz','Sprühlack Maston ONE matt, RAL 9005, 400 ml',9.95,'https://www.hornbach.de/p/spruehlack-maston-one-matt-schwarz-400-ml/6005600/']];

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
['fisch','Terni Fischgrät','Stäbe 8 x 24 cm, 2 m breit',11.95,'https://www.hornbach.de/p/pvc-boden-terni-fischgraet-optik-braun-fb585-dielen-8x24-cm-200-cm-breit-meterware/10580374/']];

// Spülen und Wasserhähne: Schlüssel, Name, Hinweis, Preis, Link, Farbe für das Muster. Solange nur „alt“ drinsteht, zeigt das Tool keinen Reiter dafür.
const SPUELEN=[['alt','Deine Spüle','bleibt, wie sie ist']];
const HAEHNE=[['alt','Dein Wasserhahn','bleibt, wie er ist']];
