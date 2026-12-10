/* Rezeptkiste: Knopf „Alternativen“ in der Einkaufsliste. Eigene Texte (CC0).
   Eine Regel gilt für alle Zutaten, deren Name zum Muster „re“ passt. Jede Alternative hat:
   n = Name, z = Name auf der Liste und für die Nährwerte (sonst n), d = Abteilung im Laden (sonst wie das Original),
   f = Mengenfaktor bei gleicher Einheit (0.8 = 80 %), np = Menge nach Packung (keine feste Menge), je = [Menge, Einheit] pro Stück,
   wie = Wofür und wie es klappt, neu = Was sich an Kennzeichnung und Nährwerten ändert, q = Quellen.
   Mengen sind Richtwerte. Die Nährwert-Angaben stammen aus naehrwerte.json. */
(()=>{
const Q={
  vz:['Verbraucherzentrale: Backzutaten einfach ersetzen','https://www.verbraucherzentrale.de/wissen/lebensmittel/lebensmittelproduktion/eier-mehl-zucker-butter-backzutaten-einfach-ersetzen-12366'],
  lwg:['Bayerische Landesanstalt für Weinbau und Gartenbau: Honigverwendung in der Küche','https://www.lwg.bayern.de/mam/cms06/bienen/dateien/honigverwendung_in_der_kueche.pdf'],
  lk:['Landwirtschaftskammer Salzburg: Kochen und Backen mit Honig','https://sbg.lko.at/tipps-rund-ums-kochen-und-backen-mit-honig+2400+3727561'],
  vzs:['Verbraucherzentrale: Alternative Süßmacher','https://www.verbraucherzentrale.de/wissen/lebensmittel/schlankheitsmittel-und-diaeten/kokosblueten-birkenzucker-stevia-co-alternative-suessmacher-im-trend-13370'],
  vzh:['Verbraucherzentrale Hamburg: Statt Zucker natürlich süßen?','https://www.vzhh.de/themen/lebensmittel-ernaehrung/zucker/statt-zucker-natuerlich-suessen-kokosbluete-birke-stevia-roter-banane-agave-co'],
  vzst:['Verbraucherzentrale: Stevia','https://www.verbraucherzentrale.de/wissen/lebensmittel/gesund-ernaehren/stevia-zuckerfreie-suesse-mit-fraglichem-natuerlichem-image-51999'],
  ages:['AGES: Pflanzliche Milchalternativen','https://www.ages.at/mensch/ernaehrung-lebensmittel/lebensmittelinformationen/pflanzliche-milchalternativen'],
  nw:['Nährwerttabelle der Rezeptkiste','#naehrwerte'],
  kp:['Küchenpraxis, eigene Einschätzung','']
};
const OEL={n:'Rapsöl',d:'Vorrat',f:1,wie:'Geht zum Braten, Dünsten und Backen, schmeckt neutral.',neu:'Fett und Energie bleiben gleich.',q:['nw','kp']};
const R=[
 {re:/^butterschmalz/i,alt:[
  {n:'Rapsöl',d:'Vorrat',f:1,wie:'Zum Anbraten gut geeignet, verträgt Hitze. Der Buttergeschmack fehlt.',neu:'Ohne Milch, damit auch vegan möglich. Fett und Energie bleiben gleich.',q:['nw','kp']}]},
 {re:/^butter(?!milch)/i,alt:[
  {n:'Rapsöl',d:'Vorrat',f:.8,wie:'Zum Dünsten, Braten und für Rührteig. Im Rührteig zusätzlich etwa 20 ml Flüssigkeit je 100 g Butter dazugeben. Für Mürbteig und als Brotaufstrich nicht geeignet.',neu:'Ohne Milch: laktosefrei und vegan möglich, das Allergen Milch fällt weg. Fett und Energie bleiben fast gleich, weil Butter nur zu rund 80 % aus Fett besteht.',q:['vz','nw']},
  {n:'Margarine',f:1,wie:'Geht in den meisten Rezepten genauso wie Butter, auch im Mürbteig und aufs Brot.',neu:'Meist ohne Milch und vegan, aber nicht immer. Bitte die Zutatenliste auf der Packung lesen. Fett und Energie ähnlich wie Butter.',q:['vz']}]},
 {re:/^(zucker(?!rübe|schote)|staubzucker)/i,alt:[
  {n:'Honig',f:.8,wie:'Etwas weniger nehmen, weil heller Honig süßer schmeckt. Im Teig die Flüssigkeit etwas verringern. Honiggebäck wird schneller braun: weniger heiß und dafür etwas länger backen. Für Glasur und Karamell nicht geeignet.',neu:'Nicht mehr vegan. Honig ist auch Zucker (rund 80 %): für „Ohne Zuckerzusatz“ und bei Diabetes bringt der Tausch nichts. Etwas weniger Energie, weil Honig Wasser enthält.',q:['lwg','lk','nw']},
  {n:'Weniger Zucker',z:'Zucker',f:.67,wie:'Die meisten Rezepte gelingen auch mit bis zu einem Drittel weniger Zucker.',neu:'Weniger Zucker und Energie, alles andere bleibt gleich.',q:['vz']},
  {n:'Birkenzucker (Xylit)',f:1,wie:'Schmeckt und süßt fast wie Zucker, gleich viel nehmen. Für Germteig nicht geeignet, weil die Germ ihn nicht verwerten kann.',neu:'Kein Zucker und nur gut halb so viel Energie, kaum Wirkung auf den Blutzucker. Größere Mengen können Blähungen und Durchfall machen, deshalb sparsam verwenden. Achtung: für Hunde giftig, Reste und Gebäck sicher wegräumen.',q:['vzs','vzh','kp']},
  {n:'Erythrit',f:1.3,wie:'Süßt etwas schwächer als Zucker, daher etwas mehr nehmen (Angabe auf der Packung beachten). Kann beim Abkühlen auskristallisieren und leicht kühl schmecken.',neu:'Kein Zucker und praktisch keine Energie, kaum Wirkung auf den Blutzucker. Sehr große Mengen können Blähungen und Durchfall machen, es ist aber verträglicher als Birkenzucker.',q:['vzs','vzh','kp']},
  {n:'Stevia-Streusüße',z:'Stevia-Streusüße (Menge nach Packung)',np:1,wie:'Zum Süßen von Tee, Joghurt, Kompott und Cremen. Die Menge steht auf der Packung, weil Stevia 200- bis 400-mal süßer ist als Zucker. Zum Backen kaum geeignet: dem Teig fehlt die Masse des Zuckers. Leichter Beigeschmack nach Lakritze.',neu:'Kein Zucker. Stevia selbst liefert keine Energie, Streusüße enthält aber oft Füllstoffe wie Erythrit oder Maltodextrin. In der Rezeptkiste wird dafür keine Energie gerechnet.',q:['vzs','vzh','vzst']},
  {n:'Agavendicksaft',f:.75,d:'Vorrat',wie:'Süßer als Zucker, etwa drei Viertel der Menge reichen. Im Teig die Flüssigkeit etwas verringern. Gut für Müsli, Joghurt und Marinaden.',neu:'Bleibt vegan. Ist auch Zucker (rund 300 kcal je 100 g) mit sehr viel Fruchtzucker: bei Fruktose-Unverträglichkeit nicht geeignet, für „Ohne Zuckerzusatz“ bringt der Tausch nichts.',q:['vzs','vzh']},
  {n:'Ahornsirup',f:1,d:'Vorrat',wie:'Süßt etwas schwächer als Zucker (60 bis 70 %), schmeckt nach Karamell. Im Teig die Flüssigkeit etwas verringern.',neu:'Bleibt vegan. Ist auch Zucker, mit etwas weniger Energie.',q:['vzs','vzh']},
  {n:'Kokosblütenzucker',f:1,wie:'Wie Zucker verwenden, schmeckt nach Karamell. Löst sich im Rührteig etwas schlechter.',neu:'Ist Zucker mit fast gleich viel Energie und wirkt auf den Blutzucker ähnlich. Bei Diabetes kein Vorteil.',q:['vzs','vzh']},
  {n:'Dattelsirup',f:.8,d:'Vorrat',wie:'Süßer als Zucker: 80 g ersetzen 100 g Zucker. Schmeckt fruchtig nach Karamell und färbt dunkel. Im Teig die Flüssigkeit etwas verringern.',neu:'Bleibt vegan. Ist auch Zucker mit viel Fruchtzucker, etwas weniger Energie.',q:['vzs','vzh']}]},
 {re:/^honig/i,alt:[
  {n:'Zucker',f:1,wie:'Gleich viel oder etwas mehr nehmen. Im Teig einen kleinen Schluck Flüssigkeit ergänzen.',neu:'Damit vegan möglich. Zucker und Energie bleiben ähnlich.',q:['lwg','nw']},
  {n:'Ahornsirup',f:1,wie:'Flüssig wie Honig, gut für Müsli, Joghurt und Marinaden. Schmeckt leicht nach Karamell.',neu:'Damit vegan möglich. Bleibt Zucker.',q:['vz','kp']},
  {n:'Agavendicksaft',f:1,wie:'Flüssig wie Honig und ähnlich süß, schmeckt neutral.',neu:'Damit vegan möglich. Bleibt Zucker, mit sehr viel Fruchtzucker.',q:['vzs','kp']}]},
 {re:/^eier?$/i,alt:[
  {n:'Apfelmus',z:'Apfelmus ohne Zucker',d:'Vorrat',je:[60,'g'],wie:'Nur für süße Teige (Kuchen, Muffins, Palatschinken). Nicht für Eierspeis, Knödel oder Panier.',neu:'Ohne Ei: das Allergen Ei fällt weg, mit Pflanzendrink auch vegan. Weniger Eiweiß und Fett, etwas mehr Zucker.',q:['vz','nw']},
  {n:'Banane, zerdrückt',z:'Banane',d:'Gemüse & Obst',je:[.5,'Stk'],wie:'Nur für süße Teige. Schmeckt nach Banane.',neu:'Ohne Ei: das Allergen Ei fällt weg. Weniger Eiweiß und Fett, mehr Zucker.',q:['vz','nw']},
  {n:'Speisestärke mit Wasser',z:'Speisestärke',d:'Vorrat',je:[1.5,'EL'],wie:'Je Ei 1 bis 2 EL Stärke mit 2 bis 3 EL Wasser verrühren. Bindet Teige und Laibchen, lockert aber nicht.',neu:'Ohne Ei: das Allergen Ei fällt weg. Deutlich weniger Eiweiß.',q:['vz','nw']}]},
 {re:/^milch/i,alt:[
  {n:'Laktosefreie Milch',f:1,wie:'Verhält sich beim Kochen und Backen wie normale Milch, schmeckt etwas süßer.',neu:'Laktosefrei. Das Allergen Milch bleibt, die Nährwerte bleiben gleich.',q:['kp']},
  {n:'Sojadrink, ungesüßt, mit Kalzium',z:'Sojadrink, ungesüßt',d:'Vorrat',f:1,wie:'Zum Kochen und Backen wie Milch. Kommt beim Eiweiß der Kuhmilch am nächsten.',neu:'Ohne Milch: laktosefrei und vegan möglich. Dafür kommt das Allergen Soja dazu. Auf zugesetztes Kalzium und Vitamin B12 achten.',q:['ages']},
  {n:'Haferdrink, ungesüßt, mit Kalzium',z:'Haferdrink, ungesüßt',d:'Vorrat',f:1,wie:'Mild und leicht süßlich, gut für Brei, Müsli und Teige.',neu:'Ohne Milch: laktosefrei und vegan möglich. Enthält Gluten (Hafer) und deutlich weniger Eiweiß als Milch.',q:['ages']}]},
 {re:/^(natur|mager)joghurt/i,alt:[
  {n:'Laktosefreies Joghurt',f:1,wie:'Wie normales Joghurt verwenden.',neu:'Laktosefrei. Das Allergen Milch bleibt, die Nährwerte bleiben gleich.',q:['kp']},
  {n:'Sojajoghurt, natur',f:1,wie:'Für Müsli, Dips und kalte Saucen. Ungesüßt kaufen.',neu:'Ohne Milch: laktosefrei und vegan möglich. Dafür kommt das Allergen Soja dazu. Eiweiß ähnlich, etwas weniger Fett und Zucker.',q:['nw','ages']}]},
 {re:/^schlagobers/i,alt:[
  {n:'Kochobers (15 % Fett)',z:'Kochobers',f:1,wie:'Für Saucen und Suppen. Lässt sich nicht steif schlagen.',neu:'Nur halb so viel Fett und deutlich weniger Energie. Das Allergen Milch bleibt.',q:['nw']},
  {n:'Hafer- oder Soja-Kochcreme',z:'Pflanzliche Kochcreme',d:'Vorrat',f:1,wie:'Für Saucen und Suppen. Zum Aufschlagen nur, wenn es auf der Packung steht.',neu:'Ohne Milch: laktosefrei und vegan möglich. Je nach Sorte kommt Gluten (Hafer) oder Soja dazu.',q:['kp']}]},
 {re:/^sauerrahm/i,alt:[
  {n:'Naturjoghurt',f:1,wie:'Für Dips, kalte Saucen und zum Verfeinern am Schluss. Nicht mehr aufkochen, sonst flockt es aus.',neu:'Viel weniger Fett (3,5 statt 15 g je 100 g) und weniger Energie. Das Allergen Milch bleibt.',q:['nw','kp']}]},
 {re:/^weizenmehl/i,alt:[
  {n:'Dinkelmehl',f:1,wie:'Gleiche Type nehmen (glatt, griffig oder Vollkorn), dann gelingt der Teig genauso.',neu:'Enthält weiterhin Gluten, die Kennzeichnung ändert sich nicht.',q:['kp']},
  {n:'Glutenfreie Mehlmischung',f:1,wie:'Fertige Mischung nehmen und nach Packung verarbeiten. Der Teig braucht oft etwas mehr Flüssigkeit. Zum Binden von Saucen reicht Speisestärke (halbe Menge).',neu:'Glutenfrei möglich, wenn auch alle anderen Zutaten glutenfrei sind.',q:['kp']}]},
 {re:/^semmelbrösel/i,alt:[
  {n:'Polenta (Maisgrieß), fein',z:'Polenta (Maisgrieß)',f:1,wie:'Zum Panieren und Überbacken. Wird schön knusprig.',neu:'Glutenfrei möglich, wenn „glutenfrei“ auf der Packung steht.',q:['kp']},
  {n:'Haferflocken, zart',f:1,wie:'Zum Binden von Laibchen und Füllungen statt Brösel.',neu:'Mehr Ballaststoffe. Enthält weiterhin Gluten, außer die Flocken sind als glutenfrei gekennzeichnet.',q:['vz','kp']}]},
 {re:/^(olivenöl|sonnenblumenöl)/i,alt:[OEL]},
 {re:/^rapsöl/i,alt:[{n:'Olivenöl',d:'Vorrat',f:1,wie:'Für Salate und zum sanften Anbraten. Schmeckt kräftiger.',neu:'Fett und Energie bleiben gleich.',q:['nw','kp']}]}
];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const offen=new Set();
const regel=n=>R.find(r=>r.re.test(n));
const zahl=(v,u)=>{if(/^(g|ml)$/.test(u))v=v>=100?Math.round(v/10)*10:Math.round(v/5)*5||Math.round(v);else v=Math.round(v*2)/2||.5;return String(v).replace('.',',')+' '+u};
/* Rechnet Menge und Einheit um. Gibt null zurück, wenn der Tausch bei dieser Einheit nicht geht (z. B. Prise). */
function um(a,q,u){
  if(a.np)return [0,'Prise'];
  if(a.je)return u==='Stk'?[a.je[0]*q,a.je[1]]:null;
  if(a.f&&u!=='Stk'&&u!=='Prise')return [a.f*q,u];
  return null;
}
function menge(a,e){
  if(!e.q)return '';const m=um(a,e.q,e.u);
  return !m?'':a.np?'nach Packung':a.f===1?'gleich viel':'ca. '+zahl(m[0],m[1]);
}
/* Ersetzt eine Rezeptzutat [Menge, Einheit, Name, Abteilung], wenn für sie eine Alternative gewählt ist.
   Die getauschte Zeile merkt sich hinten das Original und die Nummer der Alternative: [.., Name, Menge, Einheit, Nummer]. */
function tausch(z,wahl){
  const i=wahl[z[2]];if(i==null)return z;
  const r=regel(z[2]),a=r&&r.alt[i];if(!a||!z[0])return z;
  const m=um(a,z[0],z[1]);if(!m)return z;
  return [m[0],m[1],a.z||a.n,a.d||z[3],z[2],z[0],z[1],i];
}
/* Knopf und Fenster für eine Zutatenzeile. e = {n: Name, u: Einheit, q: Menge; nach einem Tausch o/ou/oq = Original
   und oi = Nummer der gewählten Alternative}. id = eindeutige Kennung des Fensters, wo = 'liste' oder 'rezept',
   waehlbar = false, wenn hier nichts getauscht werden kann (eigene Einträge). */
const FUSS={liste:'„Nehmen“ ersetzt die Zutat in allen Rezepten unter „Gekocht wird“. Die Nährwerte rechnen mit. ',rezept:'„Nehmen“ ersetzt die Zutat in diesem Rezept. Nährwerte und Einkaufsliste rechnen mit. '};
function html(e,id,wo,waehlbar){
  const on=e.o||e.n,r=regel(on);if(!r)return '';
  const ok=wo+'|'+on,o=offen.has(ok),g=e.o?e.oi:null,eo=e.o?{n:on,u:e.ou,q:e.oq}:e;
  return `<button class="altb" type="button" data-alt="${esc(ok)}" aria-expanded="${o}" aria-controls="${id}"${e.o?` aria-label="Getauscht, Alternativen zu ${esc(on)}"`:` aria-label="Alternativen zu ${esc(on)}"`}>${e.o?'Getauscht':'Alternativen'}</button><div class="altp" id="${id}"${o?'':' hidden'}><p class="alth">Statt ${esc(on)} geht auch:</p>${r.alt.map((a,j)=>{const m=menge(a,eo),geht=waehlbar&&(!eo.q||um(a,eo.q,eo.u));return `<div class="alta${g===j?' on':''}"><div class="altn"><b>${esc(a.n)}</b>${m?`<span>${esc(m)}</span>`:''}</div><p>${esc(a.wie)}</p><p class="altc"><b>Was sich ändert:</b> ${esc(a.neu)}</p><p class="altq">Quelle: ${a.q.map(q=>Q[q][1]?`<a href="${esc(Q[q][1])}"${Q[q][1][0]==='#'?'':' target="_blank" rel="noopener"'}>${esc(Q[q][0])}</a>`:esc(Q[q][0])).join(' · ')}</p>${geht?(g===j?`<p class="altw"><b>✓ Gewählt</b><button class="btn small" type="button" data-altz="${esc(on)}">Zurück zu ${esc(on)}</button></p>`:`<p class="altw"><button class="btn small main" type="button" data-altn="${j}" data-alto="${esc(on)}">Nehmen</button></p>`):''}</div>`}).join('')}<p class="altf">${waehlbar?FUSS[wo]:''}Mengen sind Richtwerte. Bei Allergien und Unverträglichkeiten immer die Zutatenliste auf der Packung lesen.</p></div>`;
}
document.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-alt]');if(!b)return;
  const k=b.dataset.alt,p=document.getElementById(b.getAttribute('aria-controls')),o=!offen.has(k);
  o?offen.add(k):offen.delete(k);b.setAttribute('aria-expanded',o);if(p)p.hidden=!o;
});
const st=document.createElement('style');
st.textContent=`.itw{display:flex;flex-wrap:wrap;align-items:center;gap:0 var(--s2)}
.itw>.it{flex:1 1 150px;min-width:0}
.altb{flex:none;min-height:36px;padding:0 12px;border-radius:999px;border:1.5px solid var(--line2);background:var(--bg);color:var(--ink);font:600 14px/1 var(--bf);cursor:pointer;margin:4px 0}
.altb::before{content:"⇄ ";font-weight:700;color:var(--car)}
.altb:hover{border-color:var(--ink)}
.altb[aria-expanded=true]{background:var(--ink);border-color:var(--ink);color:var(--bg)}
.altb[aria-expanded=true]::before{color:inherit}
.alto{display:block;font-size:13.5px;color:var(--mut)}
.alta.on{background:var(--bg);margin:0 calc(var(--s2)*-1);padding-left:var(--s2);padding-right:var(--s2);border-radius:var(--r)}
.altw{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s2) var(--s3);margin-top:var(--s2)!important}
.altw b{color:var(--ok)}
.gkn{flex:1 1 100%;font-size:14px;color:var(--mut)}
.zt li.za{grid-template-columns:5.5em minmax(0,1fr) auto;align-items:center}
.zt li.za .altb{margin:-4px 0}
.zt li.za .altp{grid-column:1/-1;margin:0}
.altp{flex:1 1 100%;margin:var(--s1) 0 var(--s3);padding:var(--s3) var(--s4);background:var(--card);border:1.5px solid var(--line);border-left:4px solid var(--car);border-radius:var(--r);font-size:15px}
.altp p{margin:var(--s1) 0 0}
.alth{font:600 17px/1.2 var(--hf);margin:0!important}
.alta{padding:var(--s3) 0;border-bottom:1px solid var(--line)}
.altn{display:flex;flex-wrap:wrap;justify-content:space-between;gap:var(--s1) var(--s3);font-size:16px}
.altn span{font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}
.altq,.altf{font-size:13.5px;color:var(--mut)}
.altq a{color:inherit}
.altf{margin-top:var(--s3)!important}
.xadd{display:flex;flex-wrap:wrap;gap:var(--s2);margin:0 0 var(--s4)}
.xadd input{flex:3 1 160px;min-width:0}
.xadd input+input{flex:1 1 90px}
.xrm{flex:none;min-width:36px;min-height:36px;border-radius:999px;border:1.5px solid var(--line2);background:var(--bg);color:var(--ink);cursor:pointer;font-weight:700;margin:4px 0}
.xrm:hover{border-color:var(--ink)}
@media print{.altb,.xadd,.xrm,.altw{display:none!important}.altp{border:1pt solid #999;color:#000;background:#fff}.altq,.altf{color:#000}}`;
document.head.append(st);
window.ALT={html,regel,tausch};
})();
