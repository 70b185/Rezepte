/* Rezeptkiste: Reiter „Inhaltsstoffe“ und „Ernährungstipps“. Eigene Texte (CC0). Daten in wissen-daten.js. */
(()=>{
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KL={F:'Farbstoff',K:'Konservierungsstoff',A:'Antioxidationsmittel',S:'Säuerungsmittel, Säureregulator',V:'Verdickungs- und Geliermittel',E:'Emulgator',T:'Stabilisator, Trennmittel und Sonstige',G:'Geschmacksverstärker',Z:'Süßungsmittel',U:'Überzugsmittel',X:'Gas (Schutz- und Treibgas)',M:'Modifizierte Stärke'};
const GR={H:'Hauptnährstoff',V:'Vitamin',M:'Mineralstoff',W:'Weiterer Inhaltsstoff'};
const HW={azo:'Auf der Packung muss stehen: „Kann Aktivität und Aufmerksamkeit bei Kindern beeinträchtigen.“',lax:'Kann in größeren Mengen abführend wirken und blähen.',sulf:'Zählt zu den Sulfiten (Allergen O). Kann bei empfindlichen Menschen, vor allem mit Asthma, Beschwerden auslösen.',phos:'Phosphatzusätze nimmt der Körper fast vollständig auf. Menschen mit Nierenerkrankung sollen sie sparsam essen.',tier:'Tierischer Herkunft, nicht vegetarisch.',al:'Enthält Aluminium und ist deshalb nur für wenige Lebensmittel erlaubt.',dys:'Steckt auch in Andickungsmitteln für Getränke und Speisen bei Schluckstörungen.',weg:'In der EU nicht mehr zugelassen.'};
const hw=h=>h.replace(/@(\w+)/g,(m,k)=>HW[k]||m).trim();
const lines=t=>(t||'').trim().split('\n').map(l=>l.split('|'));
let D=null;
function data(){
  if(D)return D;
  const z=lines(window.WISSEN_E).map(([n,t,k,x,h='',w=''])=>({e:n,t,g:'z',k,kn:KL[k],x,h:hw(h),off:h.includes('@weg'),w}));
  const n=lines(window.WISSEN_N).map(([t,k,x,in_,h='',w=''])=>({t,g:'n',k,kn:GR[k],x,in_,h,w}));
  for(const d of [...z,...n])d.s=(d.t+' '+d.kn+' '+d.w+' '+d.x+' '+(d.in_||'')+' '+d.h).toLowerCase();
  return D=[...n,...z];
}
const S={g:'',k:''};
function list(){
  const raw=$('#isq').value.trim().toLowerCase();
  const m=raw.replace(/[\s\-.]/g,'').match(/^e?(\d{1,4}[a-z]?)$/);
  const words=raw.split(/\s+/).filter(Boolean);
  let r=data().filter(d=>(!S.g||d.g===S.g)&&(!S.k||(d.g==='z'&&d.k===S.k)));
  if(m){const q=m[1];r=r.filter(d=>d.e&&d.e.startsWith(q)).sort((a,b)=>(a.e!==q)-(b.e!==q))}
  else if(words.length){const hit=(d,w)=>w.length>2?d.s.includes(w):(' '+d.s.replace(/[^a-zäöüß0-9]+/g,' ')+' ').includes(' '+w+' ');r=r.filter(d=>words.every(w=>hit(d,w)));const f=d=>{const t=d.t.toLowerCase();return t.includes(raw)?0:t.includes(words[0])?1:2};r.sort((a,b)=>f(a)-f(b))}
  $('#iscount').textContent=r.length===1?'1 Eintrag':r.length+' Einträge';
  $('#islist').innerHTML=r.map(d=>`<article class="is${d.off?' off':''}"><div class="ish">${d.e?`<span class="enr">E ${esc(d.e)}</span>`:''}<h3>${esc(d.t)}</h3><span class="tag${d.g==='n'?' a':''}">${esc(d.kn)}</span></div><p>${esc(d.x)}</p>${d.in_?`<p class="isin"><b>Steckt in:</b> ${esc(d.in_)}</p>`:''}${d.h?`<p class="ishw">${esc(d.h)}</p>`:''}</article>`).join('')||'<div class="empty">Nichts gefunden. Probier es mit einem anderen Wort oder nur mit der Nummer, zum Beispiel „330“.</div>';
  document.querySelectorAll('[data-isg]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.isg===S.g));
  $('#isk').hidden=S.g==='n';
}
function inhalt(el){
  el.innerHTML=`<div class="sect"><h2>Inhaltsstoffe</h2><span id="iscount"></span></div>
  <p style="max-width:760px">Was steckt hinter den Namen und E-Nummern auf der Zutatenliste? Hier findest du alle Zusatzstoffe, die in der EU zugelassen sind, und die wichtigsten Nährstoffe, jeweils mit einer kurzen Erklärung.</p>
  <div class="isbar"><input id="isq" type="search" placeholder="Name oder E-Nummer, z. B. E 330" aria-label="Inhaltsstoff oder E-Nummer suchen">
  <select id="isk" aria-label="Klasse der Zusatzstoffe"><option value="">Alle Klassen</option>${Object.entries(KL).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></div>
  <div class="chips" style="margin:10px 0 16px"><button class="chip" data-isg="">Alle</button><button class="chip" data-isg="n">Nährstoffe und Inhaltsstoffe</button><button class="chip" data-isg="z">Zusatzstoffe (E-Nummern)</button></div>
  <div class="islist" id="islist"></div>
  <div class="src" style="max-width:760px">
  <p><b>Gut zu wissen:</b> Eine E-Nummer bedeutet, dass der Stoff in der EU geprüft und zugelassen ist. Viele kommen auch in der Natur vor (E 300 ist Vitamin C, E 330 Citronensäure, E 440 Pektin). Für die meisten gibt es Höchstmengen, und viele sind nur für bestimmte Lebensmittel erlaubt. Auf der Packung steht immer die Klasse und dazu der Name oder die Nummer, zum Beispiel „Säuerungsmittel Citronensäure“ oder „Säuerungsmittel E 330“.</p>
  <p>Quellen: Nummern und Namen nach der EU-Liste der Lebensmittelzusatzstoffe (<a href="https://eur-lex.europa.eu/eli/reg/2008/1333/2020-07-02/deu" target="_blank" rel="noopener">Verordnung (EG) Nr. 1333/2008</a>, Anhang II, und Verordnung (EU) Nr. 231/2012), Stand Dezember 2026. Verbindlich ist die <a href="https://food.ec.europa.eu/food-safety/food-improvement-agents/additives/database_en" target="_blank" rel="noopener">Zusatzstoff-Datenbank der EU-Kommission</a>. Richtwerte für Nährstoffe nach den Referenzwerten von DGE und ÖGE (D-A-CH) und den <a href="https://www.ages.at/mensch/ernaehrung-lebensmittel/ernaehrungsempfehlungen/oesterreichische-ernaehrungsempfehlungen" target="_blank" rel="noopener">Österreichischen Ernährungsempfehlungen</a>. Die Kurztexte sind eigene Texte der Rezeptkiste (frei nutzbar, CC0). Sie ersetzen keine ärztliche oder diätologische Beratung.</p></div>`;
  $('#isq').addEventListener('input',list);
  $('#isk').addEventListener('change',e=>{S.k=e.target.value;if(S.k)S.g='z';list()});
  el.addEventListener('click',e=>{const b=e.target.closest('[data-isg]');if(!b)return;S.g=b.dataset.isg;if(S.g==='n'){S.k='';$('#isk').value=''}list()});
  list();
}
const TELLER=`<svg viewBox="0 0 320 320" role="img" aria-label="Teller: die Hälfte Gemüse und Obst, ein Viertel Getreide und Erdäpfel, ein Viertel Eiweiß"><circle cx="160" cy="160" r="156" fill="#fff" stroke="#d9cfc6" stroke-width="3"/><path d="M160 160V22A138 138 0 0 0 160 298Z" fill="#7fb069"/><path d="M160 160V22A138 138 0 0 1 298 160Z" fill="#e6b655"/><path d="M160 160H298A138 138 0 0 1 160 298Z" fill="#d9825f"/><path d="M160 22V298M160 160H298" stroke="#fff" stroke-width="5"/><g font-family="Nunito,Segoe UI,sans-serif" font-weight="700" fill="#1f1a17" text-anchor="middle"><text x="92" y="150" font-size="27">Gemüse</text><text x="92" y="178" font-size="27">und Obst</text><text x="92" y="202" font-size="17" font-weight="600">die Hälfte</text><text x="222" y="98" font-size="21">Getreide,</text><text x="222" y="120" font-size="21">Erdäpfel</text><text x="222" y="139" font-size="15" font-weight="600">ein Viertel</text><text x="220" y="214" font-size="21">Eiweiß</text><text x="220" y="233" font-size="15" font-weight="600">ein Viertel</text></g></svg>`;
const TORTE=`<svg viewBox="0 0 320 320" role="img" aria-label="Tortendiagramm: Von der Energie eines Tages kommen rund 55 Prozent aus Kohlenhydraten, höchstens 30 Prozent aus Fett und rund 15 Prozent aus Eiweiß"><circle cx="160" cy="160" r="156" fill="#fff" stroke="#d9cfc6" stroke-width="3"/><path d="M160 160V22A138 138 0 1 1 117.4 291.2Z" fill="#e6b655"/><path d="M160 160L117.4 291.2A138 138 0 0 1 48.4 78.9Z" fill="#9dbfd0"/><path d="M160 160L48.4 78.9A138 138 0 0 1 160 22Z" fill="#d9825f"/><path d="M160 22V160L117.4 291.2M160 160L48.4 78.9" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><g font-family="Nunito,Segoe UI,sans-serif" font-weight="700" fill="#1f1a17" text-anchor="middle"><text x="230" y="160" font-size="25">Kohlen-</text><text x="230" y="187" font-size="25">hydrate</text><text x="230" y="211" font-size="17" font-weight="600">rund 55 %</text><text x="88" y="186" font-size="24">Fett</text><text x="88" y="208" font-size="16" font-weight="600">höchstens 30 %</text><text x="120" y="76" font-size="19">Eiweiß</text><text x="122" y="95" font-size="14" font-weight="600">rund 15 %</text></g></svg>`;
const TIPPS=`<div class="sect"><h2>Ernährungstipps</h2></div>
<p style="max-width:760px">Das Wichtigste über gesundes Essen in Kürze, und wie man daraus ein gutes Gericht für drei Personen zusammenstellt. Die Tipps folgen den Österreichischen Ernährungsempfehlungen und sind für die Alltagsküche einer Wohngruppe geschrieben.</p>
<nav class="chips tnav" aria-label="Abschnitte"><a class="chip" href="#t-teller">Der Teller</a><a class="chip" href="#t-woche">Tag und Woche</a><a class="chip" href="#t-energie">Energie-Aufteilung</a><a class="chip" href="#t-kh">Kohlenhydrate</a><a class="chip" href="#t-naehr">Nährstoffe</a><a class="chip" href="#t-gericht">Gericht bauen</a><a class="chip" href="#t-verd">Gut verdaulich</a><a class="chip" href="#t-wenig">Wenn jemand wenig isst</a><a class="chip" href="#t-schluck">Breikost</a><a class="chip" href="#t-alltag">Häufige Themen</a><a class="chip" href="#t-kueche">Küchenpraxis</a></nav>
<div class="tips">

<section class="tip" id="t-teller"><h3>Der gesunde Teller</h3><div class="tcols"><div class="teller">${TELLER}</div><div>
<p>Die einfachste Regel braucht keine Waage, nur den Blick auf den Teller:</p>
<ul><li><b>Die Hälfte Gemüse und Obst.</b> Gegart, als Salat oder als Suppe vorweg. Mehr Gemüse als Obst.</li>
<li><b>Ein Viertel Getreide oder Erdäpfel.</b> Nudeln, Reis, Brot, Knödel, Polenta, Erdäpfel. Vollkorn, so oft es vertragen wird.</li>
<li><b>Ein Viertel Eiweiß.</b> Hülsenfrüchte, Ei, Topfen, Joghurt, Käse, Fisch, Fleisch oder Tofu. Öfter pflanzlich als tierisch.</li>
<li><b>Dazu</b> ein Esslöffel gutes Öl pro Person und ein Glas Wasser.</li></ul>
<p>Der Teller muss nicht bei jeder Mahlzeit stimmen. Es reicht, wenn es über den Tag passt: Gab es mittags Grießkoch, gehört abends Gemüse und Eiweiß auf den Tisch.</p></div></div></section>

<section class="tip" id="t-woche"><h3>Was am Tag und in der Woche dazugehört</h3>
<div class="nwwrap"><table class="nw tw"><thead><tr><th>Lebensmittel</th><th>Wie oft</th><th>Eine Portion ist</th></tr></thead><tbody>
<tr><th>Getränke</th><td>mindestens 1,5 Liter am Tag</td><td>Wasser, ungesüßter Tee, stark verdünnter Saft</td></tr>
<tr><th>Gemüse und Obst</th><td>5 Portionen am Tag, davon 3 Gemüse</td><td>200 bis 300 g gegartes Gemüse, 100 bis 200 g Rohkost, 75 bis 100 g Salat, 125 bis 150 g Obst</td></tr>
<tr><th>Getreide und Erdäpfel</th><td>4 Portionen am Tag</td><td>50 bis 70 g Brot, 65 bis 80 g rohe Nudeln, 150 bis 180 g gekochter Reis, 200 bis 250 g Erdäpfel</td></tr>
<tr><th>Milchprodukte</th><td>2 Portionen am Tag</td><td>200 ml Milch, 150 bis 200 g Joghurt oder Topfen, 50 bis 60 g Käse</td></tr>
<tr><th>Öle, Nüsse, Samen</th><td>2 Portionen am Tag</td><td>1 Esslöffel Öl, 2 Esslöffel Nüsse oder Kerne</td></tr>
<tr><th>Hülsenfrüchte</th><td>mindestens 3-mal in der Woche</td><td>125 g gekocht (Linsen, Bohnen, Kichererbsen, Erbsen), 80 g Tofu</td></tr>
<tr><th>Fisch</th><td>1-mal in der Woche</td><td>130 bis 150 g</td></tr>
<tr><th>Fleisch und Wurst</th><td>1-mal in der Woche, höchstens noch eine weitere Portion Fisch oder Fleisch</td><td>150 g mageres Fleisch oder 3 dünne Scheiben magere Wurst</td></tr>
<tr><th>Eier</th><td>bis zu 3 in der Woche</td><td>1 Ei</td></tr>
<tr><th>Süßes, Salziges, Limonaden</th><td>selten</td><td>eine kleine Handvoll</td></tr>
</tbody></table></div>
<p class="src">Nach den Österreichischen Ernährungsempfehlungen (2024) für Erwachsene mit Mischkost. Wer ohne Fleisch und Fisch isst, nimmt eine Portion Getreide und eine Portion Milchprodukte mehr, Hülsenfrüchte mindestens 4-mal und bis zu 4 Eier in der Woche. Die Mengen sind Richtwerte. Wer klein ist, sich wenig bewegt oder älter ist, braucht kleinere Portionen.</p></section>

<section class="tip" id="t-energie"><h3>Woraus die Energie des Tages kommen soll</h3><div class="tcols"><div class="teller">${TORTE}</div><div>
<p>Kohlenhydrate, Fett und Eiweiß liefern die Energie. Über den ganzen Tag gerechnet gilt für Erwachsene als gute Aufteilung:</p>
<ul><li><b>Kohlenhydrate: mindestens die Hälfte der Energie.</b> Am besten aus Vollkorn, Erdäpfeln, Hülsenfrüchten, Gemüse und Obst. Zucker soll davon nur ein kleiner Teil sein.</li>
<li><b>Fett: höchstens 30 Prozent.</b> Vor allem aus Ölen, Nüssen und Fisch. Fett aus Wurst, Butter, Schlagobers und Backwaren (gesättigte Fette) höchstens ein Drittel davon.</li>
<li><b>Eiweiß: der Rest, etwa 10 bis 20 Prozent.</b> Empfohlen sind 0,8 g je kg Körpergewicht am Tag, ab 65 Jahren 1,0 g.</li></ul>
<p>Das Diagramm zeigt die <b>Energie</b>, nicht die Menge am Teller. Gemüse füllt den halben Teller, liefert aber wenig Energie. Deshalb passen beide Bilder zusammen.</p></div></div>
<div class="nwwrap"><table class="nw tw"><thead><tr><th>Bei 2.000 kcal am Tag</th><th>Anteil</th><th>Das sind etwa</th></tr></thead><tbody>
<tr><th>Kohlenhydrate</th><td>rund 55&nbsp;%</td><td>275 g</td></tr>
<tr><th>davon freier Zucker</th><td>unter 10&nbsp;%</td><td>bis 50&nbsp;g</td></tr>
<tr><th>Fett</th><td>höchstens 30&nbsp;%</td><td>65 g</td></tr>
<tr><th>davon gesättigte Fette</th><td>höchstens 10&nbsp;%</td><td>22 g</td></tr>
<tr><th>Eiweiß</th><td>rund 15&nbsp;%</td><td>75 g</td></tr>
<tr><th>Ballaststoffe</th><td>kaum Energie</td><td>30&nbsp;g oder mehr</td></tr>
</tbody></table></div>
<p class="src">Nach den Referenzwerten für die Nährstoffzufuhr von DGE und ÖGE (2024), nachzulesen im Gesundheitsportal gesundheit.gv.at unter <a href="https://www.gesundheit.gv.at/leben/ernaehrung/info/kohlenhydrate.html" target="_blank" rel="noopener">Kohlenhydrate</a>, <a href="https://www.gesundheit.gv.at/leben/ernaehrung/info/fette.html" target="_blank" rel="noopener">Fette</a> und <a href="https://www.gesundheit.gv.at/leben/ernaehrung/info/eiweiss.html" target="_blank" rel="noopener">Protein</a>. Für Eiweiß gibt es dort keinen Prozentwert, nur Gramm je kg Körpergewicht. Die 15 Prozent im Diagramm sind der Rest, der bei 55 Prozent Kohlenhydraten und 30 Prozent Fett übrig bleibt. Die Gramm sind selbst gerechnet (1 g Kohlenhydrate oder Eiweiß liefert 4 kcal, 1 g Fett 9 kcal). 2.000 kcal sind nur ein Rechenbeispiel. Es muss nicht jeder Tag genau stimmen.</p></section>

<section class="tip" id="t-kh"><h3>Kohlenhydrate genauer: Zucker, Stärke, Ballaststoffe</h3>
<p>Alle Kohlenhydrate sind aus denselben kleinen Zuckerbausteinen gebaut. Der Unterschied liegt in der Länge der Kette. Je länger die Kette, desto länger braucht der Körper zum Zerlegen und desto langsamer steigt der Blutzucker.</p>
<div class="ngrid khgrid">
<div><svg class="perl" viewBox="0 0 120 36" role="img" aria-label="ein Baustein"><g stroke-width="2" fill="none"></g><g fill="#e6b655" stroke-width="2"><circle cx="10" cy="18" r="7"/></g></svg><b>Einfachzucker</b><p>Ein einzelner Baustein. Schmeckt sehr süß und geht sofort ins Blut.</p><p><b>Dazu gehören:</b> Traubenzucker (Glukose, Dextrose) und Fruchtzucker (Fruktose).</p><p><b>Steckt in:</b> Obst, Fruchtsaft, Honig, Traubenzucker-Zuckerln, Limonaden und Süßwaren mit Glukose- oder Fruktosesirup.</p></div>
<div><svg class="perl" viewBox="0 0 120 36" role="img" aria-label="zwei verbundene Bausteine"><g stroke-width="2" fill="none"><path d="M10 18L30 18"/></g><g fill="#e6b655" stroke-width="2"><circle cx="10" cy="18" r="7"/><circle cx="30" cy="18" r="7"/></g></svg><b>Zweifachzucker</b><p>Zwei Bausteine. Schmeckt süß und wird rasch gespalten und geht schnell ins Blut.</p><p><b>Dazu gehören:</b> Haushaltszucker (Saccharose), Milchzucker (Laktose) und Malzzucker (Maltose).</p><p><b>Steckt in:</b> Zucker, Marmelade, Schokolade, Mehlspeisen, Limonaden, Fruchtjoghurt. Milchzucker in Milch, Joghurt und Buttermilch. Malzzucker in Malzgetränken und Bier.</p></div>
<div><svg class="perl" viewBox="0 0 120 36" role="img" aria-label="lange Kette aus vielen Bausteinen"><g stroke-width="2" fill="none"><path d="M10 18L30 18"/><path d="M30 18L50 18"/><path d="M50 18L70 18"/><path d="M70 18L90 18"/><path d="M90 18L110 18"/></g><g fill="#e6b655" stroke-width="2"><circle cx="10" cy="18" r="7"/><circle cx="30" cy="18" r="7"/><circle cx="50" cy="18" r="7"/><circle cx="70" cy="18" r="7"/><circle cx="90" cy="18" r="7"/><circle cx="110" cy="18" r="7"/></g></svg><b>Mehrfachzucker</b><p>Lange Ketten aus vielen Bausteinen. Schmecken nicht süß, werden langsam zerlegt und sättigen länger. Die wichtigste Form ist die Stärke.</p><p><b>Steckt in:</b> Brot, Nudeln, Reis, Haferflocken, Polenta, Grieß, Erdäpfeln, Linsen, Bohnen, Erbsen und Kichererbsen.</p></div>
<div><svg class="perl" viewBox="0 0 120 36" role="img" aria-label="verzweigte Kette aus vielen Bausteinen"><g stroke-width="2" fill="none"><path d="M10 26L30 26"/><path d="M30 26L50 26"/><path d="M50 26L70 26"/><path d="M70 26L90 26"/><path d="M90 26L110 26"/><path d="M30 26L40 9"/><path d="M70 26L80 9"/></g><g fill="#7fb069" stroke-width="2"><circle cx="10" cy="26" r="7"/><circle cx="30" cy="26" r="7"/><circle cx="50" cy="26" r="7"/><circle cx="70" cy="26" r="7"/><circle cx="90" cy="26" r="7"/><circle cx="110" cy="26" r="7"/><circle cx="40" cy="9" r="7"/><circle cx="80" cy="9" r="7"/></g></svg><b>Ballaststoffe</b><p>Verzweigte Ketten, die der Körper kaum verdauen kann. Sie liefern fast keine Energie, bremsen den Blutzucker, sättigen und halten den Darm in Schwung.</p><p><b>Stecken in:</b> Vollkornbrot, Haferflocken, Hülsenfrüchten, Gemüse, Obst mit Schale, Nüssen und Leinsamen.</p></div>
</div>
<p><b>Was heißt das in der Küche?</b></p>
<ul><li><b>Die langen Ketten sollen den Großteil ausmachen:</b> Brot, Erdäpfel, Nudeln, Reis und Hülsenfrüchte, möglichst oft als Vollkorn und mit Gemüse dazu.</li>
<li><b>Zucker ist nicht gleich Zucker.</b> Der Zucker in einem ganzen Apfel oder in Naturjoghurt kommt zusammen mit Ballaststoffen, Eiweiß und Vitaminen und zählt nicht zum „freien Zucker“. Gemeint ist damit alles, was zugesetzt wird, dazu Honig, Sirup und Fruchtsaft. Davon höchstens 50 g am Tag. Ein Glas Limonade (250 ml) hat schon rund 25 g.</li>
<li><b>Auf der Packung</b> steht bei den Nährwerten „Kohlenhydrate, davon Zucker“. Dieser Wert zählt alle Einfach- und Zweifachzucker zusammen, egal ob zugesetzt oder von Natur aus enthalten. In der Zutatenliste versteckt sich Zucker auch hinter Namen wie Glukosesirup, Dextrose, Fruktose, Maltose, Malzextrakt oder Süßmolkenpulver.</li>
<li><b>Weißmehl ist auch Stärke,</b> wird aber fast so schnell zerlegt wie Zucker, weil die Ballaststoffe fehlen. Semmeln und helle Nudeln sättigen deshalb kürzer als Vollkornbrot oder Linsen.</li>
<li><b>Süßes bleibt erlaubt.</b> Nach einer Mahlzeit gegessen, steigt der Blutzucker langsamer als bei Süßem auf leeren Magen.</li></ul>
<p>Einzelne Zuckerarten wie Laktose oder Fruktose kannst du im Reiter <a href="#inhaltsstoffe">Inhaltsstoffe</a> nachschlagen.</p>
<p class="src">Einteilung, Beispiele und Empfehlungen nach <a href="https://www.gesundheit.gv.at/leben/ernaehrung/info/kohlenhydrate.html" target="_blank" rel="noopener">gesundheit.gv.at, Kohlenhydrate</a> (Stand Juni 2025). Dort werden zu den Mehrfachzuckern auch kurze Ketten aus drei bis zehn Bausteinen gezählt, die vor allem in Hülsenfrüchten vorkommen. Der Zuckerwert für Limonade ist ein üblicher Richtwert (rund 10 g je 100 ml).</p></section>

<section class="tip" id="t-naehr"><h3>Die Nährstoffe kurz erklärt</h3>
<div class="ngrid">
<div><b>Energie</b><p>Wird in Kilokalorien (kcal) gemessen. Wie viel jemand braucht, hängt von Größe, Alter und Bewegung ab. Bleibt das Gewicht über Wochen gleich, passt die Menge.</p></div>
<div><b>Eiweiß</b><p>Baustoff für Muskeln, Haut und Abwehr. Richtwert 0,8 g je kg Körpergewicht am Tag, ab 65 Jahren 1,0 g. Für 70 kg sind das 56 bis 70 g. Am besten zu jeder Mahlzeit etwas.</p></div>
<div><b>Fett</b><p>Liefert viel Energie und trägt Geschmack und die Vitamine A, D, E, K. Günstig sind Öle, Nüsse und Fisch. Sparsam mit Wurst, Frittiertem und fetten Backwaren.</p></div>
<div><b>Kohlenhydrate</b><p>Die wichtigste Energiequelle. Vollkorn, Erdäpfel und Hülsenfrüchte sättigen lang. Zucker und Weißmehl gehen schnell ins Blut und halten kurz an.</p></div>
<div><b>Ballaststoffe</b><p>Pflanzenfasern für Darm und Sättigung, mindestens 30 g am Tag. Stecken in Vollkorn, Gemüse, Obst und Hülsenfrüchten. Brauchen genug Flüssigkeit.</p></div>
<div><b>Wasser</b><p>Mindestens 1,5 Liter am Tag. Zu wenig macht müde, verwirrt und fördert Verstopfung und Harnwegsinfekte.</p></div>
<div><b>Vitamine</b><p>Kleine Helfer, die der Körper nicht selbst bilden kann. Buntes Gemüse und Obst, Vollkorn und Milchprodukte decken fast alles. Kritisch sind oft Vitamin D, Folat und bei veganer Kost B12.</p></div>
<div><b>Mineralstoffe</b><p>Kalzium für die Knochen, Eisen fürs Blut, Jod für die Schilddrüse. Mit Salz sparsam umgehen, höchstens 6 g am Tag.</p></div>
</div>
<p>Mehr zu jedem einzelnen Stoff steht im Reiter <a href="#inhaltsstoffe">Inhaltsstoffe</a>. Die Werte der einzelnen Lebensmittel findest du unter <a href="#naehrwerte">Nährwerte</a>.</p></section>

<section class="tip" id="t-gericht"><h3>Ein Gericht für drei zusammenstellen</h3>
<ol class="steps">
<li><b>Mit dem Gemüse anfangen.</b> Was ist da, was hat Saison? Für drei Personen 600 bis 900 g. Tiefkühlgemüse zählt genauso und ist schon geputzt.</li>
<li><b>Eiweiß dazu.</b> Eine Möglichkeit wählen: 1½ Dosen Hülsenfrüchte (375 g abgetropft) oder 200 g getrocknete Linsen, 4 bis 6 Eier, 250 g Topfen, 250 g Tofu, 400 bis 450 g Fisch oder 450 g mageres Fleisch.</li>
<li><b>Die Sättigungsbeilage.</b> 600 bis 750 g Erdäpfel, 200 bis 240 g Nudeln, 180 g Reis, Hirse oder Polenta (roh gewogen) oder 3 bis 6 Scheiben Brot.</li>
<li><b>Fett und Geschmack.</b> 2 bis 3 Esslöffel Rapsöl oder Olivenöl für alle. Kräuter, Zwiebel, Zitrone, Paprikapulver, Kümmel und Majoran sparen Salz.</li>
<li><b>Farbe prüfen.</b> Ist der Teller nur weiß und beige, fehlt etwas: ein Salat, geraspelte Karotten, Kräuter oder ein Stück Obst als Nachspeise.</li>
</ol>
<p><b>Drei Beispiele:</b> Linseneintopf mit Karotten und Erdäpfeln, dazu ein Stück Brot. Eiernockerl mit grünem Salat. Gebratenes Fischfilet mit Petersilerdäpfeln und Rahmgurkensalat.</p>
<p>Bei den <a href="#rezepte">Rezepten</a> siehst du auf jeder Karte Energie, Eiweiß, Fett und Zucker pro Portion. Mit den Filtern „eiweißreich“, „fettarm“ oder „energiearm“ findest du schnell etwas Passendes.</p></section>

<section class="tip" id="t-verd"><h3>Gut verdaulich kochen</h3>
<p>Früher hieß das Schonkost, heute „angepasste Vollkost“. Der Grundsatz: Es gibt keine verbotenen Lebensmittel. Weggelassen wird nur, was die Person selbst nicht verträgt.</p>
<ul><li><b>Schonend garen:</b> dünsten, dämpfen, kochen, im Rohr schmoren. Scharf Angebratenes, Paniertes und Frittiertes liegt schwer im Magen.</li>
<li><b>Mild würzen:</b> frische Kräuter, Kümmel, Fenchel und Anis helfen der Verdauung. Vorsicht mit viel Chili, Knoblauch und rohen Zwiebeln.</li>
<li><b>Blähendes kleiner dosieren:</b> Kraut, Kohl, Hülsenfrüchte und Zwiebeln gut durchgaren, mit Kümmel würzen und in kleinen Portionen anbieten. Rote Linsen und Erbsen sind bekömmlicher als ganze Bohnen.</li>
<li><b>Vollkorn fein statt grob:</b> fein vermahlenes Vollkornbrot und zarte Haferflocken werden besser vertragen als ganze Körner. Brot vom Vortag ist bekömmlicher als ofenfrisches.</li>
<li><b>Rohkost nach Gefühl:</b> gegartes Gemüse und Kompott sind sanfter als Rohkost und rohes Steinobst.</li>
<li><b>Lieber öfter und kleiner:</b> drei Hauptmahlzeiten und zwei Jausen, in Ruhe gegessen und gut gekaut.</li></ul></section>

<section class="tip" id="t-wenig"><h3>Wenn jemand wenig isst oder abnimmt</h3>
<p>Ungewollter Gewichtsverlust ist ein Warnzeichen. Regelmäßig wiegen (einmal im Monat) und Veränderungen der Ärztin, dem Arzt oder der Diätologin melden. Bei Mangelernährung nennt die Fachliteratur 30 bis 35 kcal und 1,2 bis 1,5 g Eiweiß je kg Körpergewicht am Tag.</p>
<ul><li><b>Anreichern statt mehr auftischen:</b> ein Esslöffel Öl, Butter oder Schlagobers in Suppe, Püree und Brei. Topfen, Ei, geriebener Käse, Nussmus oder Milchpulver in Saucen, Aufläufe und Nachspeisen.</li>
<li><b>Kleine Portionen, oft:</b> fünf bis sechs kleine Mahlzeiten. Ein übervoller Teller entmutigt.</li>
<li><b>Energiereich trinken:</b> Milchshakes, Kakao, Joghurtdrinks, Suppen mit Einlage. Wasser eher zwischen den Mahlzeiten, damit es nicht vorzeitig satt macht.</li>
<li><b>Lieblingsspeisen nutzen:</b> Was gern gegessen wird, darf öfter auf den Tisch.</li></ul>
<p>Der Filter „Energie- und eiweißreich“ bei den Rezepten zeigt passende Gerichte.</p></section>

<section class="tip" id="t-schluck"><h3>Bei Schluckstörungen und Breikost</h3>
<p>Welche Konsistenz jemand braucht, legen Logopädie und Ärztin oder Arzt fest (IDDSI-Stufen, siehe <a href="#quellen">Quellen</a>). In der Küche zählt dann:</p>
<ul><li><b>Püriertes verliert leicht Nährstoffe.</b> Nicht mit Wasser verdünnen, sondern mit Milch, Schlagobers, Suppe, Sauce oder Öl. So bleibt Energie und Eiweiß erhalten.</li>
<li><b>Eiweiß mitpürieren:</b> Topfen, Ei, weiche Hülsenfrüchte, gegarter Fisch oder zartes Fleisch mit Sauce.</li>
<li><b>Jede Zutat einzeln pürieren</b> und getrennt anrichten. Karottenpüree neben Erdäpfelpüree neben Hühnerpüree schmeckt und schaut besser aus als ein grauer Brei.</li>
<li><b>Keine gemischten Konsistenzen:</b> Suppe mit Einlage, Kompott mit Saft oder Müsli mit Milch sind schwierig, weil Flüssiges und Festes gleichzeitig im Mund sind.</li>
<li><b>Vorsicht bei</b> Krümeligem, Faserigem, Klebrigem und harten Stückchen: trockener Reis, Blattsalat, Schalen von Erbsen und Paradeisern, Nüsse, frisches Weißbrot.</li>
<li><b>Getränke</b> nur in der verordneten Dicke geben. Andickungsmittel genau nach Packung dosieren und kurz stehen lassen.</li>
<li><b>Aufrecht sitzen,</b> kleine Bissen, Zeit lassen, nach dem Essen noch 20 Minuten aufrecht bleiben.</li></ul></section>

<section class="tip" id="t-alltag"><h3>Häufige Themen im Alltag</h3>
<div class="ngrid">
<div><b>Verstopfung</b><p>Genug trinken, täglich Gemüse, Obst und Vollkorn, dazu Bewegung, so weit sie möglich ist. Bewährt: eingeweichte Dörrzwetschken, geschroteter Leinsamen mit viel Flüssigkeit, Sauermilch, Joghurt. Ballaststoffe langsam steigern.</p></div>
<div><b>Zu wenig trinken</b><p>Getränke sichtbar hinstellen, zu jeder Mahlzeit und Jause ein Glas, Lieblingsbecher verwenden. Suppen, Kompott, Melone und Gurke zählen mit. Im Sommer und bei Fieber mehr anbieten.</p></div>
<div><b>Übergewicht</b><p>Bei wenig Bewegung ist der Energiebedarf oft niedrig. Keine strengen Diäten, sondern: Gemüsehälfte am Teller ernst nehmen, Wasser statt Limonade, Süßes als kleine fixe Portion, Nachschlag zuerst beim Gemüse.</p></div>
<div><b>Diabetes</b><p>Es gibt keine eigene Diabeteskost mehr. Wichtig sind regelmäßige Mahlzeiten, Vollkorn und Gemüse zu den Kohlenhydraten, wenig Zuckerhaltiges und keine süßen Getränke. Bei jedem Rezept stehen die Kohlenhydrate pro Portion.</p></div>
<div><b>Medikamente</b><p>Manche Medikamente verändern Appetit, Gewicht oder den Bedarf an Vitaminen (etwa Vitamin D und Folat bei Mitteln gegen Epilepsie). Grapefruit verträgt sich mit vielen Medikamenten nicht. Im Zweifel in der Apotheke oder beim Arzt nachfragen.</p></div>
<div><b>Wählerisches Essen</b><p>Neues öfter und ohne Druck anbieten, in kleinen Mengen neben Vertrautem. Gemüse lässt sich gut in Saucen, Suppen, Laibchen und Aufstrichen unterbringen.</p></div>
</div></section>

<section class="tip" id="t-kueche"><h3>Küchenpraxis</h3>
<ul><li><b>Ein kleiner Vorrat hilft:</b> Tiefkühlgemüse, Linsen und Bohnen in der Dose, passierte Paradeiser, Haferflocken, Eier, Topfen, Erdäpfel, Zwiebeln. Daraus wird immer ein Essen.</li>
<li><b>Rapsöl für alles Warme,</b> Olivenöl, Kürbiskernöl oder Leinöl für Salat und Kaltes. Butter für den Geschmack in kleinen Mengen.</li>
<li><b>Jodiertes Salz verwenden</b> und erst am Schluss abschmecken. Suppenwürfel, Sojasauce, Wurst und Käse bringen schon Salz mit.</li>
<li><b>Vitamine schonen:</b> Gemüse erst waschen, dann schneiden, in wenig Wasser kurz garen und nicht lange warmhalten.</li>
<li><b>Reste sicher aufheben:</b> rasch abkühlen, zugedeckt in den Kühlschrank, innerhalb von zwei Tagen essen und dabei gut durcherhitzen. Für Menschen mit schwacher Abwehr keine rohen Eier, kein rohes Fleisch, kein roher Fisch und keine Rohmilch.</li>
<li><b>Auf die Zutatenliste schauen:</b> Was vorne steht, ist am meisten drin. Die 14 Allergene sind hervorgehoben. Unbekannte Namen und E-Nummern kannst du im Reiter <a href="#inhaltsstoffe">Inhaltsstoffe</a> nachschlagen.</li></ul></section>

</div>
<div class="src" style="max-width:760px"><p><b>Quellen:</b> <a href="https://www.ages.at/mensch/ernaehrung-lebensmittel/ernaehrungsempfehlungen/oesterreichische-ernaehrungsempfehlungen" target="_blank" rel="noopener">Österreichische Ernährungsempfehlungen</a> (AGES, ÖGE, Nationale Ernährungskommission, 2024) und <a href="https://www.sozialministerium.gv.at/Themen/Gesundheit/Ern%C3%A4hrung/Der-gesunde-und-nachhaltige-Teller.html" target="_blank" rel="noopener">Der gesunde und nachhaltige Teller</a> (Sozialministerium). Referenzwerte für die Nährstoffzufuhr von DGE und ÖGE. Leitfaden Ernährungstherapie in Klinik und Praxis (LEKuP 2019) für angepasste Vollkost, Mangelernährung und Diabetes. IDDSI-Rahmenwerk für Konsistenzen. Die Links dazu stehen unter <a href="#quellen">Quellen</a>.</p>
<p>Die Texte sind eigene Zusammenfassungen der Rezeptkiste (frei nutzbar, CC0). Sie gelten für Erwachsene im Allgemeinen und ersetzen keine ärztliche, diätologische oder logopädische Beratung für einzelne Personen.</p></div>`;
const CSS=`.isbar{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,280px);gap:10px;max-width:820px}
.islist{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:12px}
.is{border:1.5px solid var(--line);border-radius:14px;background:var(--card);padding:14px 16px}
.is.off{border-style:dashed}.is.off h3{text-decoration:line-through;text-decoration-thickness:1.5px}
.ish{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin-bottom:6px}
.ish h3{font-size:19px;flex:1 1 60%;overflow-wrap:anywhere}
.enr{font:800 15px/1 var(--bf);background:var(--beet2);color:var(--ink);border-radius:8px;padding:6px 9px;white-space:nowrap}
.is p{margin:4px 0 0}.isin{font-size:15px}
.ishw{font-size:15px;border-left:4px solid var(--car);padding:2px 0 2px 10px;margin-top:8px!important}
.tnav{margin:6px 0 20px}.tnav .chip{text-decoration:none}
.tips{display:grid;gap:16px;max-width:980px}
.tip{border:1.5px solid var(--line);border-radius:18px;background:var(--card);padding:clamp(16px,3vw,26px);scroll-margin-top:12px}
.tip h3{font-size:24px;margin-bottom:10px}.tip ul,.tip ol{margin:8px 0;padding-left:1.2em}.tip li{margin:6px 0}.tip p{margin:8px 0}
.tcols{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:24px;align-items:center}.tcols+.nwwrap{margin-top:16px}
.teller svg{display:block;width:100%;height:auto}
.ngrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px}
.ngrid>div{background:var(--bg);border:1.5px solid var(--line);border-radius:12px;padding:12px 14px}
.ngrid b{font:600 18px/1.2 var(--hf)}.ngrid p{margin:4px 0 0;font-size:15px}.khgrid{margin:12px 0;grid-template-columns:repeat(2,minmax(0,1fr))}.perl g{stroke:var(--ink)}.khgrid p b{font:700 15px/1.4 var(--bf)}.khgrid p+p{margin-top:8px}.perl{display:block;width:120px;height:36px;margin-bottom:6px}
.tip .nwwrap{max-width:none}.nw.tw{background:var(--bg)}.nw.tw th,.nw.tw td{text-align:left;white-space:normal;border-color:var(--line);vertical-align:top}.nw.tw thead th{background:var(--bg);position:static}
@media(max-width:700px){.isbar,.tcols,.khgrid{grid-template-columns:minmax(0,1fr)}.teller{max-width:260px;margin:0 auto}.islist{grid-template-columns:minmax(0,1fr)}}
@media print{.isbar,.tnav{display:none!important}.is,.tip{break-inside:avoid;background:#fff}}`;
let css=false;const done={};
const tabin=()=>setTimeout(()=>{const t=document.querySelector('.tab[aria-current=true]'),n=$('#tabs');if(t&&n&&n.scrollWidth>n.clientWidth)n.scrollLeft=Math.max(0,t.offsetLeft-n.offsetLeft-40)},0);
addEventListener('hashchange',tabin);addEventListener('load',tabin);
window.wissen=v=>{
  if(v!=='inhaltsstoffe'&&v!=='ernaehrung')return;
  if(!css){css=true;const s=document.createElement('style');s.textContent=CSS;document.head.append(s)}
  if(done[v])return;done[v]=true;
  const el=$('#v-'+v);
  if(v==='inhaltsstoffe')inhalt(el);
  else{el.innerHTML=TIPPS;el.addEventListener('click',e=>{const a=e.target.closest('a[href^="#t-"]');if(!a)return;e.preventDefault();$(a.getAttribute('href')).scrollIntoView({behavior:'smooth',block:'start'})})}
};
})();
