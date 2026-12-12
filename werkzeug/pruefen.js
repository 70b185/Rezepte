#!/usr/bin/env node
/* Prüft rezepte.json und naehrwerte.json. Aufruf im Hauptordner: node werkzeug/pruefen.js
   Meldet doppelte Kennungen, fehlende Pflichtfelder, unbekannte Werte und Zutaten ohne Nährwert. */
const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'..');
const lies=f=>JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));
const R=lies('rezepte.json').rezepte,N=lies('naehrwerte.json').naehrwerte;
const MAHL=['Frühstück','Suppe','Hauptgericht','Beilage','Abendessen','Jause','Nachspeise'];
const ABT=['Gemüse & Obst','Fleisch & Fisch','Kühlregal','Vorrat','Tiefkühl','Brot'];
const STUFEN=['7','6.5','6','5','4','3'],ART=['eigen','freie-quelle','nach-vorbild'];
const FEST=['g','ml','kg','l','EL','TL','Prise','Dose','Pkg'];
const ohneBild=[],hinweise=[],fehler=[],m=(r,t)=>fehler.push((r.id||'?')+': '+t),ids=new Set();
for(const r of R){
  for(const f of ['id','titel','mahlzeit','minuten','portionen','zutaten','schritte','eigenschaften','enthaelt','konsistenz','quelle'])if(r[f]==null)m(r,'Feld '+f+' fehlt');
  if(ids.has(r.id))m(r,'Kennung doppelt');ids.add(r.id);
  if(!MAHL.includes(r.mahlzeit))m(r,'unbekannte Mahlzeit '+r.mahlzeit);
  if(!(r.schritte||[]).length)m(r,'keine Schritte');
  if(r.bild){for(const o of ['bilder','bilder/klein'])if(!fs.existsSync(path.join(dir,o,r.bild)))m(r,'Bild fehlt: '+o+'/'+r.bild)}else ohneBild.push(r.id);
  const st=Object.keys(r.konsistenz||{});if(!st.length)m(r,'keine Konsistenzstufe');
  for(const s of st)if(!STUFEN.includes(s))m(r,'unbekannte Stufe '+s);
  if(r.quelle){if(!ART.includes(r.quelle.art))m(r,'unbekannte Quellenart');if(r.quelle.art!=='eigen'&&(!r.quelle.text||!r.quelle.link))m(r,'Quelle ohne Text oder Link')}
  for(const z of r.zutaten||[]){
    if(typeof z.menge!=='number'||!z.einheit||!z.name)m(r,'Zutat unvollständig: '+JSON.stringify(z));
    if(!ABT.includes(z.abteilung))m(r,'unbekannte Abteilung bei '+z.name);
    const n=N.find(x=>String(z.name).toLowerCase().startsWith(x.name));
    if(!n)m(r,'kein Nährwert für „'+z.name+'“');
    else if(!FEST.includes(z.einheit)&&n.grammJeStueck==null&&n.kcal>0)m(r,'„'+z.name+'“ in '+z.einheit+', aber ohne grammJeStueck bei „'+n.name+'“');
  }
}
N.forEach((n,i)=>{if(n.name!==n.name.toLowerCase())fehler.push('Nährwert „'+n.name+'“: Name muss kleingeschrieben sein');
  const v=N.slice(0,i).find(x=>n.name.startsWith(x.name));if(v)hinweise.push('Nährwert „'+n.name+'“ wird nie erreicht, weil „'+v.name+'“ davor steht')});
console.log(R.length+' Rezepte, '+N.length+' Nährwerte geprüft.');
if(ohneBild.length)hinweise.push(ohneBild.length+' Rezepte ohne Bild (zeigen die Zeichnung): '+ohneBild.join(', '));
if(hinweise.length)console.log(hinweise.length+' Hinweise (kein Fehler):\n'+hinweise.join('\n'));
if(fehler.length){console.log(fehler.length+' Meldungen:\n'+fehler.join('\n'));process.exit(1)}console.log('Alles in Ordnung.');
