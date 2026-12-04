var Xl="./assets/cherry-tree-F6YA226U.png";var Fl="./assets/oak-tree-VFVKNRRU.png";var Vl="./assets/flower-bed-S3HWMGBP.png";var Kl="./assets/sunflower-LA3IXK7S.png";var _l="./assets/bush-GEZ546FJ.png";var vl="./assets/sofa-TR3IZHCV.png";var jl="./assets/fireplace-VDWKWUGC.png";var Gl="./assets/window-frame-GDXZ25FO.png";var Wl="./assets/curtains-PW5O3PFU.png";var Nl="./assets/rug-round-PUXJZKZM.png";var Zl="./assets/shovel-G67SGGYW.png";var wl="./assets/watering-can-KJZN5NWN.png";var kl="./assets/garden-fullscreen-LNJS26CS.jpg";var Il="./assets/villa-fullscreen-IBZ635Y4.jpg";var $l="./assets/villa-hall-optimized-54KN6FV7.jpg";var Ol="./assets/villa-kitchen-optimized-TUTVKTAR.jpg";var Hl="./assets/villa-bedroom-optimized-T6LOLTCQ.jpg";var zl="./assets/villa-living-360-KOY7CL2A.jpg";var ed="./assets/villa-living-side-BOZW23LI.jpg";var td="./assets/garden-360-FJIWN4GN.jpg";var nd="./assets/garden-fountain-view-OPBQZ5NW.jpg";var id="./assets/garden-terrace-view-WIU3IAHI.jpg";var rd="./assets/villa-hall-360-AD3U6SSZ.jpg";var sd="./assets/villa-kitchen-360-BHNIR75L.jpg";var ad="./assets/villa-bedroom-360-BEWEQTSE.jpg";var od="./assets/oak-tree-X4JLBKDJ.webp";var cd="./assets/cherry-tree-33BF6BDO.webp";var ld="./assets/wildflower-bed-PCKQ2MUY.webp";var dd="./assets/sunflower-bed-MY4YI6UL.webp";var pd="./assets/garden-bench-ZLW3LWCJ.webp";var hd="./assets/garden-fountain-JNEHR6KW.webp";var fd="./assets/villa-sofa-5XEABJOV.webp";var ud="./assets/villa-fireplace-ZARY7K2P.webp";var He=Object.freeze({cherryTree:Xl,oakTree:Fl,flowerBed:Vl,sunflower:Kl,bush:_l,sofa:vl,fireplace:jl,windowFrame:Gl,curtains:Wl,rugRound:Nl,shovel:Zl,wateringCan:wl,gardenScene:kl,villaScene:Il,villaHall:$l,villaKitchen:Ol,villaBedroom:Hl,villaLiving360:zl,villaLivingSide:ed,garden360:td,gardenFountainView:nd,gardenTerraceView:id,villaHall360:rd,villaKitchen360:sd,villaBedroom360:ad,renovatedOak:od,renovatedCherry:cd,renovatedWildflowers:ld,renovatedSunflowers:dd,renovatedBench:pd,renovatedFountain:hd,renovatedSofa:fd,renovatedFireplace:ud});var ct=8,bd=20,Ao=["Red","Blue","Green","Yellow","Purple"],md={de:{Red:"Rot",Blue:"Blau",Green:"Gr\xFCn",Yellow:"Gelb",Purple:"Lila"},"pt-BR":{Red:"Vermelho",Blue:"Azul",Green:"Verde",Yellow:"Amarelo",Purple:"Roxo"}},Ed=["Red","Blue","Green","Yellow","Purple"],vf={row:"\u2194",column:"\u2195",bomb:"\u273F",rainbow:"\u2727"},xd=[["Green","Green","Blue","Blue","Yellow","Blue","Purple","Yellow"],["Yellow","Purple","Blue","Yellow","Blue","Red","Green","Red"],["Purple","Yellow","Yellow","Purple","Blue","Purple","Purple","Yellow"],["Red","Green","Green","Blue","Green","Red","Yellow","Green"],["Blue","Yellow","Purple","Purple","Blue","Red","Red","Purple"],["Blue","Red","Yellow","Purple","Yellow","Purple","Purple","Green"],["Yellow","Purple","Purple","Green","Yellow","Purple","Purple","Red"],["Purple","Red","Red","Green","Red","Green","Yellow","Purple"]],Et={de:{levelLabel:"Level",title:"Edelstein-Garten",instructionsTitle:"Spielregeln & Tipp",subtitle:"Vierer, F\xFCnfer und Ecken formen Spezialsteine. Tausche benachbarte Steine per Tipp oder Wisch.",back:"Zur\xFCck",moves:"Z\xFCge",goal:"Ziel",collected:"Gesammelt",hint:"W\xE4hle zwei benachbarte Steine zum Tauschen.",selected:(n,e,t)=>`${n}, Reihe ${e}, Spalte ${t} ausgew\xE4hlt. W\xE4hle einen benachbarten Stein.`,invalid:"Dort entsteht keine Reihe \u2013 der Tausch wurde zur\xFCckgesetzt.",win:"Wunderbar! Das Gartenziel ist erreicht!",lose:"Keine Z\xFCge mehr. Versuche es noch einmal!",colors:md.de,powersTitle:"Spezialsteine",boostersTitle:"Garten-Booster",powerNames:{row:"Zeilenrakete",column:"Spaltenrakete",bomb:"Blumenbombe",rainbow:"Regenbogenstein"},powerHints:{row:"r\xE4umt eine ganze Zeile",column:"r\xE4umt eine ganze Spalte",bomb:"r\xE4umt das Feld rundherum",rainbow:"r\xE4umt Steine einer Farbe"},shovel:"Gartenschaufel",watering:"Gie\xDFkanne",uses:n=>`${n} \xFCbrig`,shovelReady:"Schaufel: Tippe ein Feld zum Entfernen.",wateringReady:"Gie\xDFkanne: Tippe ein Feld f\xFCr eine 3\xD73-Fl\xE4che.",shovelUsed:"Ein Stein wurde mit der Schaufel entfernt.",wateringUsed:"Die Gie\xDFkanne hat ein 3\xD73-Feld freiger\xE4umt.",boosterCancel:"Booster abgew\xE4hlt. W\xE4hle zwei benachbarte Steine.",specialCreated:n=>`${n} gebildet! Beim Ausl\xF6sen kann sie weitere Steine mitrei\xDFen.`,specialActivated:"Spezialstein ausgel\xF6st \u2013 die Kettenreaktion l\xE4uft!",noMovesBoosters:"Keine Z\xFCge mehr \u2013 setze deine verbleibenden Booster ein!",continueGarden:"Zur\xFCck zum Garten",retry:"Noch einmal spielen"},"pt-BR":{levelLabel:"N\xEDvel",title:"Jardim de Gemas",instructionsTitle:"Como jogar",subtitle:"Sequ\xEAncias de 4, 5 e cruzamentos criam gemas especiais. Toque ou deslize para trocar pedras vizinhas.",back:"Voltar",moves:"Jogadas",goal:"Meta",collected:"Coletadas",hint:"Escolha duas pedras vizinhas para trocar.",selected:(n,e,t)=>`${n}, linha ${e}, coluna ${t} selecionada. Escolha uma pedra vizinha.`,invalid:"Essa troca n\xE3o formou uma sequ\xEAncia e foi desfeita.",win:"Maravilha! Voc\xEA alcan\xE7ou a meta do jardim!",lose:"As jogadas acabaram. Tente novamente!",colors:md["pt-BR"],powersTitle:"Gemas especiais",boostersTitle:"Impulsos do jardim",powerNames:{row:"Foguete horizontal",column:"Foguete vertical",bomb:"Bomba de flores",rainbow:"Gema arco-\xEDris"},powerHints:{row:"limpa uma linha inteira",column:"limpa uma coluna inteira",bomb:"limpa as pedras ao redor",rainbow:"limpa pedras de uma cor"},shovel:"P\xE1 de jardim",watering:"Regador",uses:n=>`${n} restante(s)`,shovelReady:"P\xE1: toque em uma pedra para remov\xEA-la.",wateringReady:"Regador: toque em uma pedra para limpar 3\xD73.",shovelUsed:"Uma pedra foi removida com a p\xE1.",wateringUsed:"O regador limpou uma \xE1rea de 3\xD73.",boosterCancel:"Impulso cancelado. Escolha duas pedras vizinhas.",specialCreated:n=>`${n} criada! Ao ativar, ela pode causar novas rea\xE7\xF5es.`,specialActivated:"Gema especial ativada \u2014 as rea\xE7\xF5es em cadeia come\xE7aram!",noMovesBoosters:"As jogadas acabaram \u2014 use os impulsos restantes!",continueGarden:"Voltar ao jardim",retry:"Jogar novamente"}};function qr(n,e=null){return{color:n,special:e}}function Mn(n,e,t){return n[e]?.[t]?.color||null}function Nn(n,e){return`${n},${e}`}function ys(n){return n.split(",").map(Number)}function Pd(){let n=Array.from({length:ct},()=>Array(ct).fill(null));for(let e=0;e<ct;e+=1)for(let t=0;t<ct;t+=1){let i=Ao.filter(r=>{let s=t>=2&&Mn(n,e,t-1)===r&&Mn(n,e,t-2)===r,a=e>=2&&Mn(n,e-1,t)===r&&Mn(n,e-2,t)===r;return!s&&!a});n[e][t]=qr(i[Math.floor(Math.random()*i.length)])}return n}function qo(n){let e=[];for(let t=0;t<ct;t+=1){let i=0;for(;i<ct;){let r=Mn(n,t,i),s=i+1;for(;s<ct&&r&&Mn(n,t,s)===r;)s+=1;r&&s-i>=3&&e.push({color:r,orientation:"row",cells:Array.from({length:s-i},(a,o)=>[t,i+o])}),i=s}}for(let t=0;t<ct;t+=1){let i=0;for(;i<ct;){let r=Mn(n,i,t),s=i+1;for(;s<ct&&r&&Mn(n,s,t)===r;)s+=1;r&&s-i>=3&&e.push({color:r,orientation:"column",cells:Array.from({length:s-i},(a,o)=>[i+o,t])}),i=s}}return e}function Dd(n){let e=new Set;for(let t of n)for(let[i,r]of t.cells)e.add(Nn(i,r));return e}function Sd(n){for(let e=0;e<ct;e+=1)for(let t=0;t<ct;t+=1)for(let[i,r]of[[0,1],[1,0]]){let s=e+i,a=t+r;if(s>=ct||a>=ct)continue;if(n[e][t]?.special||n[s][a]?.special)return!0;[n[e][t],n[s][a]]=[n[s][a],n[e][t]];let o=qo(n).length>0;if([n[e][t],n[s][a]]=[n[s][a],n[e][t]],o)return!0}return!1}function jf(){let n=Pd();for(let e=0;e<100&&!Sd(n);e+=1)n=Pd();return n}function Gf(n,e,t=null,i=null){let r=Dd(n);if(!r.size)return null;let s=[i,t].filter(Boolean).find(({row:d,col:f})=>r.has(Nn(d,f))),a=new Set,o=new Set;for(let d of n){let f=d.orientation==="row"?a:o;for(let[E,U]of d.cells)f.add(Nn(E,U))}let l=[...a].find(d=>o.has(d)),c,p=s;if(n.some(d=>d.cells.length>=5))c="rainbow";else if(l){c="bomb";let[d,f]=l.split(",").map(Number);p={row:d,col:f}}else{let d=n.find(f=>f.cells.length>=4);if(!d)return null;c=d.orientation}if(!p){let d=n.find(U=>U.cells.length>=5)||n.find(U=>U.cells.length>=4)||n[0],[f,E]=d.cells[Math.floor(d.cells.length/2)];p={row:f,col:E}}if(e[p.row][p.col]?.special){let d=[...r].map(ys).find(([f,E])=>!e[f][E]?.special);if(!d)return null;[p.row,p.col]=d}let h=e[p.row][p.col];return{...p,gem:qr(h.color,c)}}function Ud(n,{level:e=1,language:t="de",extraTools:i=!1,onBack:r=()=>{},onReward:s=()=>{}}={}){if(!n||typeof n.appendChild!="function")throw new TypeError("mountMatch3 requires a DOM container.");let a=Math.max(1,Math.floor(Number(e)||1)),o=Ed[Math.min(a-1,Ed.length-1)],l=12+3*a,c=Object.hasOwn(Et,t)?t:"de",p=xd.map(w=>w.map(_=>qr(_))),h=bd,d=0,f=null,E=!1,U=!1,u=!1,b=null,S={shovel:i?3:2,watering:i?2:1},B={...S},g=document.createElement("section");g.className="match3-overlay",g.setAttribute("role","dialog"),g.setAttribute("aria-modal","true"),g.setAttribute("aria-labelledby",`match3-title-${Math.random().toString(36).slice(2)}`);let y=g.getAttribute("aria-labelledby");g.innerHTML=`
    <div class="match3-card">
      <header class="match3-header">
        <div class="match3-heading"><p class="match3-kicker"></p><h1 class="match3-title" id="${y}"></h1></div>
        <button class="match3-back" type="button"></button>
      </header>
      <details class="match3-instructions">
        <summary class="match3-instructions-toggle"></summary>
        <p class="match3-subtitle"></p>
      </details>
      <div class="match3-stats" aria-label="">
        <div class="match3-stat"><span class="match3-stat-label match3-moves-label"></span><strong class="match3-moves-value"></strong></div>
        <div class="match3-stat match3-goal-stat"><span class="match3-stat-label match3-goal-label"></span><span class="match3-goal-line"><span class="match3-target-gem" aria-hidden="true"></span><strong class="match3-goal-value"></strong></span></div>
        <div class="match3-stat"><span class="match3-stat-label match3-collected-label"></span><strong class="match3-collected-value"></strong></div>
      </div>
      <div class="match3-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${l}" aria-valuenow="0"><span class="match3-progress-fill"></span></div>
      <div class="match3-board" role="grid" aria-label=""></div>
      <details class="match3-power-guide" aria-label="">
        <summary class="match3-guide-title"></summary>
        <div class="match3-power-list"></div>
      </details>
      <section class="match3-booster-panel" aria-label="">
        <strong class="match3-booster-title"></strong>
        <div class="match3-booster-list">
          <button class="match3-booster" data-booster="shovel" type="button"><span class="match3-booster-icon" aria-hidden="true"><img class="match3-tool-icon match3-tool-shovel" alt=""></span><span class="match3-booster-copy"><b></b><small></small></span></button>
          <button class="match3-booster" data-booster="watering" type="button"><span class="match3-booster-icon" aria-hidden="true"><img class="match3-tool-icon match3-tool-watering" alt=""></span><span class="match3-booster-copy"><b></b><small></small></span></button>
        </div>
      </section>
      <p class="match3-hint" aria-live="polite" aria-atomic="true"></p>
      <div class="match3-result-actions"><button class="match3-result-button" type="button" hidden></button></div>
    </div>`,n.appendChild(g);let Q=w=>g.querySelector(w);Q(".match3-tool-shovel").src=He.shovel,Q(".match3-tool-watering").src=He.wateringCan;let m=Q(".match3-board"),D=Q(".match3-hint"),Y=Q(".match3-moves-value"),R=Q(".match3-collected-value"),A=Q(".match3-goal-value"),q=Q(".match3-progress"),W=Q(".match3-progress-fill"),C={shovel:Q('[data-booster="shovel"]'),watering:Q('[data-booster="watering"]')},v=[],G=null,j=!1;for(let w=0;w<ct;w+=1){let _=document.createElement("div");_.className="match3-row",_.setAttribute("role","row");let $=[];for(let me=0;me<ct;me+=1){let ye=document.createElement("button");ye.type="button",ye.className="match3-tile",ye.setAttribute("role","gridcell"),ye.dataset.row=String(w),ye.dataset.col=String(me),ye.setAttribute("aria-pressed","false"),ye.innerHTML='<span class="match3-gem" aria-hidden="true"></span><span class="match3-power-icon" aria-hidden="true"></span>',ye.addEventListener("click",()=>{if(j){j=!1;return}k(w,me)}),ye.addEventListener("keydown",Xe=>{let se={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[Xe.key];if(se){Xe.preventDefault();let Se=(w+se[0]+ct)%ct,Ke=(me+se[1]+ct)%ct;v[Se][Ke].focus()}}),$.push(ye),_.appendChild(ye)}v.push($),m.appendChild(_)}g.addEventListener("pointerdown",w=>{let _=w.target.closest?.(".match3-tile");!_||G||(_.setPointerCapture?.(w.pointerId),G={pointerId:w.pointerId,row:Number(_.dataset.row),col:Number(_.dataset.col),x:w.clientX,y:w.clientY})}),g.addEventListener("pointerup",w=>{if(!G||G.pointerId!==w.pointerId)return;let _=G;G=null;let $=w.clientX-_.x,me=w.clientY-_.y;if(Math.max(Math.abs($),Math.abs(me))<18)return;let[ye,Xe]=Math.abs($)>=Math.abs(me)?[0,Math.sign($)]:[Math.sign(me),0],O=_.row+ye,se=_.col+Xe;O<0||O>=ct||se<0||se>=ct||(j=!0,b?k(_.row,_.col):(f={row:_.row,col:_.col},k(O,se)),window.setTimeout(()=>{j=!1},80))}),g.addEventListener("pointercancel",w=>{G?.pointerId===w.pointerId&&(G=null)});function re(w){return Et[c][w]}function Z(){let w=Et[c],_={shovel:w.shovel,watering:w.watering};for(let $ of["shovel","watering"]){let me=C[$],ye=B[$];me.querySelector("b").textContent=_[$],me.querySelector("small").textContent=w.uses(ye),me.setAttribute("aria-label",`${_[$]}: ${w.uses(ye)}`),me.title=$==="shovel"?w.shovelReady:w.wateringReady,me.disabled=E||U||ye<=0,me.classList.toggle("is-armed",b===$)}g.classList.toggle("match3-booster-armed",!!b)}function ee(){let w=Et[c];Q(".match3-kicker").textContent=`${w.levelLabel} ${a}`,Q(".match3-title").textContent=w.title,Q(".match3-instructions-toggle").textContent=w.instructionsTitle,Q(".match3-subtitle").textContent=w.subtitle,Q(".match3-back").textContent=w.back,Q(".match3-moves-label").textContent=w.moves,Q(".match3-goal-label").textContent=w.goal,Q(".match3-collected-label").textContent=w.collected,Q(".match3-stats").setAttribute("aria-label",`${w.moves}, ${w.goal}, ${w.collected}`),m.setAttribute("aria-label",w.title),Q(".match3-power-guide").setAttribute("aria-label",w.powersTitle),Q(".match3-guide-title").textContent=w.powersTitle,Q(".match3-booster-panel").setAttribute("aria-label",w.boostersTitle),Q(".match3-booster-title").textContent=w.boostersTitle,U&&(Q(".match3-result-button").textContent=g.classList.contains("match3-won")?w.continueGarden:w.retry);let _={row:"\u2194",column:"\u2195",bomb:"\u273F",rainbow:"\u2727"};Q(".match3-power-list").replaceChildren();for(let $ of["row","column","bomb","rainbow"]){let me=document.createElement("span");me.className=`match3-power-chip match3-power-chip-${$}`,me.innerHTML=`<b aria-hidden="true">${_[$]}</b><span><strong>${w.powerNames[$]}</strong><small>${w.powerHints[$]}</small></span>`,Q(".match3-power-list").appendChild(me)}Q(".match3-target-gem").className=`match3-target-gem match3-gem-${o.toLowerCase()}`,A.textContent=`${w.colors[o]} \xB7 ${l}`,!U&&!f&&!E&&!b&&(D.textContent=w.hint),De(),ie(),Z()}function ie(){Y.textContent=String(h),R.textContent=`${Math.min(d,l)} / ${l}`,q.setAttribute("aria-valuenow",String(Math.min(d,l))),W.style.width=`${Math.min(100,d/l*100)}%`,g.classList.toggle("match3-low-moves",h<=5)}function De(){for(let w=0;w<ct;w+=1)for(let _=0;_<ct;_+=1){let $=v[w][_],me=p[w][_],ye=me?.color||"Green",Xe=me?.special||null;$.className=`match3-tile match3-gem-${ye.toLowerCase()}${Xe?` match3-special match3-special-${Xe}`:""}`,$.disabled=E||U||!me,$.setAttribute("aria-pressed",String(!!(f&&f.row===w&&f.col===_)));let O=Et[c].colors[ye],se=Xe?`, ${Et[c].powerNames[Xe]}`:"";$.setAttribute("aria-label",`${O}${se}, ${c==="de"?"Reihe":"linha"} ${w+1}, ${c==="de"?"Spalte":"coluna"} ${_+1}`),$.querySelector(".match3-power-icon").textContent=Xe?vf[Xe]:""}Z()}function ve(w,_){[p[w.row][w.col],p[_.row][_.col]]=[p[_.row][_.col],p[w.row][w.col]]}function k(w,_){if(E||U||!p[w][_])return;if(b){de(b,w,_);return}if(h<=0){f=null,D.textContent=Et[c].noMovesBoosters,De();return}if(!f){f={row:w,col:_},D.textContent=Et[c].selected(Et[c].colors[p[w][_].color],w+1,_+1),De();return}if(f.row===w&&f.col===_){f=null,D.textContent=Et[c].hint,De();return}let $=f,me={row:w,col:_};if(Math.abs($.row-w)+Math.abs($.col-_)!==1){f=me,D.textContent=Et[c].selected(Et[c].colors[p[w][_].color],w+1,_+1),De();return}f=null,E=!0,ve($,me),De(),window.setTimeout(()=>{if(u)return;let ye=qo(p),Xe=p[$.row][$.col],O=p[me.row][me.col],se=Xe.special||O.special;if(!ye.length&&!se){ve($,me),E=!1,D.textContent=Et[c].invalid,De();return}if(h-=1,ie(),se){let Se=Xe.special==="rainbow"?O.color:O.special==="rainbow"?Xe.color:null;D.textContent=Et[c].specialActivated,be({seedCells:[Nn($.row,$.col),Nn(me.row,me.col)],triggerColor:Se});return}be({preferredCells:[me,$]})},150)}function de(w,_,$){if(B[w]<=0)return;B[w]-=1,b=null,f=null,E=!0;let me=Et[c];D.textContent=w==="shovel"?me.shovelUsed:me.wateringUsed,Z(),De();let ye=[];if(w==="shovel")ye.push(Nn(_,$));else for(let Xe=Math.max(0,_-1);Xe<=Math.min(ct-1,_+1);Xe+=1)for(let O=Math.max(0,$-1);O<=Math.min(ct-1,$+1);O+=1)ye.push(Nn(Xe,O));window.setTimeout(()=>{u||be({seedCells:ye})},140)}function Le(w){E||U||B[w]<=0||(b=b===w?null:w,f=null,D.textContent=b?w==="shovel"?Et[c].shovelReady:Et[c].wateringReady:Et[c].boosterCancel,De(),Z())}function Me(w,_=null){let $=new Set(w),me=[...w],ye=new Set,Xe=(O,se)=>{if(O<0||O>=ct||se<0||se>=ct)return;let Se=Nn(O,se);$.has(Se)||($.add(Se),me.push(Se))};for(;me.length;){let O=me.shift();if(ye.has(O))continue;ye.add(O);let[se,Se]=ys(O),Ke=p[se]?.[Se];if(Ke?.special){if(Ke.special==="row")for(let Ae=0;Ae<ct;Ae+=1)Xe(se,Ae);else if(Ke.special==="column")for(let Ae=0;Ae<ct;Ae+=1)Xe(Ae,Se);else if(Ke.special==="bomb")for(let Ae=se-1;Ae<=se+1;Ae+=1)for(let ot=Se-1;ot<=Se+1;ot+=1)Xe(Ae,ot);else if(Ke.special==="rainbow"){let Ae=_||Ke.color;for(let ot=0;ot<ct;ot+=1)for(let J=0;J<ct;J+=1)Mn(p,ot,J)===Ae&&Xe(ot,J)}}}return $}function be({seedCells:w=[],protectedKey:_=null,triggerColor:$=null,preferredCells:me=[]}={}){if(u)return;let ye=qo(p),Xe=_;if(!Xe){let Se=Gf(ye,p,me[0]||null,me[1]||null);Se&&(p[Se.row][Se.col]=Se.gem,Xe=Nn(Se.row,Se.col),D.textContent=Et[c].specialCreated(Et[c].powerNames[Se.gem.special]))}let O=new Set([...Dd(ye),...w]);if(Xe&&O.delete(Xe),!O.size){E=!1,De(),ie(),d>=l?Ve(!0):h<=0?B.shovel+B.watering>0?D.textContent=Et[c].noMovesBoosters:Ve(!1):Sd(p)||(p=jf(),De(),D.textContent=Et[c].hint);return}let se=Me([...O],$);for(let Se of se){let[Ke,Ae]=ys(Se);Mn(p,Ke,Ae)===o&&(d+=1),v[Ke][Ae].classList.add("match3-clearing")}ie(),window.setTimeout(()=>{if(!u){for(let Se of se){let[Ke,Ae]=ys(Se);p[Ke][Ae]=null}for(let Se=0;Se<ct;Se+=1){let Ke=ct-1;for(let Ae=ct-1;Ae>=0;Ae-=1)p[Ae][Se]!==null&&(p[Ke][Se]=p[Ae][Se],Ke-=1);for(;Ke>=0;)p[Ke][Se]=qr(Ao[Math.floor(Math.random()*Ao.length)]),Ke-=1}De(),window.setTimeout(()=>be(),180)}},220)}function Ve(w){if(U||u)return;U=!0,E=!1,f=null,b=null,De(),D.textContent=w?Et[c].win:Et[c].lose,g.classList.add(w?"match3-won":"match3-lost");let _=Q(".match3-result-button");_.textContent=w?Et[c].continueGarden:Et[c].retry,_.hidden=!1,w&&s({level:a,nextLevel:a+1})}Q(".match3-back").addEventListener("click",()=>{U||u||(U=!0,r())}),Q(".match3-result-button").addEventListener("click",()=>{if(!(u||!U)){if(g.classList.contains("match3-won")){r();return}p=xd.map(w=>w.map(_=>qr(_))),h=bd,d=0,f=null,E=!1,U=!1,b=null,B.shovel=S.shovel,B.watering=S.watering,g.classList.remove("match3-won","match3-lost"),Q(".match3-result-button").hidden=!0,D.textContent=Et[c].hint,De(),ie()}}),C.shovel.addEventListener("click",()=>Le("shovel")),C.watering.addEventListener("click",()=>Le("watering"));function mt(w){c=Object.hasOwn(Et,w)?w:"de",ee()}function Ye(){u||(u=!0,g.remove())}return ee(),Q(".match3-back").focus({preventScroll:!0}),{setLanguage:mt,destroy:Ye,getLevel:()=>a}}var Rs=Object.freeze({"garden-oak":{area:"garden",asset:He.renovatedOak,label:"decorOak",className:"decor-oak"},"garden-cherry":{area:"garden",asset:He.renovatedCherry,label:"decorCherry",className:"decor-cherry"},"garden-flowers":{area:"garden",asset:He.renovatedWildflowers,label:"decorFlowers",className:"decor-flowers"},"garden-sunflowers":{area:"garden",asset:He.renovatedSunflowers,label:"decorSunflowers",className:"decor-sunflowers"},"garden-bush":{area:"garden",asset:He.bush,label:"decorBush",className:"decor-bush"},"garden-bench":{area:"garden",asset:He.renovatedBench,label:"decorBench",className:"decor-bench"},"garden-fountain":{area:"garden",asset:He.renovatedFountain,label:"decorFountain",className:"decor-fountain"},"villa-sofa":{area:"villa",asset:He.sofa,label:"decorSofa",className:"decor-sofa"},"villa-rug":{area:"villa",asset:He.rugRound,label:"decorRug",className:"decor-rug"},"villa-curtains":{area:"villa",asset:He.curtains,label:"decorCurtains",className:"decor-curtains"},"villa-fireplace":{area:"villa",asset:He.renovatedFireplace,label:"decorFireplace",className:"decor-fireplace"},"villa-plant":{area:"villa",asset:He.flowerBed,label:"decorPlant",className:"decor-plant"},"villa-frame":{area:"villa",asset:He.windowFrame,label:"decorFrame",className:"decor-frame"}});function gd(n){return Object.entries(Rs).filter(([,e])=>e.area===n).map(([e,t])=>({id:e,...t}))}function Ts(n,e=null){let t=Rs[n];return!t||e&&t.area!==e?null:{id:n,...t}}var Qd={de:{title:"Gertrudes Greinwald privater Garten",tagline:"Dein Zuhause. Deine Entscheidungen.",level:"Level",stars:"Sterne",nextPuzzle:"N\xE4chstes R\xE4tsel",play:"Match\u20113 spielen",garden:"Garten",villa:"Villa",puzzle:"R\xE4tsel",gardenScene:"Ein Garten voller neuer M\xF6glichkeiten",villaScene:"Ein Zimmer, das wieder aufbl\xFCht",gardenCaption:"Der Garten wartet auf Gertrudes n\xE4chsten Handgriff.",villaCaption:"Jede kleine Ver\xE4nderung macht das Haus ein St\xFCck mehr zu eurem.",taskHeading:"Was m\xF6chtest du ver\xE4ndern?",taskHint:"Tippe eine Aufgabe an, um Beschreibung und Auswahl zu \xF6ffnen.",gardenTasks:"Im Garten",villaTasks:"In der Villa",available:"Ausw\xE4hlen",renovate:"Renovieren",done:"Erledigt",cost:"Kosten",notEnough:"Daf\xFCr fehlen noch Sterne. Gewinne ein Match\u20113-Level und versuche es wieder.",renovated:"Das sieht schon viel gem\xFCtlicher aus.",reward:"Ein Stern f\xFCr dein Zuhause!",language:"Sprache wechseln",houseAlt:"Die helle Villa am Ende des Gartens",gardenAlt:"Realistisch illustrierter Garten mit Villa und freier Rasenfl\xE4che",villaAlt:"Realistisch illustriertes Wohnzimmer mit heller Tapete und Holzboden",pathTitle:"Den Gartenweg freilegen",pathDesc:"R\xE4ume die \xFCberwucherten Trittsteine frei.",pathMoss:"Moosstein",pathAmber:"Warmer Sandstein",flowersTitle:"Ein neues Blumenbeet anlegen",flowersDesc:"Such dir aus, was am Weg bl\xFChen soll.",flowersSunflower:"Sonnenblumen",flowersWild:"Wiesenblumen",treeTitle:"Einen Lieblingsbaum pflanzen",treeDesc:"Ein bl\xFChender Kirschbaum oder eine gr\xFCne Eiche?",treeCherry:"Kirschbl\xFCte",treeOak:"Alte Eiche",benchTitle:"Die Gartenbank auffrischen",benchDesc:"Ein neuer Anstrich f\xFCr den Lieblingsplatz.",benchOak:"Honigholz",benchSage:"Salbeigr\xFCn",fountainTitle:"Den Brunnen wieder in Gang bringen",fountainDesc:"Ein stiller Platz f\xFCr eine kleine Pause.",fountainBlue:"Klares Quellwasser",fountainRose:"Rosenmosaik",shedTitle:"Den Werkzeugschuppen herrichten",shedDesc:"Ein gut sortierter Schuppen bringt pro R\xE4tsel eine Schaufel und eine Gie\xDFkanne extra.",shedNeat:"Werkzeug sortieren",wallpaperTitle:"Eine neue Tapete w\xE4hlen",wallpaperDesc:"Gib dem Wohnzimmer eine frische, eigene Note.",wallpaperSage:"Salbeiblatt",wallpaperRose:"Rosenmuster",sofaTitle:"Das Sofa neu beziehen",sofaDesc:"Ein weicher Platz zum Lesen und Ausruhen.",sofaBlue:"Abendblau",sofaMoss:"Moosgr\xFCn",fireplaceTitle:"Den Kamin wieder w\xE4rmen",fireplaceDesc:"Ein knisterndes Feuer macht die Villa gleich wohnlicher.",fireplaceWarm:"Kaminfeuer",noRenovations:"Hier ist noch alles zu entdecken.",sceneGarden:"Gartenansicht",sceneVilla:"Wohnzimmeransicht",gardenLocations:"Garten erkunden",gardenLocationLawn:"Wiese",gardenLocationFountain:"Brunnen",gardenLocationTerrace:"Villa-Terrasse",villaRooms:"R\xE4ume der Villa",villaRoomLiving:"Wohnzimmer",villaRoomHall:"Flur",villaRoomKitchen:"K\xFCche",villaRoomBedroom:"Schlafzimmer",villaLocationGroup:"Standpunkte im Raum",villaLocationCenter:"Raummitte",villaLocationLivingSide:"Fensterseite",visitGarden:"Zum Garten",visitVilla:"In die Villa",retry:"Level erneut spielen",close:"Schlie\xDFen",openRenovation:"Im Vollbild renovieren",backToEstate:"Zur\xFCck zum Anwesen",closeTasks:"Aufgaben schlie\xDFen",openTasks:"Aufgaben \xF6ffnen",decorHeading:"M\xF6bel & Deko frei platzieren",decorHelp:"Tippe einen Gegenstand zum Einsetzen an und ziehe ihn an deinen Wunschplatz. In Garten und Villa links mit dem Joystick gehen und durch Ziehen umsehen.",villaWalkScene:"Begehbare 3D-Villa",villaWalkHint:"Links mit dem Joystick gehen \xB7 Bild ziehen zum Umsehen \xB7 WASD/Pfeile am PC",villaWalkJoystick:"Bewegungs-Joystick f\xFCr die Villa",villa3dUnavailable:"3D ist auf diesem Ger\xE4t nicht verf\xFCgbar.",gardenWalkScene:"Begehbarer 3D-Garten",gardenWalkHint:"Links mit dem Joystick gehen \xB7 Bild ziehen zum Umsehen \xB7 WASD/Pfeile am PC",gardenWalkJoystick:"Bewegungs-Joystick f\xFCr den Garten",garden3dUnavailable:"Der 3D-Garten ist auf diesem Ger\xE4t nicht verf\xFCgbar.",wallpaperTool:"Tapete direkt anbringen",wallpaperHint:"W\xE4hle ein Muster und tippe dann auf die Wand.",wallpaperPlaced:"Die Tapete wurde an der Wand angebracht.",decorAdded:"Gegenstand platziert. Ziehe ihn an deinen Wunschplatz.",decorLimit:"Hier k\xF6nnen h\xF6chstens 60 Deko-Gegenst\xE4nde stehen.",decorOak:"Eiche",decorCherry:"Kirschbaum",decorFlowers:"Wiesenblumen",decorSunflowers:"Sonnenblumen",decorBush:"Strauch",decorBench:"Gartenbank",decorFountain:"Brunnen",decorSofa:"Sofa",decorRug:"Teppich",decorCurtains:"Vorh\xE4nge",decorFireplace:"Kamin",decorPlant:"Blumentopf",decorFrame:"Wandbild"},"pt-BR":{title:"Jardim Particular de Gertrudes Greinwald",tagline:"Sua casa. Suas escolhas.",level:"N\xEDvel",stars:"Estrelas",nextPuzzle:"Pr\xF3ximo quebra-cabe\xE7a",play:"Jogar Match\u20113",garden:"Jardim",villa:"Vila",puzzle:"Desafio",gardenScene:"Um jardim cheio de novas possibilidades",villaScene:"Um c\xF4modo pronto para florescer",gardenCaption:"O jardim aguarda o pr\xF3ximo cuidado de Gertrudes.",villaCaption:"Cada mudan\xE7a deixa a casa ainda mais com a cara de voc\xEAs.",taskHeading:"O que voc\xEA quer transformar?",taskHint:"Toque em uma tarefa para ver a descri\xE7\xE3o e as op\xE7\xF5es.",gardenTasks:"No jardim",villaTasks:"Na vila",available:"Escolher",renovate:"Reformar",done:"Conclu\xEDdo",cost:"Custo",notEnough:"Ainda faltam estrelas. Ven\xE7a uma fase de Match\u20113 e tente novamente.",renovated:"A casa j\xE1 est\xE1 ficando mais aconchegante.",reward:"Uma estrela para sua casa!",language:"Trocar idioma",houseAlt:"A vila clara no fim do jardim",gardenAlt:"Jardim ilustrado com apar\xEAncia natural, uma vila e gramado aberto",villaAlt:"Sala ilustrada com apar\xEAncia natural, papel de parede claro e piso de madeira",pathTitle:"Revelar o caminho do jardim",pathDesc:"Liberte as pedras que cresceram entre as plantas.",pathMoss:"Pedra com musgo",pathAmber:"Pedra dourada",flowersTitle:"Criar um novo canteiro",flowersDesc:"Escolha o que vai florescer perto do caminho.",flowersSunflower:"Girass\xF3is",flowersWild:"Flores do campo",treeTitle:"Plantar uma \xE1rvore especial",treeDesc:"Uma cerejeira florida ou um carvalho verde?",treeCherry:"Cerejeira",treeOak:"Carvalho antigo",benchTitle:"Renovar o banco do jardim",benchDesc:"Uma nova cor para o lugar preferido.",benchOak:"Madeira mel",benchSage:"Verde s\xE1lvia",fountainTitle:"Fazer a fonte voltar a funcionar",fountainDesc:"Um cantinho tranquilo para uma pausa.",fountainBlue:"\xC1gua cristalina",fountainRose:"Mosaico de rosas",shedTitle:"Organizar o galp\xE3o de ferramentas",shedDesc:"Um galp\xE3o arrumado libera uma p\xE1 e um regador extras em cada fase.",shedNeat:"Organizar ferramentas",wallpaperTitle:"Escolher um papel de parede",wallpaperDesc:"D\xEA um toque novo e pessoal \xE0 sala.",wallpaperSage:"Folha de s\xE1lvia",wallpaperRose:"Estampa de rosas",sofaTitle:"Trocar o tecido do sof\xE1",sofaDesc:"Um lugar macio para ler e descansar.",sofaBlue:"Azul da noite",sofaMoss:"Verde musgo",fireplaceTitle:"Acender a lareira",fireplaceDesc:"Um fogo crepitante deixa a vila mais acolhedora.",fireplaceWarm:"Fogo aceso",noRenovations:"Ainda h\xE1 muito para descobrir por aqui.",sceneGarden:"Vista do jardim",sceneVilla:"Vista da sala",gardenLocations:"Explorar o jardim",gardenLocationLawn:"Gramado",gardenLocationFountain:"Fonte",gardenLocationTerrace:"Terra\xE7o da vila",villaRooms:"C\xF4modos da vila",villaRoomLiving:"Sala",villaRoomHall:"Hall",villaRoomKitchen:"Cozinha",villaRoomBedroom:"Quarto",villaLocationGroup:"Pontos no c\xF4modo",villaLocationCenter:"Centro",villaLocationLivingSide:"Lado da janela",visitGarden:"Ir ao jardim",visitVilla:"Entrar na vila",retry:"Jogar a fase novamente",close:"Fechar",openRenovation:"Reformar em tela cheia",backToEstate:"Voltar \xE0 propriedade",closeTasks:"Fechar tarefas",openTasks:"Abrir tarefas",decorHeading:"M\xF3veis e decora\xE7\xE3o",decorHelp:"Toque em um item para coloc\xE1-lo e arraste at\xE9 o local desejado. No jardim e na vila, mova com o joystick \xE0 esquerda e arraste a imagem para olhar.",villaWalkScene:"Vila 3D explor\xE1vel",villaWalkHint:"Use o joystick \xE0 esquerda para andar \xB7 arraste a imagem para olhar \xB7 WASD/setas no computador",villaWalkJoystick:"Joystick de movimento da vila",villa3dUnavailable:"O 3D n\xE3o est\xE1 dispon\xEDvel neste dispositivo.",gardenWalkScene:"Jardim 3D explor\xE1vel",gardenWalkHint:"Use o joystick \xE0 esquerda para andar \xB7 arraste a imagem para olhar \xB7 WASD/setas no computador",gardenWalkJoystick:"Joystick de movimento do jardim",garden3dUnavailable:"O jardim 3D n\xE3o est\xE1 dispon\xEDvel neste dispositivo.",wallpaperTool:"Aplicar papel de parede",wallpaperHint:"Escolha um padr\xE3o e toque na parede.",wallpaperPlaced:"O papel de parede foi aplicado.",decorAdded:"Item colocado. Arraste at\xE9 o local desejado.",decorLimit:"\xC9 poss\xEDvel colocar at\xE9 60 itens de decora\xE7\xE3o nesta cena.",decorOak:"Carvalho",decorCherry:"Cerejeira",decorFlowers:"Flores do campo",decorSunflowers:"Girass\xF3is",decorBush:"Arbusto",decorBench:"Banco de jardim",decorFountain:"Fonte",decorSofa:"Sof\xE1",decorRug:"Tapete",decorCurtains:"Cortinas",decorFireplace:"Lareira",decorPlant:"Vaso de flores",decorFrame:"Quadro"}};function xn(n="de"){return Qd[n]||Qd.de}var Bd=[{id:"path",area:"garden",cost:1,title:"pathTitle",description:"pathDesc",variants:[{id:"moss",label:"pathMoss"},{id:"amber",label:"pathAmber"}]},{id:"flowers",area:"garden",cost:2,title:"flowersTitle",description:"flowersDesc",variants:[{id:"sunflower",label:"flowersSunflower"},{id:"wild",label:"flowersWild"}]},{id:"tree",area:"garden",cost:3,title:"treeTitle",description:"treeDesc",variants:[{id:"cherry",label:"treeCherry"},{id:"oak",label:"treeOak"}]},{id:"bench",area:"garden",cost:2,title:"benchTitle",description:"benchDesc",variants:[{id:"oak",label:"benchOak"},{id:"sage",label:"benchSage"}]},{id:"fountain",area:"garden",cost:3,title:"fountainTitle",description:"fountainDesc",variants:[{id:"blue",label:"fountainBlue"},{id:"rose",label:"fountainRose"}]},{id:"shed",area:"garden",cost:3,title:"shedTitle",description:"shedDesc",variants:[{id:"neat",label:"shedNeat"}]},{id:"wallpaper",area:"villa",cost:1,title:"wallpaperTitle",description:"wallpaperDesc",variants:[{id:"sage",label:"wallpaperSage"},{id:"rose",label:"wallpaperRose"}]},{id:"sofa",area:"villa",cost:2,title:"sofaTitle",description:"sofaDesc",variants:[{id:"blue",label:"sofaBlue"},{id:"moss",label:"sofaMoss"}]},{id:"fireplace",area:"villa",cost:2,title:"fireplaceTitle",description:"fireplaceDesc",variants:[{id:"warm",label:"fireplaceWarm"}]}];function Xo(n){return Bd.filter(e=>e.area===n)}function Wf(n){return Bd.find(e=>e.id===n)||null}function Fo(n,e){return!!n.renovations?.[e]}function vt(n,e,t=""){return n.renovations?.[e]?.variant||t}function Vo(n,e,t){let i=Wf(e);if(!i||Fo(n,e)||n.stars<i.cost)return!1;let r=i.variants.find(s=>s.id===t)||i.variants[0];return n.stars-=i.cost,n.renovations[i.id]={variant:r.id},!0}function Ko(n){return n.variants[0]?.id||""}function Zn(n){let e=Number(n);return Number.isFinite(e)?Math.min(2.6,Math.max(1,e)):1}function Cs(n,e=.15){return Math.max(0,Math.abs(Number(e)||.15))+(Zn(n)-1)*.7}function Pn(n,e=50){let t=Number(n);return Number.isFinite(t)?Math.min(96,Math.max(4,t)):e}function Ms(n={},e=.15){let t=Math.max(0,Math.abs(Number(e)||.15)),i=r=>{let s=Number(r);return Number.isFinite(s)?Math.max(-t,Math.min(t,s)):0};return{x:i(n.x),y:i(n.y)}}var Ld=50,Nf=77.142857,J2=Nf/50,Y2=Math.PI/180,A2=180/Math.PI,Zf=n=>(n%360+360)%360,wf=(n,e,t)=>Math.max(e,Math.min(t,n));function Ii(n={}){let e=Number(n?.yaw),t=Number(n?.pitch);return{yaw:Zf(Number.isFinite(e)?e:0),pitch:wf(Number.isFinite(t)?t:0,-Ld,Ld)}}var Tt=Object.freeze([{id:"living",title:"villaRoomLiving",art:"villaScene",panorama:"villaLiving360"},{id:"hall",title:"villaRoomHall",art:"villaHall",panorama:"villaHall360"},{id:"kitchen",title:"villaRoomKitchen",art:"villaKitchen",panorama:"villaKitchen360"},{id:"bedroom",title:"villaRoomBedroom",art:"villaBedroom",panorama:"villaBedroom360"}]),kf=new Set(Tt.map(({id:n})=>n));function $i(n){return kf.has(n)?n:"living"}function Rd(n={}){return Object.fromEntries(Tt.map(({id:e})=>[e,Ii(n?.[e])]))}function Td(n={},e=1){return Object.fromEntries(Tt.map(({id:t})=>[t,Zn(n?.[t]??(t==="living"?e:1))]))}function Cd(n={},e={},t={}){return Object.fromEntries(Tt.map(({id:i})=>[i,Ms(n?.[i]??(i==="living"?e:{}),Cs(t?.[i],.42))]))}function Xr(n){return $i(n)}function Md(n,e,t=""){let i=document.createElement("img");return i.className=n,i.src=e,i.alt=t,i.draggable=!1,i.decoding="async",i}function Oi(n,e,t,i=""){let r=Md(e,t,i);return n.appendChild(r),r}function If(n,e,t){return n.decorations?.[e]?.find(i=>i.instance===t)||null}function _o(n,e,t,i,r,s=null,a=i){n.classList.add("scene-movable"),n.dataset.sceneMovable="true",n.dataset.instance=i,n.dataset.decorationKey=a,n.setAttribute("role","button"),n.setAttribute("tabindex","0"),n.setAttribute("aria-label",`${r}. ${e.language==="de"?"Zum Verschieben antippen und ziehen.":"Toque e arraste para mover."}`);let o=If(e,t,i),l=o?Pn(o.x):s?.x,c=o?Pn(o.y):s?.y;return l!==void 0&&c!==void 0&&(n.style.left=`${l}%`,n.style.top=`${c}%`,n.style.right="auto",n.style.bottom="auto",n.style.transform="translate(-50%, -50%)"),n}function $f(n,e,t,i,r="living"){for(let s of e.decorations?.[t]||[]){if(!s.instance.startsWith("placed-")||t==="villa"&&Xr(s.room)!==r)continue;let a=Rs[s.key];if(!a||a.area!==t)continue;let o=Md(`renovation-sprite placed-decoration ${a.className}`,a.asset,i[a.label]);_o(o,e,t,s.instance,i[a.label],null,s.key),n.appendChild(o)}}function Of(n,e,t,i){let r=["moss","amber"].includes(vt(e,"path"))?vt(e,"path"):"",s=["sunflower","wild"].includes(vt(e,"flowers"))?vt(e,"flowers"):"",a=["cherry","oak"].includes(vt(e,"tree"))?vt(e,"tree"):"",o=["oak","sage"].includes(vt(e,"bench"))?vt(e,"bench"):"",l=["blue","rose"].includes(vt(e,"fountain"))?vt(e,"fountain"):"",c=vt(e,"shed")==="neat"?"neat":"";n.innerHTML=`
    <div class="diorama diorama-garden ${i?"is-walkable":""} ${r?`has-path path-${r}`:""} ${a?"has-tree":""} ${s?"has-flowers":""} ${o?`has-bench bench-${o}`:""} ${l?`has-fountain fountain-${l}`:""} ${c?"has-shed":""}" role="${i?"group":"img"}" aria-label="${t.gardenAlt}">
      ${i?'<div class="garden-explorer-host"></div>':""}
      <div class="scene-garden-path" aria-hidden="true"></div>
      <div class="scene-shed" aria-hidden="true"><span class="shed-roof"></span><span class="shed-door"></span><span class="shed-tools"></span></div>
      <span class="scene-caption-tag">${t.sceneGarden}</span>
    </div>`;let p=n.querySelector(".diorama-garden");p.style.setProperty("--scene-art",`url("${He.gardenScene}")`);let h=(d,f,E,U,u)=>i&&_o(d,e,"garden",f,E,u,U);if(i&&c){let d=p.querySelector(".scene-shed");d.removeAttribute("aria-hidden"),_o(d,e,"garden","renovation-shed",t.shedTitle,{x:86,y:58},"shed")}a&&h(Oi(p,`renovation-sprite garden-tree tree-${a}`,a==="cherry"?He.renovatedCherry:He.renovatedOak,t[a==="cherry"?"decorCherry":"decorOak"]),"renovation-tree",t[a==="cherry"?"decorCherry":"decorOak"],`garden-${a}`,{x:36,y:64}),s&&h(Oi(p,"renovation-sprite garden-flowers",s==="sunflower"?He.renovatedSunflowers:He.renovatedWildflowers,t[s==="sunflower"?"decorSunflowers":"decorFlowers"]),"renovation-flowers",t[s==="sunflower"?"decorSunflowers":"decorFlowers"],`garden-${s}`,{x:58,y:72}),o&&h(Oi(p,`renovation-sprite garden-bench ${o==="sage"?"bench-sage":""}`,He.renovatedBench,t.decorBench),"renovation-bench",t.decorBench,"garden-bench",{x:76,y:65}),l&&h(Oi(p,`renovation-sprite garden-fountain ${l==="rose"?"fountain-rose":""}`,He.renovatedFountain,t.decorFountain),"renovation-fountain",t.decorFountain,"garden-fountain",{x:18,y:72}),i&&$f(p,e,"garden",t)}function Hf(n,e,t,i){let r=Xr(e.villaRoom),s=Tt.find(p=>p.id===r),a=["sage","rose"].includes(vt(e,"wallpaper"))?vt(e,"wallpaper"):"",o=r==="living"&&["blue","moss"].includes(vt(e,"sofa"))?vt(e,"sofa"):"",l=r==="living"&&vt(e,"fireplace")==="warm"?"warm":"";n.innerHTML=`
    <div class="diorama diorama-villa villa-room-${r} ${i?"is-walkable":""} ${r==="living"&&a?`wallpaper-${a}`:""} ${o?`has-sofa sofa-${o}`:""} ${l?"has-fireplace":""}" data-villa-room="${r}" role="${i?"group":"img"}" aria-label="${t[s.title]} \u2013 ${t.villaAlt}">
      ${i?'<div class="villa-explorer-host"></div>':""}
      <div class="renovated-wallpaper" aria-hidden="true"></div>
      <div class="renovated-rug" aria-hidden="true"></div>
      <span class="scene-caption-tag">${t[s.title]}</span>
    </div>`;let c=n.querySelector(".diorama-villa");c.style.setProperty("--scene-art",`url("${He[s.art]}")`),i&&r==="living"&&a&&(c.dataset.wallpaper=a),!i&&l&&Oi(c,"renovation-sprite villa-fireplace",He.renovatedFireplace,t.decorFireplace),!i&&o&&Oi(c,`renovation-sprite villa-sofa ${o==="blue"?"sofa-blue":""}`,He.renovatedSofa,t.decorSofa)}function vo(n,e,t="de"){let i=xn(t),r=!!n.closest(".fullscreen-scene-canvas");e.activeScene==="villa"?Hf(n,e,i,r):Of(n,e,i,r)}var ip=0,Pc=1,rp=2;var rs=1,sp=2,gr=3,gi=0,en=1,tn=2,vi=0,Qr=1,Dc=2,Sc=3,Uc=4,ap=5;var ji=100,op=101,cp=102,lp=103,dp=104,pp=200,hp=201,fp=202,up=203,gc=204,Qc=205,bp=206,mp=207,Ep=208,xp=209,Pp=210,Dp=211,Sp=212,Up=213,gp=214,ea=0,ta=1,na=2,hr=3,ia=4,ra=5,sa=6,aa=7,Bc=0,Qp=1,Bp=2,Kn=0,Lc=1,yc=2,Rc=3,Gi=4,Tc=5,Cc=6,Mc=7;var Jc=300,Wi=301,Br=302,Ja=303,Ya=304,qn=1e3,Yn=1001,oa=1002,Vt=1003,Lp=1004;var ss=1005;var Ot=1006,Aa=1007;var ii=1008;var sn=1009,Yc=1010,Ac=1011,Lr=1012,qa=1013,Qn=1014,Bn=1015,Ln=1016,Xa=1017,Fa=1018,Ni=1020,qc=35902,Xc=35899,Fc=1021,Vc=1022,yn=1023,zn=1026,ri=1027,Kc=1028,Va=1029,Qi=1030,Ka=1031;var _a=1033,as=33776,os=33777,cs=33778,ls=33779,va=35840,ja=35841,Ga=35842,Wa=35843,Na=36196,Za=37492,wa=37496,ka=37488,Ia=37489,ds=37490,$a=37491,Oa=37808,Ha=37809,za=37810,eo=37811,to=37812,no=37813,io=37814,ro=37815,so=37816,ao=37817,oo=37818,co=37819,lo=37820,po=37821,ho=36492,fo=36494,uo=36495,bo=36283,mo=36284,ps=36285,Eo=36286;var jr=2300,ca=2301,Hs=2302,dc=2303,pc=2400,hc=2401,fc=2402;var yp=3200;var xo=0,Rp=1,si="",Mt="srgb",Gr="srgb-linear",Wr="linear",ut="srgb";var zs=7680;var Tp=519,Cp=512,Mp=513,Jp=514,_c=515,Yp=516,Ap=517,vc=518,jc=519,qp=35044;var Gc="300 es",un=2e3,fr=2001;function zf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function eu(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Nr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xp(){let n=Nr("canvas");return n.style.display="block",n}var Jd={},ur=null;function Wc(...n){let e="THREE."+n.shift();ur?ur("log",e,...n):console.log(e,...n)}function Fp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=Fp(n);let e="THREE."+n.shift();if(ur)ur("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function We(...n){n=Fp(n);let e="THREE."+n.shift();if(ur)ur("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function vr(...n){let e=n.join(" ");e in Jd||(Jd[e]=!0,Ge(...n))}function Vp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Kp={[ea]:ea,[na]:sa,[ia]:ia,[hr]:ra,[ta]:ta,[sa]:na,[aa]:aa,[ra]:hr},Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jo=Math.PI/180,la=180/Math.PI;function hs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function tu(n,e){return(n%e+e)%e}function Go(n,e,t){return(1-t)*n+t*e}function _p(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Nc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nu(n,e){if(e.constructor===Float32Array)return n;let t=Nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function iu(n,e){if(e.constructor===Float32Array)return n;let t=Nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var $c=class $c{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$c.prototype.isVector2=!0;var Ie=$c,Fn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],p=i[r+2],h=i[r+3],d=s[a+0],f=s[a+1],E=s[a+2],U=s[a+3];if(h!==U||l!==d||c!==f||p!==E){let u=l*d+c*f+p*E+h*U;u<0&&(d=-d,f=-f,E=-E,U=-U,u=-u);let b=1-o;if(u<.9995){let S=Math.acos(u),B=Math.sin(S);b=Math.sin(b*S)/B,o=Math.sin(o*S)/B,l=l*b+d*o,c=c*b+f*o,p=p*b+E*o,h=h*b+U*o}else{l=l*b+d*o,c=c*b+f*o,p=p*b+E*o,h=h*b+U*o;let S=1/Math.sqrt(l*l+c*c+p*p+h*h);l*=S,c*=S,p*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=p,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],p=i[r+3],h=s[a],d=s[a+1],f=s[a+2],E=s[a+3];return e[t]=o*E+p*h+l*f-c*d,e[t+1]=l*E+p*d+c*h-o*f,e[t+2]=c*E+p*f+o*d-l*h,e[t+3]=p*E-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),p=o(r/2),h=o(s/2),d=l(i/2),f=l(r/2),E=l(s/2);switch(a){case"XYZ":this._x=d*p*h+c*f*E,this._y=c*f*h-d*p*E,this._z=c*p*E+d*f*h,this._w=c*p*h-d*f*E;break;case"YXZ":this._x=d*p*h+c*f*E,this._y=c*f*h-d*p*E,this._z=c*p*E-d*f*h,this._w=c*p*h+d*f*E;break;case"ZXY":this._x=d*p*h-c*f*E,this._y=c*f*h+d*p*E,this._z=c*p*E+d*f*h,this._w=c*p*h-d*f*E;break;case"ZYX":this._x=d*p*h-c*f*E,this._y=c*f*h+d*p*E,this._z=c*p*E-d*f*h,this._w=c*p*h+d*f*E;break;case"YZX":this._x=d*p*h+c*f*E,this._y=c*f*h+d*p*E,this._z=c*p*E-d*f*h,this._w=c*p*h-d*f*E;break;case"XZY":this._x=d*p*h-c*f*E,this._y=c*f*h-d*p*E,this._z=c*p*E+d*f*h,this._w=c*p*h+d*f*E;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],p=t[6],h=t[10],d=i+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(p-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(p-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+p)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+p)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,p=t._w;return this._x=i*p+a*o+r*c-s*l,this._y=r*p+a*l+s*o-i*c,this._z=s*p+a*c+i*l-r*o,this._w=a*p-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),p=Math.sin(c);l=Math.sin(l*c)/p,t=Math.sin(t*c)/p,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Oc=class Oc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),p=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*p,this.y=i+l*p+o*c-s*h,this.z=r+l*h+s*p-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wo.copy(this).projectOnVector(e),this.sub(Wo)}reflect(e){return this.sub(Wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Oc.prototype.isVector3=!0;var F=Oc,Wo=new F,Yd=new Fn,Hc=class Hc{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let p=this.elements;return p[0]=e,p[1]=r,p[2]=o,p[3]=t,p[4]=s,p[5]=l,p[6]=i,p[7]=a,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],p=i[4],h=i[7],d=i[2],f=i[5],E=i[8],U=r[0],u=r[3],b=r[6],S=r[1],B=r[4],g=r[7],y=r[2],Q=r[5],m=r[8];return s[0]=a*U+o*S+l*y,s[3]=a*u+o*B+l*Q,s[6]=a*b+o*g+l*m,s[1]=c*U+p*S+h*y,s[4]=c*u+p*B+h*Q,s[7]=c*b+p*g+h*m,s[2]=d*U+f*S+E*y,s[5]=d*u+f*B+E*Q,s[8]=d*b+f*g+E*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],p=e[8];return t*a*p-t*o*c-i*s*p+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],p=e[8],h=p*a-o*c,d=o*l-p*s,f=c*s-a*l,E=t*h+i*d+r*f;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);let U=1/E;return e[0]=h*U,e[1]=(r*c-p*i)*U,e[2]=(o*i-r*a)*U,e[3]=d*U,e[4]=(p*t-r*l)*U,e[5]=(r*s-o*t)*U,e[6]=f*U,e[7]=(i*l-c*t)*U,e[8]=(a*t-i*s)*U,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(No.makeScale(e,t)),this}rotate(e){return vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(No.makeRotation(-e)),this}translate(e,t){return vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(No.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Hc.prototype.isMatrix3=!0;var we=Hc,No=new we,Ad=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ru(){let n={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ut&&(r.r=Hn(r.r),r.g=Hn(r.g),r.b=Hn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(r.r=pr(r.r),r.g=pr(r.g),r.b=pr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===si?Wr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Gr]:{primaries:e,whitePoint:i,transfer:Wr,toXYZ:Ad,fromXYZ:qd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:Ad,fromXYZ:qd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),n}var st=ru();function Hn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Hi,da=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Hi===void 0&&(Hi=Nr("canvas")),Hi.width=e.width,Hi.height=e.height;let r=Hi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Hi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Hn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hn(t[i]/255)*255):t[i]=Hn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},su=0,br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Zo(r[a].image)):s.push(Zo(r[a]))}else s=Zo(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Zo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?da.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var au=0,wo=new F,Ht=class n extends Xn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Yn,r=Yn,s=Ot,a=ii,o=yn,l=sn,c=n.DEFAULT_ANISOTROPY,p=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=hs(),this.name="",this.source=new br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wo).x}get height(){return this.source.getSize(wo).y}get depth(){return this.source.getSize(wo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qn:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qn:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Jc;Ht.DEFAULT_ANISOTROPY=1;var zc=class zc{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],p=l[4],h=l[8],d=l[1],f=l[5],E=l[9],U=l[2],u=l[6],b=l[10];if(Math.abs(p-d)<.01&&Math.abs(h-U)<.01&&Math.abs(E-u)<.01){if(Math.abs(p+d)<.1&&Math.abs(h+U)<.1&&Math.abs(E+u)<.1&&Math.abs(c+f+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let B=(c+1)/2,g=(f+1)/2,y=(b+1)/2,Q=(p+d)/4,m=(h+U)/4,D=(E+u)/4;return B>g&&B>y?B<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(B),r=Q/i,s=m/i):g>y?g<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),i=Q/r,s=D/r):y<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),i=m/s,r=D/s),this.set(i,r,s,t),this}let S=Math.sqrt((u-E)*(u-E)+(h-U)*(h-U)+(d-p)*(d-p));return Math.abs(S)<.001&&(S=1),this.x=(u-E)/S,this.y=(h-U)/S,this.z=(d-p)/S,this.w=Math.acos((c+f+b-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zc.prototype.isVector4=!0;var Qt=zc,pa=class extends Xn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Ht({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new br(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends pa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zr=class extends Ht{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ha=class extends Ht{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ma=class Ma{constructor(e,t,i,r,s,a,o,l,c,p,h,d,f,E,U,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,p,h,d,f,E,U,u)}set(e,t,i,r,s,a,o,l,c,p,h,d,f,E,U,u){let b=this.elements;return b[0]=e,b[4]=t,b[8]=i,b[12]=r,b[1]=s,b[5]=a,b[9]=o,b[13]=l,b[2]=c,b[6]=p,b[10]=h,b[14]=d,b[3]=f,b[7]=E,b[11]=U,b[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ma().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/zi.setFromMatrixColumn(e,0).length(),s=1/zi.setFromMatrixColumn(e,1).length(),a=1/zi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),p=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=a*p,f=a*h,E=o*p,U=o*h;t[0]=l*p,t[4]=-l*h,t[8]=c,t[1]=f+E*c,t[5]=d-U*c,t[9]=-o*l,t[2]=U-d*c,t[6]=E+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*p,f=l*h,E=c*p,U=c*h;t[0]=d+U*o,t[4]=E*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*p,t[9]=-o,t[2]=f*o-E,t[6]=U+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*p,f=l*h,E=c*p,U=c*h;t[0]=d-U*o,t[4]=-a*h,t[8]=E+f*o,t[1]=f+E*o,t[5]=a*p,t[9]=U-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*p,f=a*h,E=o*p,U=o*h;t[0]=l*p,t[4]=E*c-f,t[8]=d*c+U,t[1]=l*h,t[5]=U*c+d,t[9]=f*c-E,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,E=o*l,U=o*c;t[0]=l*p,t[4]=U-d*h,t[8]=E*h+f,t[1]=h,t[5]=a*p,t[9]=-o*p,t[2]=-c*p,t[6]=f*h+E,t[10]=d-U*h}else if(e.order==="XZY"){let d=a*l,f=a*c,E=o*l,U=o*c;t[0]=l*p,t[4]=-h,t[8]=c*p,t[1]=d*h+U,t[5]=a*p,t[9]=f*h-E,t[2]=E*h-f,t[6]=o*p,t[10]=U*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ou,e,cu)}lookAt(e,t,i){let r=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),di.crossVectors(i,on),di.lengthSq()===0&&(Math.abs(i.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),di.crossVectors(i,on)),di.normalize(),Js.crossVectors(on,di),r[0]=di.x,r[4]=Js.x,r[8]=on.x,r[1]=di.y,r[5]=Js.y,r[9]=on.y,r[2]=di.z,r[6]=Js.z,r[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],p=i[1],h=i[5],d=i[9],f=i[13],E=i[2],U=i[6],u=i[10],b=i[14],S=i[3],B=i[7],g=i[11],y=i[15],Q=r[0],m=r[4],D=r[8],Y=r[12],R=r[1],A=r[5],q=r[9],W=r[13],C=r[2],v=r[6],G=r[10],j=r[14],re=r[3],Z=r[7],ee=r[11],ie=r[15];return s[0]=a*Q+o*R+l*C+c*re,s[4]=a*m+o*A+l*v+c*Z,s[8]=a*D+o*q+l*G+c*ee,s[12]=a*Y+o*W+l*j+c*ie,s[1]=p*Q+h*R+d*C+f*re,s[5]=p*m+h*A+d*v+f*Z,s[9]=p*D+h*q+d*G+f*ee,s[13]=p*Y+h*W+d*j+f*ie,s[2]=E*Q+U*R+u*C+b*re,s[6]=E*m+U*A+u*v+b*Z,s[10]=E*D+U*q+u*G+b*ee,s[14]=E*Y+U*W+u*j+b*ie,s[3]=S*Q+B*R+g*C+y*re,s[7]=S*m+B*A+g*v+y*Z,s[11]=S*D+B*q+g*G+y*ee,s[15]=S*Y+B*W+g*j+y*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],p=e[2],h=e[6],d=e[10],f=e[14],E=e[3],U=e[7],u=e[11],b=e[15],S=l*f-c*d,B=o*f-c*h,g=o*d-l*h,y=a*f-c*p,Q=a*d-l*p,m=a*h-o*p;return t*(U*S-u*B+b*g)-i*(E*S-u*y+b*Q)+r*(E*B-U*y+b*m)-s*(E*g-U*Q+u*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],p=e[10];return t*(a*p-o*c)-i*(s*p-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],p=e[8],h=e[9],d=e[10],f=e[11],E=e[12],U=e[13],u=e[14],b=e[15],S=t*o-i*a,B=t*l-r*a,g=t*c-s*a,y=i*l-r*o,Q=i*c-s*o,m=r*c-s*l,D=p*U-h*E,Y=p*u-d*E,R=p*b-f*E,A=h*u-d*U,q=h*b-f*U,W=d*b-f*u,C=S*W-B*q+g*A+y*R-Q*Y+m*D;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/C;return e[0]=(o*W-l*q+c*A)*v,e[1]=(r*q-i*W-s*A)*v,e[2]=(U*m-u*Q+b*y)*v,e[3]=(d*Q-h*m-f*y)*v,e[4]=(l*R-a*W-c*Y)*v,e[5]=(t*W-r*R+s*Y)*v,e[6]=(u*g-E*m-b*B)*v,e[7]=(p*m-d*g+f*B)*v,e[8]=(a*q-o*R+c*D)*v,e[9]=(i*R-t*q-s*D)*v,e[10]=(E*Q-U*g+b*S)*v,e[11]=(h*g-p*Q-f*S)*v,e[12]=(o*Y-a*A-l*D)*v,e[13]=(t*A-i*Y+r*D)*v,e[14]=(U*B-E*y-u*S)*v,e[15]=(p*y-h*B+d*S)*v,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,p=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,p*o+i,p*l-r*a,0,c*l-r*o,p*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,p=a+a,h=o+o,d=s*c,f=s*p,E=s*h,U=a*p,u=a*h,b=o*h,S=l*c,B=l*p,g=l*h,y=i.x,Q=i.y,m=i.z;return r[0]=(1-(U+b))*y,r[1]=(f+g)*y,r[2]=(E-B)*y,r[3]=0,r[4]=(f-g)*Q,r[5]=(1-(d+b))*Q,r[6]=(u+S)*Q,r[7]=0,r[8]=(E+B)*m,r[9]=(u-S)*m,r[10]=(1-(d+U))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=zi.set(r[0],r[1],r[2]).length(),o=zi.set(r[4],r[5],r[6]).length(),l=zi.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Dn.copy(this);let c=1/a,p=1/o,h=1/l;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=p,Dn.elements[5]*=p,Dn.elements[6]*=p,Dn.elements[8]*=h,Dn.elements[9]*=h,Dn.elements[10]*=h,t.setFromRotationMatrix(Dn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=un,l=!1){let c=this.elements,p=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),E,U;if(l)E=s/(a-s),U=a*s/(a-s);else if(o===un)E=-(a+s)/(a-s),U=-2*a*s/(a-s);else if(o===fr)E=-a/(a-s),U=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=p,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=E,c[14]=U,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=un,l=!1){let c=this.elements,p=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r),E,U;if(l)E=1/(a-s),U=a/(a-s);else if(o===un)E=-2/(a-s),U=-(a+s)/(a-s);else if(o===fr)E=-1/(a-s),U=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=p,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=E,c[14]=U,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ma.prototype.isMatrix4=!0;var Ut=Ma,zi=new F,Dn=new Ut,ou=new F(0,0,0),cu=new F(1,1,1),di=new F,Js=new F,on=new F,Xd=new Ut,Fd=new Fn,ei=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],p=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-p,f),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fd.setFromEuler(this),this.setFromQuaternion(Fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lu=0,Vd=new F,er=new Fn,wn=new Ut,Ys=new F,Fr=new F,du=new F,pu=new Fn,Kd=new F(1,0,0),_d=new F(0,1,0),vd=new F(0,0,1),jd={type:"added"},hu={type:"removed"},tr={type:"childadded",child:null},ko={type:"childremoved",child:null},wt=class n extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new ei,i=new Fn,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ut},normalMatrix:{value:new we}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(Kd,e)}rotateY(e){return this.rotateOnAxis(_d,e)}rotateZ(e){return this.rotateOnAxis(vd,e)}translateOnAxis(e,t){return Vd.copy(e).applyQuaternion(this.quaternion),this.position.add(Vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kd,e)}translateY(e){return this.translateOnAxis(_d,e)}translateZ(e){return this.translateOnAxis(vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ys.copy(e):Ys.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(Fr,Ys,this.up):wn.lookAt(Ys,Fr,this.up),this.quaternion.setFromRotationMatrix(wn),r&&(wn.extractRotation(r.matrixWorld),er.setFromRotationMatrix(wn),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jd),tr.child=e,this.dispatchEvent(tr),tr.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hu),ko.child=e,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jd),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,e,du),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,pu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,p=l.length;c<p;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),p=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),E=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),p.length>0&&(i.images=p),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),E.length>0&&(i.nodes=E)}return i.object=r,i;function a(o){let l=[];for(let c in o){let p=o[c];delete p.metadata,l.push(p)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};wt.DEFAULT_UP=new F(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xt=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},fu={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let U of e.hand.values()){let u=t.getJointPose(U,i),b=this._getHandJoint(c,U);u!==null&&(b.matrix.fromArray(u.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=u.radius),b.visible=u!==null}let p=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=p.position.distanceTo(h.position),f=.02,E=.005;c.inputState.pinching&&d>f+E?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-E&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fu)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new xt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},As={h:0,s:0,l:0};function Io(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=tu(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Io(a,s,e+1/3),this.g=Io(a,s,e),this.b=Io(a,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=Mt){function i(s){s!==void 0&&parseFloat(s)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let i=vp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return st.workingToColorSpace(Zt.copy(this),e),Math.round(lt(Zt.r*255,0,255))*65536+Math.round(lt(Zt.g*255,0,255))*256+Math.round(lt(Zt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Zt.copy(this),t);let i=Zt.r,r=Zt.g,s=Zt.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,p=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=p<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=p,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Mt){st.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,i=Zt.g,r=Zt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(As);let i=Go(pi.h,As.h,t),r=Go(pi.s,As.s,t),s=Go(pi.l,As.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new $e;$e.NAMES=vp;var qi=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xi=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sn=new F,kn=new F,$o=new F,In=new F,nr=new F,ir=new F,Gd=new F,Oo=new F,Ho=new F,zo=new F,ec=new Qt,tc=new Qt,nc=new Qt,bi=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Sn.subVectors(e,t),r.cross(Sn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Sn.subVectors(r,t),kn.subVectors(i,t),$o.subVectors(e,t);let a=Sn.dot(Sn),o=Sn.dot(kn),l=Sn.dot($o),c=kn.dot(kn),p=kn.dot($o),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-o*p)*d,E=(a*p-o*l)*d;return s.set(1-f-E,E,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,In.x),l.addScaledVector(a,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return ec.setScalar(0),tc.setScalar(0),nc.setScalar(0),ec.fromBufferAttribute(e,t),tc.fromBufferAttribute(e,i),nc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ec,s.x),a.addScaledVector(tc,s.y),a.addScaledVector(nc,s.z),a}static isFrontFacing(e,t,i,r){return Sn.subVectors(i,t),kn.subVectors(e,t),Sn.cross(kn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),Sn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;nr.subVectors(r,i),ir.subVectors(s,i),Oo.subVectors(e,i);let l=nr.dot(Oo),c=ir.dot(Oo);if(l<=0&&c<=0)return t.copy(i);Ho.subVectors(e,r);let p=nr.dot(Ho),h=ir.dot(Ho);if(p>=0&&h<=p)return t.copy(r);let d=l*h-p*c;if(d<=0&&l>=0&&p<=0&&l-p>0)return a=l/(l-p),t.copy(i).addScaledVector(nr,a);zo.subVectors(e,s);let f=nr.dot(zo),E=ir.dot(zo);if(E>=0&&f<=E)return t.copy(s);let U=f*c-l*E;if(U<=0&&c>=0&&E<=0)return o=c/(c-E),t.copy(i).addScaledVector(ir,o);let u=p*E-f*h;if(u<=0&&h-p>=0&&f-E>=0)return Gd.subVectors(s,r),o=(h-p)/(h-p+(f-E)),t.copy(r).addScaledVector(Gd,o);let b=1/(u+U+d);return a=U*b,o=d*b,t.copy(i).addScaledVector(nr,a).addScaledVector(ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(s,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qs.copy(i.boundingBox)),qs.applyMatrix4(e.matrixWorld),this.union(qs)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vr),Xs.subVectors(this.max,Vr),rr.subVectors(e.a,Vr),sr.subVectors(e.b,Vr),ar.subVectors(e.c,Vr),hi.subVectors(sr,rr),fi.subVectors(ar,sr),Mi.subVectors(rr,ar);let t=[0,-hi.z,hi.y,0,-fi.z,fi.y,0,-Mi.z,Mi.y,hi.z,0,-hi.x,fi.z,0,-fi.x,Mi.z,0,-Mi.x,-hi.y,hi.x,0,-fi.y,fi.x,0,-Mi.y,Mi.x,0];return!ic(t,rr,sr,ar,Xs)||(t=[1,0,0,0,1,0,0,0,1],!ic(t,rr,sr,ar,Xs))?!1:(Fs.crossVectors(hi,fi),t=[Fs.x,Fs.y,Fs.z],ic(t,rr,sr,ar,Xs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new F,new F,new F,new F,new F,new F,new F,new F],Un=new F,qs=new mi,rr=new F,sr=new F,ar=new F,hi=new F,fi=new F,Mi=new F,Vr=new F,Xs=new F,Fs=new F,Ji=new F;function ic(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ji.fromArray(n,s);let o=r.x*Math.abs(Ji.x)+r.y*Math.abs(Ji.y)+r.z*Math.abs(Ji.z),l=e.dot(Ji),c=t.dot(Ji),p=i.dot(Ji);if(Math.max(-Math.max(l,c,p),Math.min(l,c,p))>o)return!1}return!0}var Ct=new F,Vs=new Ie,uu=0,An=class extends Xn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qp,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?Nc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vs.fromBufferAttribute(this,t),Vs.applyMatrix3(e),this.setXY(t,Vs.x,Vs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):iu(e,this.array)}};var wr=class extends An{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var kr=class extends An{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends An{constructor(e,t,i){super(new Float32Array(e),t,i)}},bu=new mi,Kr=new F,rc=new F,xr=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):bu.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Kr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(rc)),this.expandByPoint(Kr.copy(e.center).sub(rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mu=0,fn=new Ut,sc=new wt,or=new F,cn=new mi,_r=new mi,Xt=new F,bn=class n extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zf(e)?kr:wr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new we().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,i){return fn.makeTranslation(e,t,i),this.applyMatrix4(fn),this}scale(e,t,i){return fn.makeScale(e,t,i),this.applyMatrix4(fn),this}lookAt(e){return sc.lookAt(e),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(cn.min,_r.min),cn.expandByPoint(Xt),Xt.addVectors(cn.max,_r.max),cn.expandByPoint(Xt)):(cn.expandByPoint(_r.min),cn.expandByPoint(_r.max))}cn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Xt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Xt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,p=o.count;c<p;c++)Xt.fromBufferAttribute(o,c),l&&(or.fromBufferAttribute(e,c),Xt.add(or)),r=Math.max(r,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new An(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let Y=0;Y<i.count;Y++)o[Y]=new F,l[Y]=new F;let p=new F,h=new F,d=new F,f=new Ie,E=new Ie,U=new Ie,u=new F,b=new F;function S(Y,R,A){c[Y]=c[R]=c[A]=1,p.fromBufferAttribute(i,Y),h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,A),f.fromBufferAttribute(s,Y),E.fromBufferAttribute(s,R),U.fromBufferAttribute(s,A),h.sub(p),d.sub(p),E.sub(f),U.sub(f);let q=1/(E.x*U.y-U.x*E.y);isFinite(q)&&(u.copy(h).multiplyScalar(U.y).addScaledVector(d,-E.y).multiplyScalar(q),b.copy(d).multiplyScalar(E.x).addScaledVector(h,-U.x).multiplyScalar(q),o[Y].add(u),o[R].add(u),o[A].add(u),l[Y].add(b),l[R].add(b),l[A].add(b))}let B=this.groups;B.length===0&&(B=[{start:0,count:e.count}]);for(let Y=0,R=B.length;Y<R;++Y){let A=B[Y],q=A.start,W=A.count;for(let C=q,v=q+W;C<v;C+=3)S(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let g=new F,y=new F,Q=new F,m=new F;function D(Y){Q.fromBufferAttribute(r,Y),m.copy(Q);let R=o[Y];g.copy(R),g.sub(Q.multiplyScalar(Q.dot(R))).normalize(),y.crossVectors(m,R);let q=y.dot(l[Y])<0?-1:1;a.setXYZW(Y,g.x,g.y,g.z,q)}for(let Y=0,R=i.count;Y<R;++Y)c[Y]&&D(Y);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,p=new F,h=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let E=e.getX(d+0),U=e.getX(d+1),u=e.getX(d+2);r.fromBufferAttribute(t,E),s.fromBufferAttribute(t,U),a.fromBufferAttribute(t,u),p.subVectors(a,s),h.subVectors(r,s),p.cross(h),o.fromBufferAttribute(i,E),l.fromBufferAttribute(i,U),c.fromBufferAttribute(i,u),o.add(p),l.add(p),c.add(p),i.setXYZ(E,o.x,o.y,o.z),i.setXYZ(U,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),p.subVectors(a,s),h.subVectors(r,s),p.cross(h),i.setXYZ(d+0,p.x,p.y,p.z),i.setXYZ(d+1,p.x,p.y,p.z),i.setXYZ(d+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){let c=o.array,p=o.itemSize,h=o.normalized,d=new c.constructor(l.length*p),f=0,E=0;for(let U=0,u=l.length;U<u;U++){o.isInterleavedBufferAttribute?f=l[U]*o.data.stride+o.offset:f=l[U]*p;for(let b=0;b<p;b++)d[E++]=c[f++]}return new An(d,p,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let p=0,h=c.length;p<h;p++){let d=c[p],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],p=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];p.push(f.toJSON(e.data))}p.length>0&&(r[l]=p,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let p=r[c];this.setAttribute(c,p.clone(t))}let s=e.morphAttributes;for(let c in s){let p=[],h=s[c];for(let d=0,f=h.length;d<f;d++)p.push(h[d].clone(t));this.morphAttributes[c]=p}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,p=a.length;c<p;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ac=new F,Eu=new F,xu=new we,$t=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ac.subVectors(i,t).cross(Eu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(ac),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||xu.getNormalMatrix(e),r=this.coplanarPoint(ac).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pu=0,Ei=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=Qr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gc,this.blendDst=Qc,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new $t().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ie().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var On=new F,oc=new F,Ks=new F,_s=new F,Ir=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){oc.copy(e).add(t).multiplyScalar(.5),Ks.copy(t).sub(e).normalize(),_s.copy(this.origin).sub(oc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ks),o=_s.dot(this.direction),l=-_s.dot(Ks),c=_s.lengthSq(),p=Math.abs(1-a*a),h,d,f,E;if(p>0)if(h=a*l-o,d=a*o-l,E=s*p,h>=0)if(d>=-E)if(d<=E){let U=1/p;h*=U,d*=U,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-E?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=E?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(oc).addScaledVector(Ks,d),f}intersectSphere(e,t){if(e.radius<0)return null;On.subVectors(e.center,this.origin);let i=On.dot(this.direction),r=On.dot(On)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,p=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),p>=0?(s=(e.min.y-d.y)*p,a=(e.max.y-d.y)*p):(s=(e.max.y-d.y)*p,a=(e.min.y-d.y)*p),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,p=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,E=t.x-a.x,U=t.y-a.y,u=t.z-a.z,b=i.x-a.x,S=i.y-a.y,B=i.z-a.z,g=Math.abs(l),y=Math.abs(c),Q=Math.abs(p),m,D,Y,R,A,q,W,C,v,G,j,re;if(g>=y&&g>=Q?(Y=l,q=h,v=E,re=b,l>=0?(m=c,D=p,R=d,A=f,W=U,C=u,G=S,j=B):(m=p,D=c,R=f,A=d,W=u,C=U,G=B,j=S)):y>=Q?(Y=c,q=d,v=U,re=S,c>=0?(m=p,D=l,R=f,A=h,W=u,C=E,G=B,j=b):(m=l,D=p,R=h,A=f,W=E,C=u,G=b,j=B)):(Y=p,q=f,v=u,re=B,p>=0?(m=l,D=c,R=h,A=d,W=E,C=U,G=b,j=S):(m=c,D=l,R=d,A=h,W=U,C=E,G=S,j=b)),Y===0)return null;let Z=m/Y,ee=D/Y,ie=1/Y,De=R-Z*q,ve=A-ee*q,k=W-Z*v,de=C-ee*v,Le=G-Z*re,Me=j-ee*re,be=Le*de-Me*k,Ve=De*Me-ve*Le,mt=k*ve-de*De;if(r){if(be<0||Ve<0||mt<0)return null}else if((be<0||Ve<0||mt<0)&&(be>0||Ve>0||mt>0))return null;let Ye=be+Ve+mt;if(Ye===0)return null;let w=ie*(be*q+Ve*v+mt*re);return(Ye>0?w<0:w>0)?null:this.at(w/Ye,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fa=class extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wd=new Ut,Yi=new Ir,vs=new xr,Nd=new F,js=new F,Gs=new F,Ws=new F,cc=new F,Ns=new F,Zd=new F,Zs=new F,Ne=class extends wt{constructor(e=new bn,t=new fa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ns.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let p=o[l],h=s[l];p!==0&&(cc.fromBufferAttribute(h,e),a?Ns.addScaledVector(cc,p):Ns.addScaledVector(cc.sub(t),p))}t.add(Ns)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vs.copy(i.boundingSphere),vs.applyMatrix4(s),Yi.copy(e.ray).recast(e.near),!(vs.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(vs,Nd)===null||Yi.origin.distanceToSquared(Nd)>(e.far-e.near)**2))&&(Wd.copy(s).invert(),Yi.copy(e.ray).applyMatrix4(Wd),!(i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,p=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let E=0,U=d.length;E<U;E++){let u=d[E],b=a[u.materialIndex],S=Math.max(u.start,f.start),B=Math.min(o.count,Math.min(u.start+u.count,f.start+f.count));for(let g=S,y=B;g<y;g+=3){let Q=o.getX(g),m=o.getX(g+1),D=o.getX(g+2);r=ws(this,b,e,i,c,p,h,Q,m,D),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=u.materialIndex,t.push(r))}}else{let E=Math.max(0,f.start),U=Math.min(o.count,f.start+f.count);for(let u=E,b=U;u<b;u+=3){let S=o.getX(u),B=o.getX(u+1),g=o.getX(u+2);r=ws(this,a,e,i,c,p,h,S,B,g),r&&(r.faceIndex=Math.floor(u/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let E=0,U=d.length;E<U;E++){let u=d[E],b=a[u.materialIndex],S=Math.max(u.start,f.start),B=Math.min(l.count,Math.min(u.start+u.count,f.start+f.count));for(let g=S,y=B;g<y;g+=3){let Q=g,m=g+1,D=g+2;r=ws(this,b,e,i,c,p,h,Q,m,D),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=u.materialIndex,t.push(r))}}else{let E=Math.max(0,f.start),U=Math.min(l.count,f.start+f.count);for(let u=E,b=U;u<b;u+=3){let S=u,B=u+1,g=u+2;r=ws(this,a,e,i,c,p,h,S,B,g),r&&(r.faceIndex=Math.floor(u/3),t.push(r))}}}};function Du(n,e,t,i,r,s,a,o){let l;if(e.side===en?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===gi,o),l===null)return null;Zs.copy(o),Zs.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Zs);return c<t.near||c>t.far?null:{distance:c,point:Zs.clone(),object:n}}function ws(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,js),n.getVertexPosition(l,Gs),n.getVertexPosition(c,Ws);let p=Du(n,e,t,i,js,Gs,Ws,Zd);if(p){let h=new F;bi.getBarycoord(Zd,js,Gs,Ws,h),r&&(p.uv=bi.getInterpolatedAttribute(r,o,l,c,h,new Ie)),s&&(p.uv1=bi.getInterpolatedAttribute(s,o,l,c,h,new Ie)),a&&(p.normal=bi.getInterpolatedAttribute(a,o,l,c,h,new F),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};bi.getNormal(js,Gs,Ws,d.normal),p.face=d,p.barycoord=h}return p}var ua=class extends Ht{constructor(e=null,t=1,i=1,r,s,a,o,l,c=Vt,p=Vt,h,d){super(null,a,o,l,c,p,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=new xr,Su=new Ie(.5,.5),ks=new F,xi=class{constructor(e=new $t,t=new $t,i=new $t,r=new $t,s=new $t,a=new $t){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=un,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],p=s[4],h=s[5],d=s[6],f=s[7],E=s[8],U=s[9],u=s[10],b=s[11],S=s[12],B=s[13],g=s[14],y=s[15];if(r[0].setComponents(c-a,f-p,b-E,y-S).normalize(),r[1].setComponents(c+a,f+p,b+E,y+S).normalize(),r[2].setComponents(c+o,f+h,b+U,y+B).normalize(),r[3].setComponents(c-o,f-h,b-U,y-B).normalize(),i)r[4].setComponents(l,d,u,g).normalize(),r[5].setComponents(c-l,f-d,b-u,y-g).normalize();else if(r[4].setComponents(c-l,f-d,b-u,y-g).normalize(),t===un)r[5].setComponents(c+l,f+d,b+u,y+g).normalize();else if(t===fr)r[5].setComponents(l,d,u,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){Ai.center.set(0,0,0);let t=Su.distanceTo(e.center);return Ai.radius=.7071067811865476+t,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ks.x=r.normal.x>0?e.max.x:e.min.x,ks.y=r.normal.y>0?e.max.y:e.min.y,ks.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ks)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wd=new Ut,ba=class n{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];wd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new xi),i[r].setFromProjectionMatrix(wd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new xi),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var $r=class extends Ht{constructor(e=[],t=Wi,i,r,s,a,o,l,c,p){super(e,t,i,r,s,a,o,l,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fi=class extends Ht{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ti=class extends Ht{constructor(e,t,i=Qn,r,s,a,o=Vt,l=Vt,c,p=zn,h=1){if(p!==zn&&p!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,a,o,l,p,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Or=class extends ti{constructor(e,t=Qn,i=Wi,r,s,a=Vt,o=Vt,l,c=zn){let p={width:e,height:e,depth:1},h=[p,p,p,p,p,p];super(e,e,t,i,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hr=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gn=class n extends bn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],p=[],h=[],d=0,f=0;E("z","y","x",-1,-1,i,t,e,a,s,0),E("z","y","x",1,-1,i,t,-e,a,s,1),E("x","z","y",1,1,e,i,t,r,a,2),E("x","z","y",1,-1,e,i,-t,r,a,3),E("x","y","z",1,-1,e,t,i,r,s,4),E("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(p,3)),this.setAttribute("uv",new gt(h,2));function E(U,u,b,S,B,g,y,Q,m,D,Y){let R=g/m,A=y/D,q=g/2,W=y/2,C=Q/2,v=m+1,G=D+1,j=0,re=0,Z=new F;for(let ee=0;ee<G;ee++){let ie=ee*A-W;for(let De=0;De<v;De++){let ve=De*R-q;Z[U]=ve*S,Z[u]=ie*B,Z[b]=C,c.push(Z.x,Z.y,Z.z),Z[U]=0,Z[u]=0,Z[b]=Q>0?1:-1,p.push(Z.x,Z.y,Z.z),h.push(De/m),h.push(1-ee/D),j+=1}}for(let ee=0;ee<D;ee++)for(let ie=0;ie<m;ie++){let De=d+ie+v*ee,ve=d+ie+v*(ee+1),k=d+(ie+1)+v*(ee+1),de=d+(ie+1)+v*ee;l.push(De,ve,de),l.push(ve,k,de),re+=6}o.addGroup(f,re,Y),f+=re,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Pr=class n extends bn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new F,p=new Ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),p.x=(a[d]/e+1)/2,p.y=(a[d+1]/e+1)/2,l.push(p.x,p.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(o,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Kt=class n extends bn{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let p=[],h=[],d=[],f=[],E=0,U=[],u=i/2,b=0;S(),a===!1&&(e>0&&B(!0),t>0&&B(!1)),this.setIndex(p),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function S(){let g=new F,y=new F,Q=0,m=(t-e)/i;for(let D=0;D<=s;D++){let Y=[],R=D/s,A=R*(t-e)+e;for(let q=0;q<=r;q++){let W=q/r,C=W*l+o,v=Math.sin(C),G=Math.cos(C);y.x=A*v,y.y=-R*i+u,y.z=A*G,h.push(y.x,y.y,y.z),g.set(v,m,G).normalize(),d.push(g.x,g.y,g.z),f.push(W,1-R),Y.push(E++)}U.push(Y)}for(let D=0;D<r;D++)for(let Y=0;Y<s;Y++){let R=U[Y][D],A=U[Y+1][D],q=U[Y+1][D+1],W=U[Y][D+1];(e>0||Y!==0)&&(p.push(R,A,W),Q+=3),(t>0||Y!==s-1)&&(p.push(A,q,W),Q+=3)}c.addGroup(b,Q,0),b+=Q}function B(g){let y=E,Q=new Ie,m=new F,D=0,Y=g===!0?e:t,R=g===!0?1:-1;for(let q=1;q<=r;q++)h.push(0,u*R,0),d.push(0,R,0),f.push(.5,.5),E++;let A=E;for(let q=0;q<=r;q++){let C=q/r*l+o,v=Math.cos(C),G=Math.sin(C);m.x=Y*G,m.y=u*R,m.z=Y*v,h.push(m.x,m.y,m.z),d.push(0,R,0),Q.x=v*.5+.5,Q.y=G*.5*R+.5,f.push(Q.x,Q.y),E++}for(let q=0;q<r;q++){let W=y+q,C=A+q;g===!0?p.push(C,C+1,W):p.push(C+1,C,W),D+=3}c.addGroup(b,D,g===!0?1:2),b+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zr=class n extends Kt{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ma=class n extends bn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),c(i),p(),this.setAttribute("position",new gt(s,3)),this.setAttribute("normal",new gt(s.slice(),3)),this.setAttribute("uv",new gt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let B=new F,g=new F,y=new F;for(let Q=0;Q<t.length;Q+=3)f(t[Q+0],B),f(t[Q+1],g),f(t[Q+2],y),l(B,g,y,S)}function l(S,B,g,y){let Q=y+1,m=[];for(let D=0;D<=Q;D++){m[D]=[];let Y=S.clone().lerp(g,D/Q),R=B.clone().lerp(g,D/Q),A=Q-D;for(let q=0;q<=A;q++)q===0&&D===Q?m[D][q]=Y:m[D][q]=Y.clone().lerp(R,q/A)}for(let D=0;D<Q;D++)for(let Y=0;Y<2*(Q-D)-1;Y++){let R=Math.floor(Y/2);Y%2===0?(d(m[D][R+1]),d(m[D+1][R]),d(m[D][R])):(d(m[D][R+1]),d(m[D+1][R+1]),d(m[D+1][R]))}}function c(S){let B=new F;for(let g=0;g<s.length;g+=3)B.x=s[g+0],B.y=s[g+1],B.z=s[g+2],B.normalize().multiplyScalar(S),s[g+0]=B.x,s[g+1]=B.y,s[g+2]=B.z}function p(){let S=new F;for(let B=0;B<s.length;B+=3){S.x=s[B+0],S.y=s[B+1],S.z=s[B+2];let g=u(S)/2/Math.PI+.5,y=b(S)/Math.PI+.5;a.push(g,1-y)}E(),h()}function h(){for(let S=0;S<a.length;S+=6){let B=a[S+0],g=a[S+2],y=a[S+4],Q=Math.max(B,g,y),m=Math.min(B,g,y);Q>.9&&m<.1&&(B<.2&&(a[S+0]+=1),g<.2&&(a[S+2]+=1),y<.2&&(a[S+4]+=1))}}function d(S){s.push(S.x,S.y,S.z)}function f(S,B){let g=S*3;B.x=e[g+0],B.y=e[g+1],B.z=e[g+2]}function E(){let S=new F,B=new F,g=new F,y=new F,Q=new Ie,m=new Ie,D=new Ie;for(let Y=0,R=0;Y<s.length;Y+=9,R+=6){S.set(s[Y+0],s[Y+1],s[Y+2]),B.set(s[Y+3],s[Y+4],s[Y+5]),g.set(s[Y+6],s[Y+7],s[Y+8]),Q.set(a[R+0],a[R+1]),m.set(a[R+2],a[R+3]),D.set(a[R+4],a[R+5]),y.copy(S).add(B).add(g).divideScalar(3);let A=u(y);U(Q,R+0,S,A),U(m,R+2,B,A),U(D,R+4,g,A)}}function U(S,B,g,y){y<0&&S.x===1&&(a[B]=S.x-1),g.x===0&&g.z===0&&(a[B]=y/2/Math.PI+.5)}function u(S){return Math.atan2(S.z,-S.x)}function b(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Dr=class n extends ma{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var dn=class n extends bn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,p=l+1,h=e/o,d=t/l,f=[],E=[],U=[],u=[];for(let b=0;b<p;b++){let S=b*d-a;for(let B=0;B<c;B++){let g=B*h-s;E.push(g,-S,0),U.push(0,0,1),u.push(B/o),u.push(1-b/l)}}for(let b=0;b<l;b++)for(let S=0;S<o;S++){let B=S+c*b,g=S+c*(b+1),y=S+1+c*(b+1),Q=S+1+c*b;f.push(B,g,Q),f.push(g,y,Q)}this.setIndex(f),this.setAttribute("position",new gt(E,3)),this.setAttribute("normal",new gt(U,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var zt=class n extends bn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,p=[],h=new F,d=new F,f=[],E=[],U=[],u=[];for(let b=0;b<=i;b++){let S=[],B=b/i,g=a+B*o,y=e*Math.cos(g),Q=Math.sqrt(e*e-y*y),m=0;b===0&&a===0?m=.5/t:b===i&&l===Math.PI&&(m=-.5/t);for(let D=0;D<=t;D++){let Y=D/t,R=r+Y*s;h.x=-Q*Math.cos(R),h.y=y,h.z=Q*Math.sin(R),E.push(h.x,h.y,h.z),d.copy(h).normalize(),U.push(d.x,d.y,d.z),u.push(Y+m,1-B),S.push(c++)}p.push(S)}for(let b=0;b<i;b++)for(let S=0;S<t;S++){let B=p[b][S+1],g=p[b][S],y=p[b+1][S],Q=p[b+1][S+1];(b!==0||a>0)&&f.push(B,g,Q),(b!==i-1||l<Math.PI)&&f.push(g,y,Q)}this.setIndex(f),this.setAttribute("position",new gt(E,3)),this.setAttribute("normal",new gt(U,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Zi(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(kd(r))r.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(kd(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function kt(n){let e={};for(let t=0;t<n.length;t++){let i=Zi(n[t]);for(let r in i)e[r]=i[r]}return e}function kd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Uu(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var jp={clone:Zi,merge:kt},gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gu,this.fragmentShader=Qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=Uu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ie().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new we().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ut().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ea=class extends Vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ni=class extends Ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var xa=class extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pa=class extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Is(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Pi=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Da=class extends Pi{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pc,endingEnd:pc}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case hc:s=e,o=2*t-i;break;case fc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hc:a=e,l=2*i-t;break;case fc:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,p=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*p,this._offsetNext=a*p}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,p=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,E=(i-t)/(r-t),U=E*E,u=U*E,b=-d*u+2*d*U-d*E,S=(1+d)*u+(-1.5-2*d)*U+(-.5+d)*E+1,B=(-1-f)*u+(1.5+f)*U+.5*E,g=f*u-f*U;for(let y=0;y!==o;++y)s[y]=b*a[p+y]+S*a[c+y]+B*a[l+y]+g*a[h+y];return s}},Sa=class extends Pi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,p=(i-t)/(r-t),h=1-p;for(let d=0;d!==o;++d)s[d]=a[c+d]*h+a[l+d]*p;return s}},Ua=class extends Pi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ga=class extends Pi{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,p=this.inTangents,h=this.outTangents;if(!p||!h){let E=(i-t)/(r-t),U=1-E;for(let u=0;u!==o;++u)s[u]=a[c+u]*U+a[l+u]*E;return s}let d=o*2,f=e-1;for(let E=0;E!==o;++E){let U=a[c+E],u=a[l+E],b=f*d+E*2,S=h[b],B=h[b+1],g=e*d+E*2,y=p[g],Q=p[g+1],m=Lu(i,t,S,y,r);s[E]=Gp(m,U,B,Q,u)}return s}};function Gp(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function Bu(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function Lu(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=Gp(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=Bu(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var pn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cr(t,this.TimeBufferType),this.values=cr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:cr(e.times,Array),values:cr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Is(e.settings)&&(i.settings={inTangents:cr(e.settings.inTangents,Array),outTangents:cr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ga(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case ca:t=this.InterpolantFactoryMethodLinear;break;case Hs:t=this.InterpolantFactoryMethodSmooth;break;case dc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return Hs;case this.InterpolantFactoryMethodBezier:return dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Is(this.settings)&&(Id(this.settings.inTangents,e),Id(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Is(this.settings)&&($d(this.settings.inTangents,e),$d(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&eu(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Hs,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],p=e[o+1];if(c!==p&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,d=h-i,f=h+i;for(let E=0;E!==i;++E){let U=t[h+E];if(U!==t[d+E]||U!==t[f+E]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Is(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Id(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function $d(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=ca;var Di=class extends pn{constructor(e,t,i){super(e,t,i)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=jr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends pn{constructor(e,t,i,r){super(e,t,i,r)}};Qa.prototype.ValueTypeName="color";var Ba=class extends pn{constructor(e,t,i,r){super(e,t,i,r)}};Ba.prototype.ValueTypeName="number";var La=class extends Pi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let p=c+o;c!==p;c+=4)Fn.slerpFlat(s,0,a,c-o,a,c,l);return s}},es=class extends pn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}};es.prototype.ValueTypeName="quaternion";es.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends pn{constructor(e,t,i){super(e,t,i)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=jr;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends pn{constructor(e,t,i,r){super(e,t,i,r)}};ya.prototype.ValueTypeName="vector";var Ra=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(p){o++,s===!1&&r.onStart!==void 0&&r.onStart(p,a,o),s=!0},this.itemEnd=function(p){a++,r.onProgress!==void 0&&r.onProgress(p,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),l?l(p):p},this.setURLModifier=function(p){return l=p,this},this.addHandler=function(p,h){return c.push(p,h),this},this.removeHandler=function(p){let h=c.indexOf(p);return h!==-1&&c.splice(h,2),this},this.getHandler=function(p){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],E=c[h+1];if(f.global&&(f.lastIndex=0),f.test(p))return E}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wp=new Ra,Ta=class{constructor(e){this.manager=e!==void 0?e:Wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=class extends wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vi=class extends Sr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lc=new Ut,Od=new F,Hd=new F,ts=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Od.setFromMatrixPosition(e.matrixWorld),t.position.copy(Od),Hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(lc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===fr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$s=new F,Os=new Fn,Jn=new F,ns=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($s,Os,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($s,Os,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose($s,Os,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($s,Os,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ui=new F,zd=new Ie,ep=new Ie,Ft=class extends ns{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=la*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return la*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,zd,ep),t.subVectors(ep,zd)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var uc=class extends ts{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0}},Ui=class extends Sr{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new uc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},is=class extends ns{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=p*this.view.offsetY,l=o-p*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bc=class extends ts{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ki=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new bc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var lr=-90,dr=1,Ur=class extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ft(lr,dr,e,t);r.layers=this.layers,this.add(r);let s=new Ft(lr,dr,e,t);s.layers=this.layers,this.add(s);let a=new Ft(lr,dr,e,t);a.layers=this.layers,this.add(a);let o=new Ft(lr,dr,e,t);o.layers=this.layers,this.add(o);let l=new Ft(lr,dr,e,t);l.layers=this.layers,this.add(l);let c=new Ft(lr,dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===un)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,p]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;let U=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=U,e.setRenderTarget(i,5,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(h,d,f),e.xr.enabled=E,i.texture.needsPMREMUpdate=!0}},Ca=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var wc="\\[\\]\\.:\\/",yu=new RegExp("["+wc+"]","g"),kc="[^"+wc+"]",Ru="[^"+wc.replace("\\.","")+"]",Tu=/((?:WC+[\/:])*)/.source.replace("WC",kc),Cu=/(WCOD+)?/.source.replace("WCOD",Ru),Mu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kc),Ju=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kc),Yu=new RegExp("^"+Tu+Cu+Mu+Ju+"$"),Au=["material","materials","bones","map"],mc=class{constructor(e,t,i){let r=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yu,"")}static parseTrackName(e){let t=Yu.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Au.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===c){c=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=mc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z2=new Float32Array(1);var tp=new Ut,_i=class{constructor(e,t,i=0,r=1/0){this.ray=new Ir(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tp),this}intersectObject(e,t=!0,i=[]){return Ec(e,this,i,t),i.sort(np),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Ec(e[r],this,i,t);return i.sort(np),i}};function np(n,e){return n.distance-e.distance}function Ec(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Ec(s[a],e,t,!0)}}var el=class el{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};el.prototype.isMatrix2=!0;var xc=el;function Ic(n,e,t,i){let r=qu(i);switch(t){case Fc:return n*e;case Kc:return n*e/r.components*r.byteLength;case Va:return n*e/r.components*r.byteLength;case Qi:return n*e*2/r.components*r.byteLength;case Ka:return n*e*2/r.components*r.byteLength;case Vc:return n*e*3/r.components*r.byteLength;case yn:return n*e*4/r.components*r.byteLength;case _a:return n*e*4/r.components*r.byteLength;case as:case os:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cs:case ls:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ja:case Wa:return Math.max(n,16)*Math.max(e,8)/4;case va:case Ga:return Math.max(n,8)*Math.max(e,8)/2;case Na:case Za:case ka:case Ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wa:case ds:case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case za:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case eo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case to:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case no:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case io:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ro:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case so:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ao:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case oo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case co:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case lo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case po:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ho:case fo:case uo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bo:case mo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ps:case Eo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qu(n){switch(n){case sn:case Yc:return{byteLength:1,components:1};case Lr:case Ac:case Ln:return{byteLength:2,components:1};case Xa:case Fa:return{byteLength:2,components:4};case Qn:case qa:case Bn:return{byteLength:4,components:1};case qc:case Xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function hh(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Fu(n){let e=new WeakMap;function t(o,l){let c=o.array,p=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,p),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let p=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,p);else{h.sort((f,E)=>f.start-E.start);let d=0;for(let f=1;f<h.length;f++){let E=h[d],U=h[f];U.start<=E.start+E.count+1?E.count=Math.max(E.count,U.start+U.count-E.start):(++d,h[d]=U)}h.length=d+1;for(let f=0,E=h.length;f<E;f++){let U=h[f];n.bufferSubData(c,U.start*p.BYTES_PER_ELEMENT,p,U.start,U.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ku=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ju=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Nu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,wu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ku=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$u=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ou=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Hu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,eb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ib=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ab=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ob=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,lb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,db=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fb="gl_FragColor = linearToOutputTexel( gl_FragColor );",ub=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,mb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Eb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Db=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ub=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Bb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Tb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Cb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ab=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,qb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kb=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,_b=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,wb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ib=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$b=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ob=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,am=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Um=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Wm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Nm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Zm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$m=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Om=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Hm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,n1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,r1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,s1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,c1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,d1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,h1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,f1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,b1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,m1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:Vu,alphahash_pars_fragment:Ku,alphamap_fragment:_u,alphamap_pars_fragment:vu,alphatest_fragment:ju,alphatest_pars_fragment:Gu,aomap_fragment:Wu,aomap_pars_fragment:Nu,batching_pars_vertex:Zu,batching_vertex:wu,begin_vertex:ku,beginnormal_vertex:Iu,bsdfs:$u,iridescence_fragment:Ou,bumpmap_pars_fragment:Hu,clipping_planes_fragment:zu,clipping_planes_pars_fragment:eb,clipping_planes_pars_vertex:tb,clipping_planes_vertex:nb,color_fragment:ib,color_pars_fragment:rb,color_pars_vertex:sb,color_vertex:ab,common:ob,defaultnormal_vertex:cb,displacementmap_pars_vertex:lb,displacementmap_vertex:db,emissivemap_fragment:pb,emissivemap_pars_fragment:hb,colorspace_fragment:fb,colorspace_pars_fragment:ub,envmap_fragment:bb,envmap_common_pars_fragment:mb,envmap_pars_fragment:Eb,envmap_pars_vertex:xb,envmap_physical_pars_fragment:Tb,envmap_vertex:Pb,fog_vertex:Db,fog_pars_vertex:Sb,fog_fragment:Ub,fog_pars_fragment:gb,gradientmap_pars_fragment:Qb,lightmap_pars_fragment:Bb,lights_lambert_fragment:Lb,lights_lambert_pars_fragment:yb,lights_pars_begin:Rb,lights_toon_fragment:Cb,lights_toon_pars_fragment:Mb,lights_phong_fragment:Jb,lights_phong_pars_fragment:Yb,lights_physical_fragment:Ab,lights_physical_pars_fragment:qb,lights_fragment_begin:Xb,lights_fragment_maps:Fb,lights_fragment_end:Vb,lightprobes_pars_fragment:Kb,logdepthbuf_fragment:_b,logdepthbuf_pars_fragment:vb,logdepthbuf_pars_vertex:jb,logdepthbuf_vertex:Gb,map_fragment:Wb,map_pars_fragment:Nb,map_particle_fragment:Zb,map_particle_pars_fragment:wb,metalnessmap_fragment:kb,metalnessmap_pars_fragment:Ib,morphinstance_vertex:$b,morphcolor_vertex:Ob,morphnormal_vertex:Hb,morphtarget_pars_vertex:zb,morphtarget_vertex:em,normal_fragment_begin:tm,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:rm,normal_vertex:sm,normalmap_pars_fragment:am,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:cm,clearcoat_pars_fragment:lm,iridescence_pars_fragment:dm,opaque_fragment:pm,packing:hm,premultiplied_alpha_fragment:fm,project_vertex:um,dithering_fragment:bm,dithering_pars_fragment:mm,roughnessmap_fragment:Em,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:Pm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Sm,shadowmask_pars_fragment:Um,skinbase_vertex:gm,skinning_pars_vertex:Qm,skinning_vertex:Bm,skinnormal_vertex:Lm,specularmap_fragment:ym,specularmap_pars_fragment:Rm,tonemapping_fragment:Tm,tonemapping_pars_fragment:Cm,transmission_fragment:Mm,transmission_pars_fragment:Jm,uv_pars_fragment:Ym,uv_pars_vertex:Am,uv_vertex:qm,worldpos_vertex:Xm,background_vert:Fm,background_frag:Vm,backgroundCube_vert:Km,backgroundCube_frag:_m,cube_vert:vm,cube_frag:jm,depth_vert:Gm,depth_frag:Wm,distance_vert:Nm,distance_frag:Zm,equirect_vert:wm,equirect_frag:km,linedashed_vert:Im,linedashed_frag:$m,meshbasic_vert:Om,meshbasic_frag:Hm,meshlambert_vert:zm,meshlambert_frag:e1,meshmatcap_vert:t1,meshmatcap_frag:n1,meshnormal_vert:i1,meshnormal_frag:r1,meshphong_vert:s1,meshphong_frag:a1,meshphysical_vert:o1,meshphysical_frag:c1,meshtoon_vert:l1,meshtoon_frag:d1,points_vert:p1,points_frag:h1,shadow_vert:f1,shadow_frag:u1,sprite_vert:b1,sprite_frag:m1},Qe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},vn={basic:{uniforms:kt([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:kt([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:kt([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:kt([Qe.common,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.roughnessmap,Qe.metalnessmap,Qe.fog,Qe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:kt([Qe.common,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.gradientmap,Qe.fog,Qe.lights,{emissive:{value:new $e(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:kt([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:kt([Qe.points,Qe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:kt([Qe.common,Qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:kt([Qe.common,Qe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:kt([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:kt([Qe.sprite,Qe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:kt([Qe.common,Qe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:kt([Qe.lights,Qe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};vn.physical={uniforms:kt([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new we},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Po={r:0,b:0,g:0},E1=new Ut,fh=new we;fh.set(-1,0,0,0,1,0,0,0,1);function x1(n,e,t,i,r,s){let a=new $e(0),o=r===!0?0:1,l,c,p=null,h=0,d=null;function f(S){let B=S.isScene===!0?S.background:null;if(B&&B.isTexture){let g=S.backgroundBlurriness>0;B=e.get(B,g)}return B}function E(S){let B=!1,g=f(S);g===null?u(a,o):g&&g.isColor&&(u(g,1),B=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||B)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function U(S,B){let g=f(B);g&&g.isCubeTexture?(c===void 0&&(c=new Ne(new gn(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:Zi(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,Q,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(B.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fh),c.material.toneMapped=st.getTransfer(g.colorSpace)!==ut,(p!==g||h!==g.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,p=g,h=g.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ne(new dn(2,2),new Vn({name:"BackgroundMaterial",uniforms:Zi(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,l.material.toneMapped=st.getTransfer(g.colorSpace)!==ut,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(p!==g||h!==g.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,p=g,h=g.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function u(S,B){S.getRGB(Po,Zc(n)),t.buffers.color.setClear(Po.r,Po.g,Po.b,B,s)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,B=1){a.set(S),o=B,u(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,u(a,o)},render:E,addToRenderList:U,dispose:b}}function P1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(A,q,W,C,v){let G=!1,j=h(A,C,W,q);s!==j&&(s=j,c(s.object)),G=f(A,C,W,v),G&&E(A,C,W,v),v!==null&&e.update(v,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,g(A,q,W,C),v!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(v).buffer))}function l(){return n.createVertexArray()}function c(A){return n.bindVertexArray(A)}function p(A){return n.deleteVertexArray(A)}function h(A,q,W,C){let v=C.wireframe===!0,G=i[q.id];G===void 0&&(G={},i[q.id]=G);let j=A.isInstancedMesh===!0?A.id:0,re=G[j];re===void 0&&(re={},G[j]=re);let Z=re[W.id];Z===void 0&&(Z={},re[W.id]=Z);let ee=Z[v];return ee===void 0&&(ee=d(l()),Z[v]=ee),ee}function d(A){let q=[],W=[],C=[];for(let v=0;v<t;v++)q[v]=0,W[v]=0,C[v]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:W,attributeDivisors:C,object:A,attributes:{},index:null}}function f(A,q,W,C){let v=s.attributes,G=q.attributes,j=0,re=W.getAttributes();for(let Z in re)if(re[Z].location>=0){let ie=v[Z],De=G[Z];if(De===void 0&&(Z==="instanceMatrix"&&A.instanceMatrix&&(De=A.instanceMatrix),Z==="instanceColor"&&A.instanceColor&&(De=A.instanceColor)),ie===void 0||ie.attribute!==De||De&&ie.data!==De.data)return!0;j++}return s.attributesNum!==j||s.index!==C}function E(A,q,W,C){let v={},G=q.attributes,j=0,re=W.getAttributes();for(let Z in re)if(re[Z].location>=0){let ie=G[Z];ie===void 0&&(Z==="instanceMatrix"&&A.instanceMatrix&&(ie=A.instanceMatrix),Z==="instanceColor"&&A.instanceColor&&(ie=A.instanceColor));let De={};De.attribute=ie,ie&&ie.data&&(De.data=ie.data),v[Z]=De,j++}s.attributes=v,s.attributesNum=j,s.index=C}function U(){let A=s.newAttributes;for(let q=0,W=A.length;q<W;q++)A[q]=0}function u(A){b(A,0)}function b(A,q){let W=s.newAttributes,C=s.enabledAttributes,v=s.attributeDivisors;W[A]=1,C[A]===0&&(n.enableVertexAttribArray(A),C[A]=1),v[A]!==q&&(n.vertexAttribDivisor(A,q),v[A]=q)}function S(){let A=s.newAttributes,q=s.enabledAttributes;for(let W=0,C=q.length;W<C;W++)q[W]!==A[W]&&(n.disableVertexAttribArray(W),q[W]=0)}function B(A,q,W,C,v,G,j){j===!0?n.vertexAttribIPointer(A,q,W,v,G):n.vertexAttribPointer(A,q,W,C,v,G)}function g(A,q,W,C){U();let v=C.attributes,G=W.getAttributes(),j=q.defaultAttributeValues;for(let re in G){let Z=G[re];if(Z.location>=0){let ee=v[re];if(ee===void 0&&(re==="instanceMatrix"&&A.instanceMatrix&&(ee=A.instanceMatrix),re==="instanceColor"&&A.instanceColor&&(ee=A.instanceColor)),ee!==void 0){let ie=ee.normalized,De=ee.itemSize,ve=e.get(ee);if(ve===void 0)continue;let k=ve.buffer,de=ve.type,Le=ve.bytesPerElement,Me=de===n.INT||de===n.UNSIGNED_INT||ee.gpuType===qa;if(ee.isInterleavedBufferAttribute){let be=ee.data,Ve=be.isInterleavedBuffer===!0?be.stride:be.itemSize,mt=ee.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Ye=0;Ye<Z.locationSize;Ye++)b(Z.location+Ye,be.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ye=0;Ye<Z.locationSize;Ye++)u(Z.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,k);for(let Ye=0;Ye<Z.locationSize;Ye++)B(Z.location+Ye,De/Z.locationSize,de,ie,Ve*Le,(mt+De/Z.locationSize*Ye)*Le,Me)}else{if(ee.isInstancedBufferAttribute){for(let be=0;be<Z.locationSize;be++)b(Z.location+be,ee.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let be=0;be<Z.locationSize;be++)u(Z.location+be);n.bindBuffer(n.ARRAY_BUFFER,k);for(let be=0;be<Z.locationSize;be++)B(Z.location+be,De/Z.locationSize,de,ie,De*Le,De/Z.locationSize*be*Le,Me)}}else if(j!==void 0){let ie=j[re];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(Z.location,ie);break;case 3:n.vertexAttrib3fv(Z.location,ie);break;case 4:n.vertexAttrib4fv(Z.location,ie);break;default:n.vertexAttrib1fv(Z.location,ie)}}}}S()}function y(){Y();for(let A in i){let q=i[A];for(let W in q){let C=q[W];for(let v in C){let G=C[v];for(let j in G)p(G[j].object),delete G[j];delete C[v]}}delete i[A]}}function Q(A){if(i[A.id]===void 0)return;let q=i[A.id];for(let W in q){let C=q[W];for(let v in C){let G=C[v];for(let j in G)p(G[j].object),delete G[j];delete C[v]}}delete i[A.id]}function m(A){for(let q in i){let W=i[q];for(let C in W){let v=W[C];if(v[A.id]===void 0)continue;let G=v[A.id];for(let j in G)p(G[j].object),delete G[j];delete v[A.id]}}}function D(A){for(let q in i){let W=i[q],C=A.isInstancedMesh===!0?A.id:0,v=W[C];if(v!==void 0){for(let G in v){let j=v[G];for(let re in j)p(j[re].object),delete j[re];delete v[G]}delete W[C],Object.keys(W).length===0&&delete i[q]}}}function Y(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:Y,resetDefaultState:R,dispose:y,releaseStatesOfGeometry:Q,releaseStatesOfObject:D,releaseStatesOfProgram:m,initAttributes:U,enableAttribute:u,disableUnusedAttributes:S}}function D1(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,p){p!==0&&(n.drawArraysInstanced(i,l,c,p),t.update(c,i,p))}function o(l,c,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,p);let d=0;for(let f=0;f<p;f++)d+=c[f];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function S1(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(m){return!(m!==yn&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let D=m===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==sn&&m!==Bn&&!D&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",p=l(c);p!==c&&(Ge("WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),U=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),b=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),B=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),Q=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:E,maxTextureSize:U,maxCubemapSize:u,maxAttributes:b,maxVertexUniforms:S,maxVaryings:B,maxFragmentUniforms:g,maxSamples:y,samples:Q}}function U1(n){let e=this,t=null,i=0,r=!1,s=!1,a=new $t,o=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||r;return r=d,i=h.length,f},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=p(h,d,0)},this.setState=function(h,d,f){let E=h.clippingPlanes,U=h.clipIntersection,u=h.clipShadows,b=n.get(h);if(!r||E===null||E.length===0||s&&!u)s?p(null):c();else{let S=s?0:i,B=S*4,g=b.clippingState||null;l.value=g,g=p(E,d,B,f);for(let y=0;y!==B;++y)g[y]=t[y];b.clippingState=g,this.numIntersection=U?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function p(h,d,f,E){let U=h!==null?h.length:0,u=null;if(U!==0){if(u=l.value,E!==!0||u===null){let b=f+U*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(u===null||u.length<b)&&(u=new Float32Array(b));for(let B=0,g=f;B!==U;++B,g+=4)a.copy(h[B]).applyMatrix4(S,o),a.normal.toArray(u,g),u[g+3]=a.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=U,e.numIntersection=0,u}}var bs=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new $r(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new gn(5,5,5),s=new Vn({name:"CubemapFromEquirect",uniforms:Zi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:vi});s.uniforms.tEquirect.value=t;let a=new Ne(r,s),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=Ot),new Ur(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Np=256,g1=3,Q1=20,uh=256,bh=16,B1=3,L1=new F,y1=new $e,So=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ur(1,10,null),this._boxMesh=new Ne(new gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=L1}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,E=l.autoClearStencil,U=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,U===null&&(e.background=l.getClearColor(y1));let u=new Ur(i,r,p);return u.position.copy(o),u.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=E,e.background=U,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Np,_p(e))}_fromTexture(e,t){e.mapping===Wi||e.mapping===Br?this._setSize(e.image.length===0?Np:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Zp(e,!1,!1),i=Math.log2(e)-g1;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Wi||e.mapping===Br?(this._cubemapMaterial===null&&(this._cubemapMaterial=kp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=R1(),this._integrationMaterial=T1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/bh);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-B1)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(uh*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=C1());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function Zp(n,e,t){return new bs(n,{minFilter:ii,generateMipmaps:e,type:Ln,colorSpace:Gr,depthBuffer:t})}function ms(n,e,t){return new Vn({name:n,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:en,blending:vi,depthTest:!1,depthWrite:!1})}function R1(){return ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function T1(){return ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function C1(){return ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function wp(){return ms("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function kp(){return ms("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function M1(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ja||f===Ya)if(e.has(d)){let E=e.get(d).texture;return o(E,d.mapping)}else{let E=d.image;if(E&&E.height>0){let U=new bs(E.height);return U.fromEquirectangularTexture(n,d),e.set(d,U),d.addEventListener("dispose",c),o(U.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,E=f===Ja||f===Ya,U=f===Wi||f===Br;if(E||U){let u=t.get(d),b=u!==void 0?u.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==b)return i===null&&(i=new So(n)),u=E?i.fromEquirectangular(d,u):i.fromCubemap(d,u),u.texture.pmremVersion=d.pmremVersion,t.set(d,u),u.texture;if(u!==void 0)return u.texture;{let S=d.image;return E&&S&&S.height>0||U&&S&&l(S)?(i===null&&(i=new So(n)),u=E?i.fromEquirectangular(d):i.fromCubemap(d),u.texture.pmremVersion=d.pmremVersion,t.set(d,u),d.addEventListener("dispose",p),u.texture):null}}}return d}function o(d,f){return f===Ja?d.mapping=Wi:f===Ya&&(d.mapping=Br),d}function l(d){let f=0,E=6;for(let U=0;U<E;U++)d[U]!==void 0&&f++;return f===E}function c(d){let f=d.target;f.removeEventListener("dispose",c);let E=e.get(f);E!==void 0&&(e.delete(f),E.dispose())}function p(d){let f=d.target;f.removeEventListener("dispose",p);let E=t.get(f);E!==void 0&&(t.delete(f),E.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function J1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&vr("WebGLRenderer: "+i+" extension not supported."),r}}}function Y1(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(E=>delete r[E]);function o(E){l(E.target)}function l(E){E.index!==null&&e.remove(E.index);for(let u in E.attributes)e.remove(E.attributes[u]);E.removeEventListener("dispose",o),delete r[E.id],a.unregister(E);let U=s.get(E);U&&(e.remove(U),s.delete(E)),i.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function c(E,U){return r[U.id]!==void 0||(U.addEventListener("dispose",o),r[U.id]=new WeakRef(U),a.register(U,U.id,U),t.memory.geometries++),U}function p(E){let U=E.attributes;for(let u in U)e.update(U[u],n.ARRAY_BUFFER)}function h(E){let U=E.index,u=E.attributes.position,b=0;if(u===void 0)return;let S=U!==null?U.array.length:u.array.length/3-1,B=u.count>=65535?kr:wr,g=new B(Math.ceil(S/3)*6,1),y=g.array;if(U!==null){let m=U.array;b=U.version;for(let D=0,Y=0;D<S;D+=3){let R=m[D+0],A=m[D+1],q=m[D+2];y[Y++]=R,y[Y++]=A,y[Y++]=A,y[Y++]=q,y[Y++]=q,y[Y++]=R}}else{b=u.version;for(let m=0,D=0;m<S;m+=3){let Y=m+0,R=m+1,A=m+2;y[D++]=Y,y[D++]=R,y[D++]=R,y[D++]=A,y[D++]=A,y[D++]=Y}}g.version=b;let Q=s.get(E);Q&&e.remove(Q),s.set(E,g)}function d(E){let U=s.get(E);if(U){let u=E.index;u!==null&&U.version<u.version&&h(E)}else h(E);return s.get(E)}function f(){for(let E in r){let U=r[E].deref();U!==void 0&&l(U)}}return{get:c,update:p,getWireframeAttribute:d,dispose:f}}function A1(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*a),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,s,h*a,f),t.update(d,i,f))}function p(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,f);let U=0;for(let u=0;u<f;u++)U+=d[u];t.update(U,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=p}function q1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function X1(n,e,t){let i=new WeakMap,r=new Qt;function s(a,o,l){let c=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=p!==void 0?p.length:0,d=i.get(o);if(d===void 0||d.count!==h){let Y=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",Y)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,E=o.morphAttributes.normal!==void 0,U=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],B=0;f===!0&&(B=1),E===!0&&(B=2),U===!0&&(B=3);let g=o.attributes.position.count*B,y=1;g>e.maxTextureSize&&(y=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let Q=new Float32Array(g*y*4*h),m=new Zr(Q,g,y,h);m.type=Bn,m.needsUpdate=!0;let D=B*4;for(let R=0;R<h;R++){let A=u[R],q=b[R],W=S[R],C=g*y*4*R;for(let v=0;v<A.count;v++){let G=v*D;f===!0&&(r.fromBufferAttribute(A,v),Q[C+G+0]=r.x,Q[C+G+1]=r.y,Q[C+G+2]=r.z,Q[C+G+3]=0),E===!0&&(r.fromBufferAttribute(q,v),Q[C+G+4]=r.x,Q[C+G+5]=r.y,Q[C+G+6]=r.z,Q[C+G+7]=0),U===!0&&(r.fromBufferAttribute(W,v),Q[C+G+8]=r.x,Q[C+G+9]=r.y,Q[C+G+10]=r.z,Q[C+G+11]=W.itemSize===4?r.w:1)}}d={count:h,texture:m,size:new Ie(g,y)},i.set(o,d),o.addEventListener("dispose",Y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let U=0;U<c.length;U++)f+=c[U];let E=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",E),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function F1(n,e,t,i,r){let s=new WeakMap;function a(c){let p=r.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==p&&(e.update(d),s.set(d,p)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==p&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,p))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==p&&(f.update(),s.set(f,p))}return d}function o(){s=new WeakMap}function l(c){let p=c.target;p.removeEventListener("dispose",l),i.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:a,dispose:o}}var V1={[Lc]:"LINEAR_TONE_MAPPING",[yc]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[Gi]:"ACES_FILMIC_TONE_MAPPING",[Cc]:"AGX_TONE_MAPPING",[Mc]:"NEUTRAL_TONE_MAPPING",[Tc]:"CUSTOM_TONE_MAPPING"};function K1(n,e,t,i,r,s){let a=new ln(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,p=new bn;p.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new gt([0,2,0,0,2,0],2));let h=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ne(p,h),f=new is(-1,1,1,-1,0,1),E=null,U=null,u=!1,b,S=null,B=[],g=!1;this.setSize=function(y,Q){a.setSize(y,Q),o!==null&&o.setSize(y,Q),l!==null&&l.setSize(y,Q);for(let m=0;m<B.length;m++){let D=B[m];D.setSize&&D.setSize(y,Q)}},this.setEffects=function(y){B=y,g=B.length>0&&B[0].isRenderPass===!0;let Q=a.width,m=a.height;B.length>0&&o===null&&(o=new ln(Q,m,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new ln(Q,m,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let D=r===!0&&B.some(Y=>Y.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new ti(Q,m),s===!0&&(c.format=ri,c.type=Ni)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let Y=0;Y<B.length;Y++){let R=B[Y];R.setSize&&R.setSize(Q,m),D&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(y,Q){if(u||y.toneMapping===Kn&&B.length===0)return!1;if(S=Q,Q!==null){let m=Q.width,D=Q.height;(a.width!==m||a.height!==D)&&this.setSize(m,D)}return g===!1&&y.setRenderTarget(a),b=y.toneMapping,y.toneMapping=Kn,!0},this.hasRenderPass=function(){return g},this.end=function(y,Q){y.toneMapping=b,u=!0;let m=a,D=o;for(let Y=0;Y<B.length;Y++){let R=B[Y];R.enabled!==!1&&(R.render(y,D,m,Q),R.needsSwap!==!1&&(m=D,D=D===o?l:o))}if(E!==y.outputColorSpace||U!==y.toneMapping){E=y.outputColorSpace,U=y.toneMapping,h.defines={},st.getTransfer(E)===ut&&(h.defines.SRGB_TRANSFER="");let Y=V1[U];Y&&(h.defines[Y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=m.texture,y.setRenderTarget(S),y.render(d,f),S=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),p.dispose(),h.dispose()}}var mh=new Ht,Eh=new ti(1,1),xh=new Or(1),Ph=new Zr,Dh=new ha,Sh=new $r,Ip=[],$p=[],Op=new Float32Array(16),Hp=new Float32Array(9),zp=new Float32Array(4);function Tr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Ip[r];if(s===void 0&&(s=new Float32Array(r),Ip[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Uo(n,e){let t=$p[e];t===void 0&&(t=new Int32Array(e),$p[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function v1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function j1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function G1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function W1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Jt(t,i))return;zp.set(i),n.uniformMatrix2fv(this.addr,!1,zp),Yt(t,i)}}function N1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Jt(t,i))return;Hp.set(i),n.uniformMatrix3fv(this.addr,!1,Hp),Yt(t,i)}}function Z1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Jt(t,i))return;Op.set(i),n.uniformMatrix4fv(this.addr,!1,Op),Yt(t,i)}}function w1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function k1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function I1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function $1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function O1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function H1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function e0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function go(n){return n.version===0&&(n.compareFunction=jc,n.needsUpdate=!0),n}function t0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=go(Eh):s=mh,t.setTexture2D(e||s,r)}function n0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Dh,r)}function i0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=go(xh):s=Sh,t.setTextureCube(e||s,r)}function r0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ph,r)}function s0(n){switch(n){case 5126:return _1;case 35664:return v1;case 35665:return j1;case 35666:return G1;case 35674:return W1;case 35675:return N1;case 35676:return Z1;case 5124:case 35670:return w1;case 35667:case 35671:return k1;case 35668:case 35672:return I1;case 35669:case 35673:return $1;case 5125:return O1;case 36294:return H1;case 36295:return z1;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return r0}}function a0(n,e){n.uniform1fv(this.addr,e)}function o0(n,e){let t=Tr(e,this.size,2);n.uniform2fv(this.addr,t)}function c0(n,e){let t=Tr(e,this.size,3);n.uniform3fv(this.addr,t)}function l0(n,e){let t=Tr(e,this.size,4);n.uniform4fv(this.addr,t)}function d0(n,e){let t=Tr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function p0(n,e){let t=Tr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function h0(n,e){let t=Tr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function f0(n,e){n.uniform1iv(this.addr,e)}function u0(n,e){n.uniform2iv(this.addr,e)}function b0(n,e){n.uniform3iv(this.addr,e)}function m0(n,e){n.uniform4iv(this.addr,e)}function E0(n,e){n.uniform1uiv(this.addr,e)}function x0(n,e){n.uniform2uiv(this.addr,e)}function P0(n,e){n.uniform3uiv(this.addr,e)}function D0(n,e){n.uniform4uiv(this.addr,e)}function S0(n,e,t){let i=this.cache,r=e.length,s=Uo(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=go(Eh):a=mh;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function U0(n,e,t){let i=this.cache,r=e.length,s=Uo(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Dh,s[a])}function g0(n,e,t){let i=this.cache,r=e.length,s=Uo(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=go(xh):a=Sh;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function Q0(n,e,t){let i=this.cache,r=e.length,s=Uo(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Yt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ph,s[a])}function B0(n){switch(n){case 5126:return a0;case 35664:return o0;case 35665:return c0;case 35666:return l0;case 35674:return d0;case 35675:return p0;case 35676:return h0;case 5124:case 35670:return f0;case 35667:case 35671:return u0;case 35668:case 35672:return b0;case 35669:case 35673:return m0;case 5125:return E0;case 36294:return x0;case 36295:return P0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return Q0}}var il=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=s0(t.type)}},rl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B0(t.type)}},sl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},tl=/(\w+)(\])?(\[|\.)?/g;function eh(n,e){n.seq.push(e),n.map[e.id]=e}function L0(n,e,t){let i=n.name,r=i.length;for(tl.lastIndex=0;;){let s=tl.exec(i),a=tl.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){eh(t,c===void 0?new il(o,n,e):new rl(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new sl(o),eh(t,h)),t=h}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);L0(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function th(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var y0=37297,R0=0;function T0(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var nh=new we;function C0(n){st._getMatrix(nh,st.workingColorSpace,n);let e=`mat3( ${nh.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Wr:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ih(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+T0(n.getShaderSource(e),o)}else return s}function M0(n,e){let t=C0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J0={[Lc]:"Linear",[yc]:"Reinhard",[Rc]:"Cineon",[Gi]:"ACESFilmic",[Cc]:"AgX",[Mc]:"Neutral",[Tc]:"Custom"};function Y0(n,e){let t=J0[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Do=new F;function A0(){st.getLuminanceCoefficients(Do);let n=Do.x.toFixed(4),e=Do.y.toFixed(4),t=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(us).join(`
`)}function X0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function F0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function us(n){return n!==""}function rh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V0=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(n){return n.replace(V0,K0)}function K0(n,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return al(t)}var _0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ah(n){return n.replace(_0,v0)}function v0(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function oh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var j0={[rs]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function G0(n){return j0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W0={[Br]:"ENVMAP_MODE_REFRACTION"};function N0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":W0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Z0={[Bc]:"ENVMAP_BLENDING_MULTIPLY",[Qp]:"ENVMAP_BLENDING_MIX",[Bp]:"ENVMAP_BLENDING_ADD"};function w0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Z0[n.combine]||"ENVMAP_BLENDING_NONE"}function k0(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=G0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=N0(t),h=w0(t),d=q0(t),f=X0(s),E=r.createProgram(),U,u,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(U=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(us).join(`
`),U.length>0&&(U+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(us).join(`
`),u.length>0&&(u+=`
`)):(U=[oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(us).join(`
`),u=[oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?et.tonemapping_pars_fragment:"",t.toneMapping!==Kn?Y0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,M0("linearToOutputTexel",t.outputColorSpace),A0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(us).join(`
`)),a=al(a),a=rh(a,t),a=sh(a,t),o=al(o),o=rh(o,t),o=sh(o,t),a=ah(a),o=ah(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,U=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+U,u=["#define varying in",t.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let S=b+U+a,B=b+u+o,g=th(r,r.VERTEX_SHADER,S),y=th(r,r.FRAGMENT_SHADER,B);r.attachShader(E,g),r.attachShader(E,y),t.index0AttributeName!==void 0?r.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(E,0,"position"),r.linkProgram(E);function Q(R){if(n.debug.checkShaderErrors){let A=r.getProgramInfoLog(E)||"",q=r.getShaderInfoLog(g)||"",W=r.getShaderInfoLog(y)||"",C=A.trim(),v=q.trim(),G=W.trim(),j=!0,re=!0;if(r.getProgramParameter(E,r.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,E,g,y);else{let Z=ih(r,g,"vertex"),ee=ih(r,y,"fragment");We("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(E,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+Z+`
`+ee)}else C!==""?Ge("WebGLProgram: Program Info Log:",C):(v===""||G==="")&&(re=!1);re&&(R.diagnostics={runnable:j,programLog:C,vertexShader:{log:v,prefix:U},fragmentShader:{log:G,prefix:u}})}r.deleteShader(g),r.deleteShader(y),m=new yr(r,E),D=F0(r,E)}let m;this.getUniforms=function(){return m===void 0&&Q(this),m};let D;this.getAttributes=function(){return D===void 0&&Q(this),D};let Y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=r.getProgramParameter(E,y0)),Y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=R0++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=g,this.fragmentShader=y,this}var I0=0,ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new cl(e),t.set(e,i)),i}},cl=class{constructor(e){this.id=I0++,this.code=e,this.usedTimes=0}};function $0(n){return n===Qi||n===ds||n===ps}function O0(n,e,t,i,r,s){let a=new mr,o=new ol,l=new Set,c=[],p=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function E(m,D,Y,R,A,q){let W=R.fog,C=A.geometry,v=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,j=e.get(m.envMap||v,G),re=d[m.type],Z=i.precision;m.precision!==null&&(Z=i.getMaxPrecision(m.precision),Z!==m.precision&&Ge("WebGLProgram.getParameters:",m.precision,"not supported, using",Z,"instead."));let ee=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ie=ee!==void 0?ee.length:0,De=0;C.morphAttributes.position!==void 0&&(De=1),C.morphAttributes.normal!==void 0&&(De=2),C.morphAttributes.color!==void 0&&(De=3);let ve,k,de,Le;if(re){let ge=vn[re];ve=ge.vertexShader,k=ge.fragmentShader}else{ve=m.vertexShader,k=m.fragmentShader;let ge=o.getVertexShaderStage(m),bt=o.getFragmentShaderStage(m);o.update(m,ge,bt),de=ge.id,Le=bt.id}let Me=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Ve=A.isInstancedMesh===!0,mt=A.isBatchedMesh===!0,Ye=!!m.map,w=!!m.matcap,_=!!j,$=_&&j.isPMREMTexture===!0,me=!!m.aoMap,ye=!!m.lightMap,Xe=!!m.bumpMap&&m.wireframe===!1,O=!!m.normalMap,se=!!m.displacementMap,Se=!!m.emissiveMap,Ke=!!m.metalnessMap,Ae=!!m.roughnessMap,ot=m.anisotropy>0,J=m.clearcoat>0,Lt=m.diffuseRoughness>0,pt=m.dispersion>0,ht=m.retroreflectivity>0,le=m.iridescence>0,yt=m.sheen>0,_e=m.transmission>0,Ze=ot&&!!m.anisotropyMap,L=J&&!!m.clearcoatMap,x=J&&!!m.clearcoatNormalMap,X=J&&!!m.clearcoatRoughnessMap,ae=Lt&&!!m.diffuseRoughnessMap,ne=le&&!!m.iridescenceMap,pe=le&&!!m.iridescenceThicknessMap,xe=yt&&!!m.sheenColorMap,H=yt&&!!m.sheenRoughnessMap,z=!!m.specularMap,fe=!!m.specularColorMap,T=!!m.specularIntensityMap,te=_e&&!!m.transmissionMap,I=_e&&!!m.thicknessMap,ue=!!m.gradientMap,ce=!!m.alphaMap,he=m.alphaTest>0,qe=!!m.alphaHash,ze=!!m.extensions,oe=Kn;m.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Fe=$?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Oe={shaderID:re,shaderType:m.type,shaderName:m.name,vertexShader:ve,fragmentShader:k,defines:m.defines,customVertexShaderID:de,customFragmentShaderID:Le,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:Z,batching:mt,batchingColor:mt&&A._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&A.instanceColor!==null,instancingMorph:Ve&&A.morphTexture!==null,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ye,matcap:w,envMap:_,envMapMode:_&&j.mapping,envMapPMREM:$,envMapMaxLod:$?Fe.length-1:null,envMapSize:$?Fe[0].width:null,aoMap:me,lightMap:ye,bumpMap:Xe,normalMap:O,displacementMap:se,emissiveMap:Se,normalMapObjectSpace:O&&m.normalMapType===Rp,normalMapTangentSpace:O&&m.normalMapType===xo,packedNormalMap:O&&m.normalMapType===xo&&$0(m.normalMap.format),metalnessMap:Ke,roughnessMap:Ae,anisotropy:ot,anisotropyMap:Ze,clearcoat:J,clearcoatMap:L,clearcoatNormalMap:x,clearcoatRoughnessMap:X,diffuseRoughness:Lt,diffuseRoughnessMap:ae,dispersion:pt,retroreflection:ht,iridescence:le,iridescenceMap:ne,iridescenceThicknessMap:pe,sheen:yt,sheenColorMap:xe,sheenRoughnessMap:H,specularMap:z,specularColorMap:fe,specularIntensityMap:T,transmission:_e,transmissionMap:te,thicknessMap:I,gradientMap:ue,opaque:m.transparent===!1&&m.blending===Qr&&m.alphaToCoverage===!1,alphaMap:ce,alphaTest:he,alphaHash:qe,combine:m.combine,mapUv:Ye&&f(m.map.channel),aoMapUv:me&&f(m.aoMap.channel),lightMapUv:ye&&f(m.lightMap.channel),bumpMapUv:Xe&&f(m.bumpMap.channel),normalMapUv:O&&f(m.normalMap.channel),displacementMapUv:se&&f(m.displacementMap.channel),emissiveMapUv:Se&&f(m.emissiveMap.channel),metalnessMapUv:Ke&&f(m.metalnessMap.channel),roughnessMapUv:Ae&&f(m.roughnessMap.channel),anisotropyMapUv:Ze&&f(m.anisotropyMap.channel),clearcoatMapUv:L&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:H&&f(m.sheenRoughnessMap.channel),specularMapUv:z&&f(m.specularMap.channel),specularColorMapUv:fe&&f(m.specularColorMap.channel),specularIntensityMapUv:T&&f(m.specularIntensityMap.channel),transmissionMapUv:te&&f(m.transmissionMap.channel),thicknessMapUv:I&&f(m.thicknessMap.channel),alphaMapUv:ce&&f(m.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(O||ot),vertexNormals:!!C.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!C.attributes.uv&&(Ye||ce),fog:!!W,useFog:m.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||C.attributes.normal===void 0&&O===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:be,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:De,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numLightProbeGrids:q.filter(ge=>ge.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&Y.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ye&&m.map.isVideoTexture===!0&&st.getTransfer(m.map.colorSpace)===ut,decodeVideoTextureEmissive:Se&&m.emissiveMap.isVideoTexture===!0&&st.getTransfer(m.emissiveMap.colorSpace)===ut,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===tn,flipSided:m.side===en,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ze&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&m.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function U(m){let D=[];if(m.shaderID?D.push(m.shaderID):(D.push(m.customVertexShaderID),D.push(m.customFragmentShaderID)),m.defines!==void 0)for(let Y in m.defines)D.push(Y),D.push(m.defines[Y]);return m.isRawShaderMaterial===!1&&(u(D,m),b(D,m),D.push(n.outputColorSpace)),D.push(m.customProgramCacheKey),D.join()}function u(m,D){m.push(D.precision),m.push(D.outputColorSpace),m.push(D.envMapMode),m.push(D.envMapPMREM),m.push(D.envMapMaxLod),m.push(D.envMapSize),m.push(D.mapUv),m.push(D.alphaMapUv),m.push(D.lightMapUv),m.push(D.aoMapUv),m.push(D.bumpMapUv),m.push(D.normalMapUv),m.push(D.displacementMapUv),m.push(D.emissiveMapUv),m.push(D.metalnessMapUv),m.push(D.roughnessMapUv),m.push(D.anisotropyMapUv),m.push(D.clearcoatMapUv),m.push(D.clearcoatNormalMapUv),m.push(D.clearcoatRoughnessMapUv),m.push(D.diffuseRoughnessMapUv),m.push(D.iridescenceMapUv),m.push(D.iridescenceThicknessMapUv),m.push(D.sheenColorMapUv),m.push(D.sheenRoughnessMapUv),m.push(D.specularMapUv),m.push(D.specularColorMapUv),m.push(D.specularIntensityMapUv),m.push(D.transmissionMapUv),m.push(D.thicknessMapUv),m.push(D.combine),m.push(D.fogExp2),m.push(D.sizeAttenuation),m.push(D.morphTargetsCount),m.push(D.numSunLights),m.push(D.numDirLights),m.push(D.numPointLights),m.push(D.numSpotLights),m.push(D.numSpotLightMaps),m.push(D.numHemiLights),m.push(D.numRectAreaLights),m.push(D.numSunLightShadows),m.push(D.numDirLightShadows),m.push(D.numPointLightShadows),m.push(D.numSpotLightShadows),m.push(D.numSpotLightShadowsWithMaps),m.push(D.numLightProbes),m.push(D.numLightProbeGrids),m.push(D.shadowMapType),m.push(D.toneMapping),m.push(D.numClippingPlanes),m.push(D.numClipIntersection),m.push(D.depthPacking)}function b(m,D){a.disableAll(),D.instancing&&a.enable(0),D.instancingColor&&a.enable(1),D.instancingMorph&&a.enable(2),D.matcap&&a.enable(3),D.envMap&&a.enable(4),D.normalMapObjectSpace&&a.enable(5),D.normalMapTangentSpace&&a.enable(6),D.clearcoat&&a.enable(7),D.iridescence&&a.enable(8),D.alphaTest&&a.enable(9),D.vertexColors&&a.enable(10),D.vertexAlphas&&a.enable(11),D.vertexUv1s&&a.enable(12),D.vertexUv2s&&a.enable(13),D.vertexUv3s&&a.enable(14),D.vertexTangents&&a.enable(15),D.anisotropy&&a.enable(16),D.alphaHash&&a.enable(17),D.batching&&a.enable(18),D.dispersion&&a.enable(19),D.retroreflection&&a.enable(24),D.diffuseRoughness&&a.enable(25),D.batchingColor&&a.enable(20),D.gradientMap&&a.enable(21),D.packedNormalMap&&a.enable(22),D.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),D.fog&&a.enable(0),D.useFog&&a.enable(1),D.flatShading&&a.enable(2),D.logarithmicDepthBuffer&&a.enable(3),D.reversedDepthBuffer&&a.enable(4),D.skinning&&a.enable(5),D.morphTargets&&a.enable(6),D.morphNormals&&a.enable(7),D.morphColors&&a.enable(8),D.premultipliedAlpha&&a.enable(9),D.shadowMapEnabled&&a.enable(10),D.doubleSided&&a.enable(11),D.flipSided&&a.enable(12),D.useDepthPacking&&a.enable(13),D.dithering&&a.enable(14),D.transmission&&a.enable(15),D.sheen&&a.enable(16),D.opaque&&a.enable(17),D.pointsUvs&&a.enable(18),D.decodeVideoTexture&&a.enable(19),D.decodeVideoTextureEmissive&&a.enable(20),D.alphaToCoverage&&a.enable(21),D.numLightProbeGrids>0&&a.enable(22),D.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function S(m){let D=d[m.type],Y;if(D){let R=vn[D];Y=jp.clone(R.uniforms)}else Y=m.uniforms;return Y}function B(m,D){let Y=p.get(D);return Y!==void 0?++Y.usedTimes:(Y=new k0(n,D,m,r),c.push(Y),p.set(D,Y)),Y}function g(m){if(--m.usedTimes===0){let D=c.indexOf(m);c[D]=c[c.length-1],c.pop(),p.delete(m.cacheKey),m.destroy()}}function y(m){o.remove(m)}function Q(){o.dispose()}return{getParameters:E,getProgramCacheKey:U,getUniforms:S,acquireProgram:B,releaseProgram:g,releaseShaderCache:y,programs:c,dispose:Q}}function H0(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function z0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ch(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lh(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,E,U,u,b){let S=n[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:E,materialVariant:a(d),groupOrder:U,renderOrder:d.renderOrder,z:u,group:b},n[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=E,S.materialVariant=a(d),S.groupOrder=U,S.renderOrder=d.renderOrder,S.z=u,S.group=b),e++,S}function l(d,f,E,U,u,b,S){S.reversedDepth===!0&&(u=-u);let B=o(d,f,E,U,u,b);E.transmission>0?i.push(B):E.transparent===!0?r.push(B):t.push(B)}function c(d,f,E,U,u,b){let S=o(d,f,E,U,u,b);E.transmission>0?i.unshift(S):E.transparent===!0?r.unshift(S):t.unshift(S)}function p(d,f){t.length>1&&t.sort(d||z0),i.length>1&&i.sort(f||ch),r.length>1&&r.sort(f||ch)}function h(){for(let d=e,f=n.length;d<f;d++){let E=n[d];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:p}}function eE(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new lh,n.set(i,[a])):r>=s.length?(a=new lh,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function tE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new $e};break;case"SpotLight":t={position:new F,direction:new F,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function nE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var iE=0;function rE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function sE(n){let e=new tE,t=nE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let r=new F,s=new Ut,a=new Ut;function o(c){let p=0,h=0,d=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let f=0,E=0,U=0,u=0,b=0,S=0,B=0,g=0,y=0,Q=0,m=0,D=0,Y=0,R=0;c.sort(rE);for(let q=0,W=c.length;q<W;q++){let C=c[q],v=C.color,G=C.intensity,j=C.distance,re=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Qi?re=C.shadow.map.texture:re=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)p+=v.r*G,h+=v.g*G,d+=v.b*G;else if(C.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(C.sh.coefficients[Z],G);R++}else if(C.isSunLight){let Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ee=C.shadow,ie=t.get(C);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[E]=ie,i.sunShadowMap[E]=re;let De=ee.getViewportCount();for(let ve=0;ve<De;ve++)i.sunShadowMatrix[U+ve]=ee.getMatrix(ve),i.sunShadowCascade[U+ve]=ee._cascadeData[ve];U+=De,E++}i.sun[f]=Z,f++}else if(C.isDirectionalLight){let Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ee=C.shadow,ie=t.get(C);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,i.directionalShadow[u]=ie,i.directionalShadowMap[u]=re,i.directionalShadowMatrix[u]=C.shadow.matrix,y++}i.directional[u]=Z,u++}else if(C.isSpotLight){let Z=e.get(C);Z.position.setFromMatrixPosition(C.matrixWorld),Z.color.copy(v).multiplyScalar(G),Z.distance=j,Z.coneCos=Math.cos(C.angle),Z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Z.decay=C.decay,i.spot[S]=Z;let ee=C.shadow;if(C.map&&(i.spotLightMap[D]=C.map,D++,ee.updateMatrices(C),C.castShadow&&Y++),i.spotLightMatrix[S]=ee.matrix,C.castShadow){let ie=t.get(C);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,i.spotShadow[S]=ie,i.spotShadowMap[S]=re,m++}S++}else if(C.isRectAreaLight){let Z=e.get(C);Z.color.copy(v).multiplyScalar(G),Z.halfWidth.set(C.width*.5,0,0),Z.halfHeight.set(0,C.height*.5,0),i.rectArea[B]=Z,B++}else if(C.isPointLight){let Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),Z.distance=C.distance,Z.decay=C.decay,C.castShadow){let ee=C.shadow,ie=t.get(C);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,ie.shadowCameraNear=ee.camera.near,ie.shadowCameraFar=ee.camera.far,i.pointShadow[b]=ie,i.pointShadowMap[b]=re,i.pointShadowMatrix[b]=C.shadow.matrix,Q++}i.point[b]=Z,b++}else if(C.isHemisphereLight){let Z=e.get(C);Z.skyColor.copy(C.color).multiplyScalar(G),Z.groundColor.copy(C.groundColor).multiplyScalar(G),i.hemi[g]=Z,g++}}B>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Qe.LTC_FLOAT_1,i.rectAreaLTC2=Qe.LTC_FLOAT_2):(i.rectAreaLTC1=Qe.LTC_HALF_1,i.rectAreaLTC2=Qe.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=h,i.ambient[2]=d;let A=i.hash;(A.sunLength!==f||A.directionalLength!==u||A.pointLength!==b||A.spotLength!==S||A.rectAreaLength!==B||A.hemiLength!==g||A.numSunShadows!==E||A.numDirectionalShadows!==y||A.numPointShadows!==Q||A.numSpotShadows!==m||A.numSpotMaps!==D||A.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=u,i.spot.length=S,i.rectArea.length=B,i.point.length=b,i.hemi.length=g,i.sunShadow.length=E,i.sunShadowMap.length=E,i.sunShadowMatrix.length=U,i.sunShadowCascade.length=U,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=Q,i.pointShadowMap.length=Q,i.pointShadowMatrix.length=Q,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+D-Y,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=Y,i.numLightProbes=R,A.sunLength=f,A.directionalLength=u,A.pointLength=b,A.spotLength=S,A.rectAreaLength=B,A.hemiLength=g,A.numSunShadows=E,A.numDirectionalShadows=y,A.numPointShadows=Q,A.numSpotShadows=m,A.numSpotMaps=D,A.numLightProbes=R,i.version=iE++)}function l(c,p){let h=0,d=0,f=0,E=0,U=0,u=0,b=p.matrixWorldInverse;for(let S=0,B=c.length;S<B;S++){let g=c[S];if(g.isSunLight){let y=i.sun[h];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(b),h++}else if(g.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(b),d++}else if(g.isSpotLight){let y=i.spot[E];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(b),y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(b),E++}else if(g.isRectAreaLight){let y=i.rectArea[U];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(b),a.identity(),s.copy(g.matrixWorld),s.premultiply(b),a.extractRotation(s),y.halfWidth.set(g.width*.5,0,0),y.halfHeight.set(0,g.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),U++}else if(g.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(b),f++}else if(g.isHemisphereLight){let y=i.hemi[u];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(b),u++}}}return{setup:o,setupView:l,state:i}}function dh(n){let e=new sE(n),t=[],i=[],r=[];function s(h){p.camera=h,t.length=0,i.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let p={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:p,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function aE(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new dh(n),e.set(r,[o])):s>=a.length?(o=new dh(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var oE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,lE=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],dE=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],ph=new Ut,fs=new F,nl=new F;function pE(n,e,t){let i=new xi,r=new Ie,s=new Ie,a=new Qt,o=new xa,l=new Pa,c={},p=t.maxTextureSize,h={[gi]:en,[en]:gi,[tn]:tn},d=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:oE,fragmentShader:cE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let E=new bn;E.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let U=new Ne(E,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rs;let b=this.type;this.render=function(Q,m,D){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||Q.length===0)return;this.type===sp&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rs);let Y=n.getRenderTarget(),R=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),q=n.state;q.setBlending(vi),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let W=b!==this.type;W&&m.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(v=>v.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,v=Q.length;C<v;C++){let G=Q[C],j=G.shadow;if(j===void 0){Ge("WebGLShadowMap:",G,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let re=j.getFrameExtents();r.multiply(re),s.copy(j.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/re.x),r.x=s.x*re.x,j.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/re.y),r.y=s.y*re.y,j.mapSize.y=s.y));let Z=n.state.buffers.depth.getReversed();if(j.camera._reversedDepth=Z,j.map===null||W===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===gr){if(G.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new ln(r.x,r.y,{format:Qi,type:Ln,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),j.map.texture.name=G.name+".shadowMap",j.map.depthTexture=new ti(r.x,r.y,Bn),j.map.depthTexture.name=G.name+".shadowMapDepth",j.map.depthTexture.format=zn,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Vt,j.map.depthTexture.magFilter=Vt}else G.isPointLight?(j.map=new bs(r.x),j.map.depthTexture=new Or(r.x,Qn)):(j.map=new ln(r.x,r.y),j.map.depthTexture=new ti(r.x,r.y,Qn)),j.map.depthTexture.name=G.name+".shadowMap",j.map.depthTexture.format=zn,this.type===rs?(j.map.depthTexture.compareFunction=Z?vc:_c,j.map.depthTexture.minFilter=Ot,j.map.depthTexture.magFilter=Ot):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Vt,j.map.depthTexture.magFilter=Vt);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==r.x||j.map.height!==r.y)&&j.map.setSize(r.x,r.y);let ee=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();G.isPointLight!==!0&&j.updateMatrices(G,D);let ie=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:D.layers;for(let De=0;De<ee;De++){let ve=j.getCamera(De);if(G.isPointLight){let k=j.camera,de=j.matrix,Le=G.distance||k.far;Le!==k.far&&(k.far=Le,k.updateProjectionMatrix()),fs.setFromMatrixPosition(G.matrixWorld),k.position.copy(fs),nl.copy(k.position),nl.add(lE[De]),k.up.copy(dE[De]),k.lookAt(nl),k.updateMatrixWorld(),de.makeTranslation(-fs.x,-fs.y,-fs.z),ph.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),j._frustum.setFromProjectionMatrix(ph,k.coordinateSystem,k.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)n.setRenderTarget(j.map,De),n.clear();else{De===0&&(n.setRenderTarget(j.map),n.clear());let k=j.getViewport(De);a.set(s.x*k.x,s.y*k.y,s.x*k.z,s.y*k.w),q.viewport(a)}i=j.getFrustum(De),g(m,D,ve,G,ie,this.type)}j.isPointLightShadow!==!0&&this.type===gr&&S(j,D),j.needsUpdate=!1}b=this.type,u.needsUpdate=!1,n.setRenderTarget(Y,R,A)};function S(Q,m){let D=e.update(U);d.defines.VSM_SAMPLES!==Q.blurSamples&&(d.defines.VSM_SAMPLES=Q.blurSamples,f.defines.VSM_SAMPLES=Q.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),Q.mapPass===null?Q.mapPass=new ln(r.x,r.y,{format:Qi,type:Ln}):(Q.mapPass.width!==Q.map.width||Q.mapPass.height!==Q.map.height)&&Q.mapPass.setSize(Q.map.width,Q.map.height),d.uniforms.shadow_pass.value=Q.map.depthTexture,d.uniforms.resolution.value.set(Q.map.width,Q.map.height),d.uniforms.radius.value=Q.radius,n.setRenderTarget(Q.mapPass),n.clear(),n.renderBufferDirect(m,null,D,d,U,null),f.uniforms.shadow_pass.value=Q.mapPass.texture,f.uniforms.resolution.value.set(Q.map.width,Q.map.height),f.uniforms.radius.value=Q.radius,n.setRenderTarget(Q.map),n.clear(),n.renderBufferDirect(m,null,D,f,U,null)}function B(Q,m,D,Y){let R=null,A=D.isPointLight===!0?Q.customDistanceMaterial:Q.customDepthMaterial;if(A!==void 0)R=A;else if(R=D.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let q=R.uuid,W=m.uuid,C=c[q];C===void 0&&(C={},c[q]=C);let v=C[W];v===void 0&&(v=R.clone(),C[W]=v,m.addEventListener("dispose",y)),R=v}if(R.visible=m.visible,R.wireframe=m.wireframe,Y===gr?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:h[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,D.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let q=n.properties.get(R);q.light=D}return R}function g(Q,m,D,Y,R,A){if(Q.visible===!1)return;if(Q.layers.test(R)&&(Q.isMesh||Q.isLine||Q.isPoints)&&(Q.castShadow||Q.receiveShadow&&A===gr)&&(!Q.frustumCulled||Q.intersectsFrustum(i))){Q.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,Q.matrixWorld);let C=e.update(Q),v=Q.material;if(Array.isArray(v)){let G=C.groups;for(let j=0,re=G.length;j<re;j++){let Z=G[j],ee=v[Z.materialIndex];if(ee&&ee.visible){let ie=B(Q,ee,Y,A);Q.onBeforeShadow(n,Q,m,D,C,ie,Z),n.renderBufferDirect(D,null,C,ie,Q,Z),Q.onAfterShadow(n,Q,m,D,C,ie,Z)}}}else if(v.visible){let G=B(Q,v,Y,A);Q.onBeforeShadow(n,Q,m,D,C,G,null),n.renderBufferDirect(D,null,C,G,Q,null),Q.onAfterShadow(n,Q,m,D,C,G,null)}}let W=Q.children;for(let C=0,v=W.length;C<v;C++)g(W[C],m,D,Y,R,A)}function y(Q){Q.target.removeEventListener("dispose",y);for(let D in c){let Y=c[D],R=Q.target.uuid;R in Y&&(Y[R].dispose(),delete Y[R])}}}function hE(n,e){function t(){let T=!1,te=new Qt,I=null,ue=new Qt(0,0,0,0);return{setMask:function(ce){I!==ce&&!T&&(n.colorMask(ce,ce,ce,ce),I=ce)},setLocked:function(ce){T=ce},setClear:function(ce,he,qe,ze,oe){oe===!0&&(ce*=ze,he*=ze,qe*=ze),te.set(ce,he,qe,ze),ue.equals(te)===!1&&(n.clearColor(ce,he,qe,ze),ue.copy(te))},reset:function(){T=!1,I=null,ue.set(-1,0,0,0)}}}function i(){let T=!1,te=!1,I=null,ue=null,ce=null;return{setReversed:function(he){if(te!==he){let qe=e.get("EXT_clip_control");he?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),te=he;let ze=ce;ce=null,this.setClear(ze)}},getReversed:function(){return te},setTest:function(he){he?be(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(he){I!==he&&!T&&(n.depthMask(he),I=he)},setFunc:function(he){if(te&&(he=Kp[he]),ue!==he){switch(he){case ea:n.depthFunc(n.NEVER);break;case ta:n.depthFunc(n.ALWAYS);break;case na:n.depthFunc(n.LESS);break;case hr:n.depthFunc(n.LEQUAL);break;case ia:n.depthFunc(n.EQUAL);break;case ra:n.depthFunc(n.GEQUAL);break;case sa:n.depthFunc(n.GREATER);break;case aa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=he}},setLocked:function(he){T=he},setClear:function(he){ce!==he&&(ce=he,te&&(he=1-he),n.clearDepth(he))},reset:function(){T=!1,I=null,ue=null,ce=null,te=!1}}}function r(){let T=!1,te=null,I=null,ue=null,ce=null,he=null,qe=null,ze=null,oe=null;return{setTest:function(Fe){T||(Fe?be(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(Fe){te!==Fe&&!T&&(n.stencilMask(Fe),te=Fe)},setFunc:function(Fe,Oe,ge){(I!==Fe||ue!==Oe||ce!==ge)&&(n.stencilFunc(Fe,Oe,ge),I=Fe,ue=Oe,ce=ge)},setOp:function(Fe,Oe,ge){(he!==Fe||qe!==Oe||ze!==ge)&&(n.stencilOp(Fe,Oe,ge),he=Fe,qe=Oe,ze=ge)},setLocked:function(Fe){T=Fe},setClear:function(Fe){oe!==Fe&&(n.clearStencil(Fe),oe=Fe)},reset:function(){T=!1,te=null,I=null,ue=null,ce=null,he=null,qe=null,ze=null,oe=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,p={},h={},d={},f=new WeakMap,E=[],U=null,u=!1,b=null,S=null,B=null,g=null,y=null,Q=null,m=null,D=new $e(0,0,0),Y=0,R=!1,A=null,q=null,W=null,C=null,v=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,re=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Z)[1]),j=re>=1):Z.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),j=re>=2);let ee=null,ie={},De=n.getParameter(n.SCISSOR_BOX),ve=n.getParameter(n.VIEWPORT),k=new Qt().fromArray(De),de=new Qt().fromArray(ve);function Le(T,te,I,ue){let ce=new Uint8Array(4),he=n.createTexture();n.bindTexture(T,he),n.texParameteri(T,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(T,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<I;qe++)T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(te+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return he}let Me={};Me[n.TEXTURE_2D]=Le(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=Le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=Le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=Le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(n.DEPTH_TEST),a.setFunc(hr),Xe(!1),O(Pc),be(n.CULL_FACE),me(vi);function be(T){p[T]!==!0&&(n.enable(T),p[T]=!0)}function Ve(T){p[T]!==!1&&(n.disable(T),p[T]=!1)}function mt(T,te){return d[T]!==te?(n.bindFramebuffer(T,te),d[T]=te,T===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=te),T===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Ye(T,te){let I=E,ue=!1;if(T){I=f.get(te),I===void 0&&(I=[],f.set(te,I));let ce=T.textures;if(I.length!==ce.length||I[0]!==n.COLOR_ATTACHMENT0){for(let he=0,qe=ce.length;he<qe;he++)I[he]=n.COLOR_ATTACHMENT0+he;I.length=ce.length,ue=!0}}else I[0]!==n.BACK&&(I[0]=n.BACK,ue=!0);ue&&n.drawBuffers(I)}function w(T){return U!==T?(n.useProgram(T),U=T,!0):!1}let _={[ji]:n.FUNC_ADD,[op]:n.FUNC_SUBTRACT,[cp]:n.FUNC_REVERSE_SUBTRACT};_[lp]=n.MIN,_[dp]=n.MAX;let $={[pp]:n.ZERO,[hp]:n.ONE,[fp]:n.SRC_COLOR,[gc]:n.SRC_ALPHA,[Pp]:n.SRC_ALPHA_SATURATE,[Ep]:n.DST_COLOR,[bp]:n.DST_ALPHA,[up]:n.ONE_MINUS_SRC_COLOR,[Qc]:n.ONE_MINUS_SRC_ALPHA,[xp]:n.ONE_MINUS_DST_COLOR,[mp]:n.ONE_MINUS_DST_ALPHA,[Dp]:n.CONSTANT_COLOR,[Sp]:n.ONE_MINUS_CONSTANT_COLOR,[Up]:n.CONSTANT_ALPHA,[gp]:n.ONE_MINUS_CONSTANT_ALPHA};function me(T,te,I,ue,ce,he,qe,ze,oe,Fe){if(T===vi){u===!0&&(Ve(n.BLEND),u=!1);return}if(u===!1&&(be(n.BLEND),u=!0),T!==ap){if(T!==b||Fe!==R){if((S!==ji||y!==ji)&&(n.blendEquation(n.FUNC_ADD),S=ji,y=ji),Fe)switch(T){case Qr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dc:n.blendFunc(n.ONE,n.ONE);break;case Sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:We("WebGLState: Invalid blending: ",T);break}else switch(T){case Qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sc:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uc:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",T);break}B=null,g=null,Q=null,m=null,D.set(0,0,0),Y=0,b=T,R=Fe}return}ce=ce||te,he=he||I,qe=qe||ue,(te!==S||ce!==y)&&(n.blendEquationSeparate(_[te],_[ce]),S=te,y=ce),(I!==B||ue!==g||he!==Q||qe!==m)&&(n.blendFuncSeparate($[I],$[ue],$[he],$[qe]),B=I,g=ue,Q=he,m=qe),(ze.equals(D)===!1||oe!==Y)&&(n.blendColor(ze.r,ze.g,ze.b,oe),D.copy(ze),Y=oe),b=T,R=!1}function ye(T,te){T.side===tn?Ve(n.CULL_FACE):be(n.CULL_FACE);let I=T.side===en;te&&(I=!I),Xe(I),T.blending===Qr&&T.transparent===!1?me(vi):me(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),s.setMask(T.colorWrite);let ue=T.stencilWrite;o.setTest(ue),ue&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),Se(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(T){A!==T&&(T?n.frontFace(n.CW):n.frontFace(n.CCW),A=T)}function O(T){T!==ip?(be(n.CULL_FACE),T!==q&&(T===Pc?n.cullFace(n.BACK):T===rp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),q=T}function se(T){T!==W&&(j&&n.lineWidth(T),W=T)}function Se(T,te,I){T?(be(n.POLYGON_OFFSET_FILL),(C!==te||v!==I)&&(C=te,v=I,a.getReversed()&&(te=-te,I=-I),n.polygonOffset(te,I))):Ve(n.POLYGON_OFFSET_FILL)}function Ke(T){T?be(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function Ae(T){T===void 0&&(T=n.TEXTURE0+G-1),ee!==T&&(n.activeTexture(T),ee=T)}function ot(T,te,I){I===void 0&&(ee===null?I=n.TEXTURE0+G-1:I=ee);let ue=ie[I];ue===void 0&&(ue={type:void 0,texture:void 0},ie[I]=ue),(ue.type!==T||ue.texture!==te)&&(ee!==I&&(n.activeTexture(I),ee=I),n.bindTexture(T,te||Me[T]),ue.type=T,ue.texture=te)}function J(){let T=ie[ee];T!==void 0&&T.type!==void 0&&(n.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function Lt(){try{n.compressedTexImage2D(...arguments)}catch(T){We("WebGLState:",T)}}function pt(){try{n.compressedTexImage3D(...arguments)}catch(T){We("WebGLState:",T)}}function ht(){try{n.texSubImage2D(...arguments)}catch(T){We("WebGLState:",T)}}function le(){try{n.texSubImage3D(...arguments)}catch(T){We("WebGLState:",T)}}function yt(){try{n.compressedTexSubImage2D(...arguments)}catch(T){We("WebGLState:",T)}}function _e(){try{n.compressedTexSubImage3D(...arguments)}catch(T){We("WebGLState:",T)}}function Ze(){try{n.texStorage2D(...arguments)}catch(T){We("WebGLState:",T)}}function L(){try{n.texStorage3D(...arguments)}catch(T){We("WebGLState:",T)}}function x(){try{n.texImage2D(...arguments)}catch(T){We("WebGLState:",T)}}function X(){try{n.texImage3D(...arguments)}catch(T){We("WebGLState:",T)}}function ae(T){return h[T]!==void 0?h[T]:n.getParameter(T)}function ne(T,te){h[T]!==te&&(n.pixelStorei(T,te),h[T]=te)}function pe(T){k.equals(T)===!1&&(n.scissor(T.x,T.y,T.z,T.w),k.copy(T))}function xe(T){de.equals(T)===!1&&(n.viewport(T.x,T.y,T.z,T.w),de.copy(T))}function H(T,te){let I=c.get(te);I===void 0&&(I=new WeakMap,c.set(te,I));let ue=I.get(T);ue===void 0&&(ue=n.getUniformBlockIndex(te,T.name),n.uniformBlockBinding(te,ue,ue),I.set(T,ue))}function z(T,te,I){let ce=c.get(te).get(T);l[ce]!==I&&(n.bindBufferBase(n.UNIFORM_BUFFER,ce,I),l[ce]=I)}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),p={},h={},ee=null,ie={},d={},l={},f=new WeakMap,E=[],U=null,u=!1,b=null,S=null,B=null,g=null,y=null,Q=null,m=null,D=new $e(0,0,0),Y=0,R=!1,A=null,q=null,W=null,C=null,v=null,k.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:be,disable:Ve,bindFramebuffer:mt,drawBuffers:Ye,useProgram:w,setBlending:me,setMaterial:ye,setFlipSided:Xe,setCullFace:O,setLineWidth:se,setPolygonOffset:Se,setScissorTest:Ke,activeTexture:Ae,bindTexture:ot,unbindTexture:J,compressedTexImage2D:Lt,compressedTexImage3D:pt,texImage2D:x,texImage3D:X,pixelStorei:ne,getParameter:ae,updateUBOMapping:H,uniformBlockBinding:z,texStorage2D:Ze,texStorage3D:L,texSubImage2D:ht,texSubImage3D:le,compressedTexSubImage2D:yt,compressedTexSubImage3D:_e,scissor:pe,viewport:xe,reset:fe}}function fE(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,p=new WeakMap,h=new Set,d,f=new WeakMap,E=new Set,U=new FinalizationRegistry(L=>E.delete(L)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(L,x){return u?new OffscreenCanvas(L,x):Nr("canvas")}function S(L,x,X){let ae=1,ne=Ze(L);if((ne.width>X||ne.height>X)&&(ae=X/Math.max(ne.width,ne.height)),ae<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let pe=Math.floor(ae*ne.width),xe=Math.floor(ae*ne.height);d===void 0&&(d=b(pe,xe));let H=x?b(pe,xe):d;return H.width=pe,H.height=xe,H.getContext("2d").drawImage(L,0,0,pe,xe),Ge("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+pe+"x"+xe+")."),H}else return"data"in L&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),L;return L}function B(L){return L.generateMipmaps}function g(L){n.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function Q(L,x,X,ae,ne,pe=!1){if(L!==null){if(n[L]!==void 0)return n[L];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let xe;ae&&(xe=e.get("EXT_texture_norm16"),xe||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=x;if(x===n.RED&&(X===n.FLOAT&&(H=n.R32F),X===n.HALF_FLOAT&&(H=n.R16F),X===n.UNSIGNED_BYTE&&(H=n.R8),X===n.UNSIGNED_SHORT&&xe&&(H=xe.R16_EXT),X===n.SHORT&&xe&&(H=xe.R16_SNORM_EXT)),x===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(H=n.R8UI),X===n.UNSIGNED_SHORT&&(H=n.R16UI),X===n.UNSIGNED_INT&&(H=n.R32UI),X===n.BYTE&&(H=n.R8I),X===n.SHORT&&(H=n.R16I),X===n.INT&&(H=n.R32I)),x===n.RG&&(X===n.FLOAT&&(H=n.RG32F),X===n.HALF_FLOAT&&(H=n.RG16F),X===n.UNSIGNED_BYTE&&(H=n.RG8),X===n.UNSIGNED_SHORT&&xe&&(H=xe.RG16_EXT),X===n.SHORT&&xe&&(H=xe.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(H=n.RG8UI),X===n.UNSIGNED_SHORT&&(H=n.RG16UI),X===n.UNSIGNED_INT&&(H=n.RG32UI),X===n.BYTE&&(H=n.RG8I),X===n.SHORT&&(H=n.RG16I),X===n.INT&&(H=n.RG32I)),x===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(H=n.RGB8UI),X===n.UNSIGNED_SHORT&&(H=n.RGB16UI),X===n.UNSIGNED_INT&&(H=n.RGB32UI),X===n.BYTE&&(H=n.RGB8I),X===n.SHORT&&(H=n.RGB16I),X===n.INT&&(H=n.RGB32I)),x===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),X===n.UNSIGNED_INT&&(H=n.RGBA32UI),X===n.BYTE&&(H=n.RGBA8I),X===n.SHORT&&(H=n.RGBA16I),X===n.INT&&(H=n.RGBA32I)),x===n.RGB&&(X===n.UNSIGNED_SHORT&&xe&&(H=xe.RGB16_EXT),X===n.SHORT&&xe&&(H=xe.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(H=n.R11F_G11F_B10F)),x===n.RGBA){let z=pe?Wr:st.getTransfer(ne);X===n.FLOAT&&(H=n.RGBA32F),X===n.HALF_FLOAT&&(H=n.RGBA16F),X===n.UNSIGNED_BYTE&&(H=z===ut?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&xe&&(H=xe.RGBA16_EXT),X===n.SHORT&&xe&&(H=xe.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function m(L,x){let X;return L?x===null||x===Qn||x===Ni?X=n.DEPTH24_STENCIL8:x===Bn?X=n.DEPTH32F_STENCIL8:x===Lr&&(X=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Qn||x===Ni?X=n.DEPTH_COMPONENT24:x===Bn?X=n.DEPTH_COMPONENT32F:x===Lr&&(X=n.DEPTH_COMPONENT16),X}function D(L,x){return B(L)===!0||L.isFramebufferTexture&&L.minFilter!==Vt&&L.minFilter!==Ot?Math.log2(Math.max(x.width,x.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?x.mipmaps.length:1}function Y(L){let x=new WeakRef(L);i.get(L).__ref=x,E.add(x),U.register(L,x,x)}function R(L){let x=i.get(L).__ref;x!==void 0&&(E.delete(x),U.unregister(x))}function A(L){W(L.target)}function q(L){C(L.target)}function W(L){L.removeEventListener("dispose",A),R(L),G(L),L.isVideoTexture&&p.delete(L),L.isHTMLTexture&&h.delete(L)}function C(L){L.removeEventListener("dispose",q),R(L),re(L)}function v(){for(let L of E){let x=L.deref();x!==void 0&&(x.isRenderTarget===!0?C(x):W(x))}E.clear(),h.clear()}function G(L){let x=i.get(L);if(x.__webglInit===void 0)return;let X=L.source,ae=f.get(X);if(ae){let ne=ae[x.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&j(L),Object.keys(ae).length===0&&f.delete(X)}i.remove(L)}function j(L){let x=i.get(L);n.deleteTexture(x.__webglTexture);let X=L.source,ae=f.get(X);delete ae[x.__cacheKey],a.memory.textures--}function re(L){let x=i.get(L);x.__depthDisposeCallback&&x.__depthDisposeCallback();let X=L.depthTexture;if(X&&X.renderTarget===L&&W(X),L.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(x.__webglFramebuffer[ne]))for(let pe=0;pe<x.__webglFramebuffer[ne].length;pe++)n.deleteFramebuffer(x.__webglFramebuffer[ne][pe]);else n.deleteFramebuffer(x.__webglFramebuffer[ne]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[ne])}else{if(Array.isArray(x.__webglFramebuffer))for(let ne=0;ne<x.__webglFramebuffer.length;ne++)n.deleteFramebuffer(x.__webglFramebuffer[ne]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ne=0;ne<x.__webglColorRenderbuffer.length;ne++)x.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[ne]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ae=L.textures;for(let ne=0,pe=ae.length;ne<pe;ne++){let xe=i.get(ae[ne]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(ae[ne])}i.remove(L)}let Z=0;function ee(){Z=0}function ie(){return Z}function De(L){Z=L}function ve(){let L=Z;return L>=r.maxTextures&&Ge("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),Z+=1,L}function k(L){let x=[];return x.push(L.wrapS),x.push(L.wrapT),x.push(L.wrapR||0),x.push(L.magFilter),x.push(L.minFilter),x.push(L.anisotropy),x.push(L.internalFormat),x.push(L.format),x.push(L.type),x.push(L.generateMipmaps),x.push(L.mipmapsAutoUpdate),x.push(L.premultiplyAlpha),x.push(L.flipY),x.push(L.unpackAlignment),x.push(L.colorSpace),x.join()}function de(L,x){let X=i.get(L);if(L.isVideoTexture&&yt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let ae=L.image;if(ae===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(X,L,x);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+x)}function Le(L,x){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){ye(X,L,x);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+x)}function Me(L,x){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){ye(X,L,x);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+x)}function be(L,x){let X=i.get(L);if(L.version>0&&X.__version!==L.version){Xe(X,L,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+x)}let Ve={[qn]:n.REPEAT,[Yn]:n.CLAMP_TO_EDGE,[oa]:n.MIRRORED_REPEAT},mt={[Vt]:n.NEAREST,[Lp]:n.NEAREST_MIPMAP_NEAREST,[ss]:n.NEAREST_MIPMAP_LINEAR,[Ot]:n.LINEAR,[Aa]:n.LINEAR_MIPMAP_NEAREST,[ii]:n.LINEAR_MIPMAP_LINEAR},Ye={[Cp]:n.NEVER,[jc]:n.ALWAYS,[Mp]:n.LESS,[_c]:n.LEQUAL,[Jp]:n.EQUAL,[vc]:n.GEQUAL,[Yp]:n.GREATER,[Ap]:n.NOTEQUAL};function w(L,x){if(x.type===Bn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Ot||x.magFilter===Aa||x.magFilter===ss||x.magFilter===ii||x.minFilter===Ot||x.minFilter===Aa||x.minFilter===ss||x.minFilter===ii)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Ve[x.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Ve[x.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Ve[x.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,mt[x.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,mt[x.minFilter]),x.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Ye[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Vt||x.minFilter!==ss&&x.minFilter!==ii||x.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function _(L,x){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,x.addEventListener("dispose",A),Y(x));let ae=x.source,ne=f.get(ae);ne===void 0&&(ne={},f.set(ae,ne));let pe=k(x);if(pe!==L.__cacheKey){ne[pe]===void 0&&(ne[pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ne[pe].usedTimes++;let xe=ne[L.__cacheKey];xe!==void 0&&(ne[L.__cacheKey].usedTimes--,xe.usedTimes===0&&j(x)),L.__cacheKey=pe,L.__webglTexture=ne[pe].texture}return X}function $(L,x,X){return Math.floor(Math.floor(L/X)/x)}function me(L,x,X,ae){let pe=L.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,X,ae,x.data);else{pe.sort((T,te)=>T.start-te.start);let xe=0;for(let T=1;T<pe.length;T++){let te=pe[xe],I=pe[T],ue=te.start+te.count,ce=$(I.start,x.width,4),he=$(te.start,x.width,4);I.start<=ue+1&&ce===he&&$(I.start+I.count-1,x.width,4)===ce?te.count=Math.max(te.count,I.start+I.count-te.start):(++xe,pe[xe]=I)}pe.length=xe+1;let H=t.getParameter(n.UNPACK_ROW_LENGTH),z=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let T=0,te=pe.length;T<te;T++){let I=pe[T],ue=Math.floor(I.start/4),ce=Math.ceil(I.count/4),he=ue%x.width,qe=Math.floor(ue/x.width),ze=ce,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,qe),t.texSubImage2D(n.TEXTURE_2D,0,he,qe,ze,oe,X,ae,x.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,H),t.pixelStorei(n.UNPACK_SKIP_PIXELS,z),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function ye(L,x,X){let ae=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ae=n.TEXTURE_3D);let ne=_(L,x),pe=x.source;t.bindTexture(ae,L.__webglTexture,n.TEXTURE0+X);let xe=i.get(pe);if(pe.version!==xe.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let oe=st.getPrimaries(st.workingColorSpace),Fe=x.colorSpace===si?null:st.getPrimaries(x.colorSpace),Oe=x.colorSpace===si||oe===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let z=S(x.image,!1,r.maxTextureSize);z=_e(x,z);let fe=s.convert(x.format,x.colorSpace),T=s.convert(x.type),te=Q(x.internalFormat,fe,T,x.normalized,x.colorSpace,x.isVideoTexture);w(ae,x);let I,ue=x.mipmaps,ce=x.isVideoTexture!==!0,he=xe.__version===void 0||ne===!0,qe=pe.dataReady,ze=D(x,z);if(x.isDepthTexture)te=m(x.format===ri,x.type),he&&(ce?t.texStorage2D(n.TEXTURE_2D,1,te,z.width,z.height):t.texImage2D(n.TEXTURE_2D,0,te,z.width,z.height,0,fe,T,null));else if(x.isDataTexture)if(ue.length>0){ce&&he&&t.texStorage2D(n.TEXTURE_2D,ze,te,ue[0].width,ue[0].height);for(let oe=0,Fe=ue.length;oe<Fe;oe++)I=ue[oe],ce?qe&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,I.width,I.height,fe,T,I.data):t.texImage2D(n.TEXTURE_2D,oe,te,I.width,I.height,0,fe,T,I.data);x.generateMipmaps=!1}else ce?(he&&t.texStorage2D(n.TEXTURE_2D,ze,te,z.width,z.height),qe&&me(x,z,fe,T)):t.texImage2D(n.TEXTURE_2D,0,te,z.width,z.height,0,fe,T,z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ce&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,te,ue[0].width,ue[0].height,z.depth);for(let oe=0,Fe=ue.length;oe<Fe;oe++)if(I=ue[oe],x.format!==yn)if(fe!==null)if(ce){if(qe)if(x.layerUpdates.size>0){let Oe=Ic(I.width,I.height,x.format,x.type);for(let ge of x.layerUpdates){let bt=I.data.subarray(ge*Oe/I.data.BYTES_PER_ELEMENT,(ge+1)*Oe/I.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,ge,I.width,I.height,1,fe,bt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,I.width,I.height,z.depth,fe,I.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,te,I.width,I.height,z.depth,0,I.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?qe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,I.width,I.height,z.depth,fe,T,I.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,te,I.width,I.height,z.depth,0,fe,T,I.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ce&&he&&t.texStorage2D(n.TEXTURE_2D,ze,te,ue[0].width,ue[0].height);for(let oe=0,Fe=ue.length;oe<Fe;oe++)I=ue[oe],x.format!==yn?fe!==null?ce?qe&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,I.width,I.height,fe,I.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,te,I.width,I.height,0,I.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?qe&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,I.width,I.height,fe,T,I.data):t.texImage2D(n.TEXTURE_2D,oe,te,I.width,I.height,0,fe,T,I.data)}else if(x.isDataArrayTexture)if(ce){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,te,z.width,z.height,z.depth),qe)if(x.layerUpdates.size>0){let oe=Ic(z.width,z.height,x.format,x.type);for(let Fe of x.layerUpdates){let Oe=z.data.subarray(Fe*oe/z.data.BYTES_PER_ELEMENT,(Fe+1)*oe/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Fe,z.width,z.height,1,fe,T,Oe)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,fe,T,z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,z.width,z.height,z.depth,0,fe,T,z.data);else if(x.isData3DTexture)ce?(he&&t.texStorage3D(n.TEXTURE_3D,ze,te,z.width,z.height,z.depth),qe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,fe,T,z.data)):t.texImage3D(n.TEXTURE_3D,0,te,z.width,z.height,z.depth,0,fe,T,z.data);else if(x.isFramebufferTexture){if(he)if(ce)t.texStorage2D(n.TEXTURE_2D,ze,te,z.width,z.height);else{let oe=z.width,Fe=z.height;for(let Oe=0;Oe<ze;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,te,oe,Fe,0,fe,T,null),oe>>=1,Fe>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),z.parentNode!==oe){oe.appendChild(z),h.add(x),oe.onpaint=Fe=>{let Oe=Fe.changedElements;for(let ge of h)Oe.includes(ge.image)&&(ge.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,z);else{let Oe=n.RGBA,ge=n.RGBA,bt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Oe,ge,bt,z)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ce&&he){let oe=Ze(ue[0]);t.texStorage2D(n.TEXTURE_2D,ze,te,oe.width,oe.height)}for(let oe=0,Fe=ue.length;oe<Fe;oe++)I=ue[oe],ce?qe&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,fe,T,I):t.texImage2D(n.TEXTURE_2D,oe,te,fe,T,I);x.generateMipmaps=!1}else if(ce){if(he){let oe=Ze(z);t.texStorage2D(n.TEXTURE_2D,ze,te,oe.width,oe.height)}qe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,T,z)}else t.texImage2D(n.TEXTURE_2D,0,te,fe,T,z);B(x)&&x.mipmapsAutoUpdate===!0&&g(ae),xe.__version=pe.version,x.onUpdate&&x.onUpdate(x)}L.__version=x.version}function Xe(L,x,X){if(x.image.length!==6)return;let ae=_(L,x),ne=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+X);let pe=i.get(ne);if(ne.version!==pe.__version||ae===!0){t.activeTexture(n.TEXTURE0+X);let xe=st.getPrimaries(st.workingColorSpace),H=x.colorSpace===si?null:st.getPrimaries(x.colorSpace),z=x.colorSpace===si||xe===H?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let fe=x.isCompressedTexture||x.image[0].isCompressedTexture,T=x.image[0]&&x.image[0].isDataTexture,te=[];for(let ge=0;ge<6;ge++)!fe&&!T?te[ge]=S(x.image[ge],!0,r.maxCubemapSize):te[ge]=T?x.image[ge].image:x.image[ge],te[ge]=_e(x,te[ge]);let I=te[0],ue=s.convert(x.format,x.colorSpace),ce=s.convert(x.type),he=Q(x.internalFormat,ue,ce,x.normalized,x.colorSpace),qe=x.isVideoTexture!==!0,ze=pe.__version===void 0||ae===!0,oe=ne.dataReady,Fe=D(x,I);w(n.TEXTURE_CUBE_MAP,x);let Oe;if(x.isDepthTexture){if(he=m(x.format===ri,x.type),ze)if(qe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,he,I.width,I.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,he,I.width,I.height,0,ue,ce,null)}else if(fe){qe&&ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,he,I.width,I.height);for(let ge=0;ge<6;ge++){Oe=te[ge].mipmaps;for(let bt=0;bt<Oe.length;bt++){let At=Oe[bt];x.format!==yn?ue!==null?qe?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,bt,0,0,At.width,At.height,ue,At.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,bt,he,At.width,At.height,0,At.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,bt,0,0,At.width,At.height,ue,ce,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,bt,he,At.width,At.height,0,ue,ce,At.data)}}}else{if(Oe=x.mipmaps,qe&&ze){Oe.length>0&&Fe++;let ge=Ze(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,he,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(T){qe?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,te[ge].width,te[ge].height,ue,ce,te[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,he,te[ge].width,te[ge].height,0,ue,ce,te[ge].data);for(let bt=0;bt<Oe.length;bt++){let ci=Oe[bt].image[ge].image;qe?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,bt+1,0,0,ci.width,ci.height,ue,ce,ci.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,bt+1,he,ci.width,ci.height,0,ue,ce,ci.data)}}else{qe?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ue,ce,te[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,he,ue,ce,te[ge]);for(let bt=0;bt<Oe.length;bt++){let At=Oe[bt];qe?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,bt+1,0,0,ue,ce,At.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,bt+1,he,ue,ce,At.image[ge])}}}B(x)&&x.mipmapsAutoUpdate===!0&&g(n.TEXTURE_CUBE_MAP),pe.__version=ne.version,x.onUpdate&&x.onUpdate(x)}L.__version=x.version}function O(L,x,X,ae,ne,pe){let xe=s.convert(X.format,X.colorSpace),H=s.convert(X.type),z=Q(X.internalFormat,xe,H,X.normalized,X.colorSpace),fe=i.get(x),T=i.get(X);if(T.__renderTarget=x,!fe.__hasExternalTextures){let te=Math.max(1,x.width>>pe),I=Math.max(1,x.height>>pe);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,pe,z,te,I,x.depth,0,xe,H,null):t.texImage2D(ne,pe,z,te,I,0,xe,H,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),le(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,ne,T.__webglTexture,0,ht(x)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,ne,T.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(L,x,X){if(n.bindRenderbuffer(n.RENDERBUFFER,L),x.depthBuffer){let ae=x.depthTexture,ne=ae&&ae.isDepthTexture?ae.type:null,pe=m(x.stencilBuffer,ne),xe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;le(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(x),pe,x.width,x.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(x),pe,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,pe,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,L)}else{let ae=x.textures;for(let ne=0;ne<ae.length;ne++){let pe=ae[ne],xe=s.convert(pe.format,pe.colorSpace),H=s.convert(pe.type),z=Q(pe.internalFormat,xe,H,pe.normalized,pe.colorSpace);le(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(x),z,x.width,x.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(x),z,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,z,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(L,x,X){let ae=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(x.depthTexture);ne.__renderTarget=x;let pe=ae?x.depthTexture.image[0]:x.depthTexture.image;(!ne.__webglTexture||pe.width!==x.width||pe.height!==x.height)&&(pe.width=x.width,pe.height=x.height,x.depthTexture.needsUpdate=!0),ae?be(x.depthTexture,0):de(x.depthTexture,0);let xe=ne.__webglTexture,H=ht(x),z=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,fe=x.depthTexture.format===ri?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===zn)le(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,z,xe,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,fe,z,xe,0);else if(x.depthTexture.format===ri)le(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,z,xe,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,fe,z,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(L){let x=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==L.depthTexture){let ae=L.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ae){let ne=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ae.removeEventListener("dispose",ne)};ae.addEventListener("dispose",ne),x.__depthDisposeCallback=ne}x.__boundDepthTexture=ae}if(L.depthTexture&&!x.__autoAllocateDepthBuffer)if(X)for(let ae=0;ae<6;ae++)Se(x.__webglFramebuffer[ae],L,ae);else L.texture.mipmaps.length>0?Se(x.__webglFramebuffer[0],L,0):Se(x.__webglFramebuffer,L,0);else if(X){x.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[ae]),x.__webglDepthbuffer[ae]===void 0)x.__webglDepthbuffer[ae]=n.createRenderbuffer(),se(x.__webglDepthbuffer[ae],L,!1);else{let ne=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=x.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,pe)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),se(x.__webglDepthbuffer,L,!1);else{let ne=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(L,x,X){let ae=i.get(L);x!==void 0&&O(ae.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Ke(L)}function ot(L){let x=L.texture,X=i.get(L),ae=i.get(x);L.addEventListener("dispose",q),Y(L);let ne=L.textures,pe=L.isWebGLCubeRenderTarget===!0,xe=ne.length>1;if(xe||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=x.version,a.memory.textures++),pe){X.__webglFramebuffer=[];for(let H=0;H<6;H++)if(x.mipmaps.length>0){X.__webglFramebuffer[H]=[];for(let z=0;z<x.mipmaps.length;z++)X.__webglFramebuffer[H][z]=n.createFramebuffer()}else X.__webglFramebuffer[H]=n.createFramebuffer()}else{if(x.mipmaps.length>0){X.__webglFramebuffer=[];for(let H=0;H<x.mipmaps.length;H++)X.__webglFramebuffer[H]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(xe)for(let H=0,z=ne.length;H<z;H++){let fe=i.get(ne[H]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&le(L)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let H=0;H<ne.length;H++){let z=ne[H];X.__webglColorRenderbuffer[H]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[H]);let fe=s.convert(z.format,z.colorSpace),T=s.convert(z.type),te=Q(z.internalFormat,fe,T,z.normalized,z.colorSpace,L.isXRRenderTarget===!0),I=ht(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,I,te,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,X.__webglColorRenderbuffer[H])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),se(X.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),w(n.TEXTURE_CUBE_MAP,x);for(let H=0;H<6;H++)if(x.mipmaps.length>0)for(let z=0;z<x.mipmaps.length;z++)O(X.__webglFramebuffer[H][z],L,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+H,z);else O(X.__webglFramebuffer[H],L,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);B(x)?g(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let H=0,z=ne.length;H<z;H++){let fe=ne[H],T=i.get(fe),te=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(te=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,T.__webglTexture),w(te,fe),O(X.__webglFramebuffer,L,fe,n.COLOR_ATTACHMENT0+H,te,0),B(fe)&&g(te)}t.unbindTexture()}else{let H=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(H=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(H,ae.__webglTexture),w(H,x),x.mipmaps.length>0)for(let z=0;z<x.mipmaps.length;z++)O(X.__webglFramebuffer[z],L,x,n.COLOR_ATTACHMENT0,H,z);else O(X.__webglFramebuffer,L,x,n.COLOR_ATTACHMENT0,H,0);B(x)?g(H):x.mipmaps.length>0&&n.texParameteri(H,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ke(L)}function J(L){let x=L.textures;for(let X=0,ae=x.length;X<ae;X++){let ne=x[X];if(B(ne)&&ne.mipmapsAutoUpdate===!0){let pe=y(L),xe=i.get(ne).__webglTexture;t.bindTexture(pe,xe),g(pe),t.unbindTexture()}}}let Lt=[];function pt(L){if(L.samples>0){if(le(L)===!1){let x=L.textures,X=L.width,ae=L.height,ne=n.COLOR_BUFFER_BIT,pe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(L),H=x.length>1;if(H)for(let fe=0;fe<x.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let fe=0;fe<x.length;fe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),H){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);let T=i.get(x[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,T,0)}n.blitFramebuffer(0,0,X,ae,0,0,X,ae,ne,n.NEAREST),l===!0&&(Lt.length=0,Lt.push(n.COLOR_ATTACHMENT0+fe),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Lt.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),H)for(let fe=0;fe<x.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);let T=i.get(x[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,T,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let x=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function ht(L){return Math.min(r.maxSamples,L.samples)}function le(L){let x=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function yt(L){let x=a.render.frame;p.get(L)!==x&&(p.set(L,x),L.update())}function _e(L,x){let X=L.colorSpace,ae=L.format,ne=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Gr&&X!==si&&(st.getTransfer(X)===ut?(ae!==yn||ne!==sn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",X)),x}function Ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ve,this.resetTextureUnits=ee,this.getTextureUnits=ie,this.setTextureUnits=De,this.setTexture2D=de,this.setTexture2DArray=Le,this.setTexture3D=Me,this.setTextureCube=be,this.rebindTextures=Ae,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=O,this.useMultisampledRTT=le,this.dispose=v}function uE(n,e){function t(i,r=si){let s,a=st.getTransfer(r);if(i===sn)return n.UNSIGNED_BYTE;if(i===Xa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yc)return n.BYTE;if(i===Ac)return n.SHORT;if(i===Lr)return n.UNSIGNED_SHORT;if(i===qa)return n.INT;if(i===Qn)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===Ln)return n.HALF_FLOAT;if(i===Fc)return n.ALPHA;if(i===Vc)return n.RGB;if(i===yn)return n.RGBA;if(i===zn)return n.DEPTH_COMPONENT;if(i===ri)return n.DEPTH_STENCIL;if(i===Kc)return n.RED;if(i===Va)return n.RED_INTEGER;if(i===Qi)return n.RG;if(i===Ka)return n.RG_INTEGER;if(i===_a)return n.RGBA_INTEGER;if(i===as||i===os||i===cs||i===ls)if(a===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===as)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===os)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===as)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===os)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ls)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===va||i===ja||i===Ga||i===Wa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===va)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ja)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ga)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Na||i===Za||i===wa||i===ka||i===Ia||i===ds||i===$a)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Na||i===Za)return a===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===wa)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ka)return s.COMPRESSED_R11_EAC;if(i===Ia)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ds)return s.COMPRESSED_RG11_EAC;if(i===$a)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Oa||i===Ha||i===za||i===eo||i===to||i===no||i===io||i===ro||i===so||i===ao||i===oo||i===co||i===lo||i===po)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Oa)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ha)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===za)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===eo)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===to)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===no)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===io)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ro)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===so)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ao)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oo)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===co)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lo)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===po)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ho||i===fo||i===uo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ho)return a===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bo||i===mo||i===ps||i===Eo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===bo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===mo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ps)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Eo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ni?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var bE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mE=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Hr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Vn({vertexShader:bE,fragmentShader:mE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dl=class extends Xn{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,p=null,h=null,d=null,f=null,E=null,U=typeof XRWebGLBinding<"u",u=new ll,b={},S=t.getContextAttributes(),B=null,g=null,y=[],Q=[],m=new Ie,D=null,Y=null,R=new Ft;R.viewport=new Qt;let A=new Ft;A.viewport=new Qt;let q=[R,A],W=new Ca,C=null,v=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let de=y[k];return de===void 0&&(de=new Er,y[k]=de),de.getTargetRaySpace()},this.getControllerGrip=function(k){let de=y[k];return de===void 0&&(de=new Er,y[k]=de),de.getGripSpace()},this.getHand=function(k){let de=y[k];return de===void 0&&(de=new Er,y[k]=de),de.getHandSpace()};function G(k){let de=Q.indexOf(k.inputSource);if(de===-1)return;let Le=y[de];Le!==void 0&&(Le.update(k.inputSource,k.frame,c||a),Le.dispatchEvent({type:k.type,data:k.inputSource}))}function j(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",re);for(let k=0;k<y.length;k++){let de=Q[k];de!==null&&(Q[k]=null,y[k].disconnect(de))}C=null,v=null,u.reset();for(let k in b)delete b[k];if(e.setRenderTarget(B),f=null,d=null,h=null,r=null,g=null,ve.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(m.width,m.height,!1),Y!==null){let k=Y.camera;k.fov=Y.fov,k.zoom=Y.zoom,k.updateProjectionMatrix(),Y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&U&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return E},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(B=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",j),r.addEventListener("inputsourceschange",re),S.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(m),U&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Me=null,be=null;S.depth&&(be=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=S.stencil?ri:zn,Me=S.stencil?Ni:Qn);let Ve={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ve),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new ln(d.textureWidth,d.textureHeight,{format:yn,type:sn,depthTexture:new ti(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Le={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Le),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new ln(f.framebufferWidth,f.framebufferHeight,{format:yn,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ve.setContext(r),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function re(k){for(let de=0;de<k.removed.length;de++){let Le=k.removed[de],Me=Q.indexOf(Le);Me>=0&&(Q[Me]=null,y[Me].disconnect(Le))}for(let de=0;de<k.added.length;de++){let Le=k.added[de],Me=Q.indexOf(Le);if(Me===-1){for(let Ve=0;Ve<y.length;Ve++)if(Ve>=Q.length){Q.push(Le),Me=Ve;break}else if(Q[Ve]===null){Q[Ve]=Le,Me=Ve;break}if(Me===-1)break}let be=y[Me];be&&be.connect(Le)}}function Z(k,de){de===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(de.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let de=k.near,Le=k.far;u.texture!==null&&(u.depthNear>0&&(de=u.depthNear),u.depthFar>0&&(Le=u.depthFar)),W.near=A.near=R.near=de,W.far=A.far=R.far=Le,(C!==W.near||v!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),C=W.near,v=W.far),W.layers.mask=k.layers.mask|6,R.layers.mask=W.layers.mask&-5,A.layers.mask=W.layers.mask&-3;let Me=k.parent,be=W.cameras;Z(W,Me);for(let Ve=0;Ve<be.length;Ve++)Z(be[Ve],Me);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),Y===null&&k.isPerspectiveCamera&&(Y={camera:k,fov:k.fov,zoom:k.zoom}),ee(k,W,Me)};function ee(k,de,Le){Le===null?k.matrix.copy(de.matrixWorld):(k.matrix.copy(Le.matrixWorld),k.matrix.invert(),k.matrix.multiply(de.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(de.projectionMatrix),k.projectionMatrixInverse.copy(de.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=la*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(W)},this.getCameraTexture=function(k){return b[k]};let ie=null;function De(k,de){if(p=de.getViewerPose(c||a),E=de,p!==null){let Le=p.views;f!==null&&(e.setRenderTargetFramebuffer(g,f.framebuffer),e.setRenderTarget(g));let Me=!1;Le.length!==W.cameras.length&&(W.cameras.length=0,Me=!0);for(let Ye=0;Ye<Le.length;Ye++){let w=Le[Ye],_=null;if(f!==null)_=f.getViewport(w);else{let me=h.getViewSubImage(d,w);_=me.viewport,Ye===0&&(e.setRenderTargetTextures(g,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(g))}let $=q[Ye];$===void 0&&($=new Ft,$.layers.enable(Ye),$.viewport=new Qt,q[Ye]=$),$.matrix.fromArray(w.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(w.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(_.x,_.y,_.width,_.height),Ye===0&&(W.matrix.copy($.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Me===!0&&W.cameras.push($)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&U){h=i.getBinding();let Ye=h.getDepthInformation(Le[0]);Ye&&Ye.isValid&&Ye.texture&&u.init(Ye,r.renderState)}if(be&&be.includes("camera-access")&&U){e.state.unbindTexture(),h=i.getBinding();for(let Ye=0;Ye<Le.length;Ye++){let w=Le[Ye].camera;if(w){let _=b[w];_||(_=new Hr,b[w]=_);let $=h.getCameraImage(w);_.sourceTexture=$}}}}for(let Le=0;Le<y.length;Le++){let Me=Q[Le],be=y[Le];Me!==null&&be!==void 0&&be.update(Me,de,c||a)}ie&&ie(k,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),E=null}let ve=new hh;ve.setAnimationLoop(De),this.setAnimationLoop=function(k){ie=k},this.dispose=function(){}}},EE=new Ut,Uh=new we;Uh.set(-1,0,0,0,1,0,0,0,1);function xE(n,e){function t(u,b){u.matrixAutoUpdate===!0&&u.updateMatrix(),b.value.copy(u.matrix)}function i(u,b){b.color.getRGB(u.fogColor.value,Zc(n)),b.isFog?(u.fogNear.value=b.near,u.fogFar.value=b.far):b.isFogExp2&&(u.fogDensity.value=b.density)}function r(u,b,S,B,g){b.isNodeMaterial?b.uniformsNeedUpdate=!1:b.isMeshBasicMaterial?s(u,b):b.isMeshLambertMaterial?(s(u,b),b.envMap&&(u.envMapIntensity.value=b.envMapIntensity)):b.isMeshToonMaterial?(s(u,b),h(u,b)):b.isMeshPhongMaterial?(s(u,b),p(u,b),b.envMap&&(u.envMapIntensity.value=b.envMapIntensity)):b.isMeshStandardMaterial?(s(u,b),d(u,b),b.isMeshPhysicalMaterial&&f(u,b,g)):b.isMeshMatcapMaterial?(s(u,b),E(u,b)):b.isMeshDepthMaterial?s(u,b):b.isMeshDistanceMaterial?(s(u,b),U(u,b)):b.isMeshNormalMaterial?s(u,b):b.isLineBasicMaterial?(a(u,b),b.isLineDashedMaterial&&o(u,b)):b.isPointsMaterial?l(u,b,S,B):b.isSpriteMaterial?c(u,b):b.isShadowMaterial?(u.color.value.copy(b.color),u.opacity.value=b.opacity):b.isShaderMaterial&&(b.uniformsNeedUpdate=!1)}function s(u,b){u.opacity.value=b.opacity,b.color&&u.diffuse.value.copy(b.color),b.emissive&&u.emissive.value.copy(b.emissive).multiplyScalar(b.emissiveIntensity),b.map&&(u.map.value=b.map,t(b.map,u.mapTransform)),b.alphaMap&&(u.alphaMap.value=b.alphaMap,t(b.alphaMap,u.alphaMapTransform)),b.bumpMap&&(u.bumpMap.value=b.bumpMap,t(b.bumpMap,u.bumpMapTransform),u.bumpScale.value=b.bumpScale,b.side===en&&(u.bumpScale.value*=-1)),b.normalMap&&(u.normalMap.value=b.normalMap,t(b.normalMap,u.normalMapTransform),u.normalScale.value.copy(b.normalScale),b.side===en&&u.normalScale.value.negate()),b.displacementMap&&(u.displacementMap.value=b.displacementMap,t(b.displacementMap,u.displacementMapTransform),u.displacementScale.value=b.displacementScale,u.displacementBias.value=b.displacementBias),b.emissiveMap&&(u.emissiveMap.value=b.emissiveMap,t(b.emissiveMap,u.emissiveMapTransform)),b.specularMap&&(u.specularMap.value=b.specularMap,t(b.specularMap,u.specularMapTransform)),b.alphaTest>0&&(u.alphaTest.value=b.alphaTest);let S=e.get(b),B=S.envMap,g=S.envMapRotation;B&&(u.envMap.value=B,u.envMapRotation.value.setFromMatrix4(EE.makeRotationFromEuler(g)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(Uh),u.reflectivity.value=b.reflectivity,u.ior.value=b.ior,u.refractionRatio.value=b.refractionRatio),b.lightMap&&(u.lightMap.value=b.lightMap,u.lightMapIntensity.value=b.lightMapIntensity,t(b.lightMap,u.lightMapTransform)),b.aoMap&&(u.aoMap.value=b.aoMap,u.aoMapIntensity.value=b.aoMapIntensity,t(b.aoMap,u.aoMapTransform))}function a(u,b){u.diffuse.value.copy(b.color),u.opacity.value=b.opacity,b.map&&(u.map.value=b.map,t(b.map,u.mapTransform))}function o(u,b){u.dashSize.value=b.dashSize,u.totalSize.value=b.dashSize+b.gapSize,u.scale.value=b.scale}function l(u,b,S,B){u.diffuse.value.copy(b.color),u.opacity.value=b.opacity,u.size.value=b.size*S,u.scale.value=B*.5,b.map&&(u.map.value=b.map,t(b.map,u.uvTransform)),b.alphaMap&&(u.alphaMap.value=b.alphaMap,t(b.alphaMap,u.alphaMapTransform)),b.alphaTest>0&&(u.alphaTest.value=b.alphaTest)}function c(u,b){u.diffuse.value.copy(b.color),u.opacity.value=b.opacity,u.rotation.value=b.rotation,b.map&&(u.map.value=b.map,t(b.map,u.mapTransform)),b.alphaMap&&(u.alphaMap.value=b.alphaMap,t(b.alphaMap,u.alphaMapTransform)),b.alphaTest>0&&(u.alphaTest.value=b.alphaTest)}function p(u,b){u.specular.value.copy(b.specular),u.shininess.value=Math.max(b.shininess,1e-4)}function h(u,b){b.gradientMap&&(u.gradientMap.value=b.gradientMap)}function d(u,b){u.metalness.value=b.metalness,b.metalnessMap&&(u.metalnessMap.value=b.metalnessMap,t(b.metalnessMap,u.metalnessMapTransform)),u.roughness.value=b.roughness,b.roughnessMap&&(u.roughnessMap.value=b.roughnessMap,t(b.roughnessMap,u.roughnessMapTransform)),b.envMap&&(u.envMapIntensity.value=b.envMapIntensity)}function f(u,b,S){u.ior.value=b.ior,b.diffuseRoughness>0&&(u.diffuseRoughness.value=b.diffuseRoughness,b.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=b.diffuseRoughnessMap,t(b.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),b.sheen>0&&(u.sheenColor.value.copy(b.sheenColor).multiplyScalar(b.sheen),u.sheenRoughness.value=b.sheenRoughness,b.sheenColorMap&&(u.sheenColorMap.value=b.sheenColorMap,t(b.sheenColorMap,u.sheenColorMapTransform)),b.sheenRoughnessMap&&(u.sheenRoughnessMap.value=b.sheenRoughnessMap,t(b.sheenRoughnessMap,u.sheenRoughnessMapTransform))),b.clearcoat>0&&(u.clearcoat.value=b.clearcoat,u.clearcoatRoughness.value=b.clearcoatRoughness,b.clearcoatMap&&(u.clearcoatMap.value=b.clearcoatMap,t(b.clearcoatMap,u.clearcoatMapTransform)),b.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=b.clearcoatRoughnessMap,t(b.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),b.clearcoatNormalMap&&(u.clearcoatNormalMap.value=b.clearcoatNormalMap,t(b.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(b.clearcoatNormalScale),b.side===en&&u.clearcoatNormalScale.value.negate())),b.dispersion>0&&(u.dispersion.value=b.dispersion),b.retroreflectivity>0&&(u.retroreflectivity.value=b.retroreflectivity),b.iridescence>0&&(u.iridescence.value=b.iridescence,u.iridescenceIOR.value=b.iridescenceIOR,u.iridescenceThicknessMinimum.value=b.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=b.iridescenceThicknessMaximum,b.iridescenceMap&&(u.iridescenceMap.value=b.iridescenceMap,t(b.iridescenceMap,u.iridescenceMapTransform)),b.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=b.iridescenceThicknessMap,t(b.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),b.transmission>0&&(u.transmission.value=b.transmission,u.transmissionSamplerMap.value=S.texture,u.transmissionSamplerSize.value.set(S.width,S.height),b.transmissionMap&&(u.transmissionMap.value=b.transmissionMap,t(b.transmissionMap,u.transmissionMapTransform)),u.thickness.value=b.thickness,b.thicknessMap&&(u.thicknessMap.value=b.thicknessMap,t(b.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=b.attenuationDistance,u.attenuationColor.value.copy(b.attenuationColor)),b.anisotropy>0&&(u.anisotropyVector.value.set(b.anisotropy*Math.cos(b.anisotropyRotation),b.anisotropy*Math.sin(b.anisotropyRotation)),b.anisotropyMap&&(u.anisotropyMap.value=b.anisotropyMap,t(b.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=b.specularIntensity,u.specularColor.value.copy(b.specularColor),b.specularColorMap&&(u.specularColorMap.value=b.specularColorMap,t(b.specularColorMap,u.specularColorMapTransform)),b.specularIntensityMap&&(u.specularIntensityMap.value=b.specularIntensityMap,t(b.specularIntensityMap,u.specularIntensityMapTransform))}function E(u,b){b.matcap&&(u.matcap.value=b.matcap)}function U(u,b){let S=e.get(b).light;u.referencePosition.value.setFromMatrixPosition(S.matrixWorld),u.nearDistance.value=S.shadow.camera.near,u.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function PE(n,e,t,i){let r={},s={};function a(S,B){let g=B.program;i.uniformBlockBinding(S,g,r[S.id])}function o(S,B){let g=r[S.id];g===void 0&&(E(S),g=l(S),r[S.id]=g,S.addEventListener("dispose",u));let y=B.program;i.updateUBOMapping(S,y);let Q=e.render.frame;s[S.id]!==Q&&(c(S),s[S.id]=Q)}function l(S){let B=n.createBuffer(),g=S.__size,y=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,B),n.bufferData(n.UNIFORM_BUFFER,g,y),n.bindBuffer(n.UNIFORM_BUFFER,null),B}function c(S){let B=r[S.id],g=S.uniforms,y=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,B);for(let Q=0,m=g.length;Q<m;Q++){let D=g[Q];if(Array.isArray(D))for(let Y=0,R=D.length;Y<R;Y++)p(D[Y],Q,Y,y);else p(D,Q,0,y)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,B,g,y){if(d(S,B,g,y)===!0){let Q=S.__offset,m=S.value;if(Array.isArray(m)){let D=0;for(let Y=0;Y<m.length;Y++){let R=m[Y],A=U(R,!0);h(R,S.__data,D),D+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,Q,S.__data)}}function h(S,B,g){typeof S=="number"||typeof S=="boolean"?B[g]=S:S.isMatrix3?(B[g]=S.elements[0],B[g+1]=S.elements[1],B[g+2]=S.elements[2],B[g+3]=0,B[g+4]=S.elements[3],B[g+5]=S.elements[4],B[g+6]=S.elements[5],B[g+7]=0,B[g+8]=S.elements[6],B[g+9]=S.elements[7],B[g+10]=S.elements[8],B[g+11]=0):ArrayBuffer.isView(S)?B.set(S.subarray(0,B.length-g),g):S.toArray(B,g)}function d(S,B,g,y){let Q=S.value,m=B+"_"+g;if(Array.isArray(Q)){y[m]===void 0&&(y[m]=[]);let D=y[m],Y=!1;for(let R=0;R<Q.length;R++)f(Q[R],D,R)===!0&&(Y=!0);return Y}return f(Q,y,m)}function f(S,B,g){if(B[g]===void 0)return typeof S=="number"||typeof S=="boolean"?B[g]=S:ArrayBuffer.isView(S)?B[g]=S.slice():B[g]=S.clone(),!0;{let y=B[g];if(typeof S=="number"||typeof S=="boolean"){if(y!==S)return B[g]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(y.equals(S)===!1)return y.copy(S),!0}}return!1}function E(S){let B=S.uniforms,g=0,y=16;for(let m=0,D=B.length;m<D;m++){let Y=Array.isArray(B[m])?B[m]:[B[m]];for(let R=0,A=Y.length;R<A;R++){let q=Y[R],W=Array.isArray(q.value)?q.value:[q.value],C=Array.isArray(B[m])||Array.isArray(q.value),v=g;for(let j=0,re=W.length;j<re;j++){let Z=W[j],ee=U(Z,C),ie=g%y,De=ie%ee.boundary,ve=ie+De;g+=De,ve!==0&&y-ve<ee.storage&&(g+=y-ve),j===0&&(v=g),g+=ee.storage}let G=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new G((g-v)/Float32Array.BYTES_PER_ELEMENT),q.__offset=v}}let Q=g%y;return Q>0&&(g+=y-Q),S.__size=g,S.__cache={},this}function U(S,B){let g={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(g.boundary=4,g.storage=4):S.isVector2?(g.boundary=8,g.storage=8):S.isVector3||S.isColor?(g.boundary=16,g.storage=12):S.isVector4?(g.boundary=16,g.storage=16):S.isMatrix3?(g.boundary=16,g.storage=48):S.isMatrix4?(g.boundary=16,g.storage=64):S.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(g.boundary=16,g.storage=S.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",S),B===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function u(S){let B=S.target;B.removeEventListener("dispose",u),n.deleteBuffer(r[B.id]),delete r[B.id],delete s[B.id]}function b(){for(let S in r)n.deleteBuffer(r[S]);r={},s={}}return{bind:a,update:o,dispose:b}}var DE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_n=null;function SE(){return _n===null&&(_n=new ua(DE,16,16,Qi,Ln),_n.name="DFG_LUT",_n.minFilter=Ot,_n.magFilter=Ot,_n.wrapS=Yn,_n.wrapT=Yn,_n.generateMipmaps=!1,_n.needsUpdate=!0),_n}var Rr=class{constructor(e={}){let{canvas:t=Xp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=sn}=e;this.isWebGLRenderer=!0;let E;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=i.getContextAttributes().alpha}else E=a;let U=f,u=new Set([_a,Ka,Va]),b=new Set([sn,Qn,Lr,Ni,Xa,Fa]),S=new Uint32Array(4),B=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[]},y=null,Q=null,m=[],D=[],Y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,A=!1,q=null,W=null,C=null,v=null;this._outputColorSpace=Mt;let G=0,j=0,re=null,Z=-1,ee=null,ie=new Qt,De=new Qt,ve=null,k=new $e(0),de=0,Le=t.width,Me=t.height,be=1,Ve=null,mt=null,Ye=new Qt(0,0,Le,Me),w=new Qt(0,0,Le,Me),_=!1,$=new xi,me=new ba,ye=!1,Xe=!1,O=new Ut,se=new F,Se=new Qt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function ot(){return re===null?be:1}let J=i;function Lt(P,M){return t.getContext(P,M)}let pt,ht,le,yt,_e,Ze,L,x,X,ae,ne,pe,xe,H,z,fe,T,te,I,ue,ce,he,qe;try{let P={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),J===null){let M="webgl2";if(J=Lt(M,P),J===null)throw Lt(M)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(P){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),We("WebGLRenderer: "+P.message),P}function ze(){pt=new J1(J),pt.init(),ce=new uE(J,pt),ht=new S1(J,pt,e,ce),le=new hE(J,pt),ht.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),W=J.createFramebuffer(),C=J.createFramebuffer(),v=J.createFramebuffer(),yt=new q1(J),_e=new H0,Ze=new fE(J,pt,le,_e,ht,ce,yt),L=new M1(R),x=new Fu(J),he=new P1(J,x),X=new Y1(J,x,yt,he),ae=new F1(J,X,x,he,yt),te=new X1(J,ht,Ze),z=new U1(_e),ne=new O0(R,L,pt,ht,he,z),pe=new xE(R,_e),xe=new eE,H=new aE(pt),T=new x1(R,L,le,ae,E,l),fe=new pE(R,ae,ht),qe=new PE(J,yt,ht,le),I=new D1(J,pt,yt),ue=new A1(J,pt,yt),yt.programs=ne.programs,R.capabilities=ht,R.extensions=pt,R.properties=_e,R.renderLists=xe,R.shadowMap=fe,R.state=le,R.info=yt}U!==sn&&(Y=new K1(U,t.width,t.height,o,r,s));let oe=new dl(R,J);this.xr=oe,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let P=pt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=pt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(P){P!==void 0&&(be=P,this.setSize(Le,Me,!1))},this.getSize=function(P){return P.set(Le,Me)},this.setSize=function(P,M,N=!0){if(oe.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=P,Me=M,t.width=Math.floor(P*be),t.height=Math.floor(M*be),N===!0&&(t.style.width=P+"px",t.style.height=M+"px"),Y!==null&&Y.setSize(t.width,t.height),this.setViewport(0,0,P,M)},this.getDrawingBufferSize=function(P){return P.set(Le*be,Me*be).floor()},this.setDrawingBufferSize=function(P,M,N){Le=P,Me=M,be=N,t.width=Math.floor(P*N),t.height=Math.floor(M*N),this.setViewport(0,0,P,M)},this.setEffects=function(P){if(U===sn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let M=0;M<P.length;M++)if(P[M].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ie)},this.getViewport=function(P){return P.copy(Ye)},this.setViewport=function(P,M,N,V){P.isVector4?Ye.set(P.x,P.y,P.z,P.w):Ye.set(P,M,N,V),le.viewport(ie.copy(Ye).multiplyScalar(ot()).round())},this.getScissor=function(P){return P.copy(w)},this.setScissor=function(P,M,N,V){P.isVector4?w.set(P.x,P.y,P.z,P.w):w.set(P,M,N,V),le.scissor(De.copy(w).multiplyScalar(ot()).round())},this.getScissorTest=function(){return _},this.setScissorTest=function(P){le.setScissorTest(_=P)},this.setOpaqueSort=function(P){Ve=P},this.setTransparentSort=function(P){mt=P},this.getClearColor=function(P){return P.copy(T.getClearColor())},this.setClearColor=function(){T.setClearColor(...arguments)},this.getClearAlpha=function(){return T.getClearAlpha()},this.setClearAlpha=function(){T.setClearAlpha(...arguments)},this.clear=function(P=!0,M=!0,N=!0){let V=0;if(P){let K=!1;if(re!==null){let Pe=re.texture.format;K=u.has(Pe)}if(K){let Pe=re.texture.type,Re=b.has(Pe),Ee=T.getClearColor(),Be=T.getClearAlpha(),Je=Ee.r,ke=Ee.g,it=Ee.b;Re?(S[0]=Je,S[1]=ke,S[2]=it,S[3]=Be,J.clearBufferuiv(J.COLOR,0,S)):(B[0]=Je,B[1]=ke,B[2]=it,B[3]=Be,J.clearBufferiv(J.COLOR,0,B))}else V|=J.COLOR_BUFFER_BIT}M&&(V|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),N&&(V|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&J.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),q=P},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),T.dispose(),xe.dispose(),H.dispose(),Ze.dispose(),_e.dispose(),L.dispose(),ae.dispose(),X.dispose(),he.dispose(),qe.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Ll),oe.removeEventListener("sessionend",yl),Ri.stop()};function Fe(P){P.preventDefault(),Wc("WebGLRenderer: Context Lost."),A=!0}function Oe(){Wc("WebGLRenderer: Context Restored."),A=!1;let P=yt.autoReset,M=fe.enabled,N=fe.autoUpdate,V=fe.needsUpdate,K=fe.type;ze(),yt.autoReset=P,fe.enabled=M,fe.autoUpdate=N,fe.needsUpdate=V,fe.type=K}function ge(P){We("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function bt(P){let M=P.target;M.removeEventListener("dispose",bt),At(M)}function At(P){ci(P),_e.remove(P)}function ci(P){let M=_e.get(P).programs;M!==void 0&&(M.forEach(function(N){ne.releaseProgram(N)}),P.isShaderMaterial&&ne.releaseShaderCache(P))}this.renderBufferDirect=function(P,M,N,V,K,Pe){M===null&&(M=Ke);let Re=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ee=sf(P,M,N,V,K);le.setMaterial(V,Re);let Be=N.index,Je=1;if(V.wireframe===!0){if(Be=X.getWireframeAttribute(N),Be===void 0)return;Je=2}let ke=N.drawRange,it=N.attributes.position,Te=ke.start*Je,rt=(ke.start+ke.count)*Je;Pe!==null&&(Te=Math.max(Te,Pe.start*Je),rt=Math.min(rt,(Pe.start+Pe.count)*Je)),Be!==null?(Te=Math.max(Te,0),rt=Math.min(rt,Be.count)):it!=null&&(Te=Math.max(Te,0),rt=Math.min(rt,it.count));let Rt=rt-Te;if(Rt<0||Rt===1/0)return;he.setup(K,V,Ee,N,Be);let Dt,Pt=I;if(Be!==null&&(Dt=x.get(Be),Pt=ue,Pt.setIndex(Dt)),K.isMesh)V.wireframe===!0?(le.setLineWidth(V.wireframeLinewidth*ot()),Pt.setMode(J.LINES)):Pt.setMode(J.TRIANGLES);else if(K.isLine){let Gt=V.linewidth;Gt===void 0&&(Gt=1),le.setLineWidth(Gt*ot()),K.isLineSegments?Pt.setMode(J.LINES):K.isLineLoop?Pt.setMode(J.LINE_LOOP):Pt.setMode(J.LINE_STRIP)}else K.isPoints?Pt.setMode(J.POINTS):K.isSprite&&Pt.setMode(J.TRIANGLES);if(K.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))Pt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Gt=K._multiDrawStarts,Ce=K._multiDrawCounts,It=K._multiDrawCount,ft=Be?x.get(Be).bytesPerElement:1,Ti=_e.get(V).currentProgram.getUniforms();for(let Wt=0;Wt<It;Wt++)Ti.setValue(J,"_gl_DrawID",Wt),Pt.render(Gt[Wt]/ft,Ce[Wt])}else if(K.isInstancedMesh)Pt.renderInstances(Te,Rt,K.count);else if(N.isInstancedBufferGeometry){let Gt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Ce=Math.min(N.instanceCount,Gt);Pt.renderInstances(Te,Rt,Ce)}else Pt.render(Te,Rt)};function Bl(P,M,N,V){q!==null&&P.isNodeMaterial&&q.setObject(V,P),ye===!0&&z.setState(P,N,!1),P.transparent===!0&&P.side===tn&&P.forceSinglePass===!1?(P.side=en,P.needsUpdate=!0,Ar(P,M,V),P.side=gi,P.needsUpdate=!0,Ar(P,M,V),P.side=tn):Ar(P,M,V)}this.compile=function(P,M,N=null){N===null&&(N=P),q!==null&&q.renderStart(P,M,N),Q=H.get(N),Q.init(M),D.push(Q),N.traverseVisible(function(K){K.isLight&&K.layers.test(M.layers)&&(Q.pushLight(K),K.castShadow&&Q.pushShadow(K))}),P!==N&&P.traverseVisible(function(K){K.isLight&&K.layers.test(M.layers)&&(Q.pushLight(K),K.castShadow&&Q.pushShadow(K))}),Q.setupLights(),q!==null&&q.updateLights(Q.state.lightsArray),Xe=this.localClippingEnabled,ye=z.init(this.clippingPlanes,Xe),ye===!0&&z.setGlobalState(this.clippingPlanes,M),q!==null&&fe.render(Q.state.shadowsArray,N,M);let V=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Pe=K.material;if(Pe)if(Array.isArray(Pe))for(let Re=0;Re<Pe.length;Re++){let Ee=Pe[Re];Bl(Ee,N,M,K),V.add(Ee)}else Bl(Pe,N,M,K),V.add(Pe)}),Q=D.pop(),q!==null&&q.renderEnd(),V},this.compileAsync=function(P,M,N=null){let V=this.compile(P,M,N);return new Promise(K=>{function Pe(){if(V.forEach(function(Re){let Be=_e.get(Re).currentProgram;(Be===void 0||Be.isReady())&&V.delete(Re)}),V.size===0){K(P);return}setTimeout(Pe,10)}pt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Jo=null;function nf(P){Jo&&Jo(P)}function Ll(){Ri.stop()}function yl(){Ri.start()}let Ri=new hh;Ri.setAnimationLoop(nf),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(P){Jo=P,oe.setAnimationLoop(P),P===null?Ri.stop():Ri.start()},oe.addEventListener("sessionstart",Ll),oe.addEventListener("sessionend",yl),this.render=function(P,M){if(M!==void 0&&M.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;q!==null&&q.renderStart(P,M);let N=oe.enabled===!0&&oe.isPresenting===!0,V=Y!==null&&(re===null||N)&&Y.begin(R,re);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),M.parent===null&&M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(M),M=oe.getCamera()),P.isScene===!0&&P.onBeforeRender(R,P,M,re),Q=H.get(P,D.length),Q.init(M),Q.state.textureUnits=Ze.getTextureUnits(),D.push(Q),O.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),M.isArrayCamera?me.setFromArrayCamera(M):$.setFromProjectionMatrix(O,un,M.reversedDepth),Xe=this.localClippingEnabled,ye=z.init(this.clippingPlanes,Xe),y=xe.get(P,m.length),y.init(),m.push(y),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Re=R.xr.getDepthSensingMesh();Re!==null&&Yo(Re,M,-1/0,R.sortObjects)}Yo(P,M,0,R.sortObjects),y.finish(),q!==null&&q.updateLights(Q.state.lightsArray),R.sortObjects===!0&&y.sort(Ve,mt),Ae=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Ae&&T.addToRenderList(y,P),this.info.autoReset===!0&&this.info.reset(),ye===!0&&z.beginShadows();let K=Q.state.shadowsArray;if(fe.render(K,P,M),ye===!0&&z.endShadows(),(V&&Y.hasRenderPass())===!1){let Re=y.opaque,Ee=y.transmissive;if(Q.setupLights(),M.isArrayCamera){let Be=M.cameras;if(Ee.length>0)for(let Je=0,ke=Be.length;Je<ke;Je++){let it=Be[Je];Tl(Re,Ee,P,it)}Ae&&T.render(P);for(let Je=0,ke=Be.length;Je<ke;Je++){let it=Be[Je];Rl(y,P,it,it.viewport)}}else Ee.length>0&&Tl(Re,Ee,P,M),Ae&&T.render(P),Rl(y,P,M)}re!==null&&j===0&&(Ze.updateMultisampleRenderTarget(re),Ze.updateRenderTargetMipmap(re)),V&&Y.end(R),P.isScene===!0&&P.onAfterRender(R,P,M),he.resetDefaultState(),Z=-1,ee=null,D.pop(),D.length>0?(Q=D[D.length-1],Ze.setTextureUnits(Q.state.textureUnits),ye===!0&&z.setGlobalState(R.clippingPlanes,Q.state.camera)):Q=null,m.pop(),m.length>0?y=m[m.length-1]:y=null,q!==null&&q.renderEnd()};function Yo(P,M,N,V){if(P.visible===!1)return;if(P.layers.test(M.layers)){if(P.isGroup)N=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(M);else if(P.isLight)Q.pushLight(P),P.castShadow&&Q.pushShadow(P);else if(P.isSprite){let Re=M.isArrayCamera?me:$;if(!P.frustumCulled||P.intersectsFrustum(Re)){V&&Se.setFromMatrixPosition(P.matrixWorld).applyMatrix4(O);let Ee=ae.update(P),Be=P.material;Be.visible&&y.push(P,Ee,Be,N,Se.z,null,M)}}else if(P.isMesh||P.isLine||P.isPoints){let Re=M.isArrayCamera?me:$;if(!P.frustumCulled||P.intersectsFrustum(Re)){let Ee=ae.update(P),Be=P.material;if(V&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Se.copy(P.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Se.copy(Ee.boundingSphere.center)),Se.applyMatrix4(P.matrixWorld).applyMatrix4(O)),Array.isArray(Be)){let Je=Ee.groups;for(let ke=0,it=Je.length;ke<it;ke++){let Te=Je[ke],rt=Be[Te.materialIndex];rt&&rt.visible&&y.push(P,Ee,rt,N,Se.z,Te,M)}}else Be.visible&&y.push(P,Ee,Be,N,Se.z,null,M)}}}let Pe=P.children;for(let Re=0,Ee=Pe.length;Re<Ee;Re++)Yo(Pe[Re],M,N,V)}function Rl(P,M,N,V){let{opaque:K,transmissive:Pe,transparent:Re}=P;Q.setupLightsView(N),ye===!0&&z.setGlobalState(R.clippingPlanes,N),V&&le.viewport(ie.copy(V)),K.length>0&&Bs(K,M,N),Pe.length>0&&Bs(Pe,M,N),Re.length>0&&Bs(Re,M,N),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Tl(P,M,N,V){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;if(Q.state.transmissionRenderTarget[V.id]===void 0){let Te=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");Q.state.transmissionRenderTarget[V.id]=new ln(1,1,{generateMipmaps:!0,type:Te?Ln:sn,minFilter:ii,samples:Math.max(4,ht.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let Pe=Q.state.transmissionRenderTarget[V.id],Re=V.viewport||ie;Pe.setSize(Re.z*R.transmissionResolutionScale,Re.w*R.transmissionResolutionScale);let Ee=R.getRenderTarget(),Be=R.getActiveCubeFace(),Je=R.getActiveMipmapLevel();R.setRenderTarget(Pe),R.getClearColor(k),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),Ae&&T.render(N);let ke=R.toneMapping;R.toneMapping=Kn;let it=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),Q.setupLightsView(V),ye===!0&&z.setGlobalState(R.clippingPlanes,V),Bs(P,N,V),Ze.updateMultisampleRenderTarget(Pe),Ze.updateRenderTargetMipmap(Pe),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let rt=0,Rt=M.length;rt<Rt;rt++){let Dt=M[rt],{object:Pt,geometry:Gt,material:Ce,group:It}=Dt;if(Ce.side===tn&&Pt.layers.test(V.layers)){let ft=Ce.side;Ce.side=en,Ce.needsUpdate=!0,Cl(Pt,N,V,Gt,Ce,It),Ce.side=ft,Ce.needsUpdate=!0,Te=!0}}Te===!0&&(Ze.updateMultisampleRenderTarget(Pe),Ze.updateRenderTargetMipmap(Pe))}R.setRenderTarget(Ee,Be,Je),R.setClearColor(k,de),it!==void 0&&(V.viewport=it),R.toneMapping=ke}function Bs(P,M,N){let V=M.isScene===!0?M.overrideMaterial:null;for(let K=0,Pe=P.length;K<Pe;K++){let Re=P[K],{object:Ee,geometry:Be,group:Je}=Re,ke=Re.material;ke.allowOverride===!0&&V!==null&&(ke=V),Ee.layers.test(N.layers)&&Cl(Ee,M,N,Be,ke,Je)}}function Cl(P,M,N,V,K,Pe){q!==null&&K.isNodeMaterial&&q.setObject(P,K),P.onBeforeRender(R,M,N,V,K,Pe),P.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(R,M,N,V,P,Pe),K.transparent===!0&&K.side===tn&&K.forceSinglePass===!1?(K.side=en,K.needsUpdate=!0,R.renderBufferDirect(N,M,V,K,P,Pe),K.side=gi,K.needsUpdate=!0,R.renderBufferDirect(N,M,V,K,P,Pe),K.side=tn):R.renderBufferDirect(N,M,V,K,P,Pe),P.onAfterRender(R,M,N,V,K,Pe)}function Ml(P){let M=0;for(let N of P)N.texture!==null&&M++;return M}function Ar(P,M,N){M.isScene!==!0&&(M=Ke);let V=_e.get(P),K=Q.state.lights,Pe=Q.state.shadowsArray,Re=K.state.version,Ee=ne.getParameters(P,K.state,Pe,M,N,Q.state.lightProbeGridArray),Be=ne.getProgramCacheKey(Ee),Je=V.programs;V.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?M.environment:null,V.fog=M.fog;let ke=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;V.envMap=L.get(P.envMap||V.environment,ke),V.envMapRotation=V.environment!==null&&P.envMap===null?M.environmentRotation:P.envMapRotation,Je===void 0&&(P.addEventListener("dispose",bt),Je=new Map,V.programs=Je,V.programVariants=new Map);let it=Je.get(Be);if(it!==void 0){if(V.currentProgram===it&&V.lightsStateVersion===Re)return Yl(P,Ee),it}else Ee.uniforms=ne.getUniforms(P),q!==null&&P.isNodeMaterial&&q.build(P,N,Ee),P.onBeforeCompile(Ee,R),it=ne.acquireProgram(Ee,Be),Je.set(Be,it),V.uniforms=Ee.uniforms;let Te=V.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Te.clippingPlanes=z.uniform),Yl(P,Ee),V.needsLights=of(P),V.lightsStateVersion=Re,V.needsLights&&(Te.ambientLightColor.value=K.state.ambient,Te.lightProbe.value=K.state.probe,Te.sunLights.value=K.state.sun,Te.sunLightShadows.value=K.state.sunShadow,Te.directionalLights.value=K.state.directional,Te.directionalLightShadows.value=K.state.directionalShadow,Te.spotLights.value=K.state.spot,Te.spotLightShadows.value=K.state.spotShadow,Te.rectAreaLights.value=K.state.rectArea,Te.ltc_1.value=K.state.rectAreaLTC1,Te.ltc_2.value=K.state.rectAreaLTC2,Te.pointLights.value=K.state.point,Te.pointLightShadows.value=K.state.pointShadow,Te.hemisphereLights.value=K.state.hemi,Te.sunShadowMatrix.value=K.state.sunShadowMatrix,Te.sunShadowCascade.value=K.state.sunShadowCascade,Te.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Te.spotLightMatrix.value=K.state.spotLightMatrix,Te.spotLightMap.value=K.state.spotLightMap,Te.pointShadowMatrix.value=K.state.pointShadowMatrix),V.numLightProbeGrids=Ml(Q.state.lightProbeGridArray),V.currentProgram=it,V.uniformsList=null,it}function rf(P,M,N,V,K){let Pe=_e.get(P),Re=Pe.currentProgram.id+","+V+","+K,Ee=Pe.programVariants.get(Re);return Ee===void 0?(Ee=Ar(P,M,N),Pe.programVariants.set(Re,Ee)):(Pe.currentProgram=Ee,Pe.uniformsList=null,Pe.outputColorSpace=V,Pe.toneMapping=K),Ee}function Jl(P){if(P.uniformsList===null){let M=P.currentProgram.getUniforms();P.uniformsList=yr.seqWithValue(M.seq,P.uniforms)}return P.uniformsList}function Yl(P,M){let N=_e.get(P);N.outputColorSpace=M.outputColorSpace,N.batching=M.batching,N.batchingColor=M.batchingColor,N.instancing=M.instancing,N.instancingColor=M.instancingColor,N.instancingMorph=M.instancingMorph,N.skinning=M.skinning,N.morphTargets=M.morphTargets,N.morphNormals=M.morphNormals,N.morphColors=M.morphColors,N.morphTargetsCount=M.morphTargetsCount,N.numClippingPlanes=M.numClippingPlanes,N.numIntersection=M.numClipIntersection,N.vertexAlphas=M.vertexAlphas,N.vertexTangents=M.vertexTangents,N.toneMapping=M.toneMapping}function sf(P,M,N,V,K){M.isScene!==!0&&(M=Ke),Ze.resetTextureUnits();let Pe=M.fog,Re=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?M.environment:null,Ee=re===null?R.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:st.workingColorSpace,Be=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Je=L.get(V.envMap||Re,Be),ke=V.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,it=!!N.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Te=!!N.morphAttributes.position,rt=!!N.morphAttributes.normal,Rt=!!N.morphAttributes.color,Dt=Kn;V.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Dt=R.toneMapping);let Pt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Gt=Pt!==void 0?Pt.length:0,Ce=_e.get(V),It=Q.state.lights;if(ye===!0&&(Xe===!0||P!==ee)){let Bt=P===ee&&V.id===Z;z.setState(V,P,Bt)}let ft=!1,Ti=!1;V.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==It.state.version||K.isBatchedMesh&&Ce.batching===!1||!K.isBatchedMesh&&Ce.batching===!0||K.isBatchedMesh&&Ce.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ce.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ce.instancing===!1||!K.isInstancedMesh&&Ce.instancing===!0||K.isSkinnedMesh&&Ce.skinning===!1||!K.isSkinnedMesh&&Ce.skinning===!0||K.isInstancedMesh&&Ce.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ce.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ce.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ce.instancingMorph===!1&&K.morphTexture!==null||Ce.envMap!==Je||V.fog===!0&&Ce.fog!==Pe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==z.numPlanes||Ce.numIntersection!==z.numIntersection)||Ce.vertexAlphas!==ke||Ce.vertexTangents!==it||Ce.morphTargets!==Te||Ce.morphNormals!==rt||Ce.morphColors!==Rt||Ce.morphTargetsCount!==Gt||Ce.numLightProbeGrids!==Ml(Q.state.lightProbeGridArray)?ft=!0:(Ce.outputColorSpace!==Ee||Ce.toneMapping!==Dt)&&(Ti=!0):(ft=!0,Ce.__version=V.version);let Wt=Ce.currentProgram;(ft===!0||Ti===!0)&&(Wt=Ti===!0?rf(V,M,K,Ee,Dt):Ar(V,M,K),q&&V.isNodeMaterial&&q.onUpdateProgram(V,Wt,Ce));let Ls=!1,li=!1,Ci=!1,dt=Wt.getUniforms(),_t=Ce.uniforms;if(le.useProgram(Wt.program)&&(Ls=!0,li=!0,Ci=!0),V.id!==Z&&(Z=V.id,li=!0),Ls||ee!==P){le.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),dt.setValue(J,"projectionMatrix",P.projectionMatrix),dt.setValue(J,"viewMatrix",P.matrixWorldInverse);let qt=dt.map.cameraPosition;qt!==void 0&&qt.setValue(J,se.setFromMatrixPosition(P.matrixWorld)),ht.logarithmicDepthBuffer&&dt.setValue(J,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&dt.setValue(J,"isOrthographic",P.isOrthographicCamera===!0),ee!==P&&(ee=P,li=!0,Ci=!0)}if(Ce.needsLights&&(It.state.sunShadowMap.length>0&&dt.setValue(J,"sunShadowMap",It.state.sunShadowMap,Ze),It.state.directionalShadowMap.length>0&&dt.setValue(J,"directionalShadowMap",It.state.directionalShadowMap,Ze),It.state.spotShadowMap.length>0&&dt.setValue(J,"spotShadowMap",It.state.spotShadowMap,Ze),It.state.pointShadowMap.length>0&&dt.setValue(J,"pointShadowMap",It.state.pointShadowMap,Ze)),K.isSkinnedMesh){dt.setOptional(J,K,"bindMatrix"),dt.setOptional(J,K,"bindMatrixInverse");let Bt=K.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),dt.setValue(J,"boneTexture",Bt.boneTexture,Ze))}K.isBatchedMesh&&(dt.setOptional(J,K,"batchingTexture"),dt.setValue(J,"batchingTexture",K._matricesTexture,Ze),dt.setOptional(J,K,"batchingIdTexture"),dt.setValue(J,"batchingIdTexture",K._indirectTexture,Ze),dt.setOptional(J,K,"batchingColorTexture"),K._colorsTexture!==null&&dt.setValue(J,"batchingColorTexture",K._colorsTexture,Ze));let En=N.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&te.update(K,N,Wt),(li||Ce.receiveShadow!==K.receiveShadow)&&(Ce.receiveShadow=K.receiveShadow,dt.setValue(J,"receiveShadow",K.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&M.environment!==null&&(_t.envMapIntensity.value=M.environmentIntensity),_t.dfgLUT!==void 0&&(_t.dfgLUT.value=SE()),li){if(dt.setValue(J,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights&&af(_t,Ci),Pe&&V.fog===!0&&pe.refreshFogUniforms(_t,Pe),pe.refreshMaterialUniforms(_t,V,be,Me,Q.state.transmissionRenderTarget[P.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let Bt=g,qt=0;for(let Wn of Q.state.lightProbeGridArray)Wn.texture!==null&&(Bt.textures[qt]=Wn.texture,Bt.min[qt]=Wn.boundingBox.min,Bt.max[qt]=Wn.boundingBox.max,Bt.resolution[qt]=Wn.resolution,qt++);for(let Wn in Bt)Bt[Wn].length=qt;_t.probesSH.value=Bt.textures,_t.probesMin.value=Bt.min,_t.probesMax.value=Bt.max,_t.probesResolution.value=Bt.resolution}yr.upload(J,Jl(Ce),_t,Ze)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(yr.upload(J,Jl(Ce),_t,Ze),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&dt.setValue(J,"center",K.center),dt.setValue(J,"modelViewMatrix",K.modelViewMatrix),dt.setValue(J,"normalMatrix",K.normalMatrix),dt.setValue(J,"modelMatrix",K.matrixWorld),V.uniformsGroups!==void 0){let Bt=V.uniformsGroups;for(let qt=0,Wn=Bt.length;qt<Wn;qt++){let ql=Bt[qt];qe.update(ql,Wt),qe.bind(ql,Wt)}}return Wt}function af(P,M){P.ambientLightColor.needsUpdate=M,P.lightProbe.needsUpdate=M,P.sunLights.needsUpdate=M,P.sunLightShadows.needsUpdate=M,P.directionalLights.needsUpdate=M,P.directionalLightShadows.needsUpdate=M,P.pointLights.needsUpdate=M,P.pointLightShadows.needsUpdate=M,P.spotLights.needsUpdate=M,P.spotLightShadows.needsUpdate=M,P.rectAreaLights.needsUpdate=M,P.hemisphereLights.needsUpdate=M}function of(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(P,M,N){let V=_e.get(P);V.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),_e.get(P.texture).__webglTexture=M,_e.get(P.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:N,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,M){let N=_e.get(P);N.__webglFramebuffer=M,N.__useDefaultFramebuffer=M===void 0},this.setRenderTarget=function(P,M=0,N=0){re=P,G=M,j=N;let V=null,K=!1,Pe=!1;if(P){let Ee=_e.get(P);if(Ee.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(J.FRAMEBUFFER,Ee.__webglFramebuffer),ie.copy(P.viewport),De.copy(P.scissor),ve=P.scissorTest,le.viewport(ie),le.scissor(De),le.setScissorTest(ve),Z=-1;return}else if(Ee.__webglFramebuffer===void 0)Ze.setupRenderTarget(P);else if(Ee.__hasExternalTextures)Ze.rebindTextures(P,_e.get(P.texture).__webglTexture,_e.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ke=P.depthTexture;if(Ee.__boundDepthTexture!==ke){if(ke!==null&&_e.has(ke)&&(P.width!==ke.image.width||P.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(P)}}let Be=P.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Pe=!0);let Je=_e.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Je[M])?V=Je[M][N]:V=Je[M],K=!0):P.samples>0&&Ze.useMultisampledRTT(P)===!1?V=_e.get(P).__webglMultisampledFramebuffer:Array.isArray(Je)?V=Je[N]:V=Je,ie.copy(P.viewport),De.copy(P.scissor),ve=P.scissorTest}else ie.copy(Ye).multiplyScalar(be).floor(),De.copy(w).multiplyScalar(be).floor(),ve=_;if(N!==0&&(V=W),le.bindFramebuffer(J.FRAMEBUFFER,V)&&le.drawBuffers(P,V),le.viewport(ie),le.scissor(De),le.setScissorTest(ve),K){let Ee=_e.get(P.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+M,Ee.__webglTexture,N)}else if(Pe){let Ee=M;for(let Be=0;Be<P.textures.length;Be++){let Je=_e.get(P.textures[Be]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Be,Je.__webglTexture,N,Ee)}}else if(P!==null&&N!==0){let Ee=_e.get(P.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ee.__webglTexture,N)}Z=-1};function Al(P){let M=_e.get(P);return(M.__readFormat!==P.format||M.__readType!==P.type)&&(M.__readFormat=P.format,M.__readType=P.type,M.__formatReadable=ht.textureFormatReadable(P.format),M.__typeReadable=ht.textureTypeReadable(P.type)),M}this.readRenderTargetPixels=function(P,M,N,V,K,Pe,Re,Ee=0){if(!(P&&P.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=_e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Re!==void 0&&(Be=Be[Re],Array.isArray(Be)&&(Be=Be[0])),Be){le.bindFramebuffer(J.FRAMEBUFFER,Be);try{let Je=P.textures[Ee],ke=Je.format,it=Je.type;P.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Ee);let Te=Al(Je);if(Te.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}M>=0&&M<=P.width-V&&N>=0&&N<=P.height-K&&J.readPixels(M,N,V,K,ce.convert(ke),ce.convert(it),Pe)}finally{let Je=re!==null?_e.get(re).__webglFramebuffer:null;le.bindFramebuffer(J.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(P,M,N,V,K,Pe,Re,Ee=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=_e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Re!==void 0&&(Be=Be[Re],Array.isArray(Be)&&(Be=Be[0])),Be)if(M>=0&&M<=P.width-V&&N>=0&&N<=P.height-K){le.bindFramebuffer(J.FRAMEBUFFER,Be);let Je=P.textures[Ee],ke=Je.format,it=Je.type;P.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Ee);let Te=Al(Je);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,rt),J.bufferData(J.PIXEL_PACK_BUFFER,Pe.byteLength,J.STREAM_READ),J.readPixels(M,N,V,K,ce.convert(ke),ce.convert(it),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let Rt=re!==null?_e.get(re).__webglFramebuffer:null;le.bindFramebuffer(J.FRAMEBUFFER,Rt);let Dt=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Vp(J,Dt,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,rt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Pe),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(rt),J.deleteSync(Dt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,M=null,N=0){let V=Math.pow(2,-N),K=Math.floor(P.image.width*V),Pe=Math.floor(P.image.height*V),Re=M!==null?M.x:0,Ee=M!==null?M.y:0;Ze.setTexture2D(P,0),J.copyTexSubImage2D(J.TEXTURE_2D,N,0,0,Re,Ee,K,Pe),le.unbindTexture()},this.copyTextureToTexture=function(P,M,N=null,V=null,K=0,Pe=0){let Re,Ee,Be,Je,ke,it,Te,rt,Rt,Dt=P.isCompressedTexture?P.mipmaps[Pe]:P.image;if(N!==null)Re=N.max.x-N.min.x,Ee=N.max.y-N.min.y,Be=N.isBox3?N.max.z-N.min.z:1,Je=N.min.x,ke=N.min.y,it=N.isBox3?N.min.z:0;else{let dt=Math.pow(2,-K);Re=Math.floor(Dt.width*dt),Ee=Math.floor(Dt.height*dt),P.isDataArrayTexture?Be=Dt.depth:P.isData3DTexture?Be=Math.floor(Dt.depth*dt):Be=1,Je=0,ke=0,it=0}V!==null?(Te=V.x,rt=V.y,Rt=V.z):(Te=0,rt=0,Rt=0);let Pt=ce.convert(M.format),Gt=ce.convert(M.type),Ce;M.isData3DTexture?(Ze.setTexture3D(M,0),Ce=J.TEXTURE_3D):M.isDataArrayTexture||M.isCompressedArrayTexture?(Ze.setTexture2DArray(M,0),Ce=J.TEXTURE_2D_ARRAY):(Ze.setTexture2D(M,0),Ce=J.TEXTURE_2D),le.activeTexture(J.TEXTURE0),le.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),le.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),le.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment);let It=le.getParameter(J.UNPACK_ROW_LENGTH),ft=le.getParameter(J.UNPACK_IMAGE_HEIGHT),Ti=le.getParameter(J.UNPACK_SKIP_PIXELS),Wt=le.getParameter(J.UNPACK_SKIP_ROWS),Ls=le.getParameter(J.UNPACK_SKIP_IMAGES);le.pixelStorei(J.UNPACK_ROW_LENGTH,Dt.width),le.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Dt.height),le.pixelStorei(J.UNPACK_SKIP_PIXELS,Je),le.pixelStorei(J.UNPACK_SKIP_ROWS,ke),le.pixelStorei(J.UNPACK_SKIP_IMAGES,it);let li=P.isDataArrayTexture||P.isData3DTexture,Ci=M.isDataArrayTexture||M.isData3DTexture;if(P.isDepthTexture){let dt=_e.get(P),_t=_e.get(M),En=_e.get(dt.__renderTarget),Bt=_e.get(_t.__renderTarget);le.bindFramebuffer(J.READ_FRAMEBUFFER,En.__webglFramebuffer),le.bindFramebuffer(J.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let qt=0;qt<Be;qt++)li&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,_e.get(P).__webglTexture,K,it+qt),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,_e.get(M).__webglTexture,Pe,Rt+qt)),J.blitFramebuffer(Je,ke,Je+Re,ke+Ee,Te,rt,Te+Re,rt+Ee,J.DEPTH_BUFFER_BIT,J.NEAREST);le.bindFramebuffer(J.READ_FRAMEBUFFER,null),le.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(K!==0||P.isRenderTargetTexture||_e.has(P)){let dt=_e.get(P),_t=_e.get(M);le.bindFramebuffer(J.READ_FRAMEBUFFER,C),le.bindFramebuffer(J.DRAW_FRAMEBUFFER,v);for(let En=0;En<Be;En++)li?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,dt.__webglTexture,K,it+En):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,dt.__webglTexture,K),Ci?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,_t.__webglTexture,Pe,Rt+En):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,_t.__webglTexture,Pe),K!==0?J.blitFramebuffer(Je,ke,Je+Re,ke+Ee,Te,rt,Te+Re,rt+Ee,J.COLOR_BUFFER_BIT,J.NEAREST):Ci?J.copyTexSubImage3D(Ce,Pe,Te,rt,Rt+En,Je,ke,Re,Ee):J.copyTexSubImage2D(Ce,Pe,Te,rt,Je,ke,Re,Ee);le.bindFramebuffer(J.READ_FRAMEBUFFER,null),le.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Ci?P.isDataTexture||P.isData3DTexture?J.texSubImage3D(Ce,Pe,Te,rt,Rt,Re,Ee,Be,Pt,Gt,Dt.data):M.isCompressedArrayTexture?J.compressedTexSubImage3D(Ce,Pe,Te,rt,Rt,Re,Ee,Be,Pt,Dt.data):J.texSubImage3D(Ce,Pe,Te,rt,Rt,Re,Ee,Be,Pt,Gt,Dt):P.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Pe,Te,rt,Re,Ee,Pt,Gt,Dt.data):P.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Pe,Te,rt,Dt.width,Dt.height,Pt,Dt.data):J.texSubImage2D(J.TEXTURE_2D,Pe,Te,rt,Re,Ee,Pt,Gt,Dt);le.pixelStorei(J.UNPACK_ROW_LENGTH,It),le.pixelStorei(J.UNPACK_IMAGE_HEIGHT,ft),le.pixelStorei(J.UNPACK_SKIP_PIXELS,Ti),le.pixelStorei(J.UNPACK_SKIP_ROWS,Wt),le.pixelStorei(J.UNPACK_SKIP_IMAGES,Ls),Pe===0&&M.generateMipmaps===!0&&M.mipmapsAutoUpdate===!0&&J.generateMipmap(Ce),le.unbindTexture()},this.initRenderTarget=function(P){_e.get(P).__webglFramebuffer===void 0&&Ze.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ze.setTextureCube(P,0):P.isData3DTexture?Ze.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ze.setTexture2DArray(P,0):Ze.setTexture2D(P,0),le.unbindTexture()},this.resetState=function(){G=0,j=0,re=null,le.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Qh=Object.freeze({x:-6.2,z:0,yaw:-Math.PI/2,pitch:0}),UE=Object.freeze({living:Qh,hall:Object.freeze({x:0,z:.65,yaw:Math.PI,pitch:0}),kitchen:Object.freeze({x:6.2,z:2.15,yaw:Math.PI/2,pitch:0}),bedroom:Object.freeze({x:1.48,z:-3,yaw:Math.PI,pitch:0})}),Rn=.28,Bh=2.8,Tn=Object.freeze([Object.freeze({id:"living",xMin:-10,xMax:-2,zMin:-4,zMax:4,outside:Object.freeze(["west","north","south"])}),Object.freeze({id:"hall",xMin:-2,xMax:2,zMin:-2,zMax:2,outside:Object.freeze(["south"])}),Object.freeze({id:"kitchen",xMin:2,xMax:10,zMin:-4,zMax:4,outside:Object.freeze(["east","north","south"])}),Object.freeze({id:"bedroom",xMin:-2,xMax:2,zMin:-9,zMax:-2,outside:Object.freeze(["west","east","north"])})]),gE=Object.freeze([Object.freeze({from:"living",to:"hall",axis:"x",boundary:-2,center:0,halfWidth:1.02}),Object.freeze({from:"hall",to:"kitchen",axis:"x",boundary:2,center:0,halfWidth:1.02}),Object.freeze({from:"hall",to:"bedroom",axis:"z",boundary:-2,center:0,halfWidth:1.02})]),QE=Object.freeze([Object.freeze({room:"hall",xMin:-.82,xMax:.82,zMin:1.12,zMax:1.76}),Object.freeze({room:"kitchen",xMin:2.84,xMax:3.94,zMin:-3.2,zMax:3.2}),Object.freeze({room:"kitchen",xMin:4.42,xMax:6.18,zMin:-1.28,zMax:1.28}),Object.freeze({room:"kitchen",xMin:6.68,xMax:8.92,zMin:-1.72,zMax:1.72}),Object.freeze({room:"kitchen",xMin:7.38,xMax:9.32,zMin:1.38,zMax:2.82}),Object.freeze({room:"bedroom",xMin:-1.38,xMax:1.38,zMin:-8.16,zMax:-4.34}),Object.freeze({room:"bedroom",xMin:-1.42,xMax:-.48,zMin:-3.58,zMax:-2.62})]);function fl(n={}){let e=[...QE];return n.renovations?.sofa&&e.push({room:"living",xMin:-7.68,xMax:-4.72,zMin:.38,zMax:2.12},{room:"living",xMin:-6.92,xMax:-5.48,zMin:-1.02,zMax:-.18}),n.renovations?.fireplace&&e.push({room:"living",xMin:-9.94,xMax:-8.78,zMin:-1.02,zMax:1.1}),e}var hl=(n,e,t)=>Math.max(e,Math.min(t,n)),Qo=(n,e)=>Number.isFinite(Number(n))?Number(n):e;function BE(n,e=Rn){return{xMin:n.xMin+(n.outside.includes("west")?e:0),xMax:n.xMax-(n.outside.includes("east")?e:0),zMin:n.zMin+(n.outside.includes("north")?e:0),zMax:n.zMax-(n.outside.includes("south")?e:0)}}function Cr(n,e,t=Rn){let i=Number(n),r=Number(e);return!Number.isFinite(i)||!Number.isFinite(r)?null:Tn.find(a=>{let o=BE(a,t);return i>=o.xMin&&i<=o.xMax&&r>=o.zMin&&r<=o.zMax})?.id||null}function Lh(n,e,t,i){return i.some(r=>{if(r.room!==e)return!1;let s=hl(n.x,r.xMin,r.xMax),a=hl(n.z,r.zMin,r.zMax);return Math.hypot(n.x-s,n.z-a)<t-1e-8})}function Es(n={},e="living",t={}){let i=UE[e]||Qh,r=Qo(n?.x,i.x),s=Qo(n?.z,i.z),a=Cr(r,s),o=fl(t),l=a&&!Lh({x:r,z:s},a,Rn,o)?{x:r,z:s}:{x:i.x,z:i.z},p=((Qo(n?.yaw,i.yaw)+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return{...l,yaw:p,pitch:hl(Qo(n?.pitch,i.pitch),-.82,.82)}}function LE(n,e){return gE.find(t=>t.from===n&&t.to===e||t.from===e&&t.to===n)}function yE(n,e,t){let i=t.axis,r=i==="x"?"z":"x",s=e[i]-n[i];if(Math.abs(s)<1e-8)return Number.NaN;let a=(t.boundary-n[i])/s;return a<-1e-7||a>1+1e-7?Number.NaN:n[r]+(e[r]-n[r])*a}function pl(n,e,t=Rn,i=[]){let r={x:Number(n?.x),z:Number(n?.z)},s={x:Number(e?.x),z:Number(e?.z)};if(![r.x,r.z,s.x,s.z].every(Number.isFinite))return!1;let a=Cr(r.x,r.z,t),o=Cr(s.x,s.z,t);if(!a||!o||Lh(s,o,t,i))return!1;if(a===o)return!0;let l=LE(a,o);if(!l)return!1;let c=yE(r,s,l);return Number.isFinite(c)&&Math.abs(c-l.center)<=l.halfWidth-t}function yh(n,e,t,i=Rn,r=[]){let s={x:Number(n?.x),z:Number(n?.z)};if(![s.x,s.z,Number(e),Number(t)].every(Number.isFinite))return s;let a=Math.hypot(e,t),o=Math.max(1,Math.ceil(a/.08)),l=e/o,c=t/o,p=s;for(let h=0;h<o;h+=1){let d={x:p.x+l,z:p.z+c};if(pl(p,d,i,r))p=d;else{let f={x:p.x+l,z:p.z},E={x:p.x,z:p.z+c};pl(p,f,i,r)&&(p=f),pl(p,E,i,r)&&(p=E)}}return p}var ai=3.25,Bo=.16,jn=2.34,Rh=.004,Cn=(n,e,t)=>Math.max(e,Math.min(t,n));function tt(n,e=.86,t={}){return new ni({color:n,roughness:e,...t})}function je(n,e,t,i,r=""){let s=new Ne(new gn(...e),i);return s.position.set(...t),s.name=r,s.castShadow=!1,s.receiveShadow=!1,n.add(s),s}function RE(){let n=document.createElement("canvas");n.width=512,n.height=512;let e=n.getContext("2d");e.fillStyle="#b89066",e.fillRect(0,0,512,512);let t=64;for(let r=0;r<8;r+=1){let s=r%2?-64:0;e.fillStyle=r%3===0?"#c59c70":r%3===1?"#b88f64":"#c09a70",e.fillRect(0,r*t,512,t),e.strokeStyle="rgba(83, 53, 34, .44)",e.lineWidth=3,e.beginPath(),e.moveTo(0,r*t+1.5),e.lineTo(512,r*t+1.5),e.stroke();for(let a=-1;a<3;a+=1){let o=a*192+s;e.strokeStyle="rgba(88, 57, 35, .42)",e.lineWidth=2,e.beginPath(),e.moveTo(o,r*t+2),e.lineTo(o,(r+1)*t-2),e.stroke(),e.strokeStyle="rgba(245, 220, 182, .22)",e.lineWidth=1;for(let l=0;l<5;l+=1){let c=r*t+9+l*11;e.beginPath(),e.moveTo(Math.max(0,o+5),c),e.bezierCurveTo(o+40,c-3,o+105,c+3,Math.min(512,o+182),c-1),e.stroke()}}}let i=new Fi(n);return i.colorSpace=Mt,i.wrapS=qn,i.wrapT=qn,i.anisotropy=4,i}function TE(n,e,t=[]){let i=t.map(({center:a,halfWidth:o})=>[a-o,a+o]).sort((a,o)=>a[0]-o[0]),r=[],s=n;for(let[a,o]of i)a>s&&r.push([s,Math.min(a,e)]),s=Math.max(s,o);return s<e&&r.push([s,e]),r.filter(([a,o])=>o-a>.04)}function CE(n,e){let t=15656144;return n==="living"&&e==="sage"&&(t=14082244),n==="living"&&e==="rose"&&(t=15520456),n==="kitchen"&&(t=15262158),n==="bedroom"&&(t=14868691),n==="hall"&&(t=15261645),tt(t,.98)}function ME(n,e,t){let i=e.openings||[],r=TE(e.minimum,e.maximum,i);for(let[s,a]of r){let o=a-s,l=(s+a)/2,c=e.axis==="z"?[o,ai,Bo]:[Bo,ai,o],p=e.axis==="z"?[l,ai/2,e.coordinate]:[e.coordinate,ai/2,l],h=je(n,c,p,t,`Villa wall ${e.roomId}`);h.userData.isVillaWall=!0,h.userData.roomId=e.roomId}for(let s of i){let a=s.halfWidth*2,o=e.axis==="z"?[a,ai-jn,Bo]:[Bo,ai-jn,a],l=e.axis==="z"?[s.center,(ai+jn)/2,e.coordinate]:[e.coordinate,(ai+jn)/2,s.center],c=je(n,o,l,t,`Villa doorway header ${e.roomId}`);c.userData.isVillaWall=!0,c.userData.roomId=e.roomId}}function ul(n,e,t,i,r,s=1){let a=tt(8411966,.72),o=tt(12950378,.72),l=r*2;if(e==="x"){for(let c of[i-r,i+r])je(n,[.13,jn,.13],[t+s*.06,jn/2,c],a,"Door post");je(n,[.15,.13,l+.14],[t+s*.06,jn+.03,i],o,"Door lintel trim")}else{for(let c of[i-r,i+r])je(n,[.13,jn,.13],[c,jn/2,t+s*.06],a,"Door post");je(n,[l+.14,.13,.15],[i,jn+.03,t+s*.06],o,"Door lintel trim")}}function JE(n,e,t){let i=e.xMax-e.xMin,r=e.zMax-e.zMin,s=t.clone();s.repeat.set(i/1.35,r/1.35),s.needsUpdate=!0;let a=new ni({map:s,roughness:.82}),o=new Ne(new dn(i,r),a);o.rotation.x=-Math.PI/2,o.position.set((e.xMin+e.xMax)/2,0,(e.zMin+e.zMax)/2),n.add(o);let l=new Ne(new dn(i,r),tt(e.id==="bedroom"?16249313:16775142,.99,{side:tn}));l.rotation.x=Math.PI/2,l.position.set((e.xMin+e.xMax)/2,ai,(e.zMin+e.zMax)/2),n.add(l)}function bl(n,e,t,i,r,s){let a=tt(16116436,.72),o=tt(10340551,.32,{emissive:3563108,emissiveIntensity:.16}),l=s==="north-side"?1:-1,c=t+l*.105;je(n,[i,r,.045],[e,2.04,c],o,"Window glass");for(let p of[-i/2,i/2])je(n,[.12,r+.18,.09],[e+p,2.04,c+l*.035],a,"Window frame");for(let p of[-r/2,r/2])je(n,[i+.12,.12,.09],[e,2.04+p,c+l*.035],a,"Window frame");je(n,[.09,r,.1],[e,2.04,c+l*.045],a,"Window mullion"),je(n,[i,.08,.1],[e,2.04,c+l*.045],a,"Window rail"),je(n,[i+.36,.12,.26],[e,1.39,c+l*.03],tt(10976595,.72),"Window sill")}function Th(n,e,t,i=9727837){let r=new Ne(new dn(e,t),tt(i,.98,{side:tn}));r.rotation.x=-Math.PI/2,r.position.y=.018,n.add(r);let s=new Ne(new dn(e*.88,t*.88),tt(i===9727837?13215613:15126946,.97,{side:tn}));s.rotation.x=-Math.PI/2,s.position.y=.021,n.add(s);let a=new Ne(new dn(e*.78,t*.78),tt(i,.98,{side:tn}));a.rotation.x=-Math.PI/2,a.position.y=.024,n.add(a)}function Ch(n,e=7438430){let t=tt(e,.97),i=tt(e===5468038?7902375:9544313,.96),r=tt(7492925,.8);je(n,[2.65,.42,.92],[0,.31,0],r,"Sofa base"),je(n,[2.55,.42,.82],[0,.67,-.02],t,"Sofa seat"),je(n,[2.66,.82,.27],[0,.93,.33],t,"Sofa back");for(let s of[-1.28,1.28])je(n,[.24,.76,.94],[s,.66,.02],i,"Sofa arm"),je(n,[.11,.16,.11],[s*.78,.1,0],r,"Sofa foot");for(let s of[-.62,0,.62])je(n,[.67,.55,.16],[s,.94,.17],i,"Sofa cushion")}function Mh(n,e=!1){let t=tt(13089184,.93),i=tt(7951418,.72),r=tt(3419173,.95),s=tt(16747320,.35,{emissive:e?16731154:0,emissiveIntensity:e?1.25:0});if(je(n,[.34,1.48,1.76],[0,.76,0],t,"Fireplace surround"),je(n,[.43,.18,2],[0,1.55,0],i,"Fireplace mantel"),je(n,[.13,.77,1.03],[.2,.64,0],r,"Fireplace opening"),je(n,[.06,.16,.65],[.12,.28,0],s,"Fireplace hearth glow"),e){let a=new Ne(new zr(.16,.46,7),s);a.position.set(.02,.49,0),n.add(a)}}function Jh(n,e=6719066){let t=tt(12089431,.92),i=tt(5586987,.99),r=tt(e,.96),s=new Ne(new Kt(.2,.14,.36,12),t);s.position.y=.18,n.add(s);let a=new Ne(new Kt(.16,.16,.035,12),i);a.position.y=.37,n.add(a);for(let l=0;l<6;l+=1){let c=l*Math.PI/3,p=new Ne(new zt(.24,10,8),r);p.scale.set(.58,1.15,.55),p.position.set(Math.cos(c)*.19,.68+l%2*.09,Math.sin(c)*.19),p.rotation.z=Math.cos(c)*.25,n.add(p)}let o=new Ne(new zt(.2,10,8),r);return o.scale.set(.62,1.25,.62),o.position.set(0,.88,0),n.add(o),n}function YE(n){let e=tt(8478530,.78),t=tt(15787471,.98),i=tt(10397831,.98);je(n,[2.7,.34,3.7],[0,.33,0],e,"Bed frame"),je(n,[2.55,.28,3.45],[0,.61,-.06],t,"Mattress"),je(n,[2.48,.17,2.18],[0,.81,.52],i,"Quilt"),je(n,[2.8,1.13,.16],[0,.69,-1.86],e,"Headboard");for(let r of[-.68,.68])je(n,[.74,.13,.5],[r,.82,-1.23],t,"Pillow")}function AE(n){let e=tt(15656145,.85),t=tt(9792072,.76),i=tt(8617065,.47),r=tt(12162398,.42,{metalness:.45});for(let o=0;o<4;o+=1){let l=-2.6+o*1.45;je(n,[.74,1.05,1.35],[3.45,.55,l],e,"Kitchen base cabinet"),je(n,[.08,.64,.04],[3.06,.65,l],r,"Kitchen cabinet handle")}je(n,[.94,.15,6.15],[3.35,1.12,0],i,"Kitchen counter"),je(n,[1.85,.96,3.1],[7.8,.5,0],e,"Kitchen run"),je(n,[1.98,.15,3.18],[7.8,1.04,0],i,"Kitchen worktop"),je(n,[1,.1,.65],[7.78,1.14,-.48],tt(7507082,.34,{metalness:.25}),"Kitchen sink");let s=new xt;je(s,[1.55,.88,2.35],[0,.47,0],t,"Kitchen island"),je(s,[1.72,.12,2.52],[0,.97,0],i,"Kitchen island top"),s.position.set(5.3,0,0),n.add(s);let a=new xt;je(a,[1.65,.14,1.15],[0,.91,0],t,"Kitchen dining table");for(let o of[-.67,.67])for(let l of[-.42,.42])je(a,[.12,.84,.12],[o,.42,l],t,"Kitchen table leg");a.position.set(8.35,0,2.1),n.add(a)}function qE(n){let e=tt(8411967,.78),t=tt(15194557,.86);je(n,[1.55,.16,.48],[0,.9,1.42],e,"Hall console"),je(n,[.11,.9,.11],[-.62,.45,1.42],e,"Hall console leg"),je(n,[.11,.9,.11],[.62,.45,1.42],e,"Hall console leg"),je(n,[.98,1.05,.07],[0,1.9,-1.82],t,"Hall mirror frame"),je(n,[.76,.83,.035],[0,1.9,-1.76],tt(10336180,.18,{metalness:.2}),"Hall mirror");let i=new Ne(new Kt(.19,.13,.12,12),tt(12032612,.7));i.position.set(0,1.06,1.42),n.add(i)}function XE(n,e,t){let i=new xt,r=Tn.find(({id:h})=>h===t)||Tn[0],s=(Cn(Number(e.x)||50,4,96)-4)/92,a=(Cn(Number(e.y)||72,4,96)-4)/92,o=r.xMin+.65+s*Math.max(.7,r.xMax-r.xMin-1.3),l=r.zMin+.65+a*Math.max(.7,r.zMax-r.zMin-1.3);i.position.set(o,0,l),i.userData.movableInstance=e.instance,i.userData.decorationKey=e.key,i.userData.roomId=t;let c=e.key||"";if(c.includes("sofa"))Ch(i,7438430);else if(c.includes("rug"))Th(i,1.8,1.25,10188126);else if(c.includes("fireplace"))Mh(i,!0);else if(c.includes("curtains")){let h=tt(9214838,.98);je(i,[.48,2.15,.13],[-.31,1.96,0],h,"Curtain"),je(i,[.48,2.15,.13],[.31,1.96,0],h,"Curtain")}else c.includes("frame")?(je(i,[.95,.78,.09],[0,1.85,0],tt(8411967,.8),"Wall picture frame"),je(i,[.74,.57,.045],[0,1.85,.06],tt(9545336,.9),"Wall picture")):Jh(i,c.includes("sunflower")?9939023:6785376);let p=h=>{h.userData.villaMovableRoot=i;for(let d of h.children)p(d)};return p(i),n.add(i),i}function FE(n,e){let t=RE(),i=e.renovations?.wallpaper?.variant||"";for(let d of Tn)JE(n,d,t);let r=[{axis:"x",coordinate:-10,minimum:-4,maximum:4,roomId:"living"},{axis:"z",coordinate:-4,minimum:-10,maximum:-2,roomId:"living"},{axis:"z",coordinate:4,minimum:-10,maximum:-2,roomId:"living"},{axis:"x",coordinate:-2,minimum:-4,maximum:4,roomId:"living",openings:[{center:0,halfWidth:1.02}]},{axis:"x",coordinate:2,minimum:-4,maximum:4,roomId:"kitchen",openings:[{center:0,halfWidth:1.02}]},{axis:"x",coordinate:10,minimum:-4,maximum:4,roomId:"kitchen"},{axis:"z",coordinate:-4,minimum:2,maximum:10,roomId:"kitchen"},{axis:"z",coordinate:4,minimum:2,maximum:10,roomId:"kitchen"},{axis:"z",coordinate:2,minimum:-2,maximum:2,roomId:"hall"},{axis:"z",coordinate:-2,minimum:-2,maximum:2,roomId:"bedroom",openings:[{center:0,halfWidth:1.02}]},{axis:"x",coordinate:-2,minimum:-9,maximum:-2,roomId:"bedroom"},{axis:"x",coordinate:2,minimum:-9,maximum:-2,roomId:"bedroom"},{axis:"z",coordinate:-9,minimum:-2,maximum:2,roomId:"bedroom"}];for(let d of r)ME(n,d,CE(d.roomId,i));ul(n,"x",-2,0,1.02,1),ul(n,"x",2,0,1.02,-1),ul(n,"z",-2,0,1.02,1),bl(n,-6.2,-4,2.3,1.32,"north-side"),bl(n,6.2,4,2.4,1.24,"south-side"),bl(n,0,-9,1.65,1.1,"north-side");let s=tt(14140837,.83);for(let d of Tn){let f=d.xMax-d.xMin,E=d.zMax-d.zMin;je(n,[f-.08,.09,E-.08],[(d.xMin+d.xMax)/2,.08,(d.zMin+d.zMax)/2],s,"Room skirting base")}let a=new xt;if(a.position.set(-6.2,0,-.45),Th(a,3,2.5,e.renovations?.sofa?9400413:10782568),n.add(a),e.renovations?.sofa){let d=new xt;d.position.set(-6.2,0,1.25),Ch(d,e.renovations.sofa.variant==="blue"?5468038:7438430),n.add(d);let f=new xt,E=tt(8675137,.77);je(f,[1.25,.12,.72],[0,.51,0],E,"Coffee table");for(let U of[-.48,.48])for(let u of[-.22,.22])je(f,[.08,.48,.08],[U,.24,u],E,"Coffee table leg");f.position.set(-6.2,0,-.6),n.add(f)}if(e.renovations?.fireplace){let d=new xt;d.position.set(-9.78,0,.05),d.rotation.y=Math.PI/2,Mh(d,e.renovations.fireplace.variant==="warm"),n.add(d)}let o=new xt;qE(o),n.add(o);let l=new xt;AE(l),n.add(l);let c=new xt;YE(c),c.position.set(0,0,-6.25),n.add(c);let p=tt(9332808,.78);for(let d of[-1.5,1.5])je(n,[.62,.7,.58],[d,.35,-7.2],p,"Bedside cabinet"),je(n,[.68,.09,.64],[d,.73,-7.2],tt(14075039,.78),"Bedside top");let h=new xt;Jh(h,7835999),h.position.set(-.95,0,-3.1),n.add(h);for(let d of e.decorations?.villa||[]){let f=Tn.some(({id:E})=>E===d.room)?d.room:"living";XE(n,d,f)}t.dispose()}function VE(n,e){let t=document.createElement("div");return t.className="villa-joystick",t.setAttribute("role","application"),t.setAttribute("aria-label",e),t.innerHTML='<span class="villa-joystick-ring" aria-hidden="true"></span><span class="villa-joystick-knob" aria-hidden="true"></span>',n.appendChild(t),{joystick:t,knob:t.querySelector(".villa-joystick-knob")}}function Yh(n,e,{labels:t={},activePlacement:i=null,onRoomChange:r,onWalkChange:s,onDecorationMove:a,onWallpaperAtWall:o}={}){if(!n)return null;n.classList.add("villa-explorer"),n.replaceChildren();let l=document.createElement("canvas");l.className="villa-3d-canvas",l.setAttribute("aria-label",t.scene||"Begehbare 3D-Ansicht der Villa");let c=document.createElement("div");c.className="villa-walk-hint",c.textContent=t.hint||"Joystick links: gehen \xB7 rechts ziehen: umsehen",n.append(l,c);let{joystick:p,knob:h}=VE(n,t.joystick||"Villa bewegen"),d;try{d=new Rr({canvas:l,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch(O){return n.classList.add("villa-explorer-unavailable"),c.textContent=t.unavailable||"3D ist auf diesem Ger\xE4t nicht verf\xFCgbar.",console.warn("Die 3D-Villa konnte nicht gestartet werden.",O),{destroy(){n.classList.remove("villa-explorer")}}}let f=new Xi;f.background=new $e(8748137),f.fog=new qi(8748137,17,34);let E=new Ft(67,1,.08,70),U=fl(e),u=Es(e.villaWalk,e.villaRoom,e),b=Cr(u.x,u.z)||"living";E.position.set(u.x,1.62,u.z),E.rotation.order="YXZ",E.rotation.set(u.pitch,u.yaw,0),f.add(new Vi(16773853,7693391,2.25));let S=new Ki(16769724,2.1);S.position.set(-3,8,4),f.add(S);let B=new Ui(16767405,32,13,1.8);B.position.set(-5.2,2.72,-.4),f.add(B);let g=new Ui(16772556,24,11,1.8);g.position.set(6.1,2.65,-.3),f.add(g),FE(f,e),d.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),d.setSize(Math.max(1,n.clientWidth),Math.max(1,n.clientHeight),!1),d.outputColorSpace=Mt,d.toneMapping=Gi,d.toneMappingExposure=1.22;let y=new _i,Q=new Ie,m={x:0,y:0},D=new Set,Y=new Map,R=null,A=0,q={...u},W=0,C=0,v=!1,G=null,j=()=>{E.position.set(u.x,1.62,u.z),E.rotation.set(u.pitch,u.yaw,0),E.updateMatrixWorld()},re=()=>{if(v)return;let O=Math.max(1,n.clientWidth),se=Math.max(1,n.clientHeight);d.setSize(O,se,!1),E.aspect=O/se,E.updateProjectionMatrix()},Z=typeof ResizeObserver=="function"?new ResizeObserver(re):null;Z?.observe(n),window.addEventListener("resize",re);let ee=(O=!1)=>{let se=performance.now();!(Math.abs(q.x-u.x)>.02||Math.abs(q.z-u.z)>.02||Math.abs(q.yaw-u.yaw)>.005||Math.abs(q.pitch-u.pitch)>.005)||!O&&se-A<1200||(q={...u},A=se,s?.({...u}))},ie=O=>{let se=p.getBoundingClientRect(),Se=se.left+se.width/2,Ke=se.top+se.height/2,Ae=Math.max(20,se.width*.32),ot=O.clientX-Se,J=O.clientY-Ke,Lt=Math.hypot(ot,J),pt=Lt>Ae?Ae/Lt:1,ht=ot*pt,le=J*pt;m.x=Cn(ht/Ae,-1,1),m.y=Cn(le/Ae,-1,1),h.style.transform=`translate(${ht}px, ${le}px)`},De=()=>{m.x=0,m.y=0,R=null,h.style.transform="translate(0, 0)"},ve=O=>{O.preventDefault(),R===null&&(R=O.pointerId,p.setPointerCapture?.(O.pointerId),ie(O))},k=O=>{O.pointerId===R&&ie(O)},de=O=>{O.pointerId===R&&De()};p.addEventListener("pointerdown",ve),p.addEventListener("pointermove",k),p.addEventListener("pointerup",de),p.addEventListener("pointercancel",de);let Le=O=>{let se=l.getBoundingClientRect();return Q.x=(O.clientX-se.left)/se.width*2-1,Q.y=-((O.clientY-se.top)/se.height)*2+1,y.setFromCamera(Q,E),y.intersectObjects(f.children,!0)},Me=O=>{let se=O;for(;se;){if(se.userData?.movableInstance)return se;se=se.parent}return null},be=new $t(new F(0,1,0),-.02),Ve=new F,mt=O=>{if(O.button!==void 0&&O.button!==0)return;O.preventDefault(),j();let se=Le(O),Se=se.map(({object:Ke})=>Me(Ke)).find(Boolean);Se?(G={group:Se,roomId:Se.userData.roomId},Y.set(O.pointerId,{mode:"decoration",x:O.clientX,y:O.clientY,moved:!1})):i?.type==="wallpaper"&&b==="living"&&se.some(({object:Ke})=>Ke.userData?.isVillaWall)?Y.set(O.pointerId,{mode:"wallpaper",variant:i.variant,x:O.clientX,y:O.clientY,moved:!1}):Y.set(O.pointerId,{mode:"look",x:O.clientX,y:O.clientY}),l.setPointerCapture?.(O.pointerId)},Ye=O=>{let se=Y.get(O.pointerId);if(se)if(O.preventDefault(),se.mode==="look"){let Se=O.clientX-se.x,Ke=O.clientY-se.y;u.yaw-=Se*Rh,u.pitch=Cn(u.pitch-Ke*Rh,-.82,.82),se.x=O.clientX,se.y=O.clientY,j()}else if(se.mode==="decoration"&&G){if(Math.hypot(O.clientX-se.x,O.clientY-se.y)>3&&(se.moved=!0),Le(O),y.ray.intersectPlane(be,Ve)){let Se=Tn.find(({id:Ke})=>Ke===G.roomId)||Tn[0];G.group.position.x=Cn(Ve.x,Se.xMin+Rn+.15,Se.xMax-Rn-.15),G.group.position.z=Cn(Ve.z,Se.zMin+Rn+.15,Se.zMax-Rn-.15)}}else se.mode==="wallpaper"&&Math.hypot(O.clientX-se.x,O.clientY-se.y)>8&&(se.moved=!0)},w=O=>{let se=Y.get(O.pointerId);if(se){if(Y.delete(O.pointerId),se.mode==="decoration"&&G){let{group:Se,roomId:Ke}=G;G=null;let Ae=Tn.find(({id:Lt})=>Lt===Ke)||Tn[0],ot=4+(Se.position.x-Ae.xMin-.65)/Math.max(.7,Ae.xMax-Ae.xMin-1.3)*92,J=4+(Se.position.z-Ae.zMin-.65)/Math.max(.7,Ae.zMax-Ae.zMin-1.3)*92;a?.({instance:Se.userData.movableInstance,key:Se.userData.decorationKey,room:Ke,x:Cn(ot,4,96),y:Cn(J,4,96)})}else se.mode==="wallpaper"&&!se.moved&&o?.(se.variant);ee(!0)}};l.addEventListener("pointerdown",mt),l.addEventListener("pointermove",Ye),l.addEventListener("pointerup",w),l.addEventListener("pointercancel",w);let _=new Set(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","shift"]),$=O=>{let se=O.key.toLowerCase();_.has(se)&&(O.target?.matches?.("input, textarea, select, button")||(D.add(se),O.preventDefault()))},me=O=>D.delete(O.key.toLowerCase()),ye=()=>{D.clear(),De()};window.addEventListener("keydown",$,{passive:!1}),window.addEventListener("keyup",me),window.addEventListener("blur",ye);let Xe=O=>{if(v)return;W=window.requestAnimationFrame(Xe);let se=C?Math.min(.05,(O-C)/1e3):0;C=O;let Se=Number(D.has("w")||D.has("arrowup"))-Number(D.has("s")||D.has("arrowdown")),Ke=Number(D.has("d")||D.has("arrowright"))-Number(D.has("a")||D.has("arrowleft")),Ae=Cn(-m.y+Se,-1,1),ot=Cn(m.x+Ke,-1,1),J=Math.hypot(Ae,ot);if(J>.01&&se>0){let Lt=Math.min(1,J),pt=Bh*(D.has("shift")?1.65:1)*Lt*se,ht=-Math.sin(u.yaw),le=-Math.cos(u.yaw),yt=Math.cos(u.yaw),_e=-Math.sin(u.yaw),Ze=(ht*Ae+yt*ot)*pt/J,L=(le*Ae+_e*ot)*pt/J,x=yh(u,Ze,L,Rn,U);u.x=x.x,u.z=x.z;let X=Cr(u.x,u.z)||b;X!==b&&(b=X,r?.(b)),j(),ee(!1)}d.render(f,E)};return W=window.requestAnimationFrame(Xe),{getWalk:()=>({...u}),destroy(){v||(v=!0,ee(!0),window.cancelAnimationFrame(W),Z?.disconnect(),window.removeEventListener("resize",re),window.removeEventListener("keydown",$),window.removeEventListener("keyup",me),window.removeEventListener("blur",ye),p.removeEventListener("pointerdown",ve),p.removeEventListener("pointermove",k),p.removeEventListener("pointerup",de),p.removeEventListener("pointercancel",de),l.removeEventListener("pointerdown",mt),l.removeEventListener("pointermove",Ye),l.removeEventListener("pointerup",w),l.removeEventListener("pointercancel",w),d.dispose(),f.traverse(O=>{O.geometry?.dispose?.();let se=Se=>{Se.map?.dispose?.(),Se.dispose?.()};Array.isArray(O.material)?O.material.forEach(se):O.material&&se(O.material)}),n.classList.remove("villa-explorer","villa-explorer-unavailable"),n.replaceChildren())}}}var Ah=Object.freeze({x:0,z:10,yaw:0,pitch:0}),KE=Object.freeze({lawn:Ah,fountain:Object.freeze({x:8.5,z:-1.5,yaw:Math.PI/2,pitch:0}),terrace:Object.freeze({x:0,z:-8.5,yaw:0,pitch:0})}),Gn=.32,qh=3.35,nn=Object.freeze({xMin:-16.82,xMax:16.82,zMin:-12.92,zMax:16.62}),jt=Object.freeze({xMin:-15.5,xMax:15.5,zMin:-12.5,zMax:13}),xs=(n,e,t)=>Math.max(e,Math.min(t,n)),Lo=(n,e)=>Number.isFinite(Number(n))?Number(n):e;function Ps(n,e){let t=(xs(Number(n)||50,4,96)-4)/92,i=(xs(Number(e)||50,4,96)-4)/92;return{x:jt.xMin+t*(jt.xMax-jt.xMin),z:jt.zMin+i*(jt.zMax-jt.zMin)}}function Xh(n,e){return{x:xs(4+(n-jt.xMin)/(jt.xMax-jt.xMin)*92,4,96),y:xs(4+(e-jt.zMin)/(jt.zMax-jt.zMin)*92,4,96)}}function yo(n,e,t){let i=n.decorations?.garden?.find(r=>r.instance===e);return i?Ps(i.x,i.y):t}function Ro(n={}){let e=[{x:-14.2,z:-8.5,radius:1.25,type:"tree"},{x:-14.3,z:8.8,radius:1.2,type:"tree"},{x:14.2,z:8.6,radius:1.2,type:"tree"},{x:13.5,z:-2.5,radius:1.1,type:"tree"},{x:-11.6,z:-1.5,radius:.72,type:"bush"},{x:11.3,z:4.5,radius:.65,type:"bush"},{x:-12.1,z:12.2,radius:.6,type:"bush"},{x:8.3,z:-5.7,radius:.55,type:"bush"},{...yo(n,"renovation-fountain",{x:4.2,z:-1.5}),radius:1.32,type:"fountain"},{...yo(n,"renovation-bench",{x:-5.3,z:-.5}),radius:.95,type:"bench"},{...yo(n,"renovation-shed",{x:10.7,z:-8.4}),radius:1.55,type:"shed"}];n.renovations?.tree&&e.push({...yo(n,"renovation-tree",{x:-9.7,z:3.5}),radius:1.15,type:"tree"});for(let t of n.decorations?.garden||[]){if(!t.instance?.startsWith("placed-"))continue;let i=Ps(t.x,t.y),r=t.key?.includes("fountain")?1.25:t.key?.includes("bench")?.85:t.key?.includes("oak")||t.key?.includes("cherry")?1.05:t.key?.includes("bush")?.62:.5;e.push({...i,radius:r,type:t.key||"decoration"})}return e}function Fh(n,e=Gn,t=[]){return t.some(i=>Math.hypot(n.x-i.x,n.z-i.z)<e+i.radius-1e-8)}function Ds(n={},e="lawn",t={}){let i=KE[e]||Ah,r=Lo(n?.x,i.x),s=Lo(n?.z,i.z),a=r>=nn.xMin+Gn&&r<=nn.xMax-Gn&&s>=nn.zMin+Gn&&s<=nn.zMax-Gn,o=Ro(t),l=a&&!Fh({x:r,z:s},Gn,o)?{x:r,z:s}:{x:i.x,z:i.z},p=((Lo(n?.yaw,i.yaw)+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return{...l,yaw:p,pitch:xs(Lo(n?.pitch,i.pitch),-.82,.82)}}function ml(n,e,t=Gn,i=[]){let r={x:Number(n?.x),z:Number(n?.z)},s={x:Number(e?.x),z:Number(e?.z)};return![r.x,r.z,s.x,s.z].every(Number.isFinite)||s.x<nn.xMin+t||s.x>nn.xMax-t||s.z<nn.zMin+t||s.z>nn.zMax-t?!1:!Fh(s,t,i)}function Vh(n,e,t,i=Gn,r=[]){let s={x:Number(n?.x),z:Number(n?.z)};if(![s.x,s.z,Number(e),Number(t)].every(Number.isFinite))return s;let a=Math.hypot(e,t),o=Math.max(1,Math.ceil(a/.08)),l=e/o,c=t/o,p=s;for(let h=0;h<o;h+=1){let d={x:p.x+l,z:p.z+c};if(ml(p,d,i,r))p=d;else{let f={x:p.x+l,z:p.z},E={x:p.x,z:p.z+c};ml(p,f,i,r)&&(p=f),ml(p,E,i,r)&&(p=E)}}return p}var Kh=.004,wi=(n,e,t)=>Math.max(e,Math.min(t,n)),nt=(n,e=.88,t={})=>new ni({color:n,roughness:e,...t});function at(n,e,t,i,r=""){let s=new Ne(new gn(...e),i);return s.position.set(...t),s.name=r,s.castShadow=!1,s.receiveShadow=!1,n.add(s),s}function _E(){let n=document.createElement("canvas");n.width=512,n.height=512;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,512,512);t.addColorStop(0,"#77915a"),t.addColorStop(.5,"#839b62"),t.addColorStop(1,"#718851"),e.fillStyle=t,e.fillRect(0,0,512,512);let i=113,r=()=>(i=i*1664525+1013904223>>>0,i/4294967296);for(let a=0;a<4800;a+=1){let o=r()*512,l=r()*512,c=r()>.52?"rgba(224, 230, 171, .16)":"rgba(36, 58, 31, .16)";e.strokeStyle=c,e.lineWidth=1+r()*1.8,e.beginPath(),e.moveTo(o,l),e.lineTo(o+(r()-.5)*4,l-3-r()*6),e.stroke()}let s=new Fi(n);return s.colorSpace=Mt,s.wrapS=qn,s.wrapT=qn,s.repeat.set(7,7),s.anisotropy=4,s}function vE(n){let e=_E(),t=new Ne(new dn(nn.xMax-nn.xMin,nn.zMax-nn.zMin),new ni({map:e,roughness:1}));t.rotation.x=-Math.PI/2,t.position.set(0,-.025,(nn.zMin+nn.zMax)/2),t.name="Garden lawn",n.add(t)}function jE(n){let e=nt(7428155,.9),t=nt(11901038,.82),i=nt(5466946,.96),r=-17.82,s=17.82,a=-13.8,o=17.8;for(let h of[a,o]){let d=h===o,f=[];for(let U=r;U<=s;U+=2.15)d&&Math.abs(U)<2.1||f.push(U);for(let U of f)at(n,[.17,1.32,.17],[U,.66,h],e,"Garden fence post"),at(n,[.26,.13,.26],[U,1.37,h],t,"Fence post cap");let E=d?[[r,-2.2],[2.2,s]]:[[r,s]];for(let[U,u]of E)at(n,[u-U,.14,.14],[(U+u)/2,.48,h],t,"Garden fence rail"),at(n,[u-U,.14,.14],[(U+u)/2,1.05,h],t,"Garden fence rail")}for(let h of[r,s]){let d=o-a;at(n,[.14,.14,d],[h,.48,(a+o)/2],t,"Garden fence rail"),at(n,[.14,.14,d],[h,1.05,(a+o)/2],t,"Garden fence rail");for(let f=a;f<=o;f+=2.15)at(n,[.17,1.32,.17],[h,.66,f],e,"Garden fence post")}let l=s-r-1,c=o-a-1,p=l/2;for(let[h,d,f,E]of[[0,a+.48,l,.76],[(-p-2.2)/2,o-.48,p-2.2,.76],[(p+2.2)/2,o-.48,p-2.2,.76],[r+.48,1.7,.76,c],[s-.48,1.7,.76,c]]){let U=at(n,[f,.95,E],[h,.47,d],i,"Trimmed garden hedge");U.scale.y=1;for(let u=0;u<Math.floor(f/1.05);u+=1){let b=h-f/2+.55+u*1.05,S=d-E/2+.55+u*1.05;if(f>E){let B=new Ne(new zt(.42,8,6),i);B.scale.set(1.15,.8,1.2),B.position.set(b,.88,d+(u%2?.12:-.12)),n.add(B)}else{let B=new Ne(new zt(.42,8,6),i);B.scale.set(1.2,.8,1.15),B.position.set(h+(u%2?.12:-.12),.88,S),n.add(B)}}}return{wood:e,paleWood:t}}function GE(n){let e=nt(14800061,.95),t=nt(15853783,.82),i=nt(7687225,.91),r=nt(9264451,.88),s=nt(6309939,.84),a=nt(9155760,.3,{emissive:2706510,emissiveIntensity:.18});at(n,[18,7.2,6.3],[0,3.6,-17.25],e,"Villa garden facade"),at(n,[18.5,.28,6.7],[0,6.05,-17.2],r,"Roof eaves");let o=at(n,[9.9,.34,7.2],[-4.35,7.22,-17.22],i,"Pitched roof left");o.rotation.z=.39;let l=at(n,[9.9,.34,7.2],[4.35,7.22,-17.22],i,"Pitched roof right");l.rotation.z=-.39,at(n,[.42,.3,7.4],[0,8.95,-17.22],r,"Roof ridge");for(let d of[-6.1,-2.75,2.75,6.1])at(n,[2,1.82,.14],[d,3.65,-14.04],t,"Facade window surround"),at(n,[1.66,1.48,.08],[d,3.65,-13.94],a,"Garden window"),at(n,[.1,1.5,.12],[d,3.65,-13.87],t,"Window mullion"),at(n,[2.05,.11,.2],[d,2.74,-13.9],t,"Window sill");at(n,[2.1,3.1,.22],[0,1.56,-13.9],t,"Garden entrance trim"),at(n,[1.72,2.82,.1],[0,1.46,-13.74],s,"Garden entrance door"),at(n,[.1,.38,.12],[.58,1.43,-13.65],nt(12689501,.5,{metalness:.45}),"Door handle");let c=nt(10975564,.86),p=at(n,[13.5,.16,4.7],[0,.08,-11.6],c,"Terrace deck");p.receiveShadow=!1;for(let d=-6.2;d<=6.2;d+=.62)at(n,[.035,.01,4.45],[d,.166,-11.6],nt(6309682,.9),"Deck board seam");let h=nt(11772554,.92);for(let d=0;d<3;d+=1)at(n,[4-d*.4,.13,.55],[0,.065+d*.13,-9+d*.48],h,"Terrace step")}function WE(n,e){let t=!!e.renovations?.path,i=t?e.renovations.path.variant==="amber"?nt(12031588,.92):nt(8028266,.96):nt(10128237,.98),r=nt(5792578,1);at(n,[3.15,.045,26.5],[0,.018,3.2],r,"Garden path bed");for(let s=0;s<28;s+=1){let a=-9.6+s*.93,o=s%2?.22:-.22;for(let l=0;l<3;l+=1){let c=-.92+l*.92+o,p=(s+l)%3*.04,h=at(n,[.78,.1,.78],[c,.09,a],i,t?"Garden stepping stone":"Old garden stepping stone");if(h.rotation.y=(s*7+l*3)%5*.035,!t&&(s+l)%4===0){let d=new Ne(new zt(.13+p,8,5),nt(6517580,1));d.scale.set(1.2,.2,.7),d.position.set(c+.1,.15,a+.18),n.add(d)}}}if(t){let s=e.renovations.path.variant==="amber"?11901545:7239256;for(let a of[-1.73,1.73]){let o=at(n,[.1,.075,25.7],[a,.035,3.2],nt(s,.98),"Restored garden path border");o.receiveShadow=!1}}}function El(n,e="oak"){let t=new xt,i=nt(e==="cherry"?7492411:7426616,.98),r=nt(e==="cherry"?12876416:5863240,.98),s=nt(e==="cherry"?14984098:8559193,.98),a=new Ne(new Kt(.28,.42,3.15,8),i);a.position.y=1.56,t.add(a);let o=i;for(let[c,p,h,d,f]of[[-.63,2.42,0,1.55,-.47],[.62,2.56,.16,1.4,.48],[.1,2.9,-.3,1.5,.2]]){let E=new Ne(new Kt(.1,.18,d,6),o);E.position.set(c*.55,p,h),E.rotation.z=f,t.add(E)}if((e==="cherry"?[[0,4.1,0,1.35],[-.95,3.67,.12,.87],[.93,3.76,-.12,.92],[-.48,4.55,-.22,.86],[.53,4.5,.26,.89],[.12,3.35,.62,.76]]:[[0,4.25,0,1.45],[-.98,3.7,.12,.95],[.98,3.77,-.12,.95],[-.45,4.77,-.18,.92],[.48,4.76,.21,.9],[.08,3.4,.64,.83]]).forEach(([c,p,h,d],f)=>{let E=new Ne(new Dr(d,1),f%3===0?s:r);E.position.set(c,p,h),E.scale.set(1.05,.94,.94),t.add(E)}),e==="cherry")for(let c=0;c<16;c+=1){let p=c*2.399,h=new Ne(new zt(.105,6,5),nt(c%2?15779778:16244437,.95));h.position.set(Math.cos(p)*(.46+c%3*.18),3.62+c%5*.2,Math.sin(p)*.56),t.add(h)}return n.add(t),t}function _h(n,e=1){let t=new xt,i=[5205054,6848586,8098132];for(let r=0;r<7;r+=1){let s=new Ne(new Dr(.58*e,1),nt(i[r%i.length],.99)),a=r*Math.PI*2/7;s.position.set(Math.cos(a)*.48*e,.45*e+r%3*.14,Math.sin(a)*.42*e),s.scale.set(1.1,.8,.95),t.add(s)}return n.add(t),t}function xl(n,e="wild",t=1){let i=new xt,r=e==="sunflower"?[15120700,15846480,14458925]:[13994905,15848391,10263230,15187051,16050902],s=nt(5140545,.99);for(let a=0;a<22;a+=1){let o=a*2.399,l=Math.sqrt((a+.5)/22)*1.35*t,c=(e==="sunflower"?.78:.43)+a%5*(e==="sunflower"?.1:.055),p=Math.cos(o)*l,h=Math.sin(o)*l,d=new Ne(new Kt(.025,.04,c,5),s);d.position.set(p,c/2,h),i.add(d);let f=new xt,E=new Ne(new zt(e==="sunflower"?.105:.075,7,5),nt(e==="sunflower"?6111783:14794081,.98));f.add(E);for(let U=0;U<6;U+=1){let u=new Ne(new zt(e==="sunflower"?.105:.073,6,5),nt(r[a%r.length],.98)),b=U*Math.PI/3;u.position.set(Math.cos(b)*.12,0,Math.sin(b)*.12),u.scale.set(.68,.65,1.1),f.add(u)}f.position.set(p,c+.04,h),i.add(f)}return n.add(i),i}function vh(n,e="oak"){let t=new xt,i=nt(e==="sage"?7439205:9726787,.88),r=nt(6769460,.9);for(let s=0;s<4;s+=1)at(t,[2.05,.11,.17],[0,.72,-.26+s*.17],i,"Garden bench seat board");for(let s of[-.84,.84])at(t,[.13,.67,.14],[s,.36,-.18],r,"Garden bench front leg"),at(t,[.13,1.05,.14],[s,.84,.41],r,"Garden bench back support"),at(t,[.18,.14,.79],[s,.53,.08],r,"Garden bench side rail");for(let s=0;s<4;s+=1)at(t,[2.04,.11,.14],[0,1.15+s*.18,.48],i,"Garden bench back board");return t}function jh(n,e=""){let t=new xt,i=nt(e==="rose"?12749447:11708303,.83),r=nt(e==="rose"?14727333:14207399,.88),s=nt(e==="rose"?10273205:7845309,.24,{metalness:.14,emissive:1526104,emissiveIntensity:.13}),a=new Ne(new Kt(1.45,1.58,.42,16),i);a.position.y=.22,t.add(a);let o=new Ne(new Kt(1.28,1.15,.58,16,1,!0),r);o.position.y=.62,t.add(o);let l=new Ne(new Kt(1.12,1.06,.12,16),i);l.position.y=.77,t.add(l);let c=new Ne(new Pr(1.03,18),s);c.rotation.x=-Math.PI/2,c.position.y=.82,t.add(c);let p=new Ne(new Kt(.22,.35,1.18,10),i);p.position.y=1.28,t.add(p);let h=new Ne(new Kt(.68,.36,.24,14),r);h.position.y=1.9,t.add(h);let d=new Ne(new zt(.2,9,7),i);if(d.position.y=2.22,t.add(d),e){let f=new Ne(new Kt(.035,.055,.42,6),s);f.position.y=1.95,t.add(f)}return t}function NE(n,e=!1){let t=new xt,i=nt(e?13081443:9728590,.91),r=nt(e?7042642:6706242,.92),s=nt(6113332,.89);at(t,[3.2,2.45,2.65],[0,1.28,0],i,"Garden shed");let a=at(t,[1.88,.17,3.2],[-.8,2.76,0],r,"Shed roof left");a.rotation.z=-.5;let o=at(t,[1.88,.17,3.2],[.8,2.76,0],r,"Shed roof right");o.rotation.z=.5,at(t,[1.15,1.96,.09],[0,1.02,1.36],s,"Shed door"),at(t,[.08,.15,.08],[.4,1.1,1.43],nt(12623972,.48,{metalness:.4}),"Shed handle");for(let l=0;l<(e?4:2);l+=1){let c=new Ne(new gn(.07,.86,.07),nt(l%2?8418382:5926738,.82));c.position.set(-1+l*.18,.72,1.42),t.add(c)}return t}function Mr(n,e,t){n.userData.movableInstance=e,n.userData.decorationKey=t;let i=r=>{r.userData.gardenMovableRoot=n;for(let s of r.children)i(s)};i(n)}function Ss(n,e,t){let i=n.decorations?.garden?.find(r=>r.instance===e);return i?Ps(i.x,i.y):t}function ZE(n,e){vE(n),GE(n),jE(n),WE(n,e);let t=nt(6510657,.98);for(let[c,p,h,d]of[[-5.3,-.5,3.8,2.7],[4.2,-1.5,4.2,4.2],[-9.7,3.5,4.8,3.2]]){let f=new Ne(new Pr(Math.max(h,d)/2,16),t);f.rotation.x=-Math.PI/2,f.scale.set(h/Math.max(h,d),1,d/Math.max(h,d)),f.position.set(c,.012,p),n.add(f)}for(let[c,p,h,d]of[[-14.2,-8.5,"oak",1],[-14.3,8.8,"oak",.92],[14.2,8.6,"oak",.96],[13.5,-2.5,"cherry",.88]]){let f=El(n,h);f.position.set(c,0,p),f.scale.setScalar(d);for(let E of f.children)E.userData.gardenBlockingType="tree"}for(let[c,p,h]of[[-11.6,-1.5,1],[11.3,4.5,.9],[-12.1,12.2,.82],[8.3,-5.7,.72]])_h(n,h).position.set(c,0,p);let i=jh(n,e.renovations?.fountain?.variant||""),r=Ss(e,"renovation-fountain",{x:4.2,z:-1.5});i.position.set(r.x,0,r.z),i.name="Garden fountain",e.renovations?.fountain&&Mr(i,"renovation-fountain","garden-fountain");let s=vh(n,e.renovations?.bench?.variant||"oak"),a=Ss(e,"renovation-bench",{x:-5.3,z:-.5});s.position.set(a.x,0,a.z),s.rotation.y=-.22,s.name="Garden bench",e.renovations?.bench&&Mr(s,"renovation-bench","garden-bench");let o=NE(n,e.renovations?.shed?.variant==="neat"),l=Ss(e,"renovation-shed",{x:10.7,z:-8.4});if(o.position.set(l.x,0,l.z),o.name="Garden shed",e.renovations?.shed&&Mr(o,"renovation-shed","shed"),e.renovations?.tree){let c=e.renovations.tree.variant==="cherry"?"cherry":"oak",p=El(n,c),h=Ss(e,"renovation-tree",{x:-9.7,z:3.5});p.position.set(h.x,0,h.z),Mr(p,"renovation-tree",`garden-${c}`)}if(e.renovations?.flowers){let c=e.renovations.flowers.variant==="sunflower"?"sunflower":"wild",p=xl(n,c,1.2),h=Ss(e,"renovation-flowers",{x:-4,z:-3.2});p.position.set(h.x,0,h.z),Mr(p,"renovation-flowers",c==="sunflower"?"garden-sunflowers":"garden-flowers")}if(e.decorations?.garden?.length)for(let c of e.decorations.garden){if(!c.instance.startsWith("placed-"))continue;let p=Ps(c.x,c.y),h=c.key||"",d=new xt;h.includes("oak")||h.includes("cherry")?El(d,h.includes("cherry")?"cherry":"oak"):h.includes("flowers")||h.includes("sunflowers")?xl(d,h.includes("sunflowers")?"sunflower":"wild",.75):h.includes("bench")?d.add(vh(d,e.renovations?.bench?.variant||"oak")):h.includes("fountain")?d.add(jh(d,e.renovations?.fountain?.variant||"blue")):h.includes("bush")?_h(d,.95):xl(d,"wild",.7),d.position.set(p.x,0,p.z),Mr(d,c.instance,h),n.add(d)}for(let c=0;c<36;c+=1){let p=-13+c*7.37%26,h=-11+c*11.13%25;if(Math.abs(p)<2.2&&h>-10&&h<15)continue;let d=new Ne(new zt(.07+c%3*.012,6,5),nt(c%4?15062173:15050919,.98));d.position.set(p,.16,h),n.add(d)}}function wE(n,e){let t=document.createElement("div");return t.className="villa-joystick",t.setAttribute("role","application"),t.setAttribute("aria-label",e),t.innerHTML='<span class="villa-joystick-ring" aria-hidden="true"></span><span class="villa-joystick-knob" aria-hidden="true"></span>',n.appendChild(t),{joystick:t,knob:t.querySelector(".villa-joystick-knob")}}function Gh(n,e,{labels:t={},onWalkChange:i,onDecorationMove:r}={}){if(!n)return null;n.classList.add("garden-explorer"),n.replaceChildren();let s=document.createElement("canvas");s.className="garden-3d-canvas",s.setAttribute("aria-label",t.scene||"Begehbarer 3D-Garten");let a=document.createElement("div");a.className="villa-walk-hint garden-walk-hint",a.textContent=t.hint||"Joystick links: gehen \xB7 Bild ziehen: umsehen",n.append(s,a);let{joystick:o,knob:l}=wE(n,t.joystick||"Garten bewegen"),c;try{c=new Rr({canvas:s,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch(_){return n.classList.add("garden-explorer-unavailable"),a.textContent=t.unavailable||"3D ist auf diesem Ger\xE4t nicht verf\xFCgbar.",console.warn("Der 3D-Garten konnte nicht gestartet werden.",_),{destroy(){n.classList.remove("garden-explorer")}}}let p=new Xi;p.background=new $e(10205632),p.fog=new qi(10205632,32,72);let h=new Ft(68,1,.08,110),d=Ds(e.gardenWalk,e.gardenLocation,e);h.position.set(d.x,1.62,d.z),h.rotation.order="YXZ",h.rotation.set(d.pitch,d.yaw,0),p.add(new Vi(15791583,6648140,2.1));let f=new Ki(16769718,2.3);f.position.set(-8,18,5),p.add(f);let E=new Ui(16770228,28,21,1.8);E.position.set(0,7,-7),p.add(E),ZE(p,e);let U=Ro(e);c.setPixelRatio(Math.min(window.devicePixelRatio||1,1.35)),c.setSize(Math.max(1,n.clientWidth),Math.max(1,n.clientHeight),!1),c.outputColorSpace=Mt,c.toneMapping=Gi,c.toneMappingExposure=1.18;let u=new _i,b=new Ie,S={x:0,y:0},B=new Set,g=new Map,y=null,Q=0,m={...d},D=0,Y=0,R=!1,A=null,q=()=>{h.position.set(d.x,1.62,d.z),h.rotation.set(d.pitch,d.yaw,0),h.updateMatrixWorld()},W=()=>{if(R)return;let _=Math.max(1,n.clientWidth),$=Math.max(1,n.clientHeight);c.setSize(_,$,!1),h.aspect=_/$,h.updateProjectionMatrix()},C=typeof ResizeObserver=="function"?new ResizeObserver(W):null;C?.observe(n),window.addEventListener("resize",W);let v=(_=!1)=>{let $=performance.now();!(Math.abs(m.x-d.x)>.02||Math.abs(m.z-d.z)>.02||Math.abs(m.yaw-d.yaw)>.005||Math.abs(m.pitch-d.pitch)>.005)||!_&&$-Q<1200||(m={...d},Q=$,i?.({...d}))},G=_=>{let $=o.getBoundingClientRect(),me=$.left+$.width/2,ye=$.top+$.height/2,Xe=Math.max(20,$.width*.32),O=_.clientX-me,se=_.clientY-ye,Se=Math.hypot(O,se),Ke=Se>Xe?Xe/Se:1,Ae=O*Ke,ot=se*Ke;S.x=wi(Ae/Xe,-1,1),S.y=wi(ot/Xe,-1,1),l.style.transform=`translate(${Ae}px, ${ot}px)`},j=()=>{S.x=0,S.y=0,y=null,l.style.transform="translate(0, 0)"},re=_=>{_.preventDefault(),y===null&&(y=_.pointerId,o.setPointerCapture?.(_.pointerId),G(_))},Z=_=>{_.pointerId===y&&G(_)},ee=_=>{_.pointerId===y&&j()};o.addEventListener("pointerdown",re),o.addEventListener("pointermove",Z),o.addEventListener("pointerup",ee),o.addEventListener("pointercancel",ee);let ie=_=>{let $=s.getBoundingClientRect();return b.x=(_.clientX-$.left)/$.width*2-1,b.y=-((_.clientY-$.top)/$.height)*2+1,u.setFromCamera(b,h),u.intersectObjects(p.children,!0)},De=_=>{let $=_;for(;$;){if($.userData?.movableInstance)return $;$=$.parent}return null},ve=new $t(new F(0,1,0),0),k=new F,de=_=>{if(_.button!==void 0&&_.button!==0)return;_.preventDefault(),q();let me=ie(_).map(({object:ye})=>De(ye)).find(Boolean);me?(A={group:me},g.set(_.pointerId,{mode:"decoration",x:_.clientX,y:_.clientY,moved:!1})):g.set(_.pointerId,{mode:"look",x:_.clientX,y:_.clientY}),s.setPointerCapture?.(_.pointerId)},Le=_=>{let $=g.get(_.pointerId);if($)if(_.preventDefault(),$.mode==="look"){let me=_.clientX-$.x,ye=_.clientY-$.y;d.yaw-=me*Kh,d.pitch=wi(d.pitch-ye*Kh,-.82,.82),$.x=_.clientX,$.y=_.clientY,q()}else $.mode==="decoration"&&A&&(Math.hypot(_.clientX-$.x,_.clientY-$.y)>3&&($.moved=!0),ie(_),u.ray.intersectPlane(ve,k)&&(A.group.position.x=wi(k.x,jt.xMin,jt.xMax),A.group.position.z=wi(k.z,jt.zMin,jt.zMax)))},Me=_=>{let $=g.get(_.pointerId);if($){if(g.delete(_.pointerId),$.mode==="decoration"&&A){let{group:me}=A;A=null;let ye=Xh(me.position.x,me.position.z);r?.({instance:me.userData.movableInstance,key:me.userData.decorationKey,...ye}),U=Ro(e)}v(!0)}};s.addEventListener("pointerdown",de),s.addEventListener("pointermove",Le),s.addEventListener("pointerup",Me),s.addEventListener("pointercancel",Me);let be=new Set(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","shift"]),Ve=_=>{let $=_.key.toLowerCase();be.has($)&&(_.target?.matches?.("input, textarea, select, button")||(B.add($),_.preventDefault()))},mt=_=>B.delete(_.key.toLowerCase()),Ye=()=>{B.clear(),j()};window.addEventListener("keydown",Ve,{passive:!1}),window.addEventListener("keyup",mt),window.addEventListener("blur",Ye);let w=_=>{if(R)return;D=window.requestAnimationFrame(w);let $=Y?Math.min(.05,(_-Y)/1e3):0;Y=_;let me=Number(B.has("w")||B.has("arrowup"))-Number(B.has("s")||B.has("arrowdown")),ye=Number(B.has("d")||B.has("arrowright"))-Number(B.has("a")||B.has("arrowleft")),Xe=wi(-S.y+me,-1,1),O=wi(S.x+ye,-1,1),se=Math.hypot(Xe,O);if(se>.01&&$>0){let Se=Math.min(1,se),Ke=qh*(B.has("shift")?1.6:1)*Se*$,Ae=-Math.sin(d.yaw),ot=-Math.cos(d.yaw),J=Math.cos(d.yaw),Lt=-Math.sin(d.yaw),pt=(Ae*Xe+J*O)*Ke/se,ht=(ot*Xe+Lt*O)*Ke/se,le=Vh(d,pt,ht,Gn,U);d.x=le.x,d.z=le.z,q(),v(!1)}c.render(p,h)};return D=window.requestAnimationFrame(w),{getWalk:()=>({...d}),destroy(){R||(R=!0,v(!0),window.cancelAnimationFrame(D),C?.disconnect(),window.removeEventListener("resize",W),window.removeEventListener("keydown",Ve),window.removeEventListener("keyup",mt),window.removeEventListener("blur",Ye),o.removeEventListener("pointerdown",re),o.removeEventListener("pointermove",Z),o.removeEventListener("pointerup",ee),o.removeEventListener("pointercancel",ee),s.removeEventListener("pointerdown",de),s.removeEventListener("pointermove",Le),s.removeEventListener("pointerup",Me),s.removeEventListener("pointercancel",Me),c.dispose(),p.traverse(_=>{_.geometry?.dispose?.();let $=me=>{me.map?.dispose?.(),me.dispose?.()};Array.isArray(_.material)?_.material.forEach($):_.material&&$(_.material)}),n.classList.remove("garden-explorer","garden-explorer-unavailable"),n.replaceChildren())}}}var Us=(n,e,t)=>Object.freeze({id:n,panorama:e,title:t}),Wh=Object.freeze({living:Object.freeze([Us("center","villaLiving360","villaLocationCenter"),Us("window","villaLivingSide","villaLocationLivingSide")]),hall:Object.freeze([Us("center","villaHall360","villaLocationCenter")]),kitchen:Object.freeze([Us("center","villaKitchen360","villaLocationCenter")]),bedroom:Object.freeze([Us("center","villaBedroom360","villaLocationCenter")])});function ki(n){return n&&typeof n=="object"&&!Array.isArray(n)?n:{}}function Pl(n){return Wh[$i(n)]||Wh.living}function kE(n,e){let t=Pl(n);return t.find(i=>i.id===e)||t[0]}function IE(n,e){return kE(n,e).id}function Nh(n={}){let e=ki(n);return Object.fromEntries(Tt.map(({id:t})=>[t,IE(t,e[t])]))}function Zh(n={},e={}){let t=ki(n),i=ki(e);return Object.fromEntries(Tt.map(({id:r})=>{let s=ki(t[r]);return[r,Object.fromEntries(Pl(r).map(a=>{let o=s[a.id]??(a.id==="center"?i[r]:void 0);return[a.id,Ii(o)]}))]}))}function wh(n={},e={}){let t=ki(n),i=ki(e);return Object.fromEntries(Tt.map(({id:r})=>{let s=ki(t[r]);return[r,Object.fromEntries(Pl(r).map(a=>{let o=s[a.id]??(a.id==="center"?i[r]:void 0);return[a.id,Zn(o)]}))]}))}var Co="lawn",To=Object.freeze([Object.freeze({id:"lawn",panorama:"garden360",title:"gardenLocationLawn"}),Object.freeze({id:"fountain",panorama:"gardenFountainView",title:"gardenLocationFountain"}),Object.freeze({id:"terrace",panorama:"gardenTerraceView",title:"gardenLocationTerrace"})]);function $E(n){return To.find(e=>e.id===n)||To[0]}function kh(n){return $E(n).id}function Ih(n,e){let t=n&&typeof n=="object"&&!Array.isArray(n)?n:{};return Object.fromEntries(To.map(({id:i})=>{let r=t[i]??(i===Co?e:void 0);return[i,Ii(r)]}))}function $h(n,e){let t=n&&typeof n=="object"&&!Array.isArray(n)?n:{};return Object.fromEntries(To.map(({id:i})=>{let r=t[i]??(i===Co?e:void 0);return[i,Zn(r)]}))}var Ul="gertrudes-greinwald-garden-save-v2",HE="gertrudes-greinwald-garden-save-v1",zE=Object.freeze({version:2,stars:0,puzzleLevel:1,language:"de",activeScene:"garden",gardenLocation:Co,gardenWalk:{x:0,z:10,yaw:0,pitch:0},gardenView:{yaw:0,pitch:0},gardenViews:{lawn:{yaw:0,pitch:0},fountain:{yaw:0,pitch:0},terrace:{yaw:0,pitch:0}},gardenZooms:{lawn:1,fountain:1,terrace:1},villaRoom:"living",villaWalk:{x:-6.2,z:0,yaw:-Math.PI/2,pitch:0},villaRoomView:{living:{yaw:0,pitch:0},hall:{yaw:0,pitch:0},kitchen:{yaw:0,pitch:0},bedroom:{yaw:0,pitch:0}},villaRoomLocations:{},villaRoomLocationViews:{},villaRoomLocationZooms:{},villaRoomPan:{living:{x:0,y:0},hall:{x:0,y:0},kitchen:{x:0,y:0},bedroom:{x:0,y:0}},villaRoomZoom:{living:1,hall:1,kitchen:1,bedroom:1},renovations:{},decorations:{garden:[],villa:[]},scenePan:{garden:{x:0,y:0},villa:{x:0,y:0}},sceneZoom:{garden:1,villa:1},legacyDecor:[]}),rn=document.querySelector("#gameRoot"),Dl=document.querySelector("#match3Root"),gs=null,oi=!1,Bi=!1,Sl=null,Mo=new Map,Qs=new Set,hn=null,yi=null,Ql=null,Jr=null,Yr=null;function ex(n){return n==="pt-BR"?"pt-BR":"de"}function gl(n={}){let e=n.activeScene==="villa"?"villa":"garden",t=kh(n.gardenLocation),i=Ih(n.gardenViews,n.gardenView),r=$h(n.gardenZooms,n.sceneZoom?.garden),s=i[t],a=n.renovations&&typeof n.renovations=="object"?n.renovations:{},o={garden:Oh(n.decorations?.garden,"garden"),villa:Oh(n.decorations?.villa,"villa")},l=Ds(n.gardenWalk,t,{...n,renovations:a,decorations:o}),c=$i(n.villaRoom),p=Es(n.villaWalk,c,n),h=Rd(n.villaRoomView),d=Td(n.villaRoomZoom,n.sceneZoom?.villa),f=Nh(n.villaRoomLocations),E=Zh(n.villaRoomLocationViews,h),U=wh(n.villaRoomLocationZooms,d),u=Object.fromEntries(Tt.map(({id:g})=>[g,E[g][f[g]]])),b=Object.fromEntries(Tt.map(({id:g})=>[g,U[g][f[g]]])),S={garden:r[t],villa:b[c]},B=Cd(n.villaRoomPan,n.scenePan?.villa,b);return{...zE,...n,version:2,stars:Math.max(0,Math.floor(Number(n.stars)||0)),puzzleLevel:Math.max(1,Math.floor(Number(n.puzzleLevel)||Number(n.level)||1)),language:ex(n.language),activeScene:e,gardenLocation:t,gardenWalk:l,gardenView:s,gardenViews:i,gardenZooms:r,villaRoom:c,villaWalk:p,villaRoomLocations:f,villaRoomLocationViews:E,villaRoomLocationZooms:U,villaRoomView:u,villaRoomPan:B,villaRoomZoom:b,sceneZoom:S,renovations:{...a},decorations:o,scenePan:{garden:Ms(n.scenePan?.garden,Cs(S.garden,.42)),villa:B[c]},legacyDecor:Array.isArray(n.legacyDecor)?n.legacyDecor:[]}}function Oh(n,e){return Array.isArray(n)?n.slice(0,60).flatMap(t=>!t||typeof t!="object"||typeof t.instance!="string"?[]:!/^[a-z0-9-]{1,96}$/i.test(t.instance)||!Ts(t.key,e)&&!(e==="garden"&&t.key==="shed")?[]:[{instance:t.instance,key:t.key,x:Pn(t.x),y:Pn(t.y),...e==="villa"?{room:Xr(t.room)}:{}}]):[]}function tx(n){let e=gl(n),t=n.restored||{};t.fountain&&!e.renovations.fountain&&(e.renovations.fountain={variant:"blue"}),t.bench&&!e.renovations.bench&&(e.renovations.bench={variant:"oak"});let i=[...Array.isArray(n.owned)?n.owned:[],...Array.isArray(n.placedItems)?n.placedItems.map(r=>r?.key).filter(Boolean):[]];return i.includes("flowerBed")&&!e.renovations.flowers&&(e.renovations.flowers={variant:"wild"}),e.legacyDecor=[...new Set([...e.legacyDecor,...i])],e}function nx(){try{let n=localStorage.getItem(Ul);if(n)return gl(JSON.parse(n));let e=localStorage.getItem(HE);if(e){let t=tx(JSON.parse(e));return localStorage.setItem(Ul,JSON.stringify(t)),t}}catch(n){console.warn("Der Spielstand konnte nicht gelesen werden.",n)}return gl()}var Ue=nx();function mn(){try{localStorage.setItem(Ul,JSON.stringify(Ue))}catch(n){console.warn("Der Spielstand konnte nicht gespeichert werden.",n),Li("Speichern ist auf diesem Ger\xE4t gerade nicht verf\xFCgbar.")}}function Li(n){let e=rn.querySelector("#gameToast");e&&(e.textContent=n,e.classList.add("is-visible"),Sl&&window.clearTimeout(Sl),Sl=window.setTimeout(()=>e.classList.remove("is-visible"),2400))}function ix(n){return{path:He.bush,flowers:Ue.renovations.flowers?.variant==="sunflower"?He.renovatedSunflowers:He.renovatedWildflowers,tree:Ue.renovations.tree?.variant==="oak"?He.renovatedOak:He.renovatedCherry,bench:He.renovatedBench,fountain:He.renovatedFountain,shed:He.shovel,wallpaper:He.windowFrame,sofa:He.renovatedSofa,fireplace:He.renovatedFireplace}[n]||He.flowerBed}function rx(n,e){let t=Fo(Ue,n.id),i=document.createElement("details");i.className=`renovation-card${t?" is-complete":""}`,i.open=!t&&Qs.has(n.id);let r=document.createElement("summary");r.className="renovation-summary";let s=document.createElement("img");s.className="renovation-icon",s.src=ix(n.id),s.alt="",s.draggable=!1;let a=document.createElement("div");a.className="renovation-details";let o=document.createElement("h3");if(o.textContent=e[n.title],a.append(o),r.append(s,a),t){let f=document.createElement("span");return f.className="renovation-complete",f.textContent=e.done,r.appendChild(f),i.appendChild(r),i}let l=document.createElement("span");l.className="renovation-cost",l.textContent=`${n.cost} \u2605`,r.appendChild(l),r.setAttribute("aria-expanded",String(i.open)),i.appendChild(r);let c=document.createElement("div");c.className="renovation-panel";let p=document.createElement("p");p.className="renovation-description",p.textContent=e[n.description],c.appendChild(p);let h=Mo.get(n.id)||Ko(n);if(n.variants.length>1){let f=document.createElement("div");f.className="renovation-choices",f.setAttribute("role","group"),f.setAttribute("aria-label",e.available);for(let E of n.variants){let U=document.createElement("button");U.type="button",U.className="variant-chip",U.dataset.variant=E.id,U.dataset.task=n.id,U.setAttribute("aria-pressed",String(h===E.id)),U.textContent=e[E.label],f.appendChild(U)}c.appendChild(f)}let d=document.createElement("button");return d.type="button",d.className="renovate-button",d.dataset.renovate=n.id,d.textContent=`${e.renovate} \xB7 ${n.cost} \u2605`,c.appendChild(d),i.appendChild(c),i.addEventListener("toggle",()=>{i.open?Qs.add(n.id):Qs.delete(n.id),r.setAttribute("aria-expanded",String(i.open))}),i}function tf(n){let e=rn.querySelector("#taskList"),t=Xo(Ue.activeScene);e.replaceChildren();for(let i of t)e.appendChild(rx(i,n))}function Hh(n,e){let t=gd(e).map(r=>`
    <button class="decoration-choice" type="button" data-place-decoration="${r.id}" aria-label="${n[r.label]}">
      <img src="${r.asset}" alt="" draggable="false"><span>${n[r.label]}</span>
    </button>`).join(""),i=e==="villa"&&Ue.villaRoom==="living"?`
    <div class="wallpaper-tools" role="group" aria-label="${n.wallpaperTool}">
      <strong>${n.wallpaperTool}</strong>
      <button class="wallpaper-choice${hn?.type==="wallpaper"&&hn.variant==="sage"?" is-selected":""}" type="button" data-place-wallpaper="sage" aria-pressed="${hn?.type==="wallpaper"&&hn.variant==="sage"}">${n.wallpaperSage}</button>
      <button class="wallpaper-choice${hn?.type==="wallpaper"&&hn.variant==="rose"?" is-selected":""}" type="button" data-place-wallpaper="rose" aria-pressed="${hn?.type==="wallpaper"&&hn.variant==="rose"}">${n.wallpaperRose}</button>
    </div>`:"";return`<section class="placement-tools" aria-labelledby="placementHeading">
    <h3 id="placementHeading">${n.decorHeading}</h3>
    <p class="placement-help" data-placement-help>${hn?.type==="wallpaper"?n.wallpaperHint:n.decorHelp}</p>
    ${i}
    <div class="decoration-tray">${t}</div>
  </section>`}function sx(n,e){Jr?.destroy(),Jr=null,Yr?.destroy(),Yr=null;let t=Tt.find(({id:r})=>r===Ue.villaRoom)||Tt[0];rn.innerHTML=`
    <section class="renovation-fullscreen${Bi?" is-tasks-collapsed":""}" role="dialog" aria-modal="true" aria-labelledby="fullscreenTitle">
      <div id="fullscreenSceneCanvas" class="fullscreen-scene-canvas"></div>
      <header class="fullscreen-topbar">
        <div class="fullscreen-topline">
          <button class="fullscreen-back" type="button" data-exit-fullscreen aria-label="${n.backToEstate}"><span aria-hidden="true">\u2039</span><small>${n.backToEstate}</small></button>
          <div class="fullscreen-title-block"><p class="fullscreen-kicker">${n.title}</p><h1 id="fullscreenTitle">${e?n.gardenScene:n[t.title]}</h1></div>
          <div class="fullscreen-stars" aria-label="${n.stars}: ${Ue.stars}"><span aria-hidden="true">\u2605</span><strong>${Ue.stars}</strong></div>
        </div>
        <div class="fullscreen-area-tabs" role="group" aria-label="${n.sceneGarden} / ${n.sceneVilla}">
          <button type="button" data-scene="garden" aria-pressed="${e}">${n.garden}</button>
          <button type="button" data-scene="villa" aria-pressed="${!e}">${n.villa}</button>
        </div>
      </header>
      <section class="fullscreen-task-panel${Bi?" is-collapsed":""}" aria-label="${e?n.gardenTasks:n.villaTasks}">
        <button class="fullscreen-panel-toggle" type="button" data-toggle-task-panel aria-controls="fullscreen-task-content" aria-expanded="${!Bi}"><span aria-hidden="true">${Bi?"\u2303":"\u2304"}</span>${Bi?n.openTasks:n.closeTasks}</button>
        <div class="fullscreen-task-content" id="fullscreen-task-content"${Bi?" hidden":""}>
          <div class="renovation-heading"><div><p class="section-kicker">${e?n.gardenTasks:n.villaTasks}</p><h2 id="taskHeading">${n.taskHeading}</h2></div><span class="star-reminder">\u2605 ${Ue.stars}</span></div>
          <p class="task-hint">${n.taskHint}</p>
          <div class="task-list" id="taskList"></div>
          ${Hh(n,Ue.activeScene)}
        </div>
      </section>
      <div class="game-toast" id="gameToast" role="status" aria-live="polite" aria-atomic="true"></div>
    </section>`,vo(rn.querySelector("#fullscreenSceneCanvas"),Ue,Ue.language);let i=rn.querySelector(".fullscreen-scene-canvas .diorama");if(i)if(yi?.destroy(),yi=null,Ql=null,Ue.activeScene==="villa"){let s=i.querySelector(".villa-explorer-host");Jr=Yh(s,Ue,{activePlacement:hn,labels:{scene:n.villaWalkScene,hint:n.villaWalkHint,joystick:n.villaWalkJoystick,unavailable:n.villa3dUnavailable},onRoomChange(a){Ue.villaRoom=$i(a);let o=Tt.find(({id:p})=>p===Ue.villaRoom)||Tt[0],l=rn.querySelector("#fullscreenTitle");l&&(l.textContent=n[o.title]),i.dataset.villaRoom=Ue.villaRoom,i.setAttribute("aria-label",`${n[o.title]} \u2013 ${n.villaAlt}`),i.classList.remove(...Tt.map(({id:p})=>`villa-room-${p}`)),i.classList.add(`villa-room-${Ue.villaRoom}`);let c=rn.querySelector(".placement-tools");c&&(c.outerHTML=Hh(n,"villa")),mn()},onWalkChange(a){Ue.villaWalk=Es(a,Ue.villaRoom,Ue),mn()},onDecorationMove(a){let o=Ue.decorations.villa.find(({instance:l})=>l===a.instance);o&&Object.assign(o,{x:a.x,y:a.y,room:a.room}),mn()},onWallpaperAtWall:ax})}else{let s=i.querySelector(".garden-explorer-host");Yr=Gh(s,Ue,{labels:{scene:n.gardenWalkScene,hint:n.gardenWalkHint,joystick:n.gardenWalkJoystick,unavailable:n.garden3dUnavailable},onWalkChange(a){Ue.gardenWalk=Ds(a,Ue.gardenLocation,Ue),mn()},onDecorationMove(a){let o=Ue.decorations.garden.find(({instance:l})=>l===a.instance);o&&Object.assign(o,{x:a.x,y:a.y}),mn()}})}tf(n)}function zh(n,e,t){let i=n.dataset.instance,r=n.dataset.decorationKey,s=e==="garden"&&i==="renovation-shed"&&r==="shed";if(!i||!Ts(r,e)&&!s)return;let a=Ue.decorations[e].find(l=>l.instance===i),o=e==="villa"?Ue.villaRoom:void 0;a?Object.assign(a,t,o?{room:o}:{}):Ue.decorations[e].push({instance:i,key:r,x:t.x,y:t.y,...o?{room:o}:{}}),mn()}function ax(n){let e=Ue.renovations.wallpaper;return!e&&!Vo(Ue,"wallpaper",n)?(Li(xn(Ue.language).notEnough),!1):(e&&(e.variant=n),hn=null,mn(),an(),Li(xn(Ue.language).wallpaperPlaced),!0)}function an(){if(!rn)return;!oi&&yi&&(yi.destroy(),yi=null,Ql=null),!oi&&Jr&&(Jr.destroy(),Jr=null),!oi&&Yr&&(Yr.destroy(),Yr=null);let n=xn(Ue.language),e=Ue.activeScene==="garden",t=Tt.find(({id:i})=>i===Ue.villaRoom)||Tt[0];if(oi){document.body.classList.add("is-renovation-fullscreen"),sx(n,e);return}document.body.classList.remove("is-renovation-fullscreen"),rn.innerHTML=`
    <div class="app-shell">
      <header class="app-header">
        <span class="brand-mark" aria-hidden="true">\u273F</span>
        <div class="brand-copy"><p class="brand-kicker">${n.tagline}</p><h1>${n.title}</h1></div>
        <button class="language-button" id="languageButton" type="button" aria-label="${n.language}">${Ue.language==="de"?"DE":"PT"}</button>
      </header>
      <section class="status-strip" aria-label="${n.level}, ${n.stars}">
        <div class="status-group">
          <div class="status-pill level-pill"><span class="status-symbol" aria-hidden="true">\u273F</span><span><small>${n.level}</small><strong>${Ue.puzzleLevel}</strong></span></div>
          <div class="status-pill star-pill"><span class="status-symbol" aria-hidden="true">\u2605</span><span><small>${n.stars}</small><strong>${Ue.stars}</strong></span></div>
        </div>
        <button class="play-button" id="playMatch3" type="button"><span class="play-button-icon" aria-hidden="true">\u25C6</span><span><small>${n.nextPuzzle} ${Ue.puzzleLevel}</small><strong>${n.play}</strong></span><span class="play-arrow" aria-hidden="true">\u203A</span></button>
      </section>
      <main class="home-content">
        <section class="scene-card" aria-labelledby="sceneTitle">
          <div class="scene-heading">
            <div><p class="section-kicker">${e?n.garden:n.villa}</p><h2 id="sceneTitle">${e?n.gardenScene:n[t.title]}</h2></div>
            <div class="scene-tabs" role="group" aria-label="${n.sceneGarden} / ${n.sceneVilla}">
              <button type="button" data-scene="garden" aria-pressed="${e}">${n.garden}</button>
              <button type="button" data-scene="villa" aria-pressed="${!e}">${n.villa}</button>
            </div>
          </div>
          <div id="sceneCanvas" class="scene-canvas"></div>
          <div class="scene-preview-footer"><p class="scene-caption">${e?n.gardenCaption:n.villaCaption}</p><button id="openFullscreen" class="scene-open-button" type="button" data-open-fullscreen><span aria-hidden="true">\u26F6</span>${n.openRenovation}</button></div>
        </section>
        <section class="renovation-section" aria-labelledby="taskHeading">
          <div class="renovation-heading"><div><p class="section-kicker">${e?n.gardenTasks:n.villaTasks}</p><h2 id="taskHeading">${n.taskHeading}</h2></div><span class="star-reminder">\u2605 ${Ue.stars}</span></div>
          <p class="task-hint">${n.taskHint}</p>
          <div class="task-list" id="taskList"></div>
        </section>
      </main>
      <nav class="bottom-nav" aria-label="${n.title}">
        <button type="button" data-nav="garden" class="${e?"is-active":""}" aria-current="${e?"page":"false"}"><span aria-hidden="true">\u273F</span><small>${n.garden}</small></button>
        <button type="button" data-nav="villa" class="${e?"":"is-active"}" aria-current="${e?"false":"page"}"><span aria-hidden="true">\u2302</span><small>${n.villa}</small></button>
        <button type="button" data-nav="puzzle"><span aria-hidden="true">\u25C6</span><small>${n.puzzle}</small></button>
      </nav>
      <div class="game-toast" id="gameToast" role="status" aria-live="polite" aria-atomic="true"></div>
    </div>`,vo(rn.querySelector("#sceneCanvas"),Ue,Ue.language),tf(n)}function ef(){gs||(Dl.hidden=!1,gs=Ud(Dl,{level:Ue.puzzleLevel,language:Ue.language,extraTools:!!Ue.renovations.shed,onReward({nextLevel:n}){Ue.stars+=1,Ue.puzzleLevel=n,mn(),an(),Li(xn(Ue.language).reward)},onBack(){gs?.destroy(),gs=null,Dl.hidden=!0,an()}}))}rn.addEventListener("click",n=>{if(n.target.closest("[data-exit-fullscreen]")){oi=!1,an(),rn.querySelector("#openFullscreen")?.focus({preventScroll:!0});return}if(n.target.closest("[data-toggle-task-panel]")){Bi=!Bi,an(),rn.querySelector("[data-toggle-task-panel]")?.focus({preventScroll:!0});return}if(n.target.closest("[data-open-fullscreen]")){oi=!0,an(),rn.querySelector("[data-exit-fullscreen]")?.focus({preventScroll:!0});return}if(n.target.closest("#languageButton")){Ue.language=Ue.language==="de"?"pt-BR":"de",mn(),an(),gs?.setLanguage(Ue.language);return}let s=n.target.closest("[data-scene], [data-nav]");if(s){let h=s.dataset.scene||s.dataset.nav;if(h==="puzzle"){ef();return}(h==="garden"||h==="villa")&&(Ue.activeScene=h,h==="villa"&&(Ue.scenePan.villa={...Ue.villaRoomPan[Ue.villaRoom]},Ue.sceneZoom.villa=Ue.villaRoomZoom[Ue.villaRoom]),s.matches("[data-nav]")&&(oi=!0),mn(),an());return}let a=n.target.closest("[data-place-wallpaper]");if(a){hn={type:"wallpaper",variant:a.dataset.placeWallpaper},an();return}let o=n.target.closest("[data-place-decoration]");if(o){let h=Ts(o.dataset.placeDecoration,Ue.activeScene);if(!h)return;if(Ue.decorations[Ue.activeScene].length>=60){Li(xn(Ue.language).decorLimit);return}let d=Ue.decorations[Ue.activeScene].length%5*3;Ue.decorations[Ue.activeScene].push({instance:`placed-${h.id}-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,key:h.id,x:50+d,y:Ue.activeScene==="garden"?62-d:76-d,...Ue.activeScene==="villa"?{room:Ue.villaRoom}:{}}),hn=null,mn(),an(),Li(xn(Ue.language).decorAdded);return}if(n.target.closest("#playMatch3")){ef();return}let c=n.target.closest("[data-variant][data-task]");if(c){Mo.set(c.dataset.task,c.dataset.variant),Qs.add(c.dataset.task),an();return}let p=n.target.closest("[data-renovate]");if(p){let h=p.dataset.renovate,d=Xo(Ue.activeScene).find(E=>E.id===h);if(!d)return;let f=Mo.get(d.id)||Ko(d);if(!Vo(Ue,d.id,f)){Li(xn(Ue.language).notEnough);return}Mo.delete(h),Qs.delete(h),mn(),an(),Li(xn(Ue.language).renovated)}});rn.addEventListener("keydown",n=>{let e=n.target.closest?.('[data-scene-movable="true"]');if(!e||!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.key))return;if(n.preventDefault(),yi&&e.dataset.panoramaX!==void 0){let o={x:Pn(Number(e.dataset.panoramaX)+(n.key==="ArrowLeft"?-1:n.key==="ArrowRight"?1:0)*(n.shiftKey?5:1)),y:Pn(Number(e.dataset.panoramaY)+(n.key==="ArrowUp"?-1:n.key==="ArrowDown"?1:0)*(n.shiftKey?5:1))};e.dataset.panoramaX=String(o.x),e.dataset.panoramaY=String(o.y),zh(e,Ue.activeScene,o),Ql?.(yi.getView(),yi.getZoom());return}let t=e.closest(".diorama").getBoundingClientRect(),i=Number.parseFloat(e.style.left)||50,r=Number.parseFloat(e.style.top)||50,s=n.shiftKey?5:1,a={x:Pn(i+(n.key==="ArrowLeft"?-s:n.key==="ArrowRight"?s:0)),y:Pn(r+(n.key==="ArrowUp"?-s:n.key==="ArrowDown"?s:0))};Object.assign(e.style,{left:`${a.x}%`,top:`${a.y}%`,right:"auto",bottom:"auto",transform:"translate(-50%, -50%)"}),zh(e,Ue.activeScene,a)});window.addEventListener("keydown",n=>{n.key!=="Escape"||!oi||(oi=!1,an())});an();
