/* Kilowatek: katalog urządzeń i stawki.
   [id, nazwa, ikona, miejsce, tryb, moc W, praca (jaka część mocy średnio), czuwanie W, ile, kWh na raz, dni w tyg., miesięcy w roku, można przesunąć na tańsze godziny, inne nazwy]
   tryb: h = godziny dziennie, c = razy w tygodniu (kWh na raz), r = kWh na rok (z etykiety).
   Wartości są typowe i szacunkowe. */
window.KATALOG = [
["lodowka","Lodówka","lodowka","Kuchnia","r",0,1,0,250,0,7,12,0,"lodowk chlodziark"],
["zamrazarka","Zamrażarka","zamrazarka","Kuchnia","r",0,1,0,220,0,7,12,0,"zamrazark"],
["plyta","Płyta indukcyjna","plyta","Kuchnia","h",7200,.25,1,1,0,7,12,0,"plyt indukcj gotowan"],
["kuchenka","Kuchenka elektryczna","plyta","Kuchnia","h",7000,.3,0,1,0,7,12,0,"kuchenk ceramiczn"],
["piekarnik","Piekarnik","piekarnik","Kuchnia","h",2500,.45,1,1,0,3,12,0,"piekarnik"],
["mikrofala","Mikrofalówka","mikrofala","Kuchnia","h",1200,1,1,.15,0,7,12,0,"mikrofal"],
["czajnik","Czajnik elektryczny","czajnik","Kuchnia","c",2000,1,0,28,.11,7,12,0,"czajnik"],
["ekspres","Ekspres do kawy","ekspres","Kuchnia","c",1450,1,.5,21,.05,7,12,0,"ekspres kawiark"],
["zmywarka","Zmywarka","zmywarka","Kuchnia","c",2000,1,.5,5,.85,7,12,1,"zmywark"],
["okap","Okap kuchenny","okap","Kuchnia","h",150,1,0,.75,0,7,12,0,"okap"],
["frytkownica","Frytkownica powietrzna","piekarnik","Kuchnia","h",1500,.6,.5,.5,0,4,12,0,"frytkownic airfryer fryer"],
["toster","Toster","mikrofala","Kuchnia","h",900,1,0,.1,0,5,12,0,"toster opiekacz"],
["robot","Robot kuchenny","ekspres","Kuchnia","h",800,.6,.5,.3,0,3,12,0,"thermomix blender mikser kuchenny"],
["pralka","Pralka","pralka","Łazienka","c",2000,1,.5,4,.7,7,12,1,"pralk"],
["suszarka","Suszarka do ubrań","suszarka","Łazienka","c",900,1,.5,3,1.6,7,12,1,"suszark"],
["bojler","Bojler elektryczny","bojler","Łazienka","r",2000,1,0,1400,0,7,12,1,"bojler terma"],
["przeplywowy","Podgrzewacz przepływowy","bojler","Łazienka","h",18000,1,0,.25,0,7,12,0,"przeplyw podgrzewacz"],
["wlosy","Suszarka do włosów","wlosy","Łazienka","h",1800,1,0,.15,0,5,12,0,"wlos lokowk prostownic"],
["telewizor","Telewizor","telewizor","Salon","h",100,1,.5,4,0,7,12,0,"telewizor tv"],
["dekoder","Dekoder TV","router","Salon","h",12,1,9,4,0,7,12,0,"dekoder"],
["konsola","Konsola do gier","konsola","Salon","h",150,1,1,1,0,7,12,0,"konsol playstation xbox"],
["glosnik","Soundbar lub wieża","glosnik","Salon","h",30,1,.5,3,0,7,12,0,"soundbar wiez glosnik kino"],
["komputer","Komputer stacjonarny","komputer","Biurko","h",200,1,2,3,0,7,12,0,"komputer pecet stacjonarn"],
["laptop","Laptop","laptop","Biurko","h",45,1,.5,4,0,7,12,0,"laptop notebook"],
["monitor","Monitor","telewizor","Biurko","h",30,1,.5,4,0,7,12,0,"monitor"],
["drukarka","Drukarka","drukarka","Biurko","h",20,1,3,.1,0,7,12,0,"drukark"],
["router","Router Wi-Fi","router","Biurko","h",10,1,0,24,0,7,12,0,"router wifi modem internet"],
["telefon","Ładowarka telefonu","telefon","Biurko","h",10,1,.1,2,0,7,12,0,"ladowark telefon tablet"],
["led","Żarówki LED","zarowka","Cały dom","h",8,1,0,4,0,7,12,0,"led zarow oswietlen swiatl lamp"],
["zarowka","Stare żarówki lub halogeny","zarowka","Cały dom","h",50,1,0,3,0,7,12,0,"halogen star"],
["zelazko","Żelazko","zelazko","Cały dom","h",2400,.5,0,1,0,2,12,0,"zelazk parownic prasowan"],
["odkurzacz","Odkurzacz","odkurzacz","Cały dom","h",800,1,0,.5,0,3,12,0,"odkurzacz"],
["klimatyzator","Klimatyzator","klima","Cały dom","h",1000,.6,2,6,0,7,2,0,"klimat"],
["grzejnik","Grzejnik elektryczny","grzejnik","Cały dom","h",2000,.6,0,4,0,7,4,0,"grzejnik farelk olejak termowentylator piecyk"],
["podloga","Podłogówka elektryczna","grzejnik","Cały dom","h",800,.4,1,6,0,7,6,0,"podlog mat"],
["wentylator","Wentylator","klima","Cały dom","h",45,1,0,6,0,7,3,0,"wentylator wiatrak"],
["oczyszczacz","Oczyszczacz powietrza","glosnik","Cały dom","h",40,1,1,8,0,7,6,0,"oczyszczacz"],
["osuszacz","Osuszacz powietrza","glosnik","Cały dom","h",250,1,.5,8,0,7,6,0,"osuszacz"],
["akwarium","Akwarium","akwarium","Cały dom","h",60,1,0,14,0,7,12,0,"akwari"],
["piec","Piec CO (sterownik, podajnik)","grzejnik","Garaż i ogród","h",80,.6,5,24,0,7,7,0,"piec kociol sterownik podajnik"],
["pompaco","Pompa obiegowa CO","pompa","Garaż i ogród","h",25,1,0,24,0,7,8,0,"obiegow"],
["pompaciepla","Pompa ciepła","pompa","Garaż i ogród","r",0,1,0,3500,0,7,12,0,"pomp ciepl"],
["hydrofor","Hydrofor","pompa","Garaż i ogród","h",1000,1,0,.5,0,7,12,0,"hydrofor studni"],
["brama","Brama garażowa","brama","Garaż i ogród","h",300,1,4,.05,0,7,12,0,"bram"],
["auto","Samochód elektryczny","auto","Garaż i ogród","r",0,1,0,2200,0,7,12,1,"samochod aut elektryk"],
["hulajnoga","Rower lub hulajnoga","auto","Garaż i ogród","c",0,1,0,3,.45,7,12,1,"rower hulajnog"],
["kosiarka","Kosiarka","odkurzacz","Garaż i ogród","h",1500,.7,0,1,0,1,6,0,"kosiark"],
["kamery","Kamery i alarm","kamera","Garaż i ogród","h",15,1,0,24,0,7,12,0,"kamer monitoring alarm"],
["inne","Inne urządzenie","wtyczka","Cały dom","h",100,1,0,1,0,7,12,0,""]
];
/* Stawki NETTO dla PGE (obszar Radomska). Raz w roku, w grudniu, dopisz nowy rok.
   Sprawdzone 25.12.2026 w dwóch niezależnych zestawieniach oraz komunikatach o decyzjach URE. e = energia, d = dystrybucja, [droższa, tańsza] */
window.STAWKI = {
  2026: { e: { G11: [.4982, .4982], G12: [.5656, .3718], G12w: [.5821, .4235] }, d: { G11: [.3469, .3469], G12: [.4014, .0765], G12w: [.4276, .0845] }, s: { G11: [5.50, 9.98], G12: [8.50, 14.40], G12w: [9.15, 14.98] }, kwh: .005 + .0332 + .0073 + .0030, ab: 4.59, moc: [4.29, 10.31, 17.18, 24.05] },
  2027: { e: { G11: [.4982, .4982], G12: [.5656, .3718], G12w: [.5821, .4235] }, d: { G11: [.3375, .3375], G12: [.3905, .0744], G12w: [.4160, .0822] }, s: { G11: [6.21, 11.26], G12: [9.59, 16.25], G12w: [10.32, 16.90] }, kwh: .005 + .0358 + .0064 + .00341, ab: 4.59, moc: [4.29, 10.31, 17.18, 24.05] }
};
window.VAT = 1.23;
/* Kategorie na wykresie: [id, nazwa, kolor, ikona, urządzenia] */
window.KATEGORIE = [
["ogrz","Ogrzewanie","#d9482b","grzejnik","grzejnik podloga piec pompaco pompaciepla"],
["woda","Ciepła woda","#1f8fd1","bojler","bojler przeplywowy"],
["gotow","Gotowanie","#ef9a1a","plyta","plyta kuchenka piekarnik mikrofala czajnik ekspres okap frytkownica toster robot"],
["chlod","Lodówka i zamrażarka","#27b3a5","lodowka","lodowka zamrazarka"],
["pranie","Pranie i zmywanie","#7a5bd0","pralka","pralka suszarka zmywarka zelazko"],
["swiatlo","Oświetlenie","#e5c400","zarowka","led zarowka"],
["biuro","Biuro i kamery","#2b5fc4","komputer","komputer laptop monitor drukarka router telefon kamery"],
["tv","Telewizor i rozrywka","#c7428f","telewizor","telewizor dekoder konsola glosnik"],
["auto","Samochód i rower","#4f8f2f","auto","auto hulajnoga"],
["inne","Pozostałe","#8a6a4f","wtyczka",""]
];
