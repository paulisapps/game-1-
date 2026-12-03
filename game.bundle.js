var Cl="./assets/cherry-tree-F6YA226U.png";var Ml="./assets/oak-tree-VFVKNRRU.png";var Jl="./assets/flower-bed-S3HWMGBP.png";var Yl="./assets/sunflower-LA3IXK7S.png";var Al="./assets/bush-GEZ546FJ.png";var ql="./assets/sofa-TR3IZHCV.png";var Xl="./assets/fireplace-VDWKWUGC.png";var Fl="./assets/window-frame-GDXZ25FO.png";var Vl="./assets/curtains-PW5O3PFU.png";var Kl="./assets/rug-round-PUXJZKZM.png";var _l="./assets/shovel-G67SGGYW.png";var vl="./assets/watering-can-KJZN5NWN.png";var jl="./assets/garden-fullscreen-LNJS26CS.jpg";var Gl="./assets/villa-fullscreen-IBZ635Y4.jpg";var Wl="./assets/villa-hall-optimized-54KN6FV7.jpg";var Zl="./assets/villa-kitchen-optimized-TUTVKTAR.jpg";var Nl="./assets/villa-bedroom-optimized-T6LOLTCQ.jpg";var wl="./assets/villa-living-360-KOY7CL2A.jpg";var kl="./assets/villa-living-side-BOZW23LI.jpg";var Il="./assets/garden-360-FJIWN4GN.jpg";var $l="./assets/garden-fountain-view-OPBQZ5NW.jpg";var Ol="./assets/garden-terrace-view-WIU3IAHI.jpg";var Hl="./assets/villa-hall-360-AD3U6SSZ.jpg";var zl="./assets/villa-kitchen-360-BHNIR75L.jpg";var ed="./assets/villa-bedroom-360-BEWEQTSE.jpg";var td="./assets/oak-tree-X4JLBKDJ.webp";var nd="./assets/cherry-tree-33BF6BDO.webp";var id="./assets/wildflower-bed-PCKQ2MUY.webp";var rd="./assets/sunflower-bed-MY4YI6UL.webp";var sd="./assets/garden-bench-ZLW3LWCJ.webp";var ad="./assets/garden-fountain-JNEHR6KW.webp";var od="./assets/villa-sofa-5XEABJOV.webp";var cd="./assets/villa-fireplace-ZARY7K2P.webp";var ke=Object.freeze({cherryTree:Cl,oakTree:Ml,flowerBed:Jl,sunflower:Yl,bush:Al,sofa:ql,fireplace:Xl,windowFrame:Fl,curtains:Vl,rugRound:Kl,shovel:_l,wateringCan:vl,gardenScene:jl,villaScene:Gl,villaHall:Wl,villaKitchen:Zl,villaBedroom:Nl,villaLiving360:wl,villaLivingSide:kl,garden360:Il,gardenFountainView:$l,gardenTerraceView:Ol,villaHall360:Hl,villaKitchen360:zl,villaBedroom360:ed,renovatedOak:td,renovatedCherry:nd,renovatedWildflowers:id,renovatedSunflowers:rd,renovatedBench:sd,renovatedFountain:ad,renovatedSofa:od,renovatedFireplace:cd});var rt=8,ld=20,go=["Red","Blue","Green","Yellow","Purple"],dd={de:{Red:"Rot",Blue:"Blau",Green:"Gr\xFCn",Yellow:"Gelb",Purple:"Lila"},"pt-BR":{Red:"Vermelho",Blue:"Azul",Green:"Verde",Yellow:"Amarelo",Purple:"Roxo"}},pd=["Red","Blue","Green","Yellow","Purple"],Yf={row:"\u2194",column:"\u2195",bomb:"\u273F",rainbow:"\u2727"},hd=[["Green","Green","Blue","Blue","Yellow","Blue","Purple","Yellow"],["Yellow","Purple","Blue","Yellow","Blue","Red","Green","Red"],["Purple","Yellow","Yellow","Purple","Blue","Purple","Purple","Yellow"],["Red","Green","Green","Blue","Green","Red","Yellow","Green"],["Blue","Yellow","Purple","Purple","Blue","Red","Red","Purple"],["Blue","Red","Yellow","Purple","Yellow","Purple","Purple","Green"],["Yellow","Purple","Purple","Green","Yellow","Purple","Purple","Red"],["Purple","Red","Red","Green","Red","Green","Yellow","Purple"]],ft={de:{levelLabel:"Level",title:"Edelstein-Garten",instructionsTitle:"Spielregeln & Tipp",subtitle:"Vierer, F\xFCnfer und Ecken formen Spezialsteine. Tausche benachbarte Steine per Tipp oder Wisch.",back:"Zur\xFCck",moves:"Z\xFCge",goal:"Ziel",collected:"Gesammelt",hint:"W\xE4hle zwei benachbarte Steine zum Tauschen.",selected:(n,e,t)=>`${n}, Reihe ${e}, Spalte ${t} ausgew\xE4hlt. W\xE4hle einen benachbarten Stein.`,invalid:"Dort entsteht keine Reihe \u2013 der Tausch wurde zur\xFCckgesetzt.",win:"Wunderbar! Das Gartenziel ist erreicht!",lose:"Keine Z\xFCge mehr. Versuche es noch einmal!",colors:dd.de,powersTitle:"Spezialsteine",boostersTitle:"Garten-Booster",powerNames:{row:"Zeilenrakete",column:"Spaltenrakete",bomb:"Blumenbombe",rainbow:"Regenbogenstein"},powerHints:{row:"r\xE4umt eine ganze Zeile",column:"r\xE4umt eine ganze Spalte",bomb:"r\xE4umt das Feld rundherum",rainbow:"r\xE4umt Steine einer Farbe"},shovel:"Gartenschaufel",watering:"Gie\xDFkanne",uses:n=>`${n} \xFCbrig`,shovelReady:"Schaufel: Tippe ein Feld zum Entfernen.",wateringReady:"Gie\xDFkanne: Tippe ein Feld f\xFCr eine 3\xD73-Fl\xE4che.",shovelUsed:"Ein Stein wurde mit der Schaufel entfernt.",wateringUsed:"Die Gie\xDFkanne hat ein 3\xD73-Feld freiger\xE4umt.",boosterCancel:"Booster abgew\xE4hlt. W\xE4hle zwei benachbarte Steine.",specialCreated:n=>`${n} gebildet! Beim Ausl\xF6sen kann sie weitere Steine mitrei\xDFen.`,specialActivated:"Spezialstein ausgel\xF6st \u2013 die Kettenreaktion l\xE4uft!",noMovesBoosters:"Keine Z\xFCge mehr \u2013 setze deine verbleibenden Booster ein!",continueGarden:"Zur\xFCck zum Garten",retry:"Noch einmal spielen"},"pt-BR":{levelLabel:"N\xEDvel",title:"Jardim de Gemas",instructionsTitle:"Como jogar",subtitle:"Sequ\xEAncias de 4, 5 e cruzamentos criam gemas especiais. Toque ou deslize para trocar pedras vizinhas.",back:"Voltar",moves:"Jogadas",goal:"Meta",collected:"Coletadas",hint:"Escolha duas pedras vizinhas para trocar.",selected:(n,e,t)=>`${n}, linha ${e}, coluna ${t} selecionada. Escolha uma pedra vizinha.`,invalid:"Essa troca n\xE3o formou uma sequ\xEAncia e foi desfeita.",win:"Maravilha! Voc\xEA alcan\xE7ou a meta do jardim!",lose:"As jogadas acabaram. Tente novamente!",colors:dd["pt-BR"],powersTitle:"Gemas especiais",boostersTitle:"Impulsos do jardim",powerNames:{row:"Foguete horizontal",column:"Foguete vertical",bomb:"Bomba de flores",rainbow:"Gema arco-\xEDris"},powerHints:{row:"limpa uma linha inteira",column:"limpa uma coluna inteira",bomb:"limpa as pedras ao redor",rainbow:"limpa pedras de uma cor"},shovel:"P\xE1 de jardim",watering:"Regador",uses:n=>`${n} restante(s)`,shovelReady:"P\xE1: toque em uma pedra para remov\xEA-la.",wateringReady:"Regador: toque em uma pedra para limpar 3\xD73.",shovelUsed:"Uma pedra foi removida com a p\xE1.",wateringUsed:"O regador limpou uma \xE1rea de 3\xD73.",boosterCancel:"Impulso cancelado. Escolha duas pedras vizinhas.",specialCreated:n=>`${n} criada! Ao ativar, ela pode causar novas rea\xE7\xF5es.`,specialActivated:"Gema especial ativada \u2014 as rea\xE7\xF5es em cadeia come\xE7aram!",noMovesBoosters:"As jogadas acabaram \u2014 use os impulsos restantes!",continueGarden:"Voltar ao jardim",retry:"Jogar novamente"}};function Sr(n,e=null){return{color:n,special:e}}function Ln(n,e,t){return n[e]?.[t]?.color||null}function Kn(n,e){return`${n},${e}`}function xs(n){return n.split(",").map(Number)}function fd(){let n=Array.from({length:rt},()=>Array(rt).fill(null));for(let e=0;e<rt;e+=1)for(let t=0;t<rt;t+=1){let i=go.filter(r=>{let s=t>=2&&Ln(n,e,t-1)===r&&Ln(n,e,t-2)===r,a=e>=2&&Ln(n,e-1,t)===r&&Ln(n,e-2,t)===r;return!s&&!a});n[e][t]=Sr(i[Math.floor(Math.random()*i.length)])}return n}function Bo(n){let e=[];for(let t=0;t<rt;t+=1){let i=0;for(;i<rt;){let r=Ln(n,t,i),s=i+1;for(;s<rt&&r&&Ln(n,t,s)===r;)s+=1;r&&s-i>=3&&e.push({color:r,orientation:"row",cells:Array.from({length:s-i},(a,o)=>[t,i+o])}),i=s}}for(let t=0;t<rt;t+=1){let i=0;for(;i<rt;){let r=Ln(n,i,t),s=i+1;for(;s<rt&&r&&Ln(n,s,t)===r;)s+=1;r&&s-i>=3&&e.push({color:r,orientation:"column",cells:Array.from({length:s-i},(a,o)=>[i+o,t])}),i=s}}return e}function ud(n){let e=new Set;for(let t of n)for(let[i,r]of t.cells)e.add(Kn(i,r));return e}function bd(n){for(let e=0;e<rt;e+=1)for(let t=0;t<rt;t+=1)for(let[i,r]of[[0,1],[1,0]]){let s=e+i,a=t+r;if(s>=rt||a>=rt)continue;if(n[e][t]?.special||n[s][a]?.special)return!0;[n[e][t],n[s][a]]=[n[s][a],n[e][t]];let o=Bo(n).length>0;if([n[e][t],n[s][a]]=[n[s][a],n[e][t]],o)return!0}return!1}function Af(){let n=fd();for(let e=0;e<100&&!bd(n);e+=1)n=fd();return n}function qf(n,e,t=null,i=null){let r=ud(n);if(!r.size)return null;let s=[i,t].filter(Boolean).find(({row:p,col:h})=>r.has(Kn(p,h))),a=new Set,o=new Set;for(let p of n){let h=p.orientation==="row"?a:o;for(let[m,D]of p.cells)h.add(Kn(m,D))}let l=[...a].find(p=>o.has(p)),c,d=s;if(n.some(p=>p.cells.length>=5))c="rainbow";else if(l){c="bomb";let[p,h]=l.split(",").map(Number);d={row:p,col:h}}else{let p=n.find(h=>h.cells.length>=4);if(!p)return null;c=p.orientation}if(!d){let p=n.find(D=>D.cells.length>=5)||n.find(D=>D.cells.length>=4)||n[0],[h,m]=p.cells[Math.floor(p.cells.length/2)];d={row:h,col:m}}if(e[d.row][d.col]?.special){let p=[...r].map(xs).find(([h,m])=>!e[h][m]?.special);if(!p)return null;[d.row,d.col]=p}let f=e[d.row][d.col];return{...d,gem:Sr(f.color,c)}}function md(n,{level:e=1,language:t="de",extraTools:i=!1,onBack:r=()=>{},onReward:s=()=>{}}={}){if(!n||typeof n.appendChild!="function")throw new TypeError("mountMatch3 requires a DOM container.");let a=Math.max(1,Math.floor(Number(e)||1)),o=pd[Math.min(a-1,pd.length-1)],l=12+3*a,c=Object.hasOwn(ft,t)?t:"de",d=hd.map(N=>N.map(ae=>Sr(ae))),f=ld,p=0,h=null,m=!1,D=!1,u=!1,b=null,U={shovel:i?3:2,watering:i?2:1},y={...U},Q=document.createElement("section");Q.className="match3-overlay",Q.setAttribute("role","dialog"),Q.setAttribute("aria-modal","true"),Q.setAttribute("aria-labelledby",`match3-title-${Math.random().toString(36).slice(2)}`);let L=Q.getAttribute("aria-labelledby");Q.innerHTML=`
    <div class="match3-card">
      <header class="match3-header">
        <div class="match3-heading"><p class="match3-kicker"></p><h1 class="match3-title" id="${L}"></h1></div>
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
    </div>`,n.appendChild(Q);let g=N=>Q.querySelector(N);g(".match3-tool-shovel").src=ke.shovel,g(".match3-tool-watering").src=ke.wateringCan;let E=g(".match3-board"),S=g(".match3-hint"),A=g(".match3-moves-value"),R=g(".match3-collected-value"),Y=g(".match3-goal-value"),q=g(".match3-progress"),G=g(".match3-progress-fill"),T={shovel:g('[data-booster="shovel"]'),watering:g('[data-booster="watering"]')},K=[],j=null,_=!1;for(let N=0;N<rt;N+=1){let ae=document.createElement("div");ae.className="match3-row",ae.setAttribute("role","row");let le=[];for(let Le=0;Le<rt;Le+=1){let Ye=document.createElement("button");Ye.type="button",Ye.className="match3-tile",Ye.setAttribute("role","gridcell"),Ye.dataset.row=String(N),Ye.dataset.col=String(Le),Ye.setAttribute("aria-pressed","false"),Ye.innerHTML='<span class="match3-gem" aria-hidden="true"></span><span class="match3-power-icon" aria-hidden="true"></span>',Ye.addEventListener("click",()=>{if(_){_=!1;return}I(N,Le)}),Ye.addEventListener("keydown",Ge=>{let oe={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[Ge.key];if(oe){Ge.preventDefault();let Qe=(N+oe[0]+rt)%rt,We=(Le+oe[1]+rt)%rt;K[Qe][We].focus()}}),le.push(Ye),ae.appendChild(Ye)}K.push(le),E.appendChild(ae)}Q.addEventListener("pointerdown",N=>{let ae=N.target.closest?.(".match3-tile");!ae||j||(ae.setPointerCapture?.(N.pointerId),j={pointerId:N.pointerId,row:Number(ae.dataset.row),col:Number(ae.dataset.col),x:N.clientX,y:N.clientY})}),Q.addEventListener("pointerup",N=>{if(!j||j.pointerId!==N.pointerId)return;let ae=j;j=null;let le=N.clientX-ae.x,Le=N.clientY-ae.y;if(Math.max(Math.abs(le),Math.abs(Le))<18)return;let[Ye,Ge]=Math.abs(le)>=Math.abs(Le)?[0,Math.sign(le)]:[Math.sign(Le),0],z=ae.row+Ye,oe=ae.col+Ge;z<0||z>=rt||oe<0||oe>=rt||(_=!0,b?I(ae.row,ae.col):(h={row:ae.row,col:ae.col},I(z,oe)),window.setTimeout(()=>{_=!1},80))}),Q.addEventListener("pointercancel",N=>{j?.pointerId===N.pointerId&&(j=null)});function ie(N){return ft[c][N]}function Z(){let N=ft[c],ae={shovel:N.shovel,watering:N.watering};for(let le of["shovel","watering"]){let Le=T[le],Ye=y[le];Le.querySelector("b").textContent=ae[le],Le.querySelector("small").textContent=N.uses(Ye),Le.setAttribute("aria-label",`${ae[le]}: ${N.uses(Ye)}`),Le.title=le==="shovel"?N.shovelReady:N.wateringReady,Le.disabled=m||D||Ye<=0,Le.classList.toggle("is-armed",b===le)}Q.classList.toggle("match3-booster-armed",!!b)}function ee(){let N=ft[c];g(".match3-kicker").textContent=`${N.levelLabel} ${a}`,g(".match3-title").textContent=N.title,g(".match3-instructions-toggle").textContent=N.instructionsTitle,g(".match3-subtitle").textContent=N.subtitle,g(".match3-back").textContent=N.back,g(".match3-moves-label").textContent=N.moves,g(".match3-goal-label").textContent=N.goal,g(".match3-collected-label").textContent=N.collected,g(".match3-stats").setAttribute("aria-label",`${N.moves}, ${N.goal}, ${N.collected}`),E.setAttribute("aria-label",N.title),g(".match3-power-guide").setAttribute("aria-label",N.powersTitle),g(".match3-guide-title").textContent=N.powersTitle,g(".match3-booster-panel").setAttribute("aria-label",N.boostersTitle),g(".match3-booster-title").textContent=N.boostersTitle,D&&(g(".match3-result-button").textContent=Q.classList.contains("match3-won")?N.continueGarden:N.retry);let ae={row:"\u2194",column:"\u2195",bomb:"\u273F",rainbow:"\u2727"};g(".match3-power-list").replaceChildren();for(let le of["row","column","bomb","rainbow"]){let Le=document.createElement("span");Le.className=`match3-power-chip match3-power-chip-${le}`,Le.innerHTML=`<b aria-hidden="true">${ae[le]}</b><span><strong>${N.powerNames[le]}</strong><small>${N.powerHints[le]}</small></span>`,g(".match3-power-list").appendChild(Le)}g(".match3-target-gem").className=`match3-target-gem match3-gem-${o.toLowerCase()}`,Y.textContent=`${N.colors[o]} \xB7 ${l}`,!D&&!h&&!m&&!b&&(S.textContent=N.hint),De(),ne(),Z()}function ne(){A.textContent=String(f),R.textContent=`${Math.min(p,l)} / ${l}`,q.setAttribute("aria-valuenow",String(Math.min(p,l))),G.style.width=`${Math.min(100,p/l*100)}%`,Q.classList.toggle("match3-low-moves",f<=5)}function De(){for(let N=0;N<rt;N+=1)for(let ae=0;ae<rt;ae+=1){let le=K[N][ae],Le=d[N][ae],Ye=Le?.color||"Green",Ge=Le?.special||null;le.className=`match3-tile match3-gem-${Ye.toLowerCase()}${Ge?` match3-special match3-special-${Ge}`:""}`,le.disabled=m||D||!Le,le.setAttribute("aria-pressed",String(!!(h&&h.row===N&&h.col===ae)));let z=ft[c].colors[Ye],oe=Ge?`, ${ft[c].powerNames[Ge]}`:"";le.setAttribute("aria-label",`${z}${oe}, ${c==="de"?"Reihe":"linha"} ${N+1}, ${c==="de"?"Spalte":"coluna"} ${ae+1}`),le.querySelector(".match3-power-icon").textContent=Ge?Yf[Ge]:""}Z()}function Ke(N,ae){[d[N.row][N.col],d[ae.row][ae.col]]=[d[ae.row][ae.col],d[N.row][N.col]]}function I(N,ae){if(m||D||!d[N][ae])return;if(b){me(b,N,ae);return}if(f<=0){h=null,S.textContent=ft[c].noMovesBoosters,De();return}if(!h){h={row:N,col:ae},S.textContent=ft[c].selected(ft[c].colors[d[N][ae].color],N+1,ae+1),De();return}if(h.row===N&&h.col===ae){h=null,S.textContent=ft[c].hint,De();return}let le=h,Le={row:N,col:ae};if(Math.abs(le.row-N)+Math.abs(le.col-ae)!==1){h=Le,S.textContent=ft[c].selected(ft[c].colors[d[N][ae].color],N+1,ae+1),De();return}h=null,m=!0,Ke(le,Le),De(),window.setTimeout(()=>{if(u)return;let Ye=Bo(d),Ge=d[le.row][le.col],z=d[Le.row][Le.col],oe=Ge.special||z.special;if(!Ye.length&&!oe){Ke(le,Le),m=!1,S.textContent=ft[c].invalid,De();return}if(f-=1,ne(),oe){let Qe=Ge.special==="rainbow"?z.color:z.special==="rainbow"?Ge.color:null;S.textContent=ft[c].specialActivated,Pe({seedCells:[Kn(le.row,le.col),Kn(Le.row,Le.col)],triggerColor:Qe});return}Pe({preferredCells:[Le,le]})},150)}function me(N,ae,le){if(y[N]<=0)return;y[N]-=1,b=null,h=null,m=!0;let Le=ft[c];S.textContent=N==="shovel"?Le.shovelUsed:Le.wateringUsed,Z(),De();let Ye=[];if(N==="shovel")Ye.push(Kn(ae,le));else for(let Ge=Math.max(0,ae-1);Ge<=Math.min(rt-1,ae+1);Ge+=1)for(let z=Math.max(0,le-1);z<=Math.min(rt-1,le+1);z+=1)Ye.push(Kn(Ge,z));window.setTimeout(()=>{u||Pe({seedCells:Ye})},140)}function Be(N){m||D||y[N]<=0||(b=b===N?null:N,h=null,S.textContent=b?N==="shovel"?ft[c].shovelReady:ft[c].wateringReady:ft[c].boosterCancel,De(),Z())}function Je(N,ae=null){let le=new Set(N),Le=[...N],Ye=new Set,Ge=(z,oe)=>{if(z<0||z>=rt||oe<0||oe>=rt)return;let Qe=Kn(z,oe);le.has(Qe)||(le.add(Qe),Le.push(Qe))};for(;Le.length;){let z=Le.shift();if(Ye.has(z))continue;Ye.add(z);let[oe,Qe]=xs(z),We=d[oe]?.[Qe];if(We?.special){if(We.special==="row")for(let Fe=0;Fe<rt;Fe+=1)Ge(oe,Fe);else if(We.special==="column")for(let Fe=0;Fe<rt;Fe+=1)Ge(Fe,Qe);else if(We.special==="bomb")for(let Fe=oe-1;Fe<=oe+1;Fe+=1)for(let ct=Qe-1;ct<=Qe+1;ct+=1)Ge(Fe,ct);else if(We.special==="rainbow"){let Fe=ae||We.color;for(let ct=0;ct<rt;ct+=1)for(let J=0;J<rt;J+=1)Ln(d,ct,J)===Fe&&Ge(ct,J)}}}return le}function Pe({seedCells:N=[],protectedKey:ae=null,triggerColor:le=null,preferredCells:Le=[]}={}){if(u)return;let Ye=Bo(d),Ge=ae;if(!Ge){let Qe=qf(Ye,d,Le[0]||null,Le[1]||null);Qe&&(d[Qe.row][Qe.col]=Qe.gem,Ge=Kn(Qe.row,Qe.col),S.textContent=ft[c].specialCreated(ft[c].powerNames[Qe.gem.special]))}let z=new Set([...ud(Ye),...N]);if(Ge&&z.delete(Ge),!z.size){m=!1,De(),ne(),p>=l?_e(!0):f<=0?y.shovel+y.watering>0?S.textContent=ft[c].noMovesBoosters:_e(!1):bd(d)||(d=Af(),De(),S.textContent=ft[c].hint);return}let oe=Je([...z],le);for(let Qe of oe){let[We,Fe]=xs(Qe);Ln(d,We,Fe)===o&&(p+=1),K[We][Fe].classList.add("match3-clearing")}ne(),window.setTimeout(()=>{if(!u){for(let Qe of oe){let[We,Fe]=xs(Qe);d[We][Fe]=null}for(let Qe=0;Qe<rt;Qe+=1){let We=rt-1;for(let Fe=rt-1;Fe>=0;Fe-=1)d[Fe][Qe]!==null&&(d[We][Qe]=d[Fe][Qe],We-=1);for(;We>=0;)d[We][Qe]=Sr(go[Math.floor(Math.random()*go.length)]),We-=1}De(),window.setTimeout(()=>Pe(),180)}},220)}function _e(N){if(D||u)return;D=!0,m=!1,h=null,b=null,De(),S.textContent=N?ft[c].win:ft[c].lose,Q.classList.add(N?"match3-won":"match3-lost");let ae=g(".match3-result-button");ae.textContent=N?ft[c].continueGarden:ft[c].retry,ae.hidden=!1,N&&s({level:a,nextLevel:a+1})}g(".match3-back").addEventListener("click",()=>{D||u||(D=!0,r())}),g(".match3-result-button").addEventListener("click",()=>{if(!(u||!D)){if(Q.classList.contains("match3-won")){r();return}d=hd.map(N=>N.map(ae=>Sr(ae))),f=ld,p=0,h=null,m=!1,D=!1,b=null,y.shovel=U.shovel,y.watering=U.watering,Q.classList.remove("match3-won","match3-lost"),g(".match3-result-button").hidden=!0,S.textContent=ft[c].hint,De(),ne()}}),T.shovel.addEventListener("click",()=>Be("shovel")),T.watering.addEventListener("click",()=>Be("watering"));function mt(N){c=Object.hasOwn(ft,N)?N:"de",ee()}function Ae(){u||(u=!0,Q.remove())}return ee(),g(".match3-back").focus({preventScroll:!0}),{setLanguage:mt,destroy:Ae,getLevel:()=>a}}var Ps=Object.freeze({"garden-oak":{area:"garden",asset:ke.renovatedOak,label:"decorOak",className:"decor-oak"},"garden-cherry":{area:"garden",asset:ke.renovatedCherry,label:"decorCherry",className:"decor-cherry"},"garden-flowers":{area:"garden",asset:ke.renovatedWildflowers,label:"decorFlowers",className:"decor-flowers"},"garden-sunflowers":{area:"garden",asset:ke.renovatedSunflowers,label:"decorSunflowers",className:"decor-sunflowers"},"garden-bush":{area:"garden",asset:ke.bush,label:"decorBush",className:"decor-bush"},"garden-bench":{area:"garden",asset:ke.renovatedBench,label:"decorBench",className:"decor-bench"},"garden-fountain":{area:"garden",asset:ke.renovatedFountain,label:"decorFountain",className:"decor-fountain"},"villa-sofa":{area:"villa",asset:ke.sofa,label:"decorSofa",className:"decor-sofa"},"villa-rug":{area:"villa",asset:ke.rugRound,label:"decorRug",className:"decor-rug"},"villa-curtains":{area:"villa",asset:ke.curtains,label:"decorCurtains",className:"decor-curtains"},"villa-fireplace":{area:"villa",asset:ke.renovatedFireplace,label:"decorFireplace",className:"decor-fireplace"},"villa-plant":{area:"villa",asset:ke.flowerBed,label:"decorPlant",className:"decor-plant"},"villa-frame":{area:"villa",asset:ke.windowFrame,label:"decorFrame",className:"decor-frame"}});function Ed(n){return Object.entries(Ps).filter(([,e])=>e.area===n).map(([e,t])=>({id:e,...t}))}function Ds(n,e=null){let t=Ps[n];return!t||e&&t.area!==e?null:{id:n,...t}}var xd={de:{title:"Gertrudes Greinwald privater Garten",tagline:"Dein Zuhause. Deine Entscheidungen.",level:"Level",stars:"Sterne",nextPuzzle:"N\xE4chstes R\xE4tsel",play:"Match\u20113 spielen",garden:"Garten",villa:"Villa",puzzle:"R\xE4tsel",gardenScene:"Ein Garten voller neuer M\xF6glichkeiten",villaScene:"Ein Zimmer, das wieder aufbl\xFCht",gardenCaption:"Der Garten wartet auf Gertrudes n\xE4chsten Handgriff.",villaCaption:"Jede kleine Ver\xE4nderung macht das Haus ein St\xFCck mehr zu eurem.",taskHeading:"Was m\xF6chtest du ver\xE4ndern?",taskHint:"Tippe eine Aufgabe an, um Beschreibung und Auswahl zu \xF6ffnen.",gardenTasks:"Im Garten",villaTasks:"In der Villa",available:"Ausw\xE4hlen",renovate:"Renovieren",done:"Erledigt",cost:"Kosten",notEnough:"Daf\xFCr fehlen noch Sterne. Gewinne ein Match\u20113-Level und versuche es wieder.",renovated:"Das sieht schon viel gem\xFCtlicher aus.",reward:"Ein Stern f\xFCr dein Zuhause!",language:"Sprache wechseln",houseAlt:"Die helle Villa am Ende des Gartens",gardenAlt:"Realistisch illustrierter Garten mit Villa und freier Rasenfl\xE4che",villaAlt:"Realistisch illustriertes Wohnzimmer mit heller Tapete und Holzboden",pathTitle:"Den Gartenweg freilegen",pathDesc:"R\xE4ume die \xFCberwucherten Trittsteine frei.",pathMoss:"Moosstein",pathAmber:"Warmer Sandstein",flowersTitle:"Ein neues Blumenbeet anlegen",flowersDesc:"Such dir aus, was am Weg bl\xFChen soll.",flowersSunflower:"Sonnenblumen",flowersWild:"Wiesenblumen",treeTitle:"Einen Lieblingsbaum pflanzen",treeDesc:"Ein bl\xFChender Kirschbaum oder eine gr\xFCne Eiche?",treeCherry:"Kirschbl\xFCte",treeOak:"Alte Eiche",benchTitle:"Die Gartenbank auffrischen",benchDesc:"Ein neuer Anstrich f\xFCr den Lieblingsplatz.",benchOak:"Honigholz",benchSage:"Salbeigr\xFCn",fountainTitle:"Den Brunnen wieder in Gang bringen",fountainDesc:"Ein stiller Platz f\xFCr eine kleine Pause.",fountainBlue:"Klares Quellwasser",fountainRose:"Rosenmosaik",shedTitle:"Den Werkzeugschuppen herrichten",shedDesc:"Ein gut sortierter Schuppen bringt pro R\xE4tsel eine Schaufel und eine Gie\xDFkanne extra.",shedNeat:"Werkzeug sortieren",wallpaperTitle:"Eine neue Tapete w\xE4hlen",wallpaperDesc:"Gib dem Wohnzimmer eine frische, eigene Note.",wallpaperSage:"Salbeiblatt",wallpaperRose:"Rosenmuster",sofaTitle:"Das Sofa neu beziehen",sofaDesc:"Ein weicher Platz zum Lesen und Ausruhen.",sofaBlue:"Abendblau",sofaMoss:"Moosgr\xFCn",fireplaceTitle:"Den Kamin wieder w\xE4rmen",fireplaceDesc:"Ein knisterndes Feuer macht die Villa gleich wohnlicher.",fireplaceWarm:"Kaminfeuer",noRenovations:"Hier ist noch alles zu entdecken.",sceneGarden:"Gartenansicht",sceneVilla:"Wohnzimmeransicht",gardenLocations:"Garten erkunden",gardenLocationLawn:"Wiese",gardenLocationFountain:"Brunnen",gardenLocationTerrace:"Villa-Terrasse",villaRooms:"R\xE4ume der Villa",villaRoomLiving:"Wohnzimmer",villaRoomHall:"Flur",villaRoomKitchen:"K\xFCche",villaRoomBedroom:"Schlafzimmer",villaLocationGroup:"Standpunkte im Raum",villaLocationCenter:"Raummitte",villaLocationLivingSide:"Fensterseite",visitGarden:"Zum Garten",visitVilla:"In die Villa",retry:"Level erneut spielen",close:"Schlie\xDFen",openRenovation:"Im Vollbild renovieren",backToEstate:"Zur\xFCck zum Anwesen",closeTasks:"Aufgaben schlie\xDFen",openTasks:"Aufgaben \xF6ffnen",decorHeading:"M\xF6bel & Deko frei platzieren",decorHelp:"Tippe einen Gegenstand zum Einsetzen an und ziehe ihn an deinen Wunschplatz. Im Garten wischen; in der Villa mit dem Joystick gehen und durch Ziehen umsehen.",villaWalkScene:"Begehbare 3D-Villa",villaWalkHint:"Links mit dem Joystick gehen \xB7 Bild ziehen zum Umsehen \xB7 WASD/Pfeile am PC",villaWalkJoystick:"Bewegungs-Joystick f\xFCr die Villa",villa3dUnavailable:"3D ist auf diesem Ger\xE4t nicht verf\xFCgbar.",wallpaperTool:"Tapete direkt anbringen",wallpaperHint:"W\xE4hle ein Muster und tippe dann auf die Wand.",wallpaperPlaced:"Die Tapete wurde an der Wand angebracht.",decorAdded:"Gegenstand platziert. Ziehe ihn an deinen Wunschplatz.",decorLimit:"Hier k\xF6nnen h\xF6chstens 60 Deko-Gegenst\xE4nde stehen.",decorOak:"Eiche",decorCherry:"Kirschbaum",decorFlowers:"Wiesenblumen",decorSunflowers:"Sonnenblumen",decorBush:"Strauch",decorBench:"Gartenbank",decorFountain:"Brunnen",decorSofa:"Sofa",decorRug:"Teppich",decorCurtains:"Vorh\xE4nge",decorFireplace:"Kamin",decorPlant:"Blumentopf",decorFrame:"Wandbild"},"pt-BR":{title:"Jardim Particular de Gertrudes Greinwald",tagline:"Sua casa. Suas escolhas.",level:"N\xEDvel",stars:"Estrelas",nextPuzzle:"Pr\xF3ximo quebra-cabe\xE7a",play:"Jogar Match\u20113",garden:"Jardim",villa:"Vila",puzzle:"Desafio",gardenScene:"Um jardim cheio de novas possibilidades",villaScene:"Um c\xF4modo pronto para florescer",gardenCaption:"O jardim aguarda o pr\xF3ximo cuidado de Gertrudes.",villaCaption:"Cada mudan\xE7a deixa a casa ainda mais com a cara de voc\xEAs.",taskHeading:"O que voc\xEA quer transformar?",taskHint:"Toque em uma tarefa para ver a descri\xE7\xE3o e as op\xE7\xF5es.",gardenTasks:"No jardim",villaTasks:"Na vila",available:"Escolher",renovate:"Reformar",done:"Conclu\xEDdo",cost:"Custo",notEnough:"Ainda faltam estrelas. Ven\xE7a uma fase de Match\u20113 e tente novamente.",renovated:"A casa j\xE1 est\xE1 ficando mais aconchegante.",reward:"Uma estrela para sua casa!",language:"Trocar idioma",houseAlt:"A vila clara no fim do jardim",gardenAlt:"Jardim ilustrado com apar\xEAncia natural, uma vila e gramado aberto",villaAlt:"Sala ilustrada com apar\xEAncia natural, papel de parede claro e piso de madeira",pathTitle:"Revelar o caminho do jardim",pathDesc:"Liberte as pedras que cresceram entre as plantas.",pathMoss:"Pedra com musgo",pathAmber:"Pedra dourada",flowersTitle:"Criar um novo canteiro",flowersDesc:"Escolha o que vai florescer perto do caminho.",flowersSunflower:"Girass\xF3is",flowersWild:"Flores do campo",treeTitle:"Plantar uma \xE1rvore especial",treeDesc:"Uma cerejeira florida ou um carvalho verde?",treeCherry:"Cerejeira",treeOak:"Carvalho antigo",benchTitle:"Renovar o banco do jardim",benchDesc:"Uma nova cor para o lugar preferido.",benchOak:"Madeira mel",benchSage:"Verde s\xE1lvia",fountainTitle:"Fazer a fonte voltar a funcionar",fountainDesc:"Um cantinho tranquilo para uma pausa.",fountainBlue:"\xC1gua cristalina",fountainRose:"Mosaico de rosas",shedTitle:"Organizar o galp\xE3o de ferramentas",shedDesc:"Um galp\xE3o arrumado libera uma p\xE1 e um regador extras em cada fase.",shedNeat:"Organizar ferramentas",wallpaperTitle:"Escolher um papel de parede",wallpaperDesc:"D\xEA um toque novo e pessoal \xE0 sala.",wallpaperSage:"Folha de s\xE1lvia",wallpaperRose:"Estampa de rosas",sofaTitle:"Trocar o tecido do sof\xE1",sofaDesc:"Um lugar macio para ler e descansar.",sofaBlue:"Azul da noite",sofaMoss:"Verde musgo",fireplaceTitle:"Acender a lareira",fireplaceDesc:"Um fogo crepitante deixa a vila mais acolhedora.",fireplaceWarm:"Fogo aceso",noRenovations:"Ainda h\xE1 muito para descobrir por aqui.",sceneGarden:"Vista do jardim",sceneVilla:"Vista da sala",gardenLocations:"Explorar o jardim",gardenLocationLawn:"Gramado",gardenLocationFountain:"Fonte",gardenLocationTerrace:"Terra\xE7o da vila",villaRooms:"C\xF4modos da vila",villaRoomLiving:"Sala",villaRoomHall:"Hall",villaRoomKitchen:"Cozinha",villaRoomBedroom:"Quarto",villaLocationGroup:"Pontos no c\xF4modo",villaLocationCenter:"Centro",villaLocationLivingSide:"Lado da janela",visitGarden:"Ir ao jardim",visitVilla:"Entrar na vila",retry:"Jogar a fase novamente",close:"Fechar",openRenovation:"Reformar em tela cheia",backToEstate:"Voltar \xE0 propriedade",closeTasks:"Fechar tarefas",openTasks:"Abrir tarefas",decorHeading:"M\xF3veis e decora\xE7\xE3o",decorHelp:"Toque em um item para coloc\xE1-lo e arraste at\xE9 o local desejado. No jardim, deslize para olhar ao redor; na vila, mova com o joystick e arraste a imagem para olhar.",villaWalkScene:"Vila 3D explor\xE1vel",villaWalkHint:"Use o joystick \xE0 esquerda para andar \xB7 arraste a imagem para olhar \xB7 WASD/setas no computador",villaWalkJoystick:"Joystick de movimento da vila",villa3dUnavailable:"O 3D n\xE3o est\xE1 dispon\xEDvel neste dispositivo.",wallpaperTool:"Aplicar papel de parede",wallpaperHint:"Escolha um padr\xE3o e toque na parede.",wallpaperPlaced:"O papel de parede foi aplicado.",decorAdded:"Item colocado. Arraste at\xE9 o local desejado.",decorLimit:"\xC9 poss\xEDvel colocar at\xE9 60 itens de decora\xE7\xE3o nesta cena.",decorOak:"Carvalho",decorCherry:"Cerejeira",decorFlowers:"Flores do campo",decorSunflowers:"Girass\xF3is",decorBush:"Arbusto",decorBench:"Banco de jardim",decorFountain:"Fonte",decorSofa:"Sof\xE1",decorRug:"Tapete",decorCurtains:"Cortinas",decorFireplace:"Lareira",decorPlant:"Vaso de flores",decorFrame:"Quadro"}};function fn(n="de"){return xd[n]||xd.de}var Pd=[{id:"path",area:"garden",cost:1,title:"pathTitle",description:"pathDesc",variants:[{id:"moss",label:"pathMoss"},{id:"amber",label:"pathAmber"}]},{id:"flowers",area:"garden",cost:2,title:"flowersTitle",description:"flowersDesc",variants:[{id:"sunflower",label:"flowersSunflower"},{id:"wild",label:"flowersWild"}]},{id:"tree",area:"garden",cost:3,title:"treeTitle",description:"treeDesc",variants:[{id:"cherry",label:"treeCherry"},{id:"oak",label:"treeOak"}]},{id:"bench",area:"garden",cost:2,title:"benchTitle",description:"benchDesc",variants:[{id:"oak",label:"benchOak"},{id:"sage",label:"benchSage"}]},{id:"fountain",area:"garden",cost:3,title:"fountainTitle",description:"fountainDesc",variants:[{id:"blue",label:"fountainBlue"},{id:"rose",label:"fountainRose"}]},{id:"shed",area:"garden",cost:3,title:"shedTitle",description:"shedDesc",variants:[{id:"neat",label:"shedNeat"}]},{id:"wallpaper",area:"villa",cost:1,title:"wallpaperTitle",description:"wallpaperDesc",variants:[{id:"sage",label:"wallpaperSage"},{id:"rose",label:"wallpaperRose"}]},{id:"sofa",area:"villa",cost:2,title:"sofaTitle",description:"sofaDesc",variants:[{id:"blue",label:"sofaBlue"},{id:"moss",label:"sofaMoss"}]},{id:"fireplace",area:"villa",cost:2,title:"fireplaceTitle",description:"fireplaceDesc",variants:[{id:"warm",label:"fireplaceWarm"}]}];function Lo(n){return Pd.filter(e=>e.area===n)}function Xf(n){return Pd.find(e=>e.id===n)||null}function yo(n,e){return!!n.renovations?.[e]}function Vt(n,e,t=""){return n.renovations?.[e]?.variant||t}function Ro(n,e,t){let i=Xf(e);if(!i||yo(n,e)||n.stars<i.cost)return!1;let r=i.variants.find(s=>s.id===t)||i.variants[0];return n.stars-=i.cost,n.renovations[i.id]={variant:r.id},!0}function To(n){return n.variants[0]?.id||""}function vt(n){let e=Number(n);return Number.isFinite(e)?Math.min(2.6,Math.max(1,e)):1}function ni(n,e=.15){return Math.max(0,Math.abs(Number(e)||.15))+(vt(n)-1)*.7}function yt(n,e=50){let t=Number(n);return Number.isFinite(t)?Math.min(96,Math.max(4,t)):e}function Co(n,e,t){return!t||t.width<=0||t.height<=0?{x:50,y:50}:{x:yt((n-t.left)/t.width*100),y:yt((e-t.top)/t.height*100)}}function Dd(n,e,t,i,r,s=.15){let a=Math.max(1,Number(i)||1),o=Math.max(1,Number(r)||1),l=Math.max(0,Math.abs(Number(s)||.15)),c=Math.max(-l,Math.min(l,Number(n?.x)||0)),d=Math.max(-l,Math.min(l,Number(n?.y)||0));return{x:Math.max(-l,Math.min(l,c+e/a)),y:Math.max(-l,Math.min(l,d+t/o))}}function Bi(n={},e=.15){let t=Math.max(0,Math.abs(Number(e)||.15)),i=r=>{let s=Number(r);return Number.isFinite(s)?Math.max(-t,Math.min(t,s)):0};return{x:i(n.x),y:i(n.y)}}function Sd(n,e,t,i,r,s,a,o=.15){let l=Math.max(1,Number(s)||1),c=Math.max(1,Number(a)||1),d=vt(e),f=vt(t),p=Bi(n,ni(d,o)),h=(L,g)=>Number.isFinite(Number(L))?Number(L):g,m=h(i?.x,l/2),D=h(i?.y,c/2),u=h(r?.x,m),b=h(r?.y,D),U=(m-l/2-p.x*l)/d,y=(D-c/2-p.y*c)/d,Q={x:(u-l/2-U*f)/l,y:(b-c/2-y*f)/c};return{zoom:f,pan:Bi(Q,ni(f,o))}}var Ff=76,Ud=50,Vf=77.142857,Bd=Vf/50,_n=Math.PI/180,Qd=180/Math.PI,Jo=n=>(n%360+360)%360,Yo=(n,e,t)=>Math.max(e,Math.min(t,n));function nn(n={}){let e=Number(n?.yaw),t=Number(n?.pitch);return{yaw:Jo(Number.isFinite(e)?e:0),pitch:Yo(Number.isFinite(t)?t:0,-Ud,Ud)}}function Ur(n=1){return Ff/vt(n)}function Kf(n,e=1){let t=360/Ur(e);return(.5-Jo((Number(n)||0)+180)/360*t)/(1-t)*100}function Ao(n,e,t,i,r){let s=nn(n),a=Math.max(1,Number(i)||1),o=Math.max(1,Number(r)||1);return nn({yaw:s.yaw-(Number(e)||0)/a*180,pitch:s.pitch+(Number(t)||0)/o*110})}function Ld(n){let e=n.yaw*_n,t=n.pitch*_n,i=Math.sin(e),r=Math.cos(e),s=Math.sin(t),a=Math.cos(t);return{right:[r,0,-i],up:[-i*s,a,-r*s],forward:[i*a,s,r*a]}}var Mo=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];function qo(n,e,t,i,r=1){let s=Math.max(1,Number(t?.width)||1),a=Math.max(1,Number(t?.height)||1),o=(Number(n)-(Number(t?.left)||0))/s*2-1,l=1-(Number(e)-(Number(t?.top)||0))/a*2,c=Math.tan(Ur(r)*_n/2),d=[o*s/a*c,l*c,1],f=Math.hypot(...d)||1,p=d.map(b=>b/f),h=Ld(nn(i)),m=[0,1,2].map(b=>h.right[b]*p[0]+h.up[b]*p[1]+h.forward[b]*p[2]),D=Math.atan2(m[0],m[2])*Qd,u=Math.asin(Yo(m[1],-1,1))*Qd;return{x:yt(Jo(D+180)/360*100),y:yt(50-u/Bd)}}function _f(n,e,t,i,r){let s=Math.max(1,Number(i)||1),a=Math.max(1,Number(r)||1),o=yt(n?.x)/100,l=yt(n?.y)/100,c=(o*360-180)*_n,d=(50-l*100)*Bd*_n,f=Math.cos(d),p=[Math.sin(c)*f,Math.sin(d),Math.cos(c)*f],h=Ld(nn(e)),m={x:Mo(p,h.right),y:Mo(p,h.up),z:Mo(p,h.forward)};if(m.z<=.02)return null;let D=Math.tan(Ur(t)*_n/2),u=s/a,b=m.x/(m.z*D*u),U=m.y/(m.z*D);return{x:(b*.5+.5)*s,y:(1-(U*.5+.5))*a,scale:Yo(1/m.z,.35,2.2),visible:Math.abs(b)<=1.15&&Math.abs(U)<=1.15}}function yd(n,e,t,i="villa"){let r=Array.from(n.querySelectorAll(".scene-movable")),s=e.decorations?.[i]||[];for(let o of r){let l=s.find(p=>p.instance===o.dataset.instance),c=o.style.left.endsWith("%")?Number.parseFloat(o.style.left):Number.NaN,d=o.style.top.endsWith("%")?Number.parseFloat(o.style.top):Number.NaN,f=l?{x:l.x,y:l.y}:Number.isFinite(c)&&Number.isFinite(d)?{x:c,y:d}:{x:50,y:72};i==="villa"&&t==="living"&&o.dataset.instance==="renovation-sofa"&&!l&&(f={x:50,y:67}),i==="villa"&&t==="living"&&o.dataset.instance==="renovation-fireplace"&&!l&&(f={x:76,y:48}),o.dataset.panoramaX=String(yt(f.x)),o.dataset.panoramaY=String(yt(f.y)),o.style.right="auto",o.style.bottom="auto"}let a=i==="villa"?n.querySelector(".renovated-rug"):null;return a&&(a.dataset.panoramaX="50",a.dataset.panoramaY="82",a.style.right="auto",a.style.bottom="auto"),(o,l)=>{let c=n.getBoundingClientRect(),d=a?[...r,a]:r;for(let f of d){let p=_f({x:Number(f.dataset.panoramaX),y:Number(f.dataset.panoramaY)},o,l,c.width,c.height);if(!p||!p.visible){f.style.visibility="hidden";continue}f.style.visibility="visible",f.style.left=`${p.x}px`,f.style.top=`${p.y}px`,f.style.transform=`translate(-50%, -50%) scale(${p.scale})`}}}function gd(n,e,t){let i=n.createShader(e);if(n.shaderSource(i,t),n.compileShader(i),!n.getShaderParameter(i,n.COMPILE_STATUS)){let r=n.getShaderInfoLog(i);throw n.deleteShader(i),new Error(r||"Panorama-Shader konnte nicht erstellt werden.")}return i}var vf=`
attribute vec2 aPosition;
varying vec2 vScreen;
void main() {
  vScreen = aPosition;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,jf=`
precision mediump float;
uniform sampler2D uPanorama;
uniform float uAspect;
uniform float uYaw;
uniform float uPitch;
uniform float uFov;
uniform float uWallpaper;
varying vec2 vScreen;
const float PI = 3.14159265358979323846;
const float LATITUDE_LIMIT = 1.3463968515;
void main() {
  float tangent = tan(uFov * 0.5);
  vec3 ray = normalize(vec3(vScreen.x * uAspect * tangent, vScreen.y * tangent, 1.0));
  float sy = sin(uYaw);
  float cy = cos(uYaw);
  float sp = sin(uPitch);
  float cp = cos(uPitch);
  vec3 right = vec3(cy, 0.0, -sy);
  vec3 up = vec3(-sy * sp, cp, -cy * sp);
  vec3 forward = vec3(sy * cp, sp, cy * cp);
  vec3 world = normalize(right * ray.x + up * ray.y + forward * ray.z);
  float u = fract(atan(world.x, world.z) / (2.0 * PI) + 0.5);
  float v = clamp(0.5 + asin(clamp(world.y, -1.0, 1.0)) / (2.0 * LATITUDE_LIMIT), 0.002, 0.998);
  vec4 color = texture2D(uPanorama, vec2(u, v));
  if (uWallpaper > 0.5) {
    vec3 tint = uWallpaper < 1.5 ? vec3(0.77, 0.91, 0.70) : vec3(1.0, 0.78, 0.76);
    float wallBand = 1.0 - smoothstep(0.28, 0.66, abs(world.y));
    color.rgb = mix(color.rgb, color.rgb * tint, wallBand * 0.38);
  }
  gl_FragColor = color;
}`;function Rd(n,e,t={},i=1,r=""){let s=nn(t),a=vt(i),o=r,l=n.parentElement,c=n.getContext("webgl",{alpha:!1,antialias:!1,powerPreference:"low-power"}),d=null,f=e,p=0,h=()=>{},m=()=>{},D=!1,u,b=()=>{},U=()=>o==="sage"?1:o==="rose"?2:0,y=()=>{if(!D||!d||!d.complete||!d.naturalWidth)return;let R=Kf(s.yaw,a),Y=`${Math.round(360/Ur(a)*100)}% auto`;l.style.backgroundImage=`url("${f}")`,l.style.backgroundSize=Y,l.style.backgroundPosition=`${R}% ${50+s.pitch/180*100}%`,l.style.backgroundRepeat="repeat-x"};try{if(!c)throw new Error("WebGL ist nicht verf\xFCgbar.");let R=c.createProgram();if(c.attachShader(R,gd(c,c.VERTEX_SHADER,vf)),c.attachShader(R,gd(c,c.FRAGMENT_SHADER,jf)),c.linkProgram(R),!c.getProgramParameter(R,c.LINK_STATUS))throw new Error(c.getProgramInfoLog(R)||"Panorama-Programm konnte nicht verkn\xFCpft werden.");c.useProgram(R);let Y=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,Y),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),c.STATIC_DRAW);let q=c.getAttribLocation(R,"aPosition");c.enableVertexAttribArray(q),c.vertexAttribPointer(q,2,c.FLOAT,!1,0,0);let G=c.createTexture();c.bindTexture(c.TEXTURE_2D,G),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE);let T={aspect:c.getUniformLocation(R,"uAspect"),yaw:c.getUniformLocation(R,"uYaw"),pitch:c.getUniformLocation(R,"uPitch"),fov:c.getUniformLocation(R,"uFov"),wallpaper:c.getUniformLocation(R,"uWallpaper"),panorama:c.getUniformLocation(R,"uPanorama")};m=()=>{c.bindTexture(c.TEXTURE_2D,G),c.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,!0),c.texImage2D(c.TEXTURE_2D,0,c.RGB,c.RGB,c.UNSIGNED_BYTE,d)},h=()=>{if(!d||!d.complete||!d.naturalWidth||!n.isConnected)return;let K=n.getBoundingClientRect(),j=Math.min(window.devicePixelRatio||1,1.5),_=Math.max(1,Math.round(K.width*j)),ie=Math.max(1,Math.round(K.height*j));(n.width!==_||n.height!==ie)&&(n.width=_,n.height=ie),c.viewport(0,0,_,ie),c.useProgram(R),c.uniform1f(T.aspect,_/ie),c.uniform1f(T.yaw,s.yaw*_n),c.uniform1f(T.pitch,s.pitch*_n),c.uniform1f(T.fov,Ur(a)*_n),c.uniform1f(T.wallpaper,U()),c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,G),c.uniform1i(T.panorama,0),c.drawArrays(c.TRIANGLES,0,6)}}catch{D=!0,n.style.display="none",l.classList.add("panorama-fallback")}typeof ResizeObserver=="function"&&(u=new ResizeObserver(()=>{h(),y(),b()}),u.observe(l));let Q=(R,Y,q,G=!1)=>{let T=++p;G&&l.classList.add("is-traveling");let K=new Image;K.onload=()=>{T===p&&(d=K,f=R,s=nn(Y),a=vt(q),D||m(),h(),y(),b(),l.classList.remove("is-traveling"))},K.onerror=()=>{T===p&&l.classList.remove("is-traveling")},K.src=R};Q(e,s,a);let L=(R,Y=a)=>{s=nn(R),a=vt(Y),h(),y()};return{setView:L,setSource:(R,Y=s,q=a)=>{if(!(typeof R!="string"||!R)){if(R===f&&d?.complete){p+=1,l.classList.remove("is-traveling"),L(Y,q);return}Q(R,Y,q,!0)}},setWallpaper:R=>{o=R,h()},setResizeHandler:R=>{b=typeof R=="function"?R:()=>{}},getView:()=>({...s}),getZoom:()=>a,destroy:()=>{p+=1,u?.disconnect(),l.classList.remove("is-traveling")}}}var gt=Object.freeze([{id:"living",title:"villaRoomLiving",art:"villaScene",panorama:"villaLiving360"},{id:"hall",title:"villaRoomHall",art:"villaHall",panorama:"villaHall360"},{id:"kitchen",title:"villaRoomKitchen",art:"villaKitchen",panorama:"villaKitchen360"},{id:"bedroom",title:"villaRoomBedroom",art:"villaBedroom",panorama:"villaBedroom360"}]),Gf=new Set(gt.map(({id:n})=>n));function Fi(n){return Gf.has(n)?n:"living"}function Td(n={}){return Object.fromEntries(gt.map(({id:e})=>[e,nn(n?.[e])]))}function Cd(n={},e=1){return Object.fromEntries(gt.map(({id:t})=>[t,vt(n?.[t]??(t==="living"?e:1))]))}function Md(n={},e={},t={}){return Object.fromEntries(gt.map(({id:i})=>[i,Bi(n?.[i]??(i==="living"?e:{}),ni(t?.[i],.42))]))}function Qr(n){return Fi(n)}function Jd(n,e,t=""){let i=document.createElement("img");return i.className=n,i.src=e,i.alt=t,i.draggable=!1,i.decoding="async",i}function Vi(n,e,t,i=""){let r=Jd(e,t,i);return n.appendChild(r),r}function Wf(n,e,t){return n.decorations?.[e]?.find(i=>i.instance===t)||null}function Xo(n,e,t,i,r,s=null,a=i){n.classList.add("scene-movable"),n.dataset.sceneMovable="true",n.dataset.instance=i,n.dataset.decorationKey=a,n.setAttribute("role","button"),n.setAttribute("tabindex","0"),n.setAttribute("aria-label",`${r}. ${e.language==="de"?"Zum Verschieben antippen und ziehen.":"Toque e arraste para mover."}`);let o=Wf(e,t,i),l=o?yt(o.x):s?.x,c=o?yt(o.y):s?.y;return l!==void 0&&c!==void 0&&(n.style.left=`${l}%`,n.style.top=`${c}%`,n.style.right="auto",n.style.bottom="auto",n.style.transform="translate(-50%, -50%)"),n}function Zf(n,e,t,i,r="living"){for(let s of e.decorations?.[t]||[]){if(!s.instance.startsWith("placed-")||t==="villa"&&Qr(s.room)!==r)continue;let a=Ps[s.key];if(!a||a.area!==t)continue;let o=Jd(`renovation-sprite placed-decoration ${a.className}`,a.asset,i[a.label]);Xo(o,e,t,s.instance,i[a.label],null,s.key),n.appendChild(o)}}function Nf(n,e,t,i){let r=["moss","amber"].includes(Vt(e,"path"))?Vt(e,"path"):"",s=["sunflower","wild"].includes(Vt(e,"flowers"))?Vt(e,"flowers"):"",a=["cherry","oak"].includes(Vt(e,"tree"))?Vt(e,"tree"):"",o=["oak","sage"].includes(Vt(e,"bench"))?Vt(e,"bench"):"",l=["blue","rose"].includes(Vt(e,"fountain"))?Vt(e,"fountain"):"",c=Vt(e,"shed")==="neat"?"neat":"";n.innerHTML=`
    <div class="diorama diorama-garden ${i?"is-pannable is-360":""} ${r?`has-path path-${r}`:""} ${a?"has-tree":""} ${s?"has-flowers":""} ${o?`has-bench bench-${o}`:""} ${l?`has-fountain fountain-${l}`:""} ${c?"has-shed":""}" role="${i?"group":"img"}" aria-label="${t.gardenAlt}">
      ${i?'<canvas class="garden-panorama-view" aria-hidden="true"></canvas>':""}
      <div class="scene-garden-path" aria-hidden="true"></div>
      <div class="scene-shed" aria-hidden="true"><span class="shed-roof"></span><span class="shed-door"></span><span class="shed-tools"></span></div>
      <span class="scene-caption-tag">${t.sceneGarden}</span>
    </div>`;let d=n.querySelector(".diorama-garden");d.style.setProperty("--scene-art",`url("${ke.gardenScene}")`);let f=(p,h,m,D,u)=>i&&Xo(p,e,"garden",h,m,u,D);if(i&&c){let p=d.querySelector(".scene-shed");p.removeAttribute("aria-hidden"),Xo(p,e,"garden","renovation-shed",t.shedTitle,{x:86,y:58},"shed")}a&&f(Vi(d,`renovation-sprite garden-tree tree-${a}`,a==="cherry"?ke.renovatedCherry:ke.renovatedOak,t[a==="cherry"?"decorCherry":"decorOak"]),"renovation-tree",t[a==="cherry"?"decorCherry":"decorOak"],`garden-${a}`,{x:36,y:64}),s&&f(Vi(d,"renovation-sprite garden-flowers",s==="sunflower"?ke.renovatedSunflowers:ke.renovatedWildflowers,t[s==="sunflower"?"decorSunflowers":"decorFlowers"]),"renovation-flowers",t[s==="sunflower"?"decorSunflowers":"decorFlowers"],`garden-${s}`,{x:58,y:72}),o&&f(Vi(d,`renovation-sprite garden-bench ${o==="sage"?"bench-sage":""}`,ke.renovatedBench,t.decorBench),"renovation-bench",t.decorBench,"garden-bench",{x:76,y:65}),l&&f(Vi(d,`renovation-sprite garden-fountain ${l==="rose"?"fountain-rose":""}`,ke.renovatedFountain,t.decorFountain),"renovation-fountain",t.decorFountain,"garden-fountain",{x:18,y:72}),i&&Zf(d,e,"garden",t)}function wf(n,e,t,i){let r=Qr(e.villaRoom),s=gt.find(d=>d.id===r),a=["sage","rose"].includes(Vt(e,"wallpaper"))?Vt(e,"wallpaper"):"",o=r==="living"&&["blue","moss"].includes(Vt(e,"sofa"))?Vt(e,"sofa"):"",l=r==="living"&&Vt(e,"fireplace")==="warm"?"warm":"";n.innerHTML=`
    <div class="diorama diorama-villa villa-room-${r} ${i?"is-walkable":""} ${r==="living"&&a?`wallpaper-${a}`:""} ${o?`has-sofa sofa-${o}`:""} ${l?"has-fireplace":""}" data-villa-room="${r}" role="${i?"group":"img"}" aria-label="${t[s.title]} \u2013 ${t.villaAlt}">
      ${i?'<div class="villa-explorer-host"></div>':""}
      <div class="renovated-wallpaper" aria-hidden="true"></div>
      <div class="renovated-rug" aria-hidden="true"></div>
      <span class="scene-caption-tag">${t[s.title]}</span>
    </div>`;let c=n.querySelector(".diorama-villa");c.style.setProperty("--scene-art",`url("${ke[s.art]}")`),i&&r==="living"&&a&&(c.dataset.wallpaper=a),!i&&l&&Vi(c,"renovation-sprite villa-fireplace",ke.renovatedFireplace,t.decorFireplace),!i&&o&&Vi(c,`renovation-sprite villa-sofa ${o==="blue"?"sofa-blue":""}`,ke.renovatedSofa,t.decorSofa)}function Fo(n,e,t="de"){let i=fn(t),r=!!n.closest(".fullscreen-scene-canvas");e.activeScene==="villa"?wf(n,e,i,r):Nf(n,e,i,r)}var rp=0,bc=1,sp=2;var Or=1,ap=2,pr=3,Ei=0,Ot=1,Ht=2,Mi=0,hr=1,mc=2,Ec=3,xc=4,op=5;var Ji=100,cp=101,lp=102,dp=103,pp=104,hp=200,fp=201,up=202,bp=203,Pc=204,Dc=205,mp=206,Ep=207,xp=208,Pp=209,Dp=210,Sp=211,Up=212,Qp=213,gp=214,Ws=0,Zs=1,Ns=2,zi=3,ws=4,ks=5,Is=6,$s=7,Sc=0,Bp=1,Lp=2,An=0,Uc=1,Qc=2,gc=3,Hr=4,Bc=5,Lc=6,yc=7;var Rc=300,Yi=301,fr=302,Sa=303,Ua=304,Ci=1e3,Rn=1001,Os=1002,qt=1003,yp=1004;var zr=1005;var It=1006,Qa=1007;var $n=1008;var tn=1009,Tc=1010,Cc=1011,ur=1012,ga=1013,xn=1014,Pn=1015,Dn=1016,Ba=1017,La=1018,Ai=1020,Mc=35902,Jc=35899,Yc=1021,Ac=1022,Sn=1023,wn=1026,On=1027,qc=1028,ya=1029,xi=1030,Ra=1031;var Ta=1033,es=33776,ts=33777,ns=33778,is=33779,Ca=35840,Ma=35841,Ja=35842,Ya=35843,Aa=36196,qa=37492,Xa=37496,Fa=37488,Va=37489,rs=37490,Ka=37491,_a=37808,va=37809,ja=37810,Ga=37811,Wa=37812,Za=37813,Na=37814,wa=37815,ka=37816,Ia=37817,$a=37818,Oa=37819,Ha=37820,za=37821,eo=36492,to=36494,no=36495,io=36283,ro=36284,ss=36285,so=36286;var Tr=2300,Hs=2301,js=2302,ac=2303,oc=2400,cc=2401,lc=2402;var Rp=3200;var ao=0,Tp=1,Hn="",Wt="srgb",Cr="srgb-linear",Mr="linear",dt="srgb";var Gs=7680;var Cp=519,Mp=512,Jp=513,Yp=514,Xc=515,Ap=516,qp=517,Fc=518,Vc=519,Xp=35044;var Kc="300 es",pn=2e3,er=2001;function kf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function If(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fp(){let n=Jr("canvas");return n.style.display="block",n}var Yd={},tr=null;function _c(...n){let e="THREE."+n.shift();tr?tr("log",e,...n):console.log(e,...n)}function Vp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ve(...n){n=Vp(n);let e="THREE."+n.shift();if(tr)tr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function je(...n){n=Vp(n);let e="THREE."+n.shift();if(tr)tr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Rr(...n){let e=n.join(" ");e in Yd||(Yd[e]=!0,ve(...n))}function Kp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var _p={[Ws]:Ws,[Ns]:Is,[ws]:ws,[zi]:ks,[Zs]:Zs,[Is]:Ns,[$s]:$s,[ks]:zi},Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vo=Math.PI/180,zs=180/Math.PI;function as(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function $f(n,e){return(n%e+e)%e}function Ko(n,e,t){return(1-t)*n+t*e}function vp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function vc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Of(n,e){if(e.constructor===Float32Array)return n;let t=vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Hf(n,e){if(e.constructor===Float32Array)return n;let t=vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Nc=class Nc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nc.prototype.isVector2=!0;var et=Nc,Mn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],d=i[r+2],f=i[r+3],p=s[a+0],h=s[a+1],m=s[a+2],D=s[a+3];if(f!==D||l!==p||c!==h||d!==m){let u=l*p+c*h+d*m+f*D;u<0&&(p=-p,h=-h,m=-m,D=-D,u=-u);let b=1-o;if(u<.9995){let U=Math.acos(u),y=Math.sin(U);b=Math.sin(b*U)/y,o=Math.sin(o*U)/y,l=l*b+p*o,c=c*b+h*o,d=d*b+m*o,f=f*b+D*o}else{l=l*b+p*o,c=c*b+h*o,d=d*b+m*o,f=f*b+D*o;let U=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=U,c*=U,d*=U,f*=U}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],d=i[r+3],f=s[a],p=s[a+1],h=s[a+2],m=s[a+3];return e[t]=o*m+d*f+l*h-c*p,e[t+1]=l*m+d*p+c*f-o*h,e[t+2]=c*m+d*h+o*p-l*f,e[t+3]=d*m-o*f-l*p-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(r/2),f=o(s/2),p=l(i/2),h=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=p*d*f+c*h*m,this._y=c*h*f-p*d*m,this._z=c*d*m+p*h*f,this._w=c*d*f-p*h*m;break;case"YXZ":this._x=p*d*f+c*h*m,this._y=c*h*f-p*d*m,this._z=c*d*m-p*h*f,this._w=c*d*f+p*h*m;break;case"ZXY":this._x=p*d*f-c*h*m,this._y=c*h*f+p*d*m,this._z=c*d*m+p*h*f,this._w=c*d*f-p*h*m;break;case"ZYX":this._x=p*d*f-c*h*m,this._y=c*h*f+p*d*m,this._z=c*d*m-p*h*f,this._w=c*d*f+p*h*m;break;case"YZX":this._x=p*d*f+c*h*m,this._y=c*h*f+p*d*m,this._z=c*d*m-p*h*f,this._w=c*d*f-p*h*m;break;case"XZY":this._x=p*d*f-c*h*m,this._y=c*h*f-p*d*m,this._z=c*d*m+p*h*f,this._w=c*d*f+p*h*m;break;default:ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],f=t[10],p=i+o+f;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(d-l)*h,this._y=(s-c)*h,this._z=(a-r)*h}else if(i>o&&i>f){let h=2*Math.sqrt(1+i-o-f);this._w=(d-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+c)/h}else if(o>f){let h=2*Math.sqrt(1+o-i-f);this._w=(s-c)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+d)/h}else{let h=2*Math.sqrt(1+f-i-o);this._w=(a-r)/h,this._x=(s+c)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-i*c,this._z=s*d+a*c+i*l-r*o,this._w=a*d-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wc=class wc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ad.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ad.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),d=2*(o*t-s*r),f=2*(s*i-a*t);return this.x=t+l*c+a*f-o*d,this.y=i+l*d+o*c-s*f,this.z=r+l*f+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _o.copy(this).projectOnVector(e),this.sub(_o)}reflect(e){return this.sub(_o.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wc.prototype.isVector3=!0;var v=wc,_o=new v,Ad=new Mn,kc=class kc{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],f=i[7],p=i[2],h=i[5],m=i[8],D=r[0],u=r[3],b=r[6],U=r[1],y=r[4],Q=r[7],L=r[2],g=r[5],E=r[8];return s[0]=a*D+o*U+l*L,s[3]=a*u+o*y+l*g,s[6]=a*b+o*Q+l*E,s[1]=c*D+d*U+f*L,s[4]=c*u+d*y+f*g,s[7]=c*b+d*Q+f*E,s[2]=p*D+h*U+m*L,s[5]=p*u+h*y+m*g,s[8]=p*b+h*Q+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*s*d+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=d*a-o*c,p=o*l-d*s,h=c*s-a*l,m=t*f+i*p+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let D=1/m;return e[0]=f*D,e[1]=(r*c-d*i)*D,e[2]=(o*i-r*a)*D,e[3]=p*D,e[4]=(d*t-r*l)*D,e[5]=(r*s-o*t)*D,e[6]=h*D,e[7]=(i*l-c*t)*D,e[8]=(a*t-i*s)*D,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vo.makeScale(e,t)),this}rotate(e){return Rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vo.makeRotation(-e)),this}translate(e,t){return Rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kc.prototype.isMatrix3=!0;var Ne=kc,vo=new Ne,qd=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xd=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zf(){let n={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===dt&&(r.r=Nn(r.r),r.g=Nn(r.g),r.b=Nn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(r.r=Hi(r.r),r.g=Hi(r.g),r.b=Hi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Hn?Mr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Cr]:{primaries:e,whitePoint:i,transfer:Mr,toXYZ:qd,fromXYZ:Xd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:qd,fromXYZ:Xd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),n}var it=zf();function Nn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ki,ea=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ki===void 0&&(Ki=Jr("canvas")),Ki.width=e.width,Ki.height=e.height;let r=Ki.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ki}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Nn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Nn(t[i]/255)*255):t[i]=Nn(t[i]);return{data:t,width:e.width,height:e.height}}else return ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},eu=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(jo(r[a].image)):s.push(jo(r[a]))}else s=jo(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function jo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ea.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ve("Texture: Unable to serialize Texture."),{})}var tu=0,Go=new v,$t=class n extends Cn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Rn,r=Rn,s=It,a=$n,o=Sn,l=tn,c=n.DEFAULT_ANISOTROPY,d=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=as(),this.name="",this.source=new nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Go).x}get height(){return this.source.getSize(Go).y}get depth(){return this.source.getSize(Go).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ve(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ci:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case Os:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ci:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case Os:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Rc;$t.DEFAULT_ANISOTROPY=1;var Ic=class Ic{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],d=l[4],f=l[8],p=l[1],h=l[5],m=l[9],D=l[2],u=l[6],b=l[10];if(Math.abs(d-p)<.01&&Math.abs(f-D)<.01&&Math.abs(m-u)<.01){if(Math.abs(d+p)<.1&&Math.abs(f+D)<.1&&Math.abs(m+u)<.1&&Math.abs(c+h+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,Q=(h+1)/2,L=(b+1)/2,g=(d+p)/4,E=(f+D)/4,S=(m+u)/4;return y>Q&&y>L?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=g/i,s=E/i):Q>L?Q<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(Q),i=g/r,s=S/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=E/s,r=S/s),this.set(i,r,s,t),this}let U=Math.sqrt((u-m)*(u-m)+(f-D)*(f-D)+(p-d)*(p-d));return Math.abs(U)<.001&&(U=1),this.x=(u-m)/U,this.y=(f-D)/U,this.z=(p-d)/U,this.w=Math.acos((c+h+b-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ic.prototype.isVector4=!0;var Pt=Ic,ta=class extends Cn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new $t({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends ta{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Yr=class extends $t{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends $t{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Da=class Da{constructor(e,t,i,r,s,a,o,l,c,d,f,p,h,m,D,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,d,f,p,h,m,D,u)}set(e,t,i,r,s,a,o,l,c,d,f,p,h,m,D,u){let b=this.elements;return b[0]=e,b[4]=t,b[8]=i,b[12]=r,b[1]=s,b[5]=a,b[9]=o,b[13]=l,b[2]=c,b[6]=d,b[10]=f,b[14]=p,b[3]=h,b[7]=m,b[11]=D,b[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Da().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/_i.setFromMatrixColumn(e,0).length(),s=1/_i.setFromMatrixColumn(e,1).length(),a=1/_i.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let p=a*d,h=a*f,m=o*d,D=o*f;t[0]=l*d,t[4]=-l*f,t[8]=c,t[1]=h+m*c,t[5]=p-D*c,t[9]=-o*l,t[2]=D-p*c,t[6]=m+h*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*d,h=l*f,m=c*d,D=c*f;t[0]=p+D*o,t[4]=m*o-h,t[8]=a*c,t[1]=a*f,t[5]=a*d,t[9]=-o,t[2]=h*o-m,t[6]=D+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*d,h=l*f,m=c*d,D=c*f;t[0]=p-D*o,t[4]=-a*f,t[8]=m+h*o,t[1]=h+m*o,t[5]=a*d,t[9]=D-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*d,h=a*f,m=o*d,D=o*f;t[0]=l*d,t[4]=m*c-h,t[8]=p*c+D,t[1]=l*f,t[5]=D*c+p,t[9]=h*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,h=a*c,m=o*l,D=o*c;t[0]=l*d,t[4]=D-p*f,t[8]=m*f+h,t[1]=f,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=h*f+m,t[10]=p-D*f}else if(e.order==="XZY"){let p=a*l,h=a*c,m=o*l,D=o*c;t[0]=l*d,t[4]=-f,t[8]=c*d,t[1]=p*f+D,t[5]=a*d,t[9]=h*f-m,t[2]=m*f-h,t[6]=o*d,t[10]=D*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nu,e,iu)}lookAt(e,t,i){let r=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ii.crossVectors(i,rn),ii.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ii.crossVectors(i,rn)),ii.normalize(),Us.crossVectors(rn,ii),r[0]=ii.x,r[4]=Us.x,r[8]=rn.x,r[1]=ii.y,r[5]=Us.y,r[9]=rn.y,r[2]=ii.z,r[6]=Us.z,r[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],f=i[5],p=i[9],h=i[13],m=i[2],D=i[6],u=i[10],b=i[14],U=i[3],y=i[7],Q=i[11],L=i[15],g=r[0],E=r[4],S=r[8],A=r[12],R=r[1],Y=r[5],q=r[9],G=r[13],T=r[2],K=r[6],j=r[10],_=r[14],ie=r[3],Z=r[7],ee=r[11],ne=r[15];return s[0]=a*g+o*R+l*T+c*ie,s[4]=a*E+o*Y+l*K+c*Z,s[8]=a*S+o*q+l*j+c*ee,s[12]=a*A+o*G+l*_+c*ne,s[1]=d*g+f*R+p*T+h*ie,s[5]=d*E+f*Y+p*K+h*Z,s[9]=d*S+f*q+p*j+h*ee,s[13]=d*A+f*G+p*_+h*ne,s[2]=m*g+D*R+u*T+b*ie,s[6]=m*E+D*Y+u*K+b*Z,s[10]=m*S+D*q+u*j+b*ee,s[14]=m*A+D*G+u*_+b*ne,s[3]=U*g+y*R+Q*T+L*ie,s[7]=U*E+y*Y+Q*K+L*Z,s[11]=U*S+y*q+Q*j+L*ee,s[15]=U*A+y*G+Q*_+L*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],f=e[6],p=e[10],h=e[14],m=e[3],D=e[7],u=e[11],b=e[15],U=l*h-c*p,y=o*h-c*f,Q=o*p-l*f,L=a*h-c*d,g=a*p-l*d,E=a*f-o*d;return t*(D*U-u*y+b*Q)-i*(m*U-u*L+b*g)+r*(m*y-D*L+b*E)-s*(m*Q-D*g+u*E)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-i*(s*d-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=e[9],p=e[10],h=e[11],m=e[12],D=e[13],u=e[14],b=e[15],U=t*o-i*a,y=t*l-r*a,Q=t*c-s*a,L=i*l-r*o,g=i*c-s*o,E=r*c-s*l,S=d*D-f*m,A=d*u-p*m,R=d*b-h*m,Y=f*u-p*D,q=f*b-h*D,G=p*b-h*u,T=U*G-y*q+Q*Y+L*R-g*A+E*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/T;return e[0]=(o*G-l*q+c*Y)*K,e[1]=(r*q-i*G-s*Y)*K,e[2]=(D*E-u*g+b*L)*K,e[3]=(p*g-f*E-h*L)*K,e[4]=(l*R-a*G-c*A)*K,e[5]=(t*G-r*R+s*A)*K,e[6]=(u*Q-m*E-b*y)*K,e[7]=(d*E-p*Q+h*y)*K,e[8]=(a*q-o*R+c*S)*K,e[9]=(i*R-t*q-s*S)*K,e[10]=(m*g-D*Q+b*U)*K,e[11]=(f*Q-d*g-h*U)*K,e[12]=(o*A-a*Y-l*S)*K,e[13]=(t*Y-i*A+r*S)*K,e[14]=(D*y-m*L-u*U)*K,e[15]=(d*L-f*y+p*U)*K,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+i,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,d=a+a,f=o+o,p=s*c,h=s*d,m=s*f,D=a*d,u=a*f,b=o*f,U=l*c,y=l*d,Q=l*f,L=i.x,g=i.y,E=i.z;return r[0]=(1-(D+b))*L,r[1]=(h+Q)*L,r[2]=(m-y)*L,r[3]=0,r[4]=(h-Q)*g,r[5]=(1-(p+b))*g,r[6]=(u+U)*g,r[7]=0,r[8]=(m+y)*E,r[9]=(u-U)*E,r[10]=(1-(p+D))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=_i.set(r[0],r[1],r[2]).length(),o=_i.set(r[4],r[5],r[6]).length(),l=_i.set(r[8],r[9],r[10]).length();s<0&&(a=-a),un.copy(this);let c=1/a,d=1/o,f=1/l;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=d,un.elements[5]*=d,un.elements[6]*=d,un.elements[8]*=f,un.elements[9]*=f,un.elements[10]*=f,t.setFromRotationMatrix(un),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=pn,l=!1){let c=this.elements,d=2*s/(t-e),f=2*s/(i-r),p=(t+e)/(t-e),h=(i+r)/(i-r),m,D;if(l)m=s/(a-s),D=a*s/(a-s);else if(o===pn)m=-(a+s)/(a-s),D=-2*a*s/(a-s);else if(o===er)m=-a/(a-s),D=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=D,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=pn,l=!1){let c=this.elements,d=2/(t-e),f=2/(i-r),p=-(t+e)/(t-e),h=-(i+r)/(i-r),m,D;if(l)m=1/(a-s),D=a/(a-s);else if(o===pn)m=-2/(a-s),D=-(a+s)/(a-s);else if(o===er)m=-1/(a-s),D=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=D,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Da.prototype.isMatrix4=!0;var xt=Da,_i=new v,un=new xt,nu=new v(0,0,0),iu=new v(1,1,1),ii=new v,Us=new v,rn=new v,Fd=new xt,Vd=new Mn,kn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],f=r[2],p=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,h),this._y=0);break;default:ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vd.setFromEuler(this),this.setFromQuaternion(Vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ru=0,Kd=new v,vi=new Mn,vn=new xt,Qs=new v,gr=new v,su=new v,au=new Mn,_d=new v(1,0,0),vd=new v(0,1,0),jd=new v(0,0,1),Gd={type:"added"},ou={type:"removed"},ji={type:"childadded",child:null},Wo={type:"childremoved",child:null},Nt=class n extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new v,t=new kn,i=new Mn,r=new v(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ne}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vi.setFromAxisAngle(e,t),this.quaternion.multiply(vi),this}rotateOnWorldAxis(e,t){return vi.setFromAxisAngle(e,t),this.quaternion.premultiply(vi),this}rotateX(e){return this.rotateOnAxis(_d,e)}rotateY(e){return this.rotateOnAxis(vd,e)}rotateZ(e){return this.rotateOnAxis(jd,e)}translateOnAxis(e,t){return Kd.copy(e).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_d,e)}translateY(e){return this.translateOnAxis(vd,e)}translateZ(e){return this.translateOnAxis(jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qs.copy(e):Qs.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(gr,Qs,this.up):vn.lookAt(Qs,gr,this.up),this.quaternion.setFromRotationMatrix(vn),r&&(vn.extractRotation(r.matrixWorld),vi.setFromRotationMatrix(vn),this.quaternion.premultiply(vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gd),ji.child=e,this.dispatchEvent(ji),ji.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ou),Wo.child=e,this.dispatchEvent(Wo),Wo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gd),ji.child=e,this.dispatchEvent(ji),ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,su),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,au,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),f=a(e.shapes),p=a(e.skeletons),h=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nt.DEFAULT_UP=new v(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rt=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},cu={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new v,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new v),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new v,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new v,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let D of e.hand.values()){let u=t.getJointPose(D,i),b=this._getHandJoint(c,D);u!==null&&(b.matrix.fromArray(u.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=u.radius),b.visible=u!==null}let d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=d.position.distanceTo(f.position),h=.02,m=.005;c.inputState.pinching&&p>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cu)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},gs={h:0,s:0,l:0};function Zo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=it.workingColorSpace){if(e=$f(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Zo(a,s,e+1/3),this.g=Zo(a,s,e),this.b=Zo(a,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=Wt){function i(s){s!==void 0&&parseFloat(s)<1&&ve("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ve("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let i=jp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return it.workingToColorSpace(Gt.copy(this),e),Math.round(st(Gt.r*255,0,255))*65536+Math.round(st(Gt.g*255,0,255))*256+Math.round(st(Gt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Gt.copy(this),t);let i=Gt.r,r=Gt.g,s=Gt.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=d<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Wt){it.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,i=Gt.g,r=Gt.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(gs);let i=Ko(ri.h,gs.h,t),r=Ko(ri.s,gs.s,t),s=Ko(ri.l,gs.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new Oe;Oe.NAMES=jp;var Ar=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qr=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bn=new v,jn=new v,No=new v,Gn=new v,Gi=new v,Wi=new v,Wd=new v,wo=new v,ko=new v,Io=new v,$o=new Pt,Oo=new Pt,Ho=new Pt,ci=class n{constructor(e=new v,t=new v,i=new v){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),bn.subVectors(e,t),r.cross(bn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){bn.subVectors(r,t),jn.subVectors(i,t),No.subVectors(e,t);let a=bn.dot(bn),o=bn.dot(jn),l=bn.dot(No),c=jn.dot(jn),d=jn.dot(No),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let p=1/f,h=(c*l-o*d)*p,m=(a*d-o*l)*p;return s.set(1-h-m,m,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return $o.setScalar(0),Oo.setScalar(0),Ho.setScalar(0),$o.fromBufferAttribute(e,t),Oo.fromBufferAttribute(e,i),Ho.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector($o,s.x),a.addScaledVector(Oo,s.y),a.addScaledVector(Ho,s.z),a}static isFrontFacing(e,t,i,r){return bn.subVectors(i,t),jn.subVectors(e,t),bn.cross(jn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),bn.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Gi.subVectors(r,i),Wi.subVectors(s,i),wo.subVectors(e,i);let l=Gi.dot(wo),c=Wi.dot(wo);if(l<=0&&c<=0)return t.copy(i);ko.subVectors(e,r);let d=Gi.dot(ko),f=Wi.dot(ko);if(d>=0&&f<=d)return t.copy(r);let p=l*f-d*c;if(p<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(i).addScaledVector(Gi,a);Io.subVectors(e,s);let h=Gi.dot(Io),m=Wi.dot(Io);if(m>=0&&h<=m)return t.copy(s);let D=h*c-l*m;if(D<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Wi,o);let u=d*m-h*f;if(u<=0&&f-d>=0&&h-m>=0)return Wd.subVectors(s,r),o=(f-d)/(f-d+(h-m)),t.copy(r).addScaledVector(Wd,o);let b=1/(u+D+p);return a=D*b,o=p*b,t.copy(i).addScaledVector(Gi,a).addScaledVector(Wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new v(1/0,1/0,1/0),t=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(s,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bs.copy(i.boundingBox)),Bs.applyMatrix4(e.matrixWorld),this.union(Bs)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Br),Ls.subVectors(this.max,Br),Zi.subVectors(e.a,Br),Ni.subVectors(e.b,Br),wi.subVectors(e.c,Br),si.subVectors(Ni,Zi),ai.subVectors(wi,Ni),Li.subVectors(Zi,wi);let t=[0,-si.z,si.y,0,-ai.z,ai.y,0,-Li.z,Li.y,si.z,0,-si.x,ai.z,0,-ai.x,Li.z,0,-Li.x,-si.y,si.x,0,-ai.y,ai.x,0,-Li.y,Li.x,0];return!zo(t,Zi,Ni,wi,Ls)||(t=[1,0,0,0,1,0,0,0,1],!zo(t,Zi,Ni,wi,Ls))?!1:(ys.crossVectors(si,ai),t=[ys.x,ys.y,ys.z],zo(t,Zi,Ni,wi,Ls))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wn=[new v,new v,new v,new v,new v,new v,new v,new v],mn=new v,Bs=new li,Zi=new v,Ni=new v,wi=new v,si=new v,ai=new v,Li=new v,Br=new v,Ls=new v,ys=new v,yi=new v;function zo(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){yi.fromArray(n,s);let o=r.x*Math.abs(yi.x)+r.y*Math.abs(yi.y)+r.z*Math.abs(yi.z),l=e.dot(yi),c=t.dot(yi),d=i.dot(yi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Bt=new v,Rs=new et,lu=0,Tn=class extends Cn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xp,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?vc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Rs.fromBufferAttribute(this,t),Rs.applyMatrix3(e),this.setXY(t,Rs.x,Rs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Of(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hf(e,this.array)}};var Xr=class extends Tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fr=class extends Tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var At=class extends Tn{constructor(e,t,i){super(new Float32Array(e),t,i)}},du=new li,Lr=new v,ec=new v,sr=class{constructor(e=new v,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):du.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lr.subVectors(e,this.center);let t=Lr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Lr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lr.copy(e.center).add(ec)),this.expandByPoint(Lr.copy(e.center).sub(ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pu=0,dn=new xt,tc=new Nt,ki=new v,sn=new li,yr=new li,Yt=new v,Jn=class n extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kf(e)?Fr:Xr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ne().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,i){return dn.makeTranslation(e,t,i),this.applyMatrix4(dn),this}scale(e,t,i){return dn.makeScale(e,t,i),this.applyMatrix4(dn),this}lookAt(e){return tc.lookAt(e),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new v,1/0);return}if(e){let i=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(sn.min,yr.min),sn.expandByPoint(Yt),Yt.addVectors(sn.max,yr.max),sn.expandByPoint(Yt)):(sn.expandByPoint(yr.min),sn.expandByPoint(yr.max))}sn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Yt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Yt.fromBufferAttribute(o,c),l&&(ki.fromBufferAttribute(e,c),Yt.add(ki)),r=Math.max(r,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new v,l[A]=new v;let d=new v,f=new v,p=new v,h=new et,m=new et,D=new et,u=new v,b=new v;function U(A,R,Y){c[A]=c[R]=c[Y]=1,d.fromBufferAttribute(i,A),f.fromBufferAttribute(i,R),p.fromBufferAttribute(i,Y),h.fromBufferAttribute(s,A),m.fromBufferAttribute(s,R),D.fromBufferAttribute(s,Y),f.sub(d),p.sub(d),m.sub(h),D.sub(h);let q=1/(m.x*D.y-D.x*m.y);isFinite(q)&&(u.copy(f).multiplyScalar(D.y).addScaledVector(p,-m.y).multiplyScalar(q),b.copy(p).multiplyScalar(m.x).addScaledVector(f,-D.x).multiplyScalar(q),o[A].add(u),o[R].add(u),o[Y].add(u),l[A].add(b),l[R].add(b),l[Y].add(b))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,R=y.length;A<R;++A){let Y=y[A],q=Y.start,G=Y.count;for(let T=q,K=q+G;T<K;T+=3)U(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let Q=new v,L=new v,g=new v,E=new v;function S(A){g.fromBufferAttribute(r,A),E.copy(g);let R=o[A];Q.copy(R),Q.sub(g.multiplyScalar(g.dot(R))).normalize(),L.crossVectors(E,R);let q=L.dot(l[A])<0?-1:1;a.setXYZW(A,Q.x,Q.y,Q.z,q)}for(let A=0,R=i.count;A<R;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,h=i.count;p<h;p++)i.setXYZ(p,0,0,0);let r=new v,s=new v,a=new v,o=new v,l=new v,c=new v,d=new v,f=new v;if(e)for(let p=0,h=e.count;p<h;p+=3){let m=e.getX(p+0),D=e.getX(p+1),u=e.getX(p+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,D),a.fromBufferAttribute(t,u),d.subVectors(a,s),f.subVectors(r,s),d.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,D),c.fromBufferAttribute(i,u),o.add(d),l.add(d),c.add(d),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(D,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let p=0,h=t.count;p<h;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),d.subVectors(a,s),f.subVectors(r,s),d.cross(f),i.setXYZ(p+0,d.x,d.y,d.z),i.setXYZ(p+1,d.x,d.y,d.z),i.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,f=o.normalized,p=new c.constructor(l.length*d),h=0,m=0;for(let D=0,u=l.length;D<u;D++){o.isInterleavedBufferAttribute?h=l[D]*o.data.stride+o.offset:h=l[D]*d;for(let b=0;b<d;b++)p[m++]=c[h++]}return new Tn(p,d,f)}if(this.index===null)return ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let d=0,f=c.length;d<f;d++){let p=c[d],h=e(p,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let f=0,p=c.length;f<p;f++){let h=c[f];d.push(h.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let d=r[c];this.setAttribute(c,d.clone(t))}let s=e.morphAttributes;for(let c in s){let d=[],f=s[c];for(let p=0,h=f.length;p<h;p++)d.push(f[p].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nc=new v,hu=new v,fu=new Ne,an=class{constructor(e=new v(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=nc.subVectors(i,t).cross(hu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(nc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||fu.getNormalMatrix(e),r=this.coplanarPoint(nc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},uu=0,di=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=as(),this.name="",this.type="Material",this.blending=hr,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Dc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ve(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new an().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new et().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zn=new v,ic=new v,Ts=new v,Cs=new v,Vr=class{constructor(e=new v,t=new v(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ic.copy(e).add(t).multiplyScalar(.5),Ts.copy(t).sub(e).normalize(),Cs.copy(this.origin).sub(ic);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ts),o=Cs.dot(this.direction),l=-Cs.dot(Ts),c=Cs.lengthSq(),d=Math.abs(1-a*a),f,p,h,m;if(d>0)if(f=a*l-o,p=a*o-l,m=s*d,f>=0)if(p>=-m)if(p<=m){let D=1/d;f*=D,p*=D,h=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=s,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*l)+c;else p=-s,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*l)+c;else p<=-m?(f=Math.max(0,-(-a*s+o)),p=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+p*(p+2*l)+c):p<=m?(f=0,p=Math.min(Math.max(-s,-l),s),h=p*(p+2*l)+c):(f=Math.max(0,-(a*s+o)),p=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+p*(p+2*l)+c);else p=a>0?-s:s,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ic).addScaledVector(Ts,p),h}intersectSphere(e,t){if(e.radius<0)return null;Zn.subVectors(e.center,this.origin);let i=Zn.dot(this.direction),r=Zn.dot(Zn)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),d>=0?(s=(e.min.y-p.y)*d,a=(e.max.y-p.y)*d):(s=(e.max.y-p.y)*d,a=(e.min.y-p.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,f=e.x-a.x,p=e.y-a.y,h=e.z-a.z,m=t.x-a.x,D=t.y-a.y,u=t.z-a.z,b=i.x-a.x,U=i.y-a.y,y=i.z-a.z,Q=Math.abs(l),L=Math.abs(c),g=Math.abs(d),E,S,A,R,Y,q,G,T,K,j,_,ie;if(Q>=L&&Q>=g?(A=l,q=f,K=m,ie=b,l>=0?(E=c,S=d,R=p,Y=h,G=D,T=u,j=U,_=y):(E=d,S=c,R=h,Y=p,G=u,T=D,j=y,_=U)):L>=g?(A=c,q=p,K=D,ie=U,c>=0?(E=d,S=l,R=h,Y=f,G=u,T=m,j=y,_=b):(E=l,S=d,R=f,Y=h,G=m,T=u,j=b,_=y)):(A=d,q=h,K=u,ie=y,d>=0?(E=l,S=c,R=f,Y=p,G=m,T=D,j=b,_=U):(E=c,S=l,R=p,Y=f,G=D,T=m,j=U,_=b)),A===0)return null;let Z=E/A,ee=S/A,ne=1/A,De=R-Z*q,Ke=Y-ee*q,I=G-Z*K,me=T-ee*K,Be=j-Z*ie,Je=_-ee*ie,Pe=Be*me-Je*I,_e=De*Je-Ke*Be,mt=I*Ke-me*De;if(r){if(Pe<0||_e<0||mt<0)return null}else if((Pe<0||_e<0||mt<0)&&(Pe>0||_e>0||mt>0))return null;let Ae=Pe+_e+mt;if(Ae===0)return null;let N=ne*(Pe*q+_e*K+mt*ie);return(Ae>0?N<0:N>0)?null:this.at(N/Ae,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ia=class extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zd=new xt,Ri=new Vr,Ms=new sr,Nd=new v,Js=new v,Ys=new v,As=new v,rc=new v,qs=new v,wd=new v,Xs=new v,St=class extends Nt{constructor(e=new Jn,t=new ia){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){qs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let d=o[l],f=s[l];d!==0&&(rc.fromBufferAttribute(f,e),a?qs.addScaledVector(rc,d):qs.addScaledVector(rc.sub(t),d))}t.add(qs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ms.copy(i.boundingSphere),Ms.applyMatrix4(s),Ri.copy(e.ray).recast(e.near),!(Ms.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Ms,Nd)===null||Ri.origin.distanceToSquared(Nd)>(e.far-e.near)**2))&&(Zd.copy(s).invert(),Ri.copy(e.ray).applyMatrix4(Zd),!(i.boundingBox!==null&&Ri.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ri)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,f=s.attributes.normal,p=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,D=p.length;m<D;m++){let u=p[m],b=a[u.materialIndex],U=Math.max(u.start,h.start),y=Math.min(o.count,Math.min(u.start+u.count,h.start+h.count));for(let Q=U,L=y;Q<L;Q+=3){let g=o.getX(Q),E=o.getX(Q+1),S=o.getX(Q+2);r=Fs(this,b,e,i,c,d,f,g,E,S),r&&(r.faceIndex=Math.floor(Q/3),r.face.materialIndex=u.materialIndex,t.push(r))}}else{let m=Math.max(0,h.start),D=Math.min(o.count,h.start+h.count);for(let u=m,b=D;u<b;u+=3){let U=o.getX(u),y=o.getX(u+1),Q=o.getX(u+2);r=Fs(this,a,e,i,c,d,f,U,y,Q),r&&(r.faceIndex=Math.floor(u/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,D=p.length;m<D;m++){let u=p[m],b=a[u.materialIndex],U=Math.max(u.start,h.start),y=Math.min(l.count,Math.min(u.start+u.count,h.start+h.count));for(let Q=U,L=y;Q<L;Q+=3){let g=Q,E=Q+1,S=Q+2;r=Fs(this,b,e,i,c,d,f,g,E,S),r&&(r.faceIndex=Math.floor(Q/3),r.face.materialIndex=u.materialIndex,t.push(r))}}else{let m=Math.max(0,h.start),D=Math.min(l.count,h.start+h.count);for(let u=m,b=D;u<b;u+=3){let U=u,y=u+1,Q=u+2;r=Fs(this,a,e,i,c,d,f,U,y,Q),r&&(r.faceIndex=Math.floor(u/3),t.push(r))}}}};function bu(n,e,t,i,r,s,a,o){let l;if(e.side===Ot?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ei,o),l===null)return null;Xs.copy(o),Xs.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Xs);return c<t.near||c>t.far?null:{distance:c,point:Xs.clone(),object:n}}function Fs(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Js),n.getVertexPosition(l,Ys),n.getVertexPosition(c,As);let d=bu(n,e,t,i,Js,Ys,As,wd);if(d){let f=new v;ci.getBarycoord(wd,Js,Ys,As,f),r&&(d.uv=ci.getInterpolatedAttribute(r,o,l,c,f,new et)),s&&(d.uv1=ci.getInterpolatedAttribute(s,o,l,c,f,new et)),a&&(d.normal=ci.getInterpolatedAttribute(a,o,l,c,f,new v),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new v,materialIndex:0};ci.getNormal(Js,Ys,As,p.normal),d.face=p,d.barycoord=f}return d}var ra=class extends $t{constructor(e=null,t=1,i=1,r,s,a,o,l,c=qt,d=qt,f,p){super(null,a,o,l,c,d,r,s,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=new sr,mu=new et(.5,.5),Vs=new v,pi=class{constructor(e=new an,t=new an,i=new an,r=new an,s=new an,a=new an){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=pn,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],d=s[4],f=s[5],p=s[6],h=s[7],m=s[8],D=s[9],u=s[10],b=s[11],U=s[12],y=s[13],Q=s[14],L=s[15];if(r[0].setComponents(c-a,h-d,b-m,L-U).normalize(),r[1].setComponents(c+a,h+d,b+m,L+U).normalize(),r[2].setComponents(c+o,h+f,b+D,L+y).normalize(),r[3].setComponents(c-o,h-f,b-D,L-y).normalize(),i)r[4].setComponents(l,p,u,Q).normalize(),r[5].setComponents(c-l,h-p,b-u,L-Q).normalize();else if(r[4].setComponents(c-l,h-p,b-u,L-Q).normalize(),t===pn)r[5].setComponents(c+l,h+p,b+u,L+Q).normalize();else if(t===er)r[5].setComponents(l,p,u,Q).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){Ti.center.set(0,0,0);let t=mu.distanceTo(e.center);return Ti.radius=.7071067811865476+t,Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Vs.x=r.normal.x>0?e.max.x:e.min.x,Vs.y=r.normal.y>0?e.max.y:e.min.y,Vs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kd=new xt,sa=class n{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];kd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new pi),i[r].setFromProjectionMatrix(kd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pi),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Kr=class extends $t{constructor(e=[],t=Yi,i,r,s,a,o,l,c,d){super(e,t,i,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_r=class extends $t{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var In=class extends $t{constructor(e,t,i=xn,r,s,a,o=qt,l=qt,c,d=wn,f=1){if(d!==wn&&d!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,r,s,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vr=class extends In{constructor(e,t=xn,i=Yi,r,s,a=qt,o=qt,l,c=wn){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,i,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},jr=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hi=class n extends Jn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],d=[],f=[],p=0,h=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(f,2));function m(D,u,b,U,y,Q,L,g,E,S,A){let R=Q/E,Y=L/S,q=Q/2,G=L/2,T=g/2,K=E+1,j=S+1,_=0,ie=0,Z=new v;for(let ee=0;ee<j;ee++){let ne=ee*Y-G;for(let De=0;De<K;De++){let Ke=De*R-q;Z[D]=Ke*U,Z[u]=ne*y,Z[b]=T,c.push(Z.x,Z.y,Z.z),Z[D]=0,Z[u]=0,Z[b]=g>0?1:-1,d.push(Z.x,Z.y,Z.z),f.push(De/E),f.push(1-ee/S),_+=1}}for(let ee=0;ee<S;ee++)for(let ne=0;ne<E;ne++){let De=p+ne+K*ee,Ke=p+ne+K*(ee+1),I=p+(ne+1)+K*(ee+1),me=p+(ne+1)+K*ee;l.push(De,Ke,me),l.push(Ke,I,me),ie+=6}o.addGroup(h,ie,A),h+=ie,p+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var fi=class n extends Jn{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let d=[],f=[],p=[],h=[],m=0,D=[],u=i/2,b=0;U(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new At(f,3)),this.setAttribute("normal",new At(p,3)),this.setAttribute("uv",new At(h,2));function U(){let Q=new v,L=new v,g=0,E=(t-e)/i;for(let S=0;S<=s;S++){let A=[],R=S/s,Y=R*(t-e)+e;for(let q=0;q<=r;q++){let G=q/r,T=G*l+o,K=Math.sin(T),j=Math.cos(T);L.x=Y*K,L.y=-R*i+u,L.z=Y*j,f.push(L.x,L.y,L.z),Q.set(K,E,j).normalize(),p.push(Q.x,Q.y,Q.z),h.push(G,1-R),A.push(m++)}D.push(A)}for(let S=0;S<r;S++)for(let A=0;A<s;A++){let R=D[A][S],Y=D[A+1][S],q=D[A+1][S+1],G=D[A][S+1];(e>0||A!==0)&&(d.push(R,Y,G),g+=3),(t>0||A!==s-1)&&(d.push(Y,q,G),g+=3)}c.addGroup(b,g,0),b+=g}function y(Q){let L=m,g=new et,E=new v,S=0,A=Q===!0?e:t,R=Q===!0?1:-1;for(let q=1;q<=r;q++)f.push(0,u*R,0),p.push(0,R,0),h.push(.5,.5),m++;let Y=m;for(let q=0;q<=r;q++){let T=q/r*l+o,K=Math.cos(T),j=Math.sin(T);E.x=A*j,E.y=u*R,E.z=A*K,f.push(E.x,E.y,E.z),p.push(0,R,0),g.x=K*.5+.5,g.y=j*.5*R+.5,h.push(g.x,g.y),m++}for(let q=0;q<r;q++){let G=L+q,T=Y+q;Q===!0?d.push(T,T+1,G):d.push(T+1,T,G),S+=3}c.addGroup(b,S,Q===!0?1:2),b+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gr=class n extends fi{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var En=class n extends Jn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,d=l+1,f=e/o,p=t/l,h=[],m=[],D=[],u=[];for(let b=0;b<d;b++){let U=b*p-a;for(let y=0;y<c;y++){let Q=y*f-s;m.push(Q,-U,0),D.push(0,0,1),u.push(y/o),u.push(1-b/l)}}for(let b=0;b<l;b++)for(let U=0;U<o;U++){let y=U+c*b,Q=U+c*(b+1),L=U+1+c*(b+1),g=U+1+c*b;h.push(y,Q,g),h.push(Q,L,g)}this.setIndex(h),this.setAttribute("position",new At(m,3)),this.setAttribute("normal",new At(D,3)),this.setAttribute("uv",new At(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ar=class n extends Jn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,d=[],f=new v,p=new v,h=[],m=[],D=[],u=[];for(let b=0;b<=i;b++){let U=[],y=b/i,Q=a+y*o,L=e*Math.cos(Q),g=Math.sqrt(e*e-L*L),E=0;b===0&&a===0?E=.5/t:b===i&&l===Math.PI&&(E=-.5/t);for(let S=0;S<=t;S++){let A=S/t,R=r+A*s;f.x=-g*Math.cos(R),f.y=L,f.z=g*Math.sin(R),m.push(f.x,f.y,f.z),p.copy(f).normalize(),D.push(p.x,p.y,p.z),u.push(A+E,1-y),U.push(c++)}d.push(U)}for(let b=0;b<i;b++)for(let U=0;U<t;U++){let y=d[b][U+1],Q=d[b][U],L=d[b+1][U],g=d[b+1][U+1];(b!==0||a>0)&&h.push(y,Q,g),(b!==i-1||l<Math.PI)&&h.push(Q,L,g)}this.setIndex(h),this.setAttribute("position",new At(m,3)),this.setAttribute("normal",new At(D,3)),this.setAttribute("uv",new At(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function qi(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Id(r))r.isRenderTargetTexture?(ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Id(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function wt(n){let e={};for(let t=0;t<n.length;t++){let i=qi(n[t]);for(let r in i)e[r]=i[r]}return e}function Id(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Eu(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function jc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Gp={clone:qi,merge:wt},xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xu,this.fragmentShader=Pu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=Eu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(r.value);break;case"v2":this.uniforms[i].value=new et().fromArray(r.value);break;case"v3":this.uniforms[i].value=new v().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ne().fromArray(r.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},aa=class extends Yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},or=class extends di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var oa=class extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ca=class extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ii(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ks(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ui=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},la=class extends ui{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oc,endingEnd:oc}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case cc:s=e,o=2*t-i;break;case lc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case cc:a=e,l=2*i-t;break;case lc:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*d,this._offsetNext=a*d}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,h=this._weightNext,m=(i-t)/(r-t),D=m*m,u=D*m,b=-p*u+2*p*D-p*m,U=(1+p)*u+(-1.5-2*p)*D+(-.5+p)*m+1,y=(-1-h)*u+(1.5+h)*D+.5*m,Q=h*u-h*D;for(let L=0;L!==o;++L)s[L]=b*a[d+L]+U*a[c+L]+y*a[l+L]+Q*a[f+L];return s}},da=class extends ui{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(i-t)/(r-t),f=1-d;for(let p=0;p!==o;++p)s[p]=a[c+p]*f+a[l+p]*d;return s}},pa=class extends ui{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ha=class extends ui{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,f=this.outTangents;if(!d||!f){let m=(i-t)/(r-t),D=1-m;for(let u=0;u!==o;++u)s[u]=a[c+u]*D+a[l+u]*m;return s}let p=o*2,h=e-1;for(let m=0;m!==o;++m){let D=a[c+m],u=a[l+m],b=h*p+m*2,U=f[b],y=f[b+1],Q=e*p+m*2,L=d[Q],g=d[Q+1],E=Su(i,t,U,L,r);s[m]=Wp(E,D,y,g,u)}return s}};function Wp(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function Du(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function Su(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=Wp(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=Du(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var cn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ii(t,this.TimeBufferType),this.values=Ii(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ii(e.times,Array),values:Ii(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Ks(e.settings)&&(i.settings={inTangents:Ii(e.settings.inTangents,Array),outTangents:Ii(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ha(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Tr:t=this.InterpolantFactoryMethodDiscrete;break;case Hs:t=this.InterpolantFactoryMethodLinear;break;case js:t=this.InterpolantFactoryMethodSmooth;break;case ac:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ve("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return Hs;case this.InterpolantFactoryMethodSmooth:return js;case this.InterpolantFactoryMethodBezier:return ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Ks(this.settings)&&($d(this.settings.inTangents,e),$d(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Ks(this.settings)&&(Od(this.settings.inTangents,e),Od(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&If(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===js,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*i,p=f-i,h=f+i;for(let m=0;m!==i;++m){let D=t[f+m];if(D!==t[p+m]||D!==t[h+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,p=a*i;for(let h=0;h!==i;++h)t[p+h]=t[f+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ks(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function $d(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Od(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=Hs;var bi=class extends cn{constructor(e,t,i){super(e,t,i)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Tr;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends cn{constructor(e,t,i,r){super(e,t,i,r)}};fa.prototype.ValueTypeName="color";var ua=class extends cn{constructor(e,t,i,r){super(e,t,i,r)}};ua.prototype.ValueTypeName="number";var ba=class extends ui{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let d=c+o;c!==d;c+=4)Mn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Wr=class extends cn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new ba(this.times,this.values,this.getValueSize(),e)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends cn{constructor(e,t,i){super(e,t,i)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Tr;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends cn{constructor(e,t,i,r){super(e,t,i,r)}};ma.prototype.ValueTypeName="vector";var Ea=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,s===!1&&r.onStart!==void 0&&r.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,r.onProgress!==void 0&&r.onProgress(d,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,f){return c.push(d,f),this},this.removeHandler=function(d){let f=c.indexOf(d);return f!==-1&&c.splice(f,2),this},this.getHandler=function(d){for(let f=0,p=c.length;f<p;f+=2){let h=c[f],m=c[f+1];if(h.global&&(h.lastIndex=0),h.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zp=new Ea,xa=class{constructor(e){this.manager=e!==void 0?e:Zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Zr=class extends cr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sc=new xt,Hd=new v,zd=new v,Nr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pi,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hd),zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(sc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===er||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_s=new v,vs=new Mn,yn=new v,wr=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_s,vs,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_s,vs,yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(_s,vs,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_s,vs,yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},oi=new v,ep=new et,tp=new et,Zt=class extends wr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oi.x,oi.y).multiplyScalar(-e/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(oi.x,oi.y).multiplyScalar(-e/oi.z)}getViewSize(e,t){return this.getViewBounds(e,ep,tp),t.subVectors(tp,ep)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var dc=class extends Nr{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},lr=class extends cr{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new dc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},kr=class extends wr{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pc=class extends Nr{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ir=class extends cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new pc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $i=-90,Oi=1,dr=class extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Zt($i,Oi,e,t);r.layers=this.layers,this.add(r);let s=new Zt($i,Oi,e,t);s.layers=this.layers,this.add(s);let a=new Zt($i,Oi,e,t);a.layers=this.layers,this.add(a);let o=new Zt($i,Oi,e,t);o.layers=this.layers,this.add(o);let l=new Zt($i,Oi,e,t);l.layers=this.layers,this.add(l);let c=new Zt($i,Oi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===pn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===er)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,d]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let D=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=D,e.setRenderTarget(i,5,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(f,p,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Pa=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Gc="\\[\\]\\.:\\/",Uu=new RegExp("["+Gc+"]","g"),Wc="[^"+Gc+"]",Qu="[^"+Gc.replace("\\.","")+"]",gu=/((?:WC+[\/:])*)/.source.replace("WC",Wc),Bu=/(WCOD+)?/.source.replace("WCOD",Qu),Lu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),yu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),Ru=new RegExp("^"+gu+Bu+Lu+yu+"$"),Tu=["material","materials","bones","map"],hc=class{constructor(e,t,i){let r=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Uu,"")}static parseTrackName(e){let t=Ru.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Tu.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=hc;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var CP=new Float32Array(1);var np=new xt,$r=class{constructor(e,t,i=0,r=1/0){this.ray=new Vr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return np.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(np),this}intersectObject(e,t=!0,i=[]){return fc(e,this,i,t),i.sort(ip),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)fc(e[r],this,i,t);return i.sort(ip),i}};function ip(n,e){return n.distance-e.distance}function fc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)fc(s[a],e,t,!0)}}var $c=class $c{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};$c.prototype.isMatrix2=!0;var uc=$c;function Zc(n,e,t,i){let r=Cu(i);switch(t){case Yc:return n*e;case qc:return n*e/r.components*r.byteLength;case ya:return n*e/r.components*r.byteLength;case xi:return n*e*2/r.components*r.byteLength;case Ra:return n*e*2/r.components*r.byteLength;case Ac:return n*e*3/r.components*r.byteLength;case Sn:return n*e*4/r.components*r.byteLength;case Ta:return n*e*4/r.components*r.byteLength;case es:case ts:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ns:case is:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ma:case Ya:return Math.max(n,16)*Math.max(e,8)/4;case Ca:case Ja:return Math.max(n,8)*Math.max(e,8)/2;case Aa:case qa:case Fa:case Va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xa:case rs:case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case va:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ja:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Za:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Na:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case wa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ka:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $a:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Oa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ha:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case za:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case eo:case to:case no:return Math.ceil(n/4)*Math.ceil(e/4)*16;case io:case ro:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ss:case so:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cu(n){switch(n){case tn:case Tc:return{byteLength:1,components:1};case ur:case Cc:case Dn:return{byteLength:2,components:1};case Ba:case La:return{byteLength:2,components:4};case xn:case ga:case Pn:return{byteLength:4,components:1};case Mc:case Jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function fh(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Ju(n){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,d),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let d=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,d);else{f.sort((h,m)=>h.start-m.start);let p=0;for(let h=1;h<f.length;h++){let m=f[p],D=f[h];D.start<=m.start+m.count+1?m.count=Math.max(m.count,D.start+D.count-m.start):(++p,f[p]=D)}f.length=p+1;for(let h=0,m=f.length;h<m;h++){let D=f[h];n.bufferSubData(c,D.start*d.BYTES_PER_ELEMENT,d,D.start,D.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Yu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Au=`#ifdef USE_ALPHAHASH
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
#endif`,qu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ku=`#ifdef USE_AOMAP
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
#endif`,_u=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vu=`#ifdef USE_BATCHING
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
#endif`,ju=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nu=`#ifdef USE_IRIDESCENCE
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
#endif`,wu=`#ifdef USE_BUMPMAP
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
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,eb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nb=`#define PI 3.141592653589793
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
} // validated`,ib=`vec3 transformedNormal = objectNormal;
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
#endif`,rb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ab=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ob=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cb="gl_FragColor = linearToOutputTexel( gl_FragColor );",lb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,db=`#ifdef USE_ENVMAP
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
#endif`,pb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hb=`#ifdef USE_ENVMAP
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
#endif`,fb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ub=`#ifdef USE_ENVMAP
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
#endif`,bb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pb=`#ifdef USE_GRADIENTMAP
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
}`,Db=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ub=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gb=`#ifdef USE_ENVMAP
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
#endif`,Bb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tb=`PhysicalMaterial material;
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
#endif`,Cb=`uniform sampler2D dfgLUT;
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
}`,Mb=`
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
#endif`,Jb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ab=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_b=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jb=`#if defined( USE_POINTS_UV )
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
#endif`,Gb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nb=`#if defined( USE_MORPHCOLORS )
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
#endif`,wb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kb=`#ifdef USE_MORPHTARGETS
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
#endif`,Ib=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$b=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ob=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tm=`#ifdef USE_NORMALMAP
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
#endif`,nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Em=`float getShadowMask() {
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
}`,xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,Um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ym=`uniform sampler2D t2D;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform float backgroundBlurriness;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`#include <common>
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
}`,Km=`#if DEPTH_PACKING == 3200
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
}`,_m=`#define DISTANCE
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
}`,vm=`#define DISTANCE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,wm=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,Im=`#define LAMBERT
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
}`,$m=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,Hm=`#define NORMAL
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
}`,zm=`#define NORMAL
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
}`,e1=`#define PHONG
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
}`,t1=`#define PHONG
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
}`,n1=`#define STANDARD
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
}`,i1=`#define STANDARD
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
}`,r1=`#define TOON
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
}`,s1=`#define TOON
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
}`,a1=`uniform float size;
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
}`,o1=`uniform vec3 diffuse;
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
}`,c1=`#include <common>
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
}`,l1=`uniform vec3 color;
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
}`,d1=`uniform float rotation;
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
}`,p1=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Yu,alphahash_pars_fragment:Au,alphamap_fragment:qu,alphamap_pars_fragment:Xu,alphatest_fragment:Fu,alphatest_pars_fragment:Vu,aomap_fragment:Ku,aomap_pars_fragment:_u,batching_pars_vertex:vu,batching_vertex:ju,begin_vertex:Gu,beginnormal_vertex:Wu,bsdfs:Zu,iridescence_fragment:Nu,bumpmap_pars_fragment:wu,clipping_planes_fragment:ku,clipping_planes_pars_fragment:Iu,clipping_planes_pars_vertex:$u,clipping_planes_vertex:Ou,color_fragment:Hu,color_pars_fragment:zu,color_pars_vertex:eb,color_vertex:tb,common:nb,defaultnormal_vertex:ib,displacementmap_pars_vertex:rb,displacementmap_vertex:sb,emissivemap_fragment:ab,emissivemap_pars_fragment:ob,colorspace_fragment:cb,colorspace_pars_fragment:lb,envmap_fragment:db,envmap_common_pars_fragment:pb,envmap_pars_fragment:hb,envmap_pars_vertex:fb,envmap_physical_pars_fragment:gb,envmap_vertex:ub,fog_vertex:bb,fog_pars_vertex:mb,fog_fragment:Eb,fog_pars_fragment:xb,gradientmap_pars_fragment:Pb,lightmap_pars_fragment:Db,lights_lambert_fragment:Sb,lights_lambert_pars_fragment:Ub,lights_pars_begin:Qb,lights_toon_fragment:Bb,lights_toon_pars_fragment:Lb,lights_phong_fragment:yb,lights_phong_pars_fragment:Rb,lights_physical_fragment:Tb,lights_physical_pars_fragment:Cb,lights_fragment_begin:Mb,lights_fragment_maps:Jb,lights_fragment_end:Yb,lightprobes_pars_fragment:Ab,logdepthbuf_fragment:qb,logdepthbuf_pars_fragment:Xb,logdepthbuf_pars_vertex:Fb,logdepthbuf_vertex:Vb,map_fragment:Kb,map_pars_fragment:_b,map_particle_fragment:vb,map_particle_pars_fragment:jb,metalnessmap_fragment:Gb,metalnessmap_pars_fragment:Wb,morphinstance_vertex:Zb,morphcolor_vertex:Nb,morphnormal_vertex:wb,morphtarget_pars_vertex:kb,morphtarget_vertex:Ib,normal_fragment_begin:$b,normal_fragment_maps:Ob,normal_pars_fragment:Hb,normal_pars_vertex:zb,normal_vertex:em,normalmap_pars_fragment:tm,clearcoat_normal_fragment_begin:nm,clearcoat_normal_fragment_maps:im,clearcoat_pars_fragment:rm,iridescence_pars_fragment:sm,opaque_fragment:am,packing:om,premultiplied_alpha_fragment:cm,project_vertex:lm,dithering_fragment:dm,dithering_pars_fragment:pm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:um,shadowmap_pars_vertex:bm,shadowmap_vertex:mm,shadowmask_pars_fragment:Em,skinbase_vertex:xm,skinning_pars_vertex:Pm,skinning_vertex:Dm,skinnormal_vertex:Sm,specularmap_fragment:Um,specularmap_pars_fragment:Qm,tonemapping_fragment:gm,tonemapping_pars_fragment:Bm,transmission_fragment:Lm,transmission_pars_fragment:ym,uv_pars_fragment:Rm,uv_pars_vertex:Tm,uv_vertex:Cm,worldpos_vertex:Mm,background_vert:Jm,background_frag:Ym,backgroundCube_vert:Am,backgroundCube_frag:qm,cube_vert:Xm,cube_frag:Fm,depth_vert:Vm,depth_frag:Km,distance_vert:_m,distance_frag:vm,equirect_vert:jm,equirect_frag:Gm,linedashed_vert:Wm,linedashed_frag:Zm,meshbasic_vert:Nm,meshbasic_frag:wm,meshlambert_vert:km,meshlambert_frag:Im,meshmatcap_vert:$m,meshmatcap_frag:Om,meshnormal_vert:Hm,meshnormal_frag:zm,meshphong_vert:e1,meshphong_frag:t1,meshphysical_vert:n1,meshphysical_frag:i1,meshtoon_vert:r1,meshtoon_frag:s1,points_vert:a1,points_frag:o1,shadow_vert:c1,shadow_frag:l1,sprite_vert:d1,sprite_frag:p1},Ue={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},Xn={basic:{uniforms:wt([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:wt([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:wt([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:wt([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:wt([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Oe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:wt([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:wt([Ue.points,Ue.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:wt([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:wt([Ue.common,Ue.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:wt([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:wt([Ue.sprite,Ue.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:wt([Ue.common,Ue.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:wt([Ue.lights,Ue.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Xn.physical={uniforms:wt([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var oo={r:0,b:0,g:0},h1=new xt,uh=new Ne;uh.set(-1,0,0,0,1,0,0,0,1);function f1(n,e,t,i,r,s){let a=new Oe(0),o=r===!0?0:1,l,c,d=null,f=0,p=null;function h(U){let y=U.isScene===!0?U.background:null;if(y&&y.isTexture){let Q=U.backgroundBlurriness>0;y=e.get(y,Q)}return y}function m(U){let y=!1,Q=h(U);Q===null?u(a,o):Q&&Q.isColor&&(u(Q,1),y=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?t.buffers.color.setClear(0,0,0,1,s):L==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function D(U,y){let Q=h(y);Q&&Q.isCubeTexture?(c===void 0&&(c=new St(new hi(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:qi(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,g,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=Q,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h1.makeRotationFromEuler(y.backgroundRotation)).transpose(),Q.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(uh),c.material.toneMapped=it.getTransfer(Q.colorSpace)!==dt,(d!==Q||f!==Q.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=Q,f=Q.version,p=n.toneMapping),c.layers.enableAll(),U.unshift(c,c.geometry,c.material,0,0,null)):Q&&Q.isTexture&&(l===void 0&&(l=new St(new En(2,2),new Yn({name:"BackgroundMaterial",uniforms:qi(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=Q,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=it.getTransfer(Q.colorSpace)!==dt,Q.matrixAutoUpdate===!0&&Q.updateMatrix(),l.material.uniforms.uvTransform.value.copy(Q.matrix),(d!==Q||f!==Q.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=Q,f=Q.version,p=n.toneMapping),l.layers.enableAll(),U.unshift(l,l.geometry,l.material,0,0,null))}function u(U,y){U.getRGB(oo,jc(n)),t.buffers.color.setClear(oo.r,oo.g,oo.b,y,s)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(U,y=1){a.set(U),o=y,u(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(U){o=U,u(a,o)},render:m,addToRenderList:D,dispose:b}}function u1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null),s=r,a=!1;function o(Y,q,G,T,K){let j=!1,_=f(Y,T,G,q);s!==_&&(s=_,c(s.object)),j=h(Y,T,G,K),j&&m(Y,T,G,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,Q(Y,q,G,T),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function c(Y){return n.bindVertexArray(Y)}function d(Y){return n.deleteVertexArray(Y)}function f(Y,q,G,T){let K=T.wireframe===!0,j=i[q.id];j===void 0&&(j={},i[q.id]=j);let _=Y.isInstancedMesh===!0?Y.id:0,ie=j[_];ie===void 0&&(ie={},j[_]=ie);let Z=ie[G.id];Z===void 0&&(Z={},ie[G.id]=Z);let ee=Z[K];return ee===void 0&&(ee=p(l()),Z[K]=ee),ee}function p(Y){let q=[],G=[],T=[];for(let K=0;K<t;K++)q[K]=0,G[K]=0,T[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:G,attributeDivisors:T,object:Y,attributes:{},index:null}}function h(Y,q,G,T){let K=s.attributes,j=q.attributes,_=0,ie=G.getAttributes();for(let Z in ie)if(ie[Z].location>=0){let ne=K[Z],De=j[Z];if(De===void 0&&(Z==="instanceMatrix"&&Y.instanceMatrix&&(De=Y.instanceMatrix),Z==="instanceColor"&&Y.instanceColor&&(De=Y.instanceColor)),ne===void 0||ne.attribute!==De||De&&ne.data!==De.data)return!0;_++}return s.attributesNum!==_||s.index!==T}function m(Y,q,G,T){let K={},j=q.attributes,_=0,ie=G.getAttributes();for(let Z in ie)if(ie[Z].location>=0){let ne=j[Z];ne===void 0&&(Z==="instanceMatrix"&&Y.instanceMatrix&&(ne=Y.instanceMatrix),Z==="instanceColor"&&Y.instanceColor&&(ne=Y.instanceColor));let De={};De.attribute=ne,ne&&ne.data&&(De.data=ne.data),K[Z]=De,_++}s.attributes=K,s.attributesNum=_,s.index=T}function D(){let Y=s.newAttributes;for(let q=0,G=Y.length;q<G;q++)Y[q]=0}function u(Y){b(Y,0)}function b(Y,q){let G=s.newAttributes,T=s.enabledAttributes,K=s.attributeDivisors;G[Y]=1,T[Y]===0&&(n.enableVertexAttribArray(Y),T[Y]=1),K[Y]!==q&&(n.vertexAttribDivisor(Y,q),K[Y]=q)}function U(){let Y=s.newAttributes,q=s.enabledAttributes;for(let G=0,T=q.length;G<T;G++)q[G]!==Y[G]&&(n.disableVertexAttribArray(G),q[G]=0)}function y(Y,q,G,T,K,j,_){_===!0?n.vertexAttribIPointer(Y,q,G,K,j):n.vertexAttribPointer(Y,q,G,T,K,j)}function Q(Y,q,G,T){D();let K=T.attributes,j=G.getAttributes(),_=q.defaultAttributeValues;for(let ie in j){let Z=j[ie];if(Z.location>=0){let ee=K[ie];if(ee===void 0&&(ie==="instanceMatrix"&&Y.instanceMatrix&&(ee=Y.instanceMatrix),ie==="instanceColor"&&Y.instanceColor&&(ee=Y.instanceColor)),ee!==void 0){let ne=ee.normalized,De=ee.itemSize,Ke=e.get(ee);if(Ke===void 0)continue;let I=Ke.buffer,me=Ke.type,Be=Ke.bytesPerElement,Je=me===n.INT||me===n.UNSIGNED_INT||ee.gpuType===ga;if(ee.isInterleavedBufferAttribute){let Pe=ee.data,_e=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,mt=ee.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let Ae=0;Ae<Z.locationSize;Ae++)b(Z.location+Ae,Pe.meshPerAttribute);Y.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let Ae=0;Ae<Z.locationSize;Ae++)u(Z.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,I);for(let Ae=0;Ae<Z.locationSize;Ae++)y(Z.location+Ae,De/Z.locationSize,me,ne,_e*Be,(mt+De/Z.locationSize*Ae)*Be,Je)}else{if(ee.isInstancedBufferAttribute){for(let Pe=0;Pe<Z.locationSize;Pe++)b(Z.location+Pe,ee.meshPerAttribute);Y.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Pe=0;Pe<Z.locationSize;Pe++)u(Z.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,I);for(let Pe=0;Pe<Z.locationSize;Pe++)y(Z.location+Pe,De/Z.locationSize,me,ne,De*Be,De/Z.locationSize*Pe*Be,Je)}}else if(_!==void 0){let ne=_[ie];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(Z.location,ne);break;case 3:n.vertexAttrib3fv(Z.location,ne);break;case 4:n.vertexAttrib4fv(Z.location,ne);break;default:n.vertexAttrib1fv(Z.location,ne)}}}}U()}function L(){A();for(let Y in i){let q=i[Y];for(let G in q){let T=q[G];for(let K in T){let j=T[K];for(let _ in j)d(j[_].object),delete j[_];delete T[K]}}delete i[Y]}}function g(Y){if(i[Y.id]===void 0)return;let q=i[Y.id];for(let G in q){let T=q[G];for(let K in T){let j=T[K];for(let _ in j)d(j[_].object),delete j[_];delete T[K]}}delete i[Y.id]}function E(Y){for(let q in i){let G=i[q];for(let T in G){let K=G[T];if(K[Y.id]===void 0)continue;let j=K[Y.id];for(let _ in j)d(j[_].object),delete j[_];delete K[Y.id]}}}function S(Y){for(let q in i){let G=i[q],T=Y.isInstancedMesh===!0?Y.id:0,K=G[T];if(K!==void 0){for(let j in K){let _=K[j];for(let ie in _)d(_[ie].object),delete _[ie];delete K[j]}delete G[T],Object.keys(G).length===0&&delete i[q]}}}function A(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:L,releaseStatesOfGeometry:g,releaseStatesOfObject:S,releaseStatesOfProgram:E,initAttributes:D,enableAttribute:u,disableUnusedAttributes:U}}function b1(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let p=0;for(let h=0;h<d;h++)p+=c[h];t.update(p,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function m1(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==Sn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let S=E===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==tn&&E!==Pn&&!S&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(ve("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),b=n.getParameter(n.MAX_VERTEX_ATTRIBS),U=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),Q=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),g=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:D,maxCubemapSize:u,maxAttributes:b,maxVertexUniforms:U,maxVaryings:y,maxFragmentUniforms:Q,maxSamples:L,samples:g}}function E1(n){let e=this,t=null,i=0,r=!1,s=!1,a=new an,o=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let h=f.length!==0||p||i!==0||r;return r=p,i=f.length,h},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){t=d(f,p,0)},this.setState=function(f,p,h){let m=f.clippingPlanes,D=f.clipIntersection,u=f.clipShadows,b=n.get(f);if(!r||m===null||m.length===0||s&&!u)s?d(null):c();else{let U=s?0:i,y=U*4,Q=b.clippingState||null;l.value=Q,Q=d(m,p,y,h);for(let L=0;L!==y;++L)Q[L]=t[L];b.clippingState=Q,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=U}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,p,h,m){let D=f!==null?f.length:0,u=null;if(D!==0){if(u=l.value,m!==!0||u===null){let b=h+D*4,U=p.matrixWorldInverse;o.getNormalMatrix(U),(u===null||u.length<b)&&(u=new Float32Array(b));for(let y=0,Q=h;y!==D;++y,Q+=4)a.copy(f[y]).applyMatrix4(U,o),a.normal.toArray(u,Q),u[Q+3]=a.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=D,e.numIntersection=0,u}}var ls=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Kr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hi(5,5,5),s=new Yn({name:"CubemapFromEquirect",uniforms:qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ot,blending:Mi});s.uniforms.tEquirect.value=t;let a=new St(r,s),o=t.minFilter;return t.minFilter===$n&&(t.minFilter=It),new dr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Np=256,x1=3,P1=20,bh=256,mh=16,D1=3,S1=new v,U1=new Oe,lo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dr(1,10,null),this._boxMesh=new St(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=S1}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,D=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,D===null&&(e.background=l.getClearColor(U1));let u=new dr(i,r,d);return u.position.copy(o),u.update(l,e),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=h,l.autoClearStencil=m,e.background=D,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Np,vp(e))}_fromTexture(e,t){e.mapping===Yi||e.mapping===fr?this._setSize(e.image.length===0?Np:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=wp(e,!1,!1),i=Math.log2(e)-x1;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Yi||e.mapping===fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ip()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Q1(),this._integrationMaterial=g1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/mh);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-D1)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(bh*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=B1());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function wp(n,e,t){return new ls(n,{minFilter:$n,generateMipmaps:e,type:Dn,colorSpace:Cr,depthBuffer:t})}function ds(n,e,t){return new Yn({name:n,uniforms:e,vertexShader:He.cube_vert,fragmentShader:t,side:Ot,blending:Mi,depthTest:!1,depthWrite:!1})}function Q1(){return ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bh}u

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
	`)}function g1(){return ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mh}},`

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
	`)}function B1(){return ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P1}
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
	`)}function kp(){return ds("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ip(){return ds("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function L1(n){let e=new WeakMap,t=new WeakMap,i=null;function r(p,h=!1){return p==null?null:h?a(p):s(p)}function s(p){if(p&&p.isTexture){let h=p.mapping;if(h===Sa||h===Ua)if(e.has(p)){let m=e.get(p).texture;return o(m,p.mapping)}else{let m=p.image;if(m&&m.height>0){let D=new ls(m.height);return D.fromEquirectangularTexture(n,p),e.set(p,D),p.addEventListener("dispose",c),o(D.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let h=p.mapping,m=h===Sa||h===Ua,D=h===Yi||h===fr;if(m||D){let u=t.get(p),b=u!==void 0?u.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==b)return i===null&&(i=new lo(n)),u=m?i.fromEquirectangular(p,u):i.fromCubemap(p,u),u.texture.pmremVersion=p.pmremVersion,t.set(p,u),u.texture;if(u!==void 0)return u.texture;{let U=p.image;return m&&U&&U.height>0||D&&U&&l(U)?(i===null&&(i=new lo(n)),u=m?i.fromEquirectangular(p):i.fromCubemap(p),u.texture.pmremVersion=p.pmremVersion,t.set(p,u),p.addEventListener("dispose",d),u.texture):null}}}return p}function o(p,h){return h===Sa?p.mapping=Yi:h===Ua&&(p.mapping=fr),p}function l(p){let h=0,m=6;for(let D=0;D<m;D++)p[D]!==void 0&&h++;return h===m}function c(p){let h=p.target;h.removeEventListener("dispose",c);let m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function d(p){let h=p.target;h.removeEventListener("dispose",d);let m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function y1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Rr("WebGLRenderer: "+i+" extension not supported."),r}}}function R1(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let u in m.attributes)e.remove(m.attributes[u]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);let D=s.get(m);D&&(e.remove(D),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,D){return r[D.id]!==void 0||(D.addEventListener("dispose",o),r[D.id]=new WeakRef(D),a.register(D,D.id,D),t.memory.geometries++),D}function d(m){let D=m.attributes;for(let u in D)e.update(D[u],n.ARRAY_BUFFER)}function f(m){let D=m.index,u=m.attributes.position,b=0;if(u===void 0)return;let U=D!==null?D.array.length:u.array.length/3-1,y=u.count>=65535?Fr:Xr,Q=new y(Math.ceil(U/3)*6,1),L=Q.array;if(D!==null){let E=D.array;b=D.version;for(let S=0,A=0;S<U;S+=3){let R=E[S+0],Y=E[S+1],q=E[S+2];L[A++]=R,L[A++]=Y,L[A++]=Y,L[A++]=q,L[A++]=q,L[A++]=R}}else{b=u.version;for(let E=0,S=0;E<U;E+=3){let A=E+0,R=E+1,Y=E+2;L[S++]=A,L[S++]=R,L[S++]=R,L[S++]=Y,L[S++]=Y,L[S++]=A}}Q.version=b;let g=s.get(m);g&&e.remove(g),s.set(m,Q)}function p(m){let D=s.get(m);if(D){let u=m.index;u!==null&&D.version<u.version&&f(m)}else f(m);return s.get(m)}function h(){for(let m in r){let D=r[m].deref();D!==void 0&&l(D)}}return{get:c,update:d,getWireframeAttribute:p,dispose:h}}function T1(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,s,f*a),t.update(p,i,1)}function c(f,p,h){h!==0&&(n.drawElementsInstanced(i,p,s,f*a,h),t.update(p,i,h))}function d(f,p,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,h);let D=0;for(let u=0;u<h;u++)D+=p[u];t.update(D,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function C1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function M1(n,e,t){let i=new WeakMap,r=new Pt;function s(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0,p=i.get(o);if(p===void 0||p.count!==f){let A=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();let h=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,D=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],U=o.morphAttributes.color||[],y=0;h===!0&&(y=1),m===!0&&(y=2),D===!0&&(y=3);let Q=o.attributes.position.count*y,L=1;Q>e.maxTextureSize&&(L=Math.ceil(Q/e.maxTextureSize),Q=e.maxTextureSize);let g=new Float32Array(Q*L*4*f),E=new Yr(g,Q,L,f);E.type=Pn,E.needsUpdate=!0;let S=y*4;for(let R=0;R<f;R++){let Y=u[R],q=b[R],G=U[R],T=Q*L*4*R;for(let K=0;K<Y.count;K++){let j=K*S;h===!0&&(r.fromBufferAttribute(Y,K),g[T+j+0]=r.x,g[T+j+1]=r.y,g[T+j+2]=r.z,g[T+j+3]=0),m===!0&&(r.fromBufferAttribute(q,K),g[T+j+4]=r.x,g[T+j+5]=r.y,g[T+j+6]=r.z,g[T+j+7]=0),D===!0&&(r.fromBufferAttribute(G,K),g[T+j+8]=r.x,g[T+j+9]=r.y,g[T+j+10]=r.z,g[T+j+11]=G.itemSize===4?r.w:1)}}p={count:f,texture:E,size:new et(Q,L)},i.set(o,p),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let D=0;D<c.length;D++)h+=c[D];let m=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function J1(n,e,t,i,r){let s=new WeakMap;function a(c){let d=r.render.frame,f=c.geometry,p=e.get(c,f);if(s.get(p)!==d&&(e.update(p),s.set(p,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==d&&(h.update(),s.set(h,d))}return p}function o(){s=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var Y1={[Uc]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[gc]:"CINEON_TONE_MAPPING",[Hr]:"ACES_FILMIC_TONE_MAPPING",[Lc]:"AGX_TONE_MAPPING",[yc]:"NEUTRAL_TONE_MAPPING",[Bc]:"CUSTOM_TONE_MAPPING"};function A1(n,e,t,i,r,s){let a=new on(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new Jn;d.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new At([0,2,0,0,2,0],2));let f=new aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new St(d,f),h=new kr(-1,1,1,-1,0,1),m=null,D=null,u=!1,b,U=null,y=[],Q=!1;this.setSize=function(L,g){a.setSize(L,g),o!==null&&o.setSize(L,g),l!==null&&l.setSize(L,g);for(let E=0;E<y.length;E++){let S=y[E];S.setSize&&S.setSize(L,g)}},this.setEffects=function(L){y=L,Q=y.length>0&&y[0].isRenderPass===!0;let g=a.width,E=a.height;y.length>0&&o===null&&(o=new on(g,E,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new on(g,E,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let S=r===!0&&y.some(A=>A.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new In(g,E),s===!0&&(c.format=On,c.type=Ai)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let A=0;A<y.length;A++){let R=y[A];R.setSize&&R.setSize(g,E),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(L,g){if(u||L.toneMapping===An&&y.length===0)return!1;if(U=g,g!==null){let E=g.width,S=g.height;(a.width!==E||a.height!==S)&&this.setSize(E,S)}return Q===!1&&L.setRenderTarget(a),b=L.toneMapping,L.toneMapping=An,!0},this.hasRenderPass=function(){return Q},this.end=function(L,g){L.toneMapping=b,u=!0;let E=a,S=o;for(let A=0;A<y.length;A++){let R=y[A];R.enabled!==!1&&(R.render(L,S,E,g),R.needsSwap!==!1&&(E=S,S=S===o?l:o))}if(m!==L.outputColorSpace||D!==L.toneMapping){m=L.outputColorSpace,D=L.toneMapping,f.defines={},it.getTransfer(m)===dt&&(f.defines.SRGB_TRANSFER="");let A=Y1[D];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,L.setRenderTarget(U),L.render(p,h),U=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}var Eh=new $t,xh=new In(1,1),Ph=new vr(1),Dh=new Yr,Sh=new na,Uh=new Kr,$p=[],Op=[],Hp=new Float32Array(16),zp=new Float32Array(9),eh=new Float32Array(4);function mr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=$p[r];if(s===void 0&&(s=new Float32Array(r),$p[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Tt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ct(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ho(n,e){let t=Op[e];t===void 0&&(t=new Int32Array(e),Op[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function q1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function X1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2fv(this.addr,e),Ct(t,e)}}function F1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;n.uniform3fv(this.addr,e),Ct(t,e)}}function V1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4fv(this.addr,e),Ct(t,e)}}function K1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Tt(t,i))return;eh.set(i),n.uniformMatrix2fv(this.addr,!1,eh),Ct(t,i)}}function _1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Tt(t,i))return;zp.set(i),n.uniformMatrix3fv(this.addr,!1,zp),Ct(t,i)}}function v1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Tt(t,i))return;Hp.set(i),n.uniformMatrix4fv(this.addr,!1,Hp),Ct(t,i)}}function j1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function G1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2iv(this.addr,e),Ct(t,e)}}function W1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3iv(this.addr,e),Ct(t,e)}}function Z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4iv(this.addr,e),Ct(t,e)}}function N1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function w1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2uiv(this.addr,e),Ct(t,e)}}function k1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3uiv(this.addr,e),Ct(t,e)}}function I1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4uiv(this.addr,e),Ct(t,e)}}function fo(n){return n.version===0&&(n.compareFunction=Vc,n.needsUpdate=!0),n}function $1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=fo(xh):s=Eh,t.setTexture2D(e||s,r)}function O1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Sh,r)}function H1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=fo(Ph):s=Uh,t.setTextureCube(e||s,r)}function z1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Dh,r)}function e0(n){switch(n){case 5126:return q1;case 35664:return X1;case 35665:return F1;case 35666:return V1;case 35674:return K1;case 35675:return _1;case 35676:return v1;case 5124:case 35670:return j1;case 35667:case 35671:return G1;case 35668:case 35672:return W1;case 35669:case 35673:return Z1;case 5125:return N1;case 36294:return w1;case 36295:return k1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return z1}}function t0(n,e){n.uniform1fv(this.addr,e)}function n0(n,e){let t=mr(e,this.size,2);n.uniform2fv(this.addr,t)}function i0(n,e){let t=mr(e,this.size,3);n.uniform3fv(this.addr,t)}function r0(n,e){let t=mr(e,this.size,4);n.uniform4fv(this.addr,t)}function s0(n,e){let t=mr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function a0(n,e){let t=mr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function o0(n,e){let t=mr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function c0(n,e){n.uniform1iv(this.addr,e)}function l0(n,e){n.uniform2iv(this.addr,e)}function d0(n,e){n.uniform3iv(this.addr,e)}function p0(n,e){n.uniform4iv(this.addr,e)}function h0(n,e){n.uniform1uiv(this.addr,e)}function f0(n,e){n.uniform2uiv(this.addr,e)}function u0(n,e){n.uniform3uiv(this.addr,e)}function b0(n,e){n.uniform4uiv(this.addr,e)}function m0(n,e,t){let i=this.cache,r=e.length,s=ho(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),Ct(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=fo(xh):a=Eh;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function E0(n,e,t){let i=this.cache,r=e.length,s=ho(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),Ct(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Sh,s[a])}function x0(n,e,t){let i=this.cache,r=e.length,s=ho(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),Ct(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=fo(Ph):a=Uh;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function P0(n,e,t){let i=this.cache,r=e.length,s=ho(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),Ct(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Dh,s[a])}function D0(n){switch(n){case 5126:return t0;case 35664:return n0;case 35665:return i0;case 35666:return r0;case 35674:return s0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return c0;case 35667:case 35671:return l0;case 35668:case 35672:return d0;case 35669:case 35673:return p0;case 5125:return h0;case 36294:return f0;case 36295:return u0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return P0}}var zc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=e0(t.type)}},el=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D0(t.type)}},tl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function th(n,e){n.seq.push(e),n.map[e.id]=e}function S0(n,e,t){let i=n.name,r=i.length;for(Oc.lastIndex=0;;){let s=Oc.exec(i),a=Oc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){th(t,c===void 0?new zc(o,n,e):new el(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new tl(o),th(t,f)),t=f}}}var br=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);S0(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function nh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var U0=37297,Q0=0;function g0(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var ih=new Ne;function B0(n){it._getMatrix(ih,it.workingColorSpace,n);let e=`mat3( ${ih.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Mr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function rh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+g0(n.getShaderSource(e),o)}else return s}function L0(n,e){let t=B0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y0={[Uc]:"Linear",[Qc]:"Reinhard",[gc]:"Cineon",[Hr]:"ACESFilmic",[Lc]:"AgX",[yc]:"Neutral",[Bc]:"Custom"};function R0(n,e){let t=y0[e];return t===void 0?(ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var co=new v;function T0(){it.getLuminanceCoefficients(co);let n=co.x.toFixed(4),e=co.y.toFixed(4),t=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function M0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function J0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function cs(n){return n!==""}function sh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ah(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(n){return n.replace(Y0,A0)}function A0(n,e){let t=He[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nl(t)}var q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oh(n){return n.replace(q0,X0)}function X0(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ch(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var F0={[Or]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function V0(n){return F0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var K0={[fr]:"ENVMAP_MODE_REFRACTION"};function _0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":K0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v0={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[Bp]:"ENVMAP_BLENDING_MIX",[Lp]:"ENVMAP_BLENDING_ADD"};function j0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":v0[n.combine]||"ENVMAP_BLENDING_NONE"}function G0(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=V0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=_0(t),f=j0(t),p=C0(t),h=M0(s),m=r.createProgram(),D,u,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(D=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(cs).join(`
`),D.length>0&&(D+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(cs).join(`
`),u.length>0&&(u+=`
`)):(D=[ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),u=[ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==An?"#define TONE_MAPPING":"",t.toneMapping!==An?He.tonemapping_pars_fragment:"",t.toneMapping!==An?R0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,L0("linearToOutputTexel",t.outputColorSpace),T0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cs).join(`
`)),a=nl(a),a=sh(a,t),a=ah(a,t),o=nl(o),o=sh(o,t),o=ah(o,t),a=oh(a),o=oh(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,D=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,u=["#define varying in",t.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let U=b+D+a,y=b+u+o,Q=nh(r,r.VERTEX_SHADER,U),L=nh(r,r.FRAGMENT_SHADER,y);r.attachShader(m,Q),r.attachShader(m,L),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function g(R){if(n.debug.checkShaderErrors){let Y=r.getProgramInfoLog(m)||"",q=r.getShaderInfoLog(Q)||"",G=r.getShaderInfoLog(L)||"",T=Y.trim(),K=q.trim(),j=G.trim(),_=!0,ie=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(_=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,Q,L);else{let Z=rh(r,Q,"vertex"),ee=rh(r,L,"fragment");je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+T+`
`+Z+`
`+ee)}else T!==""?ve("WebGLProgram: Program Info Log:",T):(K===""||j==="")&&(ie=!1);ie&&(R.diagnostics={runnable:_,programLog:T,vertexShader:{log:K,prefix:D},fragmentShader:{log:j,prefix:u}})}r.deleteShader(Q),r.deleteShader(L),E=new br(r,m),S=J0(r,m)}let E;this.getUniforms=function(){return E===void 0&&g(this),E};let S;this.getAttributes=function(){return S===void 0&&g(this),S};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(m,U0)),A},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Q0++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=Q,this.fragmentShader=L,this}var W0=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new rl(e),t.set(e,i)),i}},rl=class{constructor(e){this.id=W0++,this.code=e,this.usedTimes=0}};function Z0(n){return n===xi||n===rs||n===ss}function N0(n,e,t,i,r,s){let a=new ir,o=new il,l=new Set,c=[],d=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,S,A,R,Y,q){let G=R.fog,T=Y.geometry,K=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?R.environment:null,j=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,_=e.get(E.envMap||K,j),ie=p[E.type],Z=i.precision;E.precision!==null&&(Z=i.getMaxPrecision(E.precision),Z!==E.precision&&ve("WebGLProgram.getParameters:",E.precision,"not supported, using",Z,"instead."));let ee=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,ne=ee!==void 0?ee.length:0,De=0;T.morphAttributes.position!==void 0&&(De=1),T.morphAttributes.normal!==void 0&&(De=2),T.morphAttributes.color!==void 0&&(De=3);let Ke,I,me,Be;if(ie){let Se=Xn[ie];Ke=Se.vertexShader,I=Se.fragmentShader}else{Ke=E.vertexShader,I=E.fragmentShader;let Se=o.getVertexShaderStage(E),ht=o.getFragmentShaderStage(E);o.update(E,Se,ht),me=Se.id,Be=ht.id}let Je=n.getRenderTarget(),Pe=n.state.buffers.depth.getReversed(),_e=Y.isInstancedMesh===!0,mt=Y.isBatchedMesh===!0,Ae=!!E.map,N=!!E.matcap,ae=!!_,le=ae&&_.isPMREMTexture===!0,Le=!!E.aoMap,Ye=!!E.lightMap,Ge=!!E.bumpMap&&E.wireframe===!1,z=!!E.normalMap,oe=!!E.displacementMap,Qe=!!E.emissiveMap,We=!!E.metalnessMap,Fe=!!E.roughnessMap,ct=E.anisotropy>0,J=E.clearcoat>0,Lt=E.diffuseRoughness>0,lt=E.dispersion>0,pt=E.retroreflectivity>0,he=E.iridescence>0,Ut=E.sheen>0,Xe=E.transmission>0,Ze=ct&&!!E.anisotropyMap,B=J&&!!E.clearcoatMap,x=J&&!!E.clearcoatNormalMap,X=J&&!!E.clearcoatRoughnessMap,re=Lt&&!!E.diffuseRoughnessMap,te=he&&!!E.iridescenceMap,de=he&&!!E.iridescenceThicknessMap,Ee=Ut&&!!E.sheenColorMap,$=Ut&&!!E.sheenRoughnessMap,O=!!E.specularMap,fe=!!E.specularColorMap,C=!!E.specularIntensityMap,H=Xe&&!!E.transmissionMap,w=Xe&&!!E.thicknessMap,ue=!!E.gradientMap,ce=!!E.alphaMap,pe=E.alphaTest>0,Me=!!E.alphaHash,$e=!!E.extensions,se=An;E.toneMapped&&(Je===null||Je.isXRRenderTarget===!0)&&(se=n.toneMapping);let qe=le?_.isCompressedCubeTexture?_.image[0].mipmaps:_.mipmaps:null,Ie={shaderID:ie,shaderType:E.type,shaderName:E.name,vertexShader:Ke,fragmentShader:I,defines:E.defines,customVertexShaderID:me,customFragmentShaderID:Be,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:Z,batching:mt,batchingColor:mt&&Y._colorsTexture!==null,instancing:_e,instancingColor:_e&&Y.instanceColor!==null,instancingMorph:_e&&Y.morphTexture!==null,outputColorSpace:Je===null?n.outputColorSpace:Je.isXRRenderTarget===!0?Je.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:Ae,matcap:N,envMap:ae,envMapMode:ae&&_.mapping,envMapPMREM:le,envMapMaxLod:le?qe.length-1:null,envMapSize:le?qe[0].width:null,aoMap:Le,lightMap:Ye,bumpMap:Ge,normalMap:z,displacementMap:oe,emissiveMap:Qe,normalMapObjectSpace:z&&E.normalMapType===Tp,normalMapTangentSpace:z&&E.normalMapType===ao,packedNormalMap:z&&E.normalMapType===ao&&Z0(E.normalMap.format),metalnessMap:We,roughnessMap:Fe,anisotropy:ct,anisotropyMap:Ze,clearcoat:J,clearcoatMap:B,clearcoatNormalMap:x,clearcoatRoughnessMap:X,diffuseRoughness:Lt,diffuseRoughnessMap:re,dispersion:lt,retroreflection:pt,iridescence:he,iridescenceMap:te,iridescenceThicknessMap:de,sheen:Ut,sheenColorMap:Ee,sheenRoughnessMap:$,specularMap:O,specularColorMap:fe,specularIntensityMap:C,transmission:Xe,transmissionMap:H,thicknessMap:w,gradientMap:ue,opaque:E.transparent===!1&&E.blending===hr&&E.alphaToCoverage===!1,alphaMap:ce,alphaTest:pe,alphaHash:Me,combine:E.combine,mapUv:Ae&&h(E.map.channel),aoMapUv:Le&&h(E.aoMap.channel),lightMapUv:Ye&&h(E.lightMap.channel),bumpMapUv:Ge&&h(E.bumpMap.channel),normalMapUv:z&&h(E.normalMap.channel),displacementMapUv:oe&&h(E.displacementMap.channel),emissiveMapUv:Qe&&h(E.emissiveMap.channel),metalnessMapUv:We&&h(E.metalnessMap.channel),roughnessMapUv:Fe&&h(E.roughnessMap.channel),anisotropyMapUv:Ze&&h(E.anisotropyMap.channel),clearcoatMapUv:B&&h(E.clearcoatMap.channel),clearcoatNormalMapUv:x&&h(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&h(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&h(E.diffuseRoughnessMap.channel),iridescenceMapUv:te&&h(E.iridescenceMap.channel),iridescenceThicknessMapUv:de&&h(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&h(E.sheenColorMap.channel),sheenRoughnessMapUv:$&&h(E.sheenRoughnessMap.channel),specularMapUv:O&&h(E.specularMap.channel),specularColorMapUv:fe&&h(E.specularColorMap.channel),specularIntensityMapUv:C&&h(E.specularIntensityMap.channel),transmissionMapUv:H&&h(E.transmissionMap.channel),thicknessMapUv:w&&h(E.thicknessMap.channel),alphaMapUv:ce&&h(E.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(z||ct),vertexNormals:!!T.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!T.attributes.uv&&(Ae||ce),fog:!!G,useFog:E.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||T.attributes.normal===void 0&&z===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Pe,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:De,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:q.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Ae&&E.map.isVideoTexture===!0&&it.getTransfer(E.map.colorSpace)===dt,decodeVideoTextureEmissive:Qe&&E.emissiveMap.isVideoTexture===!0&&it.getTransfer(E.emissiveMap.colorSpace)===dt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ht,flipSided:E.side===Ot,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:$e&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&E.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function D(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let A in E.defines)S.push(A),S.push(E.defines[A]);return E.isRawShaderMaterial===!1&&(u(S,E),b(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function u(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapPMREM),E.push(S.envMapMaxLod),E.push(S.envMapSize),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.diffuseRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.numSunLights),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numSunLightShadows),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.numLightProbeGrids),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function b(E,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),E.push(a.mask)}function U(E){let S=p[E.type],A;if(S){let R=Xn[S];A=Gp.clone(R.uniforms)}else A=E.uniforms;return A}function y(E,S){let A=d.get(S);return A!==void 0?++A.usedTimes:(A=new G0(n,S,E,r),c.push(A),d.set(S,A)),A}function Q(E){if(--E.usedTimes===0){let S=c.indexOf(E);c[S]=c[c.length-1],c.pop(),d.delete(E.cacheKey),E.destroy()}}function L(E){o.remove(E)}function g(){o.dispose()}return{getParameters:m,getProgramCacheKey:D,getUniforms:U,acquireProgram:y,releaseProgram:Q,releaseShaderCache:L,programs:c,dispose:g}}function w0(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function k0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function lh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function dh(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(p){let h=0;return p.isInstancedMesh&&(h+=2),p.isSkinnedMesh&&(h+=1),h}function o(p,h,m,D,u,b){let U=n[e];return U===void 0?(U={id:p.id,object:p,geometry:h,material:m,materialVariant:a(p),groupOrder:D,renderOrder:p.renderOrder,z:u,group:b},n[e]=U):(U.id=p.id,U.object=p,U.geometry=h,U.material=m,U.materialVariant=a(p),U.groupOrder=D,U.renderOrder=p.renderOrder,U.z=u,U.group=b),e++,U}function l(p,h,m,D,u,b,U){U.reversedDepth===!0&&(u=-u);let y=o(p,h,m,D,u,b);m.transmission>0?i.push(y):m.transparent===!0?r.push(y):t.push(y)}function c(p,h,m,D,u,b){let U=o(p,h,m,D,u,b);m.transmission>0?i.unshift(U):m.transparent===!0?r.unshift(U):t.unshift(U)}function d(p,h){t.length>1&&t.sort(p||k0),i.length>1&&i.sort(h||lh),r.length>1&&r.sort(h||lh)}function f(){for(let p=e,h=n.length;p<h;p++){let m=n[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:d}}function I0(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new dh,n.set(i,[a])):r>=s.length?(a=new dh,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function $0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new v,color:new Oe};break;case"SpotLight":t={position:new v,direction:new v,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new v,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new v,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new v,halfWidth:new v,halfHeight:new v};break}return n[e.id]=t,t}}}function O0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var H0=0;function z0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function eE(n){let e=new $0,t=O0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new v);let r=new v,s=new xt,a=new xt;function o(c){let d=0,f=0,p=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let h=0,m=0,D=0,u=0,b=0,U=0,y=0,Q=0,L=0,g=0,E=0,S=0,A=0,R=0;c.sort(z0);for(let q=0,G=c.length;q<G;q++){let T=c[q],K=T.color,j=T.intensity,_=T.distance,ie=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===xi?ie=T.shadow.map.texture:ie=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)d+=K.r*j,f+=K.g*j,p+=K.b*j;else if(T.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(T.sh.coefficients[Z],j);R++}else if(T.isSunLight){let Z=e.get(T);if(Z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ee=T.shadow,ne=t.get(T);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[m]=ne,i.sunShadowMap[m]=ie;let De=ee.getViewportCount();for(let Ke=0;Ke<De;Ke++)i.sunShadowMatrix[D+Ke]=ee.getMatrix(Ke),i.sunShadowCascade[D+Ke]=ee._cascadeData[Ke];D+=De,m++}i.sun[h]=Z,h++}else if(T.isDirectionalLight){let Z=e.get(T);if(Z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let ee=T.shadow,ne=t.get(T);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,i.directionalShadow[u]=ne,i.directionalShadowMap[u]=ie,i.directionalShadowMatrix[u]=T.shadow.matrix,L++}i.directional[u]=Z,u++}else if(T.isSpotLight){let Z=e.get(T);Z.position.setFromMatrixPosition(T.matrixWorld),Z.color.copy(K).multiplyScalar(j),Z.distance=_,Z.coneCos=Math.cos(T.angle),Z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),Z.decay=T.decay,i.spot[U]=Z;let ee=T.shadow;if(T.map&&(i.spotLightMap[S]=T.map,S++,ee.updateMatrices(T),T.castShadow&&A++),i.spotLightMatrix[U]=ee.matrix,T.castShadow){let ne=t.get(T);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,i.spotShadow[U]=ne,i.spotShadowMap[U]=ie,E++}U++}else if(T.isRectAreaLight){let Z=e.get(T);Z.color.copy(K).multiplyScalar(j),Z.halfWidth.set(T.width*.5,0,0),Z.halfHeight.set(0,T.height*.5,0),i.rectArea[y]=Z,y++}else if(T.isPointLight){let Z=e.get(T);if(Z.color.copy(T.color).multiplyScalar(T.intensity),Z.distance=T.distance,Z.decay=T.decay,T.castShadow){let ee=T.shadow,ne=t.get(T);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,ne.shadowCameraNear=ee.camera.near,ne.shadowCameraFar=ee.camera.far,i.pointShadow[b]=ne,i.pointShadowMap[b]=ie,i.pointShadowMatrix[b]=T.shadow.matrix,g++}i.point[b]=Z,b++}else if(T.isHemisphereLight){let Z=e.get(T);Z.skyColor.copy(T.color).multiplyScalar(j),Z.groundColor.copy(T.groundColor).multiplyScalar(j),i.hemi[Q]=Z,Q++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=p;let Y=i.hash;(Y.sunLength!==h||Y.directionalLength!==u||Y.pointLength!==b||Y.spotLength!==U||Y.rectAreaLength!==y||Y.hemiLength!==Q||Y.numSunShadows!==m||Y.numDirectionalShadows!==L||Y.numPointShadows!==g||Y.numSpotShadows!==E||Y.numSpotMaps!==S||Y.numLightProbes!==R)&&(i.sun.length=h,i.directional.length=u,i.spot.length=U,i.rectArea.length=y,i.point.length=b,i.hemi.length=Q,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=D,i.sunShadowCascade.length=D,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=g,i.pointShadowMap.length=g,i.pointShadowMatrix.length=g,i.spotShadow.length=E,i.spotShadowMap.length=E,i.spotLightMatrix.length=E+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,Y.sunLength=h,Y.directionalLength=u,Y.pointLength=b,Y.spotLength=U,Y.rectAreaLength=y,Y.hemiLength=Q,Y.numSunShadows=m,Y.numDirectionalShadows=L,Y.numPointShadows=g,Y.numSpotShadows=E,Y.numSpotMaps=S,Y.numLightProbes=R,i.version=H0++)}function l(c,d){let f=0,p=0,h=0,m=0,D=0,u=0,b=d.matrixWorldInverse;for(let U=0,y=c.length;U<y;U++){let Q=c[U];if(Q.isSunLight){let L=i.sun[f];L.direction.setFromMatrixPosition(Q.matrixWorld),L.direction.transformDirection(b),f++}else if(Q.isDirectionalLight){let L=i.directional[p];L.direction.setFromMatrixPosition(Q.matrixWorld),r.setFromMatrixPosition(Q.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(b),p++}else if(Q.isSpotLight){let L=i.spot[m];L.position.setFromMatrixPosition(Q.matrixWorld),L.position.applyMatrix4(b),L.direction.setFromMatrixPosition(Q.matrixWorld),r.setFromMatrixPosition(Q.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(b),m++}else if(Q.isRectAreaLight){let L=i.rectArea[D];L.position.setFromMatrixPosition(Q.matrixWorld),L.position.applyMatrix4(b),a.identity(),s.copy(Q.matrixWorld),s.premultiply(b),a.extractRotation(s),L.halfWidth.set(Q.width*.5,0,0),L.halfHeight.set(0,Q.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),D++}else if(Q.isPointLight){let L=i.point[h];L.position.setFromMatrixPosition(Q.matrixWorld),L.position.applyMatrix4(b),h++}else if(Q.isHemisphereLight){let L=i.hemi[u];L.direction.setFromMatrixPosition(Q.matrixWorld),L.direction.transformDirection(b),u++}}}return{setup:o,setupView:l,state:i}}function ph(n){let e=new eE(n),t=[],i=[],r=[];function s(f){d.camera=f,t.length=0,i.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),r.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){e.setupView(t,f)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function tE(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new ph(n),e.set(r,[o])):s>=a.length?(o=new ph(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var nE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iE=`uniform sampler2D shadow_pass;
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
}`,rE=[new v(1,0,0),new v(-1,0,0),new v(0,1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1)],sE=[new v(0,-1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1),new v(0,-1,0),new v(0,-1,0)],hh=new xt,os=new v,Hc=new v;function aE(n,e,t){let i=new pi,r=new et,s=new et,a=new Pt,o=new oa,l=new ca,c={},d=t.maxTextureSize,f={[Ei]:Ot,[Ot]:Ei,[Ht]:Ht},p=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:nE,fragmentShader:iE}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let m=new Jn;m.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let D=new St(m,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let b=this.type;this.render=function(g,E,S){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||g.length===0)return;this.type===ap&&(ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);let A=n.getRenderTarget(),R=n.getActiveCubeFace(),Y=n.getActiveMipmapLevel(),q=n.state;q.setBlending(Mi),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let G=b!==this.type;G&&E.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(K=>K.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,K=g.length;T<K;T++){let j=g[T],_=j.shadow;if(_===void 0){ve("WebGLShadowMap:",j,"has no shadow.");continue}if(_.autoUpdate===!1&&_.needsUpdate===!1)continue;r.copy(_.mapSize);let ie=_.getFrameExtents();r.multiply(ie),s.copy(_.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/ie.x),r.x=s.x*ie.x,_.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/ie.y),r.y=s.y*ie.y,_.mapSize.y=s.y));let Z=n.state.buffers.depth.getReversed();if(_.camera._reversedDepth=Z,_.map===null||G===!0){if(_.map!==null&&(_.map.depthTexture!==null&&(_.map.depthTexture.dispose(),_.map.depthTexture=null),_.map.dispose()),this.type===pr){if(j.isPointLight){ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}_.map=new on(r.x,r.y,{format:xi,type:Dn,minFilter:It,magFilter:It,generateMipmaps:!1}),_.map.texture.name=j.name+".shadowMap",_.map.depthTexture=new In(r.x,r.y,Pn),_.map.depthTexture.name=j.name+".shadowMapDepth",_.map.depthTexture.format=wn,_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=qt,_.map.depthTexture.magFilter=qt}else j.isPointLight?(_.map=new ls(r.x),_.map.depthTexture=new vr(r.x,xn)):(_.map=new on(r.x,r.y),_.map.depthTexture=new In(r.x,r.y,xn)),_.map.depthTexture.name=j.name+".shadowMap",_.map.depthTexture.format=wn,this.type===Or?(_.map.depthTexture.compareFunction=Z?Fc:Xc,_.map.depthTexture.minFilter=It,_.map.depthTexture.magFilter=It):(_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=qt,_.map.depthTexture.magFilter=qt);_.camera.updateProjectionMatrix()}_.map.isWebGLCubeRenderTarget!==!0&&(_.map.width!==r.x||_.map.height!==r.y)&&_.map.setSize(r.x,r.y);let ee=_.map.isWebGLCubeRenderTarget?6:_.getViewportCount();j.isPointLight!==!0&&_.updateMatrices(j,S);let ne=(_.camera.layers.mask&4294967294)!==0?_.camera.layers:S.layers;for(let De=0;De<ee;De++){let Ke=_.getCamera(De);if(j.isPointLight){let I=_.camera,me=_.matrix,Be=j.distance||I.far;Be!==I.far&&(I.far=Be,I.updateProjectionMatrix()),os.setFromMatrixPosition(j.matrixWorld),I.position.copy(os),Hc.copy(I.position),Hc.add(rE[De]),I.up.copy(sE[De]),I.lookAt(Hc),I.updateMatrixWorld(),me.makeTranslation(-os.x,-os.y,-os.z),hh.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),_._frustum.setFromProjectionMatrix(hh,I.coordinateSystem,I.reversedDepth)}if(_.map.isWebGLCubeRenderTarget)n.setRenderTarget(_.map,De),n.clear();else{De===0&&(n.setRenderTarget(_.map),n.clear());let I=_.getViewport(De);a.set(s.x*I.x,s.y*I.y,s.x*I.z,s.y*I.w),q.viewport(a)}i=_.getFrustum(De),Q(E,S,Ke,j,ne,this.type)}_.isPointLightShadow!==!0&&this.type===pr&&U(_,S),_.needsUpdate=!1}b=this.type,u.needsUpdate=!1,n.setRenderTarget(A,R,Y)};function U(g,E){let S=e.update(D);p.defines.VSM_SAMPLES!==g.blurSamples&&(p.defines.VSM_SAMPLES=g.blurSamples,h.defines.VSM_SAMPLES=g.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),g.mapPass===null?g.mapPass=new on(r.x,r.y,{format:xi,type:Dn}):(g.mapPass.width!==g.map.width||g.mapPass.height!==g.map.height)&&g.mapPass.setSize(g.map.width,g.map.height),p.uniforms.shadow_pass.value=g.map.depthTexture,p.uniforms.resolution.value.set(g.map.width,g.map.height),p.uniforms.radius.value=g.radius,n.setRenderTarget(g.mapPass),n.clear(),n.renderBufferDirect(E,null,S,p,D,null),h.uniforms.shadow_pass.value=g.mapPass.texture,h.uniforms.resolution.value.set(g.map.width,g.map.height),h.uniforms.radius.value=g.radius,n.setRenderTarget(g.map),n.clear(),n.renderBufferDirect(E,null,S,h,D,null)}function y(g,E,S,A){let R=null,Y=S.isPointLight===!0?g.customDistanceMaterial:g.customDepthMaterial;if(Y!==void 0)R=Y;else if(R=S.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let q=R.uuid,G=E.uuid,T=c[q];T===void 0&&(T={},c[q]=T);let K=T[G];K===void 0&&(K=R.clone(),T[G]=K,E.addEventListener("dispose",L)),R=K}if(R.visible=E.visible,R.wireframe=E.wireframe,A===pr?R.side=E.shadowSide!==null?E.shadowSide:E.side:R.side=E.shadowSide!==null?E.shadowSide:f[E.side],R.alphaMap=E.alphaMap,R.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,R.map=E.map,R.clipShadows=E.clipShadows,R.clippingPlanes=E.clippingPlanes,R.clipIntersection=E.clipIntersection,R.displacementMap=E.displacementMap,R.displacementScale=E.displacementScale,R.displacementBias=E.displacementBias,R.wireframeLinewidth=E.wireframeLinewidth,R.linewidth=E.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let q=n.properties.get(R);q.light=S}return R}function Q(g,E,S,A,R,Y){if(g.visible===!1)return;if(g.layers.test(R)&&(g.isMesh||g.isLine||g.isPoints)&&(g.castShadow||g.receiveShadow&&Y===pr)&&(!g.frustumCulled||g.intersectsFrustum(i))){g.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,g.matrixWorld);let T=e.update(g),K=g.material;if(Array.isArray(K)){let j=T.groups;for(let _=0,ie=j.length;_<ie;_++){let Z=j[_],ee=K[Z.materialIndex];if(ee&&ee.visible){let ne=y(g,ee,A,Y);g.onBeforeShadow(n,g,E,S,T,ne,Z),n.renderBufferDirect(S,null,T,ne,g,Z),g.onAfterShadow(n,g,E,S,T,ne,Z)}}}else if(K.visible){let j=y(g,K,A,Y);g.onBeforeShadow(n,g,E,S,T,j,null),n.renderBufferDirect(S,null,T,j,g,null),g.onAfterShadow(n,g,E,S,T,j,null)}}let G=g.children;for(let T=0,K=G.length;T<K;T++)Q(G[T],E,S,A,R,Y)}function L(g){g.target.removeEventListener("dispose",L);for(let S in c){let A=c[S],R=g.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function oE(n,e){function t(){let C=!1,H=new Pt,w=null,ue=new Pt(0,0,0,0);return{setMask:function(ce){w!==ce&&!C&&(n.colorMask(ce,ce,ce,ce),w=ce)},setLocked:function(ce){C=ce},setClear:function(ce,pe,Me,$e,se){se===!0&&(ce*=$e,pe*=$e,Me*=$e),H.set(ce,pe,Me,$e),ue.equals(H)===!1&&(n.clearColor(ce,pe,Me,$e),ue.copy(H))},reset:function(){C=!1,w=null,ue.set(-1,0,0,0)}}}function i(){let C=!1,H=!1,w=null,ue=null,ce=null;return{setReversed:function(pe){if(H!==pe){let Me=e.get("EXT_clip_control");pe?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),H=pe;let $e=ce;ce=null,this.setClear($e)}},getReversed:function(){return H},setTest:function(pe){pe?Pe(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(pe){w!==pe&&!C&&(n.depthMask(pe),w=pe)},setFunc:function(pe){if(H&&(pe=_p[pe]),ue!==pe){switch(pe){case Ws:n.depthFunc(n.NEVER);break;case Zs:n.depthFunc(n.ALWAYS);break;case Ns:n.depthFunc(n.LESS);break;case zi:n.depthFunc(n.LEQUAL);break;case ws:n.depthFunc(n.EQUAL);break;case ks:n.depthFunc(n.GEQUAL);break;case Is:n.depthFunc(n.GREATER);break;case $s:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=pe}},setLocked:function(pe){C=pe},setClear:function(pe){ce!==pe&&(ce=pe,H&&(pe=1-pe),n.clearDepth(pe))},reset:function(){C=!1,w=null,ue=null,ce=null,H=!1}}}function r(){let C=!1,H=null,w=null,ue=null,ce=null,pe=null,Me=null,$e=null,se=null;return{setTest:function(qe){C||(qe?Pe(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(qe){H!==qe&&!C&&(n.stencilMask(qe),H=qe)},setFunc:function(qe,Ie,Se){(w!==qe||ue!==Ie||ce!==Se)&&(n.stencilFunc(qe,Ie,Se),w=qe,ue=Ie,ce=Se)},setOp:function(qe,Ie,Se){(pe!==qe||Me!==Ie||$e!==Se)&&(n.stencilOp(qe,Ie,Se),pe=qe,Me=Ie,$e=Se)},setLocked:function(qe){C=qe},setClear:function(qe){se!==qe&&(n.clearStencil(qe),se=qe)},reset:function(){C=!1,H=null,w=null,ue=null,ce=null,pe=null,Me=null,$e=null,se=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,d={},f={},p={},h=new WeakMap,m=[],D=null,u=!1,b=null,U=null,y=null,Q=null,L=null,g=null,E=null,S=new Oe(0,0,0),A=0,R=!1,Y=null,q=null,G=null,T=null,K=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),_=!1,ie=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(Z)[1]),_=ie>=1):Z.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),_=ie>=2);let ee=null,ne={},De=n.getParameter(n.SCISSOR_BOX),Ke=n.getParameter(n.VIEWPORT),I=new Pt().fromArray(De),me=new Pt().fromArray(Ke);function Be(C,H,w,ue){let ce=new Uint8Array(4),pe=n.createTexture();n.bindTexture(C,pe),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Me=0;Me<w;Me++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(H,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(H+Me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return pe}let Je={};Je[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),Je[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Je[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Je[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Pe(n.DEPTH_TEST),a.setFunc(zi),Ge(!1),z(bc),Pe(n.CULL_FACE),Le(Mi);function Pe(C){d[C]!==!0&&(n.enable(C),d[C]=!0)}function _e(C){d[C]!==!1&&(n.disable(C),d[C]=!1)}function mt(C,H){return p[C]!==H?(n.bindFramebuffer(C,H),p[C]=H,C===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=H),C===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=H),!0):!1}function Ae(C,H){let w=m,ue=!1;if(C){w=h.get(H),w===void 0&&(w=[],h.set(H,w));let ce=C.textures;if(w.length!==ce.length||w[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,Me=ce.length;pe<Me;pe++)w[pe]=n.COLOR_ATTACHMENT0+pe;w.length=ce.length,ue=!0}}else w[0]!==n.BACK&&(w[0]=n.BACK,ue=!0);ue&&n.drawBuffers(w)}function N(C){return D!==C?(n.useProgram(C),D=C,!0):!1}let ae={[Ji]:n.FUNC_ADD,[cp]:n.FUNC_SUBTRACT,[lp]:n.FUNC_REVERSE_SUBTRACT};ae[dp]=n.MIN,ae[pp]=n.MAX;let le={[hp]:n.ZERO,[fp]:n.ONE,[up]:n.SRC_COLOR,[Pc]:n.SRC_ALPHA,[Dp]:n.SRC_ALPHA_SATURATE,[xp]:n.DST_COLOR,[mp]:n.DST_ALPHA,[bp]:n.ONE_MINUS_SRC_COLOR,[Dc]:n.ONE_MINUS_SRC_ALPHA,[Pp]:n.ONE_MINUS_DST_COLOR,[Ep]:n.ONE_MINUS_DST_ALPHA,[Sp]:n.CONSTANT_COLOR,[Up]:n.ONE_MINUS_CONSTANT_COLOR,[Qp]:n.CONSTANT_ALPHA,[gp]:n.ONE_MINUS_CONSTANT_ALPHA};function Le(C,H,w,ue,ce,pe,Me,$e,se,qe){if(C===Mi){u===!0&&(_e(n.BLEND),u=!1);return}if(u===!1&&(Pe(n.BLEND),u=!0),C!==op){if(C!==b||qe!==R){if((U!==Ji||L!==Ji)&&(n.blendEquation(n.FUNC_ADD),U=Ji,L=Ji),qe)switch(C){case hr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mc:n.blendFunc(n.ONE,n.ONE);break;case Ec:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:je("WebGLState: Invalid blending: ",C);break}else switch(C){case hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ec:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",C);break}y=null,Q=null,g=null,E=null,S.set(0,0,0),A=0,b=C,R=qe}return}ce=ce||H,pe=pe||w,Me=Me||ue,(H!==U||ce!==L)&&(n.blendEquationSeparate(ae[H],ae[ce]),U=H,L=ce),(w!==y||ue!==Q||pe!==g||Me!==E)&&(n.blendFuncSeparate(le[w],le[ue],le[pe],le[Me]),y=w,Q=ue,g=pe,E=Me),($e.equals(S)===!1||se!==A)&&(n.blendColor($e.r,$e.g,$e.b,se),S.copy($e),A=se),b=C,R=!1}function Ye(C,H){C.side===Ht?_e(n.CULL_FACE):Pe(n.CULL_FACE);let w=C.side===Ot;H&&(w=!w),Ge(w),C.blending===hr&&C.transparent===!1?Le(Mi):Le(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),s.setMask(C.colorWrite);let ue=C.stencilWrite;o.setTest(ue),ue&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Qe(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Pe(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(C){Y!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),Y=C)}function z(C){C!==rp?(Pe(n.CULL_FACE),C!==q&&(C===bc?n.cullFace(n.BACK):C===sp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),q=C}function oe(C){C!==G&&(_&&n.lineWidth(C),G=C)}function Qe(C,H,w){C?(Pe(n.POLYGON_OFFSET_FILL),(T!==H||K!==w)&&(T=H,K=w,a.getReversed()&&(H=-H,w=-w),n.polygonOffset(H,w))):_e(n.POLYGON_OFFSET_FILL)}function We(C){C?Pe(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)}function Fe(C){C===void 0&&(C=n.TEXTURE0+j-1),ee!==C&&(n.activeTexture(C),ee=C)}function ct(C,H,w){w===void 0&&(ee===null?w=n.TEXTURE0+j-1:w=ee);let ue=ne[w];ue===void 0&&(ue={type:void 0,texture:void 0},ne[w]=ue),(ue.type!==C||ue.texture!==H)&&(ee!==w&&(n.activeTexture(w),ee=w),n.bindTexture(C,H||Je[C]),ue.type=C,ue.texture=H)}function J(){let C=ne[ee];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Lt(){try{n.compressedTexImage2D(...arguments)}catch(C){je("WebGLState:",C)}}function lt(){try{n.compressedTexImage3D(...arguments)}catch(C){je("WebGLState:",C)}}function pt(){try{n.texSubImage2D(...arguments)}catch(C){je("WebGLState:",C)}}function he(){try{n.texSubImage3D(...arguments)}catch(C){je("WebGLState:",C)}}function Ut(){try{n.compressedTexSubImage2D(...arguments)}catch(C){je("WebGLState:",C)}}function Xe(){try{n.compressedTexSubImage3D(...arguments)}catch(C){je("WebGLState:",C)}}function Ze(){try{n.texStorage2D(...arguments)}catch(C){je("WebGLState:",C)}}function B(){try{n.texStorage3D(...arguments)}catch(C){je("WebGLState:",C)}}function x(){try{n.texImage2D(...arguments)}catch(C){je("WebGLState:",C)}}function X(){try{n.texImage3D(...arguments)}catch(C){je("WebGLState:",C)}}function re(C){return f[C]!==void 0?f[C]:n.getParameter(C)}function te(C,H){f[C]!==H&&(n.pixelStorei(C,H),f[C]=H)}function de(C){I.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),I.copy(C))}function Ee(C){me.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),me.copy(C))}function $(C,H){let w=c.get(H);w===void 0&&(w=new WeakMap,c.set(H,w));let ue=w.get(C);ue===void 0&&(ue=n.getUniformBlockIndex(H,C.name),n.uniformBlockBinding(H,ue,ue),w.set(C,ue))}function O(C,H,w){let ce=c.get(H).get(C);l[ce]!==w&&(n.bindBufferBase(n.UNIFORM_BUFFER,ce,w),l[ce]=w)}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},f={},ee=null,ne={},p={},l={},h=new WeakMap,m=[],D=null,u=!1,b=null,U=null,y=null,Q=null,L=null,g=null,E=null,S=new Oe(0,0,0),A=0,R=!1,Y=null,q=null,G=null,T=null,K=null,I.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Pe,disable:_e,bindFramebuffer:mt,drawBuffers:Ae,useProgram:N,setBlending:Le,setMaterial:Ye,setFlipSided:Ge,setCullFace:z,setLineWidth:oe,setPolygonOffset:Qe,setScissorTest:We,activeTexture:Fe,bindTexture:ct,unbindTexture:J,compressedTexImage2D:Lt,compressedTexImage3D:lt,texImage2D:x,texImage3D:X,pixelStorei:te,getParameter:re,updateUBOMapping:$,uniformBlockBinding:O,texStorage2D:Ze,texStorage3D:B,texSubImage2D:pt,texSubImage3D:he,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Xe,scissor:de,viewport:Ee,reset:fe}}function cE(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,d=new WeakMap,f=new Set,p,h=new WeakMap,m=new Set,D=new FinalizationRegistry(B=>m.delete(B)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(B,x){return u?new OffscreenCanvas(B,x):Jr("canvas")}function U(B,x,X){let re=1,te=Ze(B);if((te.width>X||te.height>X)&&(re=X/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let de=Math.floor(re*te.width),Ee=Math.floor(re*te.height);p===void 0&&(p=b(de,Ee));let $=x?b(de,Ee):p;return $.width=de,$.height=Ee,$.getContext("2d").drawImage(B,0,0,de,Ee),ve("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+de+"x"+Ee+")."),$}else return"data"in B&&ve("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),B;return B}function y(B){return B.generateMipmaps}function Q(B){n.generateMipmap(B)}function L(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function g(B,x,X,re,te,de=!1){if(B!==null){if(n[B]!==void 0)return n[B];ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Ee;re&&(Ee=e.get("EXT_texture_norm16"),Ee||ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=x;if(x===n.RED&&(X===n.FLOAT&&($=n.R32F),X===n.HALF_FLOAT&&($=n.R16F),X===n.UNSIGNED_BYTE&&($=n.R8),X===n.UNSIGNED_SHORT&&Ee&&($=Ee.R16_EXT),X===n.SHORT&&Ee&&($=Ee.R16_SNORM_EXT)),x===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&($=n.R8UI),X===n.UNSIGNED_SHORT&&($=n.R16UI),X===n.UNSIGNED_INT&&($=n.R32UI),X===n.BYTE&&($=n.R8I),X===n.SHORT&&($=n.R16I),X===n.INT&&($=n.R32I)),x===n.RG&&(X===n.FLOAT&&($=n.RG32F),X===n.HALF_FLOAT&&($=n.RG16F),X===n.UNSIGNED_BYTE&&($=n.RG8),X===n.UNSIGNED_SHORT&&Ee&&($=Ee.RG16_EXT),X===n.SHORT&&Ee&&($=Ee.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&($=n.RG8UI),X===n.UNSIGNED_SHORT&&($=n.RG16UI),X===n.UNSIGNED_INT&&($=n.RG32UI),X===n.BYTE&&($=n.RG8I),X===n.SHORT&&($=n.RG16I),X===n.INT&&($=n.RG32I)),x===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&($=n.RGB8UI),X===n.UNSIGNED_SHORT&&($=n.RGB16UI),X===n.UNSIGNED_INT&&($=n.RGB32UI),X===n.BYTE&&($=n.RGB8I),X===n.SHORT&&($=n.RGB16I),X===n.INT&&($=n.RGB32I)),x===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&($=n.RGBA8UI),X===n.UNSIGNED_SHORT&&($=n.RGBA16UI),X===n.UNSIGNED_INT&&($=n.RGBA32UI),X===n.BYTE&&($=n.RGBA8I),X===n.SHORT&&($=n.RGBA16I),X===n.INT&&($=n.RGBA32I)),x===n.RGB&&(X===n.UNSIGNED_SHORT&&Ee&&($=Ee.RGB16_EXT),X===n.SHORT&&Ee&&($=Ee.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),x===n.RGBA){let O=de?Mr:it.getTransfer(te);X===n.FLOAT&&($=n.RGBA32F),X===n.HALF_FLOAT&&($=n.RGBA16F),X===n.UNSIGNED_BYTE&&($=O===dt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&Ee&&($=Ee.RGBA16_EXT),X===n.SHORT&&Ee&&($=Ee.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function E(B,x){let X;return B?x===null||x===xn||x===Ai?X=n.DEPTH24_STENCIL8:x===Pn?X=n.DEPTH32F_STENCIL8:x===ur&&(X=n.DEPTH24_STENCIL8,ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===xn||x===Ai?X=n.DEPTH_COMPONENT24:x===Pn?X=n.DEPTH_COMPONENT32F:x===ur&&(X=n.DEPTH_COMPONENT16),X}function S(B,x){return y(B)===!0||B.isFramebufferTexture&&B.minFilter!==qt&&B.minFilter!==It?Math.log2(Math.max(x.width,x.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?x.mipmaps.length:1}function A(B){let x=new WeakRef(B);i.get(B).__ref=x,m.add(x),D.register(B,x,x)}function R(B){let x=i.get(B).__ref;x!==void 0&&(m.delete(x),D.unregister(x))}function Y(B){G(B.target)}function q(B){T(B.target)}function G(B){B.removeEventListener("dispose",Y),R(B),j(B),B.isVideoTexture&&d.delete(B),B.isHTMLTexture&&f.delete(B)}function T(B){B.removeEventListener("dispose",q),R(B),ie(B)}function K(){for(let B of m){let x=B.deref();x!==void 0&&(x.isRenderTarget===!0?T(x):G(x))}m.clear(),f.clear()}function j(B){let x=i.get(B);if(x.__webglInit===void 0)return;let X=B.source,re=h.get(X);if(re){let te=re[x.__cacheKey];te.usedTimes--,te.usedTimes===0&&_(B),Object.keys(re).length===0&&h.delete(X)}i.remove(B)}function _(B){let x=i.get(B);n.deleteTexture(x.__webglTexture);let X=B.source,re=h.get(X);delete re[x.__cacheKey],a.memory.textures--}function ie(B){let x=i.get(B);x.__depthDisposeCallback&&x.__depthDisposeCallback();let X=B.depthTexture;if(X&&X.renderTarget===B&&G(X),B.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(x.__webglFramebuffer[te]))for(let de=0;de<x.__webglFramebuffer[te].length;de++)n.deleteFramebuffer(x.__webglFramebuffer[te][de]);else n.deleteFramebuffer(x.__webglFramebuffer[te]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[te])}else{if(Array.isArray(x.__webglFramebuffer))for(let te=0;te<x.__webglFramebuffer.length;te++)n.deleteFramebuffer(x.__webglFramebuffer[te]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let te=0;te<x.__webglColorRenderbuffer.length;te++)x.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[te]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let re=B.textures;for(let te=0,de=re.length;te<de;te++){let Ee=i.get(re[te]);Ee.__webglTexture&&(n.deleteTexture(Ee.__webglTexture),a.memory.textures--),i.remove(re[te])}i.remove(B)}let Z=0;function ee(){Z=0}function ne(){return Z}function De(B){Z=B}function Ke(){let B=Z;return B>=r.maxTextures&&ve("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+r.maxTextures),Z+=1,B}function I(B){let x=[];return x.push(B.wrapS),x.push(B.wrapT),x.push(B.wrapR||0),x.push(B.magFilter),x.push(B.minFilter),x.push(B.anisotropy),x.push(B.internalFormat),x.push(B.format),x.push(B.type),x.push(B.generateMipmaps),x.push(B.mipmapsAutoUpdate),x.push(B.premultiplyAlpha),x.push(B.flipY),x.push(B.unpackAlignment),x.push(B.colorSpace),x.join()}function me(B,x){let X=i.get(B);if(B.isVideoTexture&&Ut(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&X.__version!==B.version){let re=B.image;if(re===null)ve("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Ye(X,B,x);return}}else B.isExternalTexture&&(X.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+x)}function Be(B,x){let X=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&X.__version!==B.version){Ye(X,B,x);return}else B.isExternalTexture&&(X.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+x)}function Je(B,x){let X=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&X.__version!==B.version){Ye(X,B,x);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+x)}function Pe(B,x){let X=i.get(B);if(B.version>0&&X.__version!==B.version){Ge(X,B,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+x)}let _e={[Ci]:n.REPEAT,[Rn]:n.CLAMP_TO_EDGE,[Os]:n.MIRRORED_REPEAT},mt={[qt]:n.NEAREST,[yp]:n.NEAREST_MIPMAP_NEAREST,[zr]:n.NEAREST_MIPMAP_LINEAR,[It]:n.LINEAR,[Qa]:n.LINEAR_MIPMAP_NEAREST,[$n]:n.LINEAR_MIPMAP_LINEAR},Ae={[Mp]:n.NEVER,[Vc]:n.ALWAYS,[Jp]:n.LESS,[Xc]:n.LEQUAL,[Yp]:n.EQUAL,[Fc]:n.GEQUAL,[Ap]:n.GREATER,[qp]:n.NOTEQUAL};function N(B,x){if(x.type===Pn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===It||x.magFilter===Qa||x.magFilter===zr||x.magFilter===$n||x.minFilter===It||x.minFilter===Qa||x.minFilter===zr||x.minFilter===$n)&&ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,_e[x.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,_e[x.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,_e[x.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,mt[x.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,mt[x.minFilter]),x.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,Ae[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===qt||x.minFilter!==zr&&x.minFilter!==$n||x.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(B,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ae(B,x){let X=!1;B.__webglInit===void 0&&(B.__webglInit=!0,x.addEventListener("dispose",Y),A(x));let re=x.source,te=h.get(re);te===void 0&&(te={},h.set(re,te));let de=I(x);if(de!==B.__cacheKey){te[de]===void 0&&(te[de]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),te[de].usedTimes++;let Ee=te[B.__cacheKey];Ee!==void 0&&(te[B.__cacheKey].usedTimes--,Ee.usedTimes===0&&_(x)),B.__cacheKey=de,B.__webglTexture=te[de].texture}return X}function le(B,x,X){return Math.floor(Math.floor(B/X)/x)}function Le(B,x,X,re){let de=B.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,X,re,x.data);else{de.sort((C,H)=>C.start-H.start);let Ee=0;for(let C=1;C<de.length;C++){let H=de[Ee],w=de[C],ue=H.start+H.count,ce=le(w.start,x.width,4),pe=le(H.start,x.width,4);w.start<=ue+1&&ce===pe&&le(w.start+w.count-1,x.width,4)===ce?H.count=Math.max(H.count,w.start+w.count-H.start):(++Ee,de[Ee]=w)}de.length=Ee+1;let $=t.getParameter(n.UNPACK_ROW_LENGTH),O=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let C=0,H=de.length;C<H;C++){let w=de[C],ue=Math.floor(w.start/4),ce=Math.ceil(w.count/4),pe=ue%x.width,Me=Math.floor(ue/x.width),$e=ce,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(n.TEXTURE_2D,0,pe,Me,$e,se,X,re,x.data)}B.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,$),t.pixelStorei(n.UNPACK_SKIP_PIXELS,O),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function Ye(B,x,X){let re=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(re=n.TEXTURE_3D);let te=ae(B,x),de=x.source;t.bindTexture(re,B.__webglTexture,n.TEXTURE0+X);let Ee=i.get(de);if(de.version!==Ee.__version||te===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let se=it.getPrimaries(it.workingColorSpace),qe=x.colorSpace===Hn?null:it.getPrimaries(x.colorSpace),Ie=x.colorSpace===Hn||se===qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let O=U(x.image,!1,r.maxTextureSize);O=Xe(x,O);let fe=s.convert(x.format,x.colorSpace),C=s.convert(x.type),H=g(x.internalFormat,fe,C,x.normalized,x.colorSpace,x.isVideoTexture);N(re,x);let w,ue=x.mipmaps,ce=x.isVideoTexture!==!0,pe=Ee.__version===void 0||te===!0,Me=de.dataReady,$e=S(x,O);if(x.isDepthTexture)H=E(x.format===On,x.type),pe&&(ce?t.texStorage2D(n.TEXTURE_2D,1,H,O.width,O.height):t.texImage2D(n.TEXTURE_2D,0,H,O.width,O.height,0,fe,C,null));else if(x.isDataTexture)if(ue.length>0){ce&&pe&&t.texStorage2D(n.TEXTURE_2D,$e,H,ue[0].width,ue[0].height);for(let se=0,qe=ue.length;se<qe;se++)w=ue[se],ce?Me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,w.width,w.height,fe,C,w.data):t.texImage2D(n.TEXTURE_2D,se,H,w.width,w.height,0,fe,C,w.data);x.generateMipmaps=!1}else ce?(pe&&t.texStorage2D(n.TEXTURE_2D,$e,H,O.width,O.height),Me&&Le(x,O,fe,C)):t.texImage2D(n.TEXTURE_2D,0,H,O.width,O.height,0,fe,C,O.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ce&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,H,ue[0].width,ue[0].height,O.depth);for(let se=0,qe=ue.length;se<qe;se++)if(w=ue[se],x.format!==Sn)if(fe!==null)if(ce){if(Me)if(x.layerUpdates.size>0){let Ie=Zc(w.width,w.height,x.format,x.type);for(let Se of x.layerUpdates){let ht=w.data.subarray(Se*Ie/w.data.BYTES_PER_ELEMENT,(Se+1)*Ie/w.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,Se,w.width,w.height,1,fe,ht)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,w.width,w.height,O.depth,fe,w.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,H,w.width,w.height,O.depth,0,w.data,0,0);else ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,w.width,w.height,O.depth,fe,C,w.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,H,w.width,w.height,O.depth,0,fe,C,w.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ce&&pe&&t.texStorage2D(n.TEXTURE_2D,$e,H,ue[0].width,ue[0].height);for(let se=0,qe=ue.length;se<qe;se++)w=ue[se],x.format!==Sn?fe!==null?ce?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,w.width,w.height,fe,w.data):t.compressedTexImage2D(n.TEXTURE_2D,se,H,w.width,w.height,0,w.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,w.width,w.height,fe,C,w.data):t.texImage2D(n.TEXTURE_2D,se,H,w.width,w.height,0,fe,C,w.data)}else if(x.isDataArrayTexture)if(ce){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,H,O.width,O.height,O.depth),Me)if(x.layerUpdates.size>0){let se=Zc(O.width,O.height,x.format,x.type);for(let qe of x.layerUpdates){let Ie=O.data.subarray(qe*se/O.data.BYTES_PER_ELEMENT,(qe+1)*se/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,qe,O.width,O.height,1,fe,C,Ie)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,fe,C,O.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,H,O.width,O.height,O.depth,0,fe,C,O.data);else if(x.isData3DTexture)ce?(pe&&t.texStorage3D(n.TEXTURE_3D,$e,H,O.width,O.height,O.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,fe,C,O.data)):t.texImage3D(n.TEXTURE_3D,0,H,O.width,O.height,O.depth,0,fe,C,O.data);else if(x.isFramebufferTexture){if(pe)if(ce)t.texStorage2D(n.TEXTURE_2D,$e,H,O.width,O.height);else{let se=O.width,qe=O.height;for(let Ie=0;Ie<$e;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,H,se,qe,0,fe,C,null),se>>=1,qe>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){let se=n.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),O.parentNode!==se){se.appendChild(O),f.add(x),se.onpaint=qe=>{let Ie=qe.changedElements;for(let Se of f)Ie.includes(Se.image)&&(Se.needsUpdate=!0)},se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,O);else{let Ie=n.RGBA,Se=n.RGBA,ht=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ie,Se,ht,O)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ce&&pe){let se=Ze(ue[0]);t.texStorage2D(n.TEXTURE_2D,$e,H,se.width,se.height)}for(let se=0,qe=ue.length;se<qe;se++)w=ue[se],ce?Me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,fe,C,w):t.texImage2D(n.TEXTURE_2D,se,H,fe,C,w);x.generateMipmaps=!1}else if(ce){if(pe){let se=Ze(O);t.texStorage2D(n.TEXTURE_2D,$e,H,se.width,se.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,C,O)}else t.texImage2D(n.TEXTURE_2D,0,H,fe,C,O);y(x)&&x.mipmapsAutoUpdate===!0&&Q(re),Ee.__version=de.version,x.onUpdate&&x.onUpdate(x)}B.__version=x.version}function Ge(B,x,X){if(x.image.length!==6)return;let re=ae(B,x),te=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+X);let de=i.get(te);if(te.version!==de.__version||re===!0){t.activeTexture(n.TEXTURE0+X);let Ee=it.getPrimaries(it.workingColorSpace),$=x.colorSpace===Hn?null:it.getPrimaries(x.colorSpace),O=x.colorSpace===Hn||Ee===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let fe=x.isCompressedTexture||x.image[0].isCompressedTexture,C=x.image[0]&&x.image[0].isDataTexture,H=[];for(let Se=0;Se<6;Se++)!fe&&!C?H[Se]=U(x.image[Se],!0,r.maxCubemapSize):H[Se]=C?x.image[Se].image:x.image[Se],H[Se]=Xe(x,H[Se]);let w=H[0],ue=s.convert(x.format,x.colorSpace),ce=s.convert(x.type),pe=g(x.internalFormat,ue,ce,x.normalized,x.colorSpace),Me=x.isVideoTexture!==!0,$e=de.__version===void 0||re===!0,se=te.dataReady,qe=S(x,w);N(n.TEXTURE_CUBE_MAP,x);let Ie;if(x.isDepthTexture){if(pe=E(x.format===On,x.type),$e)if(Me)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pe,w.width,w.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pe,w.width,w.height,0,ue,ce,null)}else if(fe){Me&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,pe,w.width,w.height);for(let Se=0;Se<6;Se++){Ie=H[Se].mipmaps;for(let ht=0;ht<Ie.length;ht++){let Mt=Ie[ht];x.format!==Sn?ue!==null?Me?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht,0,0,Mt.width,Mt.height,ue,Mt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht,pe,Mt.width,Mt.height,0,Mt.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht,0,0,Mt.width,Mt.height,ue,ce,Mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht,pe,Mt.width,Mt.height,0,ue,ce,Mt.data)}}}else{if(Ie=x.mipmaps,Me&&$e){Ie.length>0&&qe++;let Se=Ze(H[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,pe,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(C){Me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,H[Se].width,H[Se].height,ue,ce,H[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pe,H[Se].width,H[Se].height,0,ue,ce,H[Se].data);for(let ht=0;ht<Ie.length;ht++){let ei=Ie[ht].image[Se].image;Me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht+1,0,0,ei.width,ei.height,ue,ce,ei.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht+1,pe,ei.width,ei.height,0,ue,ce,ei.data)}}else{Me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ue,ce,H[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pe,ue,ce,H[Se]);for(let ht=0;ht<Ie.length;ht++){let Mt=Ie[ht];Me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht+1,0,0,ue,ce,Mt.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht+1,pe,ue,ce,Mt.image[Se])}}}y(x)&&x.mipmapsAutoUpdate===!0&&Q(n.TEXTURE_CUBE_MAP),de.__version=te.version,x.onUpdate&&x.onUpdate(x)}B.__version=x.version}function z(B,x,X,re,te,de){let Ee=s.convert(X.format,X.colorSpace),$=s.convert(X.type),O=g(X.internalFormat,Ee,$,X.normalized,X.colorSpace),fe=i.get(x),C=i.get(X);if(C.__renderTarget=x,!fe.__hasExternalTextures){let H=Math.max(1,x.width>>de),w=Math.max(1,x.height>>de);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,de,O,H,w,x.depth,0,Ee,$,null):t.texImage2D(te,de,O,H,w,0,Ee,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,B),he(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,te,C.__webglTexture,0,pt(x)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,te,C.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(B,x,X){if(n.bindRenderbuffer(n.RENDERBUFFER,B),x.depthBuffer){let re=x.depthTexture,te=re&&re.isDepthTexture?re.type:null,de=E(x.stencilBuffer,te),Ee=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;he(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(x),de,x.width,x.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(x),de,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,de,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,B)}else{let re=x.textures;for(let te=0;te<re.length;te++){let de=re[te],Ee=s.convert(de.format,de.colorSpace),$=s.convert(de.type),O=g(de.internalFormat,Ee,$,de.normalized,de.colorSpace);he(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(x),O,x.width,x.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(x),O,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,O,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qe(B,x,X){let re=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,B),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(x.depthTexture);te.__renderTarget=x;let de=re?x.depthTexture.image[0]:x.depthTexture.image;(!te.__webglTexture||de.width!==x.width||de.height!==x.height)&&(de.width=x.width,de.height=x.height,x.depthTexture.needsUpdate=!0),re?Pe(x.depthTexture,0):me(x.depthTexture,0);let Ee=te.__webglTexture,$=pt(x),O=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,fe=x.depthTexture.format===On?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===wn)he(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,O,Ee,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,fe,O,Ee,0);else if(x.depthTexture.format===On)he(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,O,Ee,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,fe,O,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(B){let x=i.get(B),X=B.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==B.depthTexture){let re=B.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),re){let te=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),x.__depthDisposeCallback=te}x.__boundDepthTexture=re}if(B.depthTexture&&!x.__autoAllocateDepthBuffer)if(X)for(let re=0;re<6;re++)Qe(x.__webglFramebuffer[re],B,re);else B.texture.mipmaps.length>0?Qe(x.__webglFramebuffer[0],B,0):Qe(x.__webglFramebuffer,B,0);else if(X){x.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[re]),x.__webglDepthbuffer[re]===void 0)x.__webglDepthbuffer[re]=n.createRenderbuffer(),oe(x.__webglDepthbuffer[re],B,!1);else{let te=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=x.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,de)}}else if(B.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),oe(x.__webglDepthbuffer,B,!1);else{let te=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(B,x,X){let re=i.get(B);x!==void 0&&z(re.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&We(B)}function ct(B){let x=B.texture,X=i.get(B),re=i.get(x);B.addEventListener("dispose",q),A(B);let te=B.textures,de=B.isWebGLCubeRenderTarget===!0,Ee=te.length>1;if(Ee||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=x.version,a.memory.textures++),de){X.__webglFramebuffer=[];for(let $=0;$<6;$++)if(x.mipmaps.length>0){X.__webglFramebuffer[$]=[];for(let O=0;O<x.mipmaps.length;O++)X.__webglFramebuffer[$][O]=n.createFramebuffer()}else X.__webglFramebuffer[$]=n.createFramebuffer()}else{if(x.mipmaps.length>0){X.__webglFramebuffer=[];for(let $=0;$<x.mipmaps.length;$++)X.__webglFramebuffer[$]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let $=0,O=te.length;$<O;$++){let fe=i.get(te[$]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(B.samples>0&&he(B)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let $=0;$<te.length;$++){let O=te[$];X.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[$]);let fe=s.convert(O.format,O.colorSpace),C=s.convert(O.type),H=g(O.internalFormat,fe,C,O.normalized,O.colorSpace,B.isXRRenderTarget===!0),w=pt(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,w,H,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,X.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(X.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),N(n.TEXTURE_CUBE_MAP,x);for(let $=0;$<6;$++)if(x.mipmaps.length>0)for(let O=0;O<x.mipmaps.length;O++)z(X.__webglFramebuffer[$][O],B,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,O);else z(X.__webglFramebuffer[$],B,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);y(x)?Q(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let $=0,O=te.length;$<O;$++){let fe=te[$],C=i.get(fe),H=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(H=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(H,C.__webglTexture),N(H,fe),z(X.__webglFramebuffer,B,fe,n.COLOR_ATTACHMENT0+$,H,0),y(fe)&&Q(H)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&($=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,re.__webglTexture),N($,x),x.mipmaps.length>0)for(let O=0;O<x.mipmaps.length;O++)z(X.__webglFramebuffer[O],B,x,n.COLOR_ATTACHMENT0,$,O);else z(X.__webglFramebuffer,B,x,n.COLOR_ATTACHMENT0,$,0);y(x)?Q($):x.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}B.depthBuffer&&We(B)}function J(B){let x=B.textures;for(let X=0,re=x.length;X<re;X++){let te=x[X];if(y(te)&&te.mipmapsAutoUpdate===!0){let de=L(B),Ee=i.get(te).__webglTexture;t.bindTexture(de,Ee),Q(de),t.unbindTexture()}}}let Lt=[];function lt(B){if(B.samples>0){if(he(B)===!1){let x=B.textures,X=B.width,re=B.height,te=n.COLOR_BUFFER_BIT,de=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(B),$=x.length>1;if($)for(let fe=0;fe<x.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let fe=0;fe<x.length;fe++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[fe]);let C=i.get(x[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,C,0)}n.blitFramebuffer(0,0,X,re,0,0,X,re,te,n.NEAREST),l===!0&&(Lt.length=0,Lt.push(n.COLOR_ATTACHMENT0+fe),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Lt.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let fe=0;fe<x.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[fe]);let C=i.get(x[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,C,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let x=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function pt(B){return Math.min(r.maxSamples,B.samples)}function he(B){let x=i.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ut(B){let x=a.render.frame;d.get(B)!==x&&(d.set(B,x),B.update())}function Xe(B,x){let X=B.colorSpace,re=B.format,te=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||X!==Cr&&X!==Hn&&(it.getTransfer(X)===dt?(re!==Sn||te!==tn)&&ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",X)),x}function Ze(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=Ke,this.resetTextureUnits=ee,this.getTextureUnits=ne,this.setTextureUnits=De,this.setTexture2D=me,this.setTexture2DArray=Be,this.setTexture3D=Je,this.setTextureCube=Pe,this.rebindTextures=Fe,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=z,this.useMultisampledRTT=he,this.dispose=K}function lE(n,e){function t(i,r=Hn){let s,a=it.getTransfer(r);if(i===tn)return n.UNSIGNED_BYTE;if(i===Ba)return n.UNSIGNED_SHORT_4_4_4_4;if(i===La)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tc)return n.BYTE;if(i===Cc)return n.SHORT;if(i===ur)return n.UNSIGNED_SHORT;if(i===ga)return n.INT;if(i===xn)return n.UNSIGNED_INT;if(i===Pn)return n.FLOAT;if(i===Dn)return n.HALF_FLOAT;if(i===Yc)return n.ALPHA;if(i===Ac)return n.RGB;if(i===Sn)return n.RGBA;if(i===wn)return n.DEPTH_COMPONENT;if(i===On)return n.DEPTH_STENCIL;if(i===qc)return n.RED;if(i===ya)return n.RED_INTEGER;if(i===xi)return n.RG;if(i===Ra)return n.RG_INTEGER;if(i===Ta)return n.RGBA_INTEGER;if(i===es||i===ts||i===ns||i===is)if(a===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===es)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ts)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===is)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===es)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ts)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ns)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===is)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ca||i===Ma||i===Ja||i===Ya)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ca)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ma)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ja)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ya)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Aa||i===qa||i===Xa||i===Fa||i===Va||i===rs||i===Ka)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Aa||i===qa)return a===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Xa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fa)return s.COMPRESSED_R11_EAC;if(i===Va)return s.COMPRESSED_SIGNED_R11_EAC;if(i===rs)return s.COMPRESSED_RG11_EAC;if(i===Ka)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_a||i===va||i===ja||i===Ga||i===Wa||i===Za||i===Na||i===wa||i===ka||i===Ia||i===$a||i===Oa||i===Ha||i===za)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===_a)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===va)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ja)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ga)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Za)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Na)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ka)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ia)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$a)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ha)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===za)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eo||i===to||i===no)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===eo)return a===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===to)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===no)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===io||i===ro||i===ss||i===so)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===io)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ro)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ss)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===so)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ai?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var dE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pE=`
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

}`,sl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new jr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Yn({vertexShader:dE,fragmentShader:pE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new En(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},al=class extends Cn{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,f=null,p=null,h=null,m=null,D=typeof XRWebGLBinding<"u",u=new sl,b={},U=t.getContextAttributes(),y=null,Q=null,L=[],g=[],E=new et,S=null,A=null,R=new Zt;R.viewport=new Pt;let Y=new Zt;Y.viewport=new Pt;let q=[R,Y],G=new Pa,T=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let me=L[I];return me===void 0&&(me=new rr,L[I]=me),me.getTargetRaySpace()},this.getControllerGrip=function(I){let me=L[I];return me===void 0&&(me=new rr,L[I]=me),me.getGripSpace()},this.getHand=function(I){let me=L[I];return me===void 0&&(me=new rr,L[I]=me),me.getHandSpace()};function j(I){let me=g.indexOf(I.inputSource);if(me===-1)return;let Be=L[me];Be!==void 0&&(Be.update(I.inputSource,I.frame,c||a),Be.dispatchEvent({type:I.type,data:I.inputSource}))}function _(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",_),r.removeEventListener("inputsourceschange",ie);for(let I=0;I<L.length;I++){let me=g[I];me!==null&&(g[I]=null,L[I].disconnect(me))}T=null,K=null,u.reset();for(let I in b)delete b[I];if(e.setRenderTarget(y),h=null,p=null,f=null,r=null,Q=null,Ke.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(E.width,E.height,!1),A!==null){let I=A.camera;I.fov=A.fov,I.zoom=A.zoom,I.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){s=I,i.isPresenting===!0&&ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){o=I,i.isPresenting===!0&&ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return f===null&&D&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(I){if(r=I,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",_),r.addEventListener("inputsourceschange",ie),U.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(E),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,Je=null,Pe=null;U.depth&&(Pe=U.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=U.stencil?On:wn,Je=U.stencil?Ai:xn);let _e={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(_e),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),Q=new on(p.textureWidth,p.textureHeight,{format:Sn,type:tn,depthTexture:new In(p.textureWidth,p.textureHeight,Je,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:U.stencil,colorSpace:e.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Be={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,Be),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),Q=new on(h.framebufferWidth,h.framebufferHeight,{format:Sn,type:tn,colorSpace:e.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}Q.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ke.setContext(r),Ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function ie(I){for(let me=0;me<I.removed.length;me++){let Be=I.removed[me],Je=g.indexOf(Be);Je>=0&&(g[Je]=null,L[Je].disconnect(Be))}for(let me=0;me<I.added.length;me++){let Be=I.added[me],Je=g.indexOf(Be);if(Je===-1){for(let _e=0;_e<L.length;_e++)if(_e>=g.length){g.push(Be),Je=_e;break}else if(g[_e]===null){g[_e]=Be,Je=_e;break}if(Je===-1)break}let Pe=L[Je];Pe&&Pe.connect(Be)}}function Z(I,me){me===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(me.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(r===null)return;let me=I.near,Be=I.far;u.texture!==null&&(u.depthNear>0&&(me=u.depthNear),u.depthFar>0&&(Be=u.depthFar)),G.near=Y.near=R.near=me,G.far=Y.far=R.far=Be,(T!==G.near||K!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),T=G.near,K=G.far),G.layers.mask=I.layers.mask|6,R.layers.mask=G.layers.mask&-5,Y.layers.mask=G.layers.mask&-3;let Je=I.parent,Pe=G.cameras;Z(G,Je);for(let _e=0;_e<Pe.length;_e++)Z(Pe[_e],Je);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&I.isPerspectiveCamera&&(A={camera:I,fov:I.fov,zoom:I.zoom}),ee(I,G,Je)};function ee(I,me,Be){Be===null?I.matrix.copy(me.matrixWorld):(I.matrix.copy(Be.matrixWorld),I.matrix.invert(),I.matrix.multiply(me.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(me.projectionMatrix),I.projectionMatrixInverse.copy(me.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=zs*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(p===null&&h===null))return l},this.setFoveation=function(I){l=I,p!==null&&(p.fixedFoveation=I),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=I)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(G)},this.getCameraTexture=function(I){return b[I]};let ne=null;function De(I,me){if(d=me.getViewerPose(c||a),m=me,d!==null){let Be=d.views;h!==null&&(e.setRenderTargetFramebuffer(Q,h.framebuffer),e.setRenderTarget(Q));let Je=!1;Be.length!==G.cameras.length&&(G.cameras.length=0,Je=!0);for(let Ae=0;Ae<Be.length;Ae++){let N=Be[Ae],ae=null;if(h!==null)ae=h.getViewport(N);else{let Le=f.getViewSubImage(p,N);ae=Le.viewport,Ae===0&&(e.setRenderTargetTextures(Q,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(Q))}let le=q[Ae];le===void 0&&(le=new Zt,le.layers.enable(Ae),le.viewport=new Pt,q[Ae]=le),le.matrix.fromArray(N.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(N.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(ae.x,ae.y,ae.width,ae.height),Ae===0&&(G.matrix.copy(le.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Je===!0&&G.cameras.push(le)}let Pe=r.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&D){f=i.getBinding();let Ae=f.getDepthInformation(Be[0]);Ae&&Ae.isValid&&Ae.texture&&u.init(Ae,r.renderState)}if(Pe&&Pe.includes("camera-access")&&D){e.state.unbindTexture(),f=i.getBinding();for(let Ae=0;Ae<Be.length;Ae++){let N=Be[Ae].camera;if(N){let ae=b[N];ae||(ae=new jr,b[N]=ae);let le=f.getCameraImage(N);ae.sourceTexture=le}}}}for(let Be=0;Be<L.length;Be++){let Je=g[Be],Pe=L[Be];Je!==null&&Pe!==void 0&&Pe.update(Je,me,c||a)}ne&&ne(I,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),m=null}let Ke=new fh;Ke.setAnimationLoop(De),this.setAnimationLoop=function(I){ne=I},this.dispose=function(){}}},hE=new xt,Qh=new Ne;Qh.set(-1,0,0,0,1,0,0,0,1);function fE(n,e){function t(u,b){u.matrixAutoUpdate===!0&&u.updateMatrix(),b.value.copy(u.matrix)}function i(u,b){b.color.getRGB(u.fogColor.value,jc(n)),b.isFog?(u.fogNear.value=b.near,u.fogFar.value=b.far):b.isFogExp2&&(u.fogDensity.value=b.density)}function r(u,b,U,y,Q){b.isNodeMaterial?b.uniformsNeedUpdate=!1:b.isMeshBasicMaterial?s(u,b):b.isMeshLambertMaterial?(s(u,b),b.envMap&&(u.envMapIntensity.value=b.envMapIntensity)):b.isMeshToonMaterial?(s(u,b),f(u,b)):b.isMeshPhongMaterial?(s(u,b),d(u,b),b.envMap&&(u.envMapIntensity.value=b.envMapIntensity)):b.isMeshStandardMaterial?(s(u,b),p(u,b),b.isMeshPhysicalMaterial&&h(u,b,Q)):b.isMeshMatcapMaterial?(s(u,b),m(u,b)):b.isMeshDepthMaterial?s(u,b):b.isMeshDistanceMaterial?(s(u,b),D(u,b)):b.isMeshNormalMaterial?s(u,b):b.isLineBasicMaterial?(a(u,b),b.isLineDashedMaterial&&o(u,b)):b.isPointsMaterial?l(u,b,U,y):b.isSpriteMaterial?c(u,b):b.isShadowMaterial?(u.color.value.copy(b.color),u.opacity.value=b.opacity):b.isShaderMaterial&&(b.uniformsNeedUpdate=!1)}function s(u,b){u.opacity.value=b.opacity,b.color&&u.diffuse.value.copy(b.color),b.emissive&&u.emissive.value.copy(b.emissive).multiplyScalar(b.emissiveIntensity),b.map&&(u.map.value=b.map,t(b.map,u.mapTransform)),b.alphaMap&&(u.alphaMap.value=b.alphaMap,t(b.alphaMap,u.alphaMapTransform)),b.bumpMap&&(u.bumpMap.value=b.bumpMap,t(b.bumpMap,u.bumpMapTransform),u.bumpScale.value=b.bumpScale,b.side===Ot&&(u.bumpScale.value*=-1)),b.normalMap&&(u.normalMap.value=b.normalMap,t(b.normalMap,u.normalMapTransform),u.normalScale.value.copy(b.normalScale),b.side===Ot&&u.normalScale.value.negate()),b.displacementMap&&(u.displacementMap.value=b.displacementMap,t(b.displacementMap,u.displacementMapTransform),u.displacementScale.value=b.displacementScale,u.displacementBias.value=b.displacementBias),b.emissiveMap&&(u.emissiveMap.value=b.emissiveMap,t(b.emissiveMap,u.emissiveMapTransform)),b.specularMap&&(u.specularMap.value=b.specularMap,t(b.specularMap,u.specularMapTransform)),b.alphaTest>0&&(u.alphaTest.value=b.alphaTest);let U=e.get(b),y=U.envMap,Q=U.envMapRotation;y&&(u.envMap.value=y,u.envMapRotation.value.setFromMatrix4(hE.makeRotationFromEuler(Q)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(Qh),u.reflectivity.value=b.reflectivity,u.ior.value=b.ior,u.refractionRatio.value=b.refractionRatio),b.lightMap&&(u.lightMap.value=b.lightMap,u.lightMapIntensity.value=b.lightMapIntensity,t(b.lightMap,u.lightMapTransform)),b.aoMap&&(u.aoMap.value=b.aoMap,u.aoMapIntensity.value=b.aoMapIntensity,t(b.aoMap,u.aoMapTransform))}function a(u,b){u.diffuse.value.copy(b.color),u.opacity.value=b.opacity,b.map&&(u.map.value=b.map,t(b.map,u.mapTransform))}function o(u,b){u.dashSize.value=b.dashSize,u.totalSize.value=b.dashSize+b.gapSize,u.scale.value=b.scale}function l(u,b,U,y){u.diffuse.value.copy(b.color),u.opacity.value=b.opacity,u.size.value=b.size*U,u.scale.value=y*.5,b.map&&(u.map.value=b.map,t(b.map,u.uvTransform)),b.alphaMap&&(u.alphaMap.value=b.alphaMap,t(b.alphaMap,u.alphaMapTransform)),b.alphaTest>0&&(u.alphaTest.value=b.alphaTest)}function c(u,b){u.diffuse.value.copy(b.color),u.opacity.value=b.opacity,u.rotation.value=b.rotation,b.map&&(u.map.value=b.map,t(b.map,u.mapTransform)),b.alphaMap&&(u.alphaMap.value=b.alphaMap,t(b.alphaMap,u.alphaMapTransform)),b.alphaTest>0&&(u.alphaTest.value=b.alphaTest)}function d(u,b){u.specular.value.copy(b.specular),u.shininess.value=Math.max(b.shininess,1e-4)}function f(u,b){b.gradientMap&&(u.gradientMap.value=b.gradientMap)}function p(u,b){u.metalness.value=b.metalness,b.metalnessMap&&(u.metalnessMap.value=b.metalnessMap,t(b.metalnessMap,u.metalnessMapTransform)),u.roughness.value=b.roughness,b.roughnessMap&&(u.roughnessMap.value=b.roughnessMap,t(b.roughnessMap,u.roughnessMapTransform)),b.envMap&&(u.envMapIntensity.value=b.envMapIntensity)}function h(u,b,U){u.ior.value=b.ior,b.diffuseRoughness>0&&(u.diffuseRoughness.value=b.diffuseRoughness,b.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=b.diffuseRoughnessMap,t(b.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),b.sheen>0&&(u.sheenColor.value.copy(b.sheenColor).multiplyScalar(b.sheen),u.sheenRoughness.value=b.sheenRoughness,b.sheenColorMap&&(u.sheenColorMap.value=b.sheenColorMap,t(b.sheenColorMap,u.sheenColorMapTransform)),b.sheenRoughnessMap&&(u.sheenRoughnessMap.value=b.sheenRoughnessMap,t(b.sheenRoughnessMap,u.sheenRoughnessMapTransform))),b.clearcoat>0&&(u.clearcoat.value=b.clearcoat,u.clearcoatRoughness.value=b.clearcoatRoughness,b.clearcoatMap&&(u.clearcoatMap.value=b.clearcoatMap,t(b.clearcoatMap,u.clearcoatMapTransform)),b.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=b.clearcoatRoughnessMap,t(b.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),b.clearcoatNormalMap&&(u.clearcoatNormalMap.value=b.clearcoatNormalMap,t(b.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(b.clearcoatNormalScale),b.side===Ot&&u.clearcoatNormalScale.value.negate())),b.dispersion>0&&(u.dispersion.value=b.dispersion),b.retroreflectivity>0&&(u.retroreflectivity.value=b.retroreflectivity),b.iridescence>0&&(u.iridescence.value=b.iridescence,u.iridescenceIOR.value=b.iridescenceIOR,u.iridescenceThicknessMinimum.value=b.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=b.iridescenceThicknessMaximum,b.iridescenceMap&&(u.iridescenceMap.value=b.iridescenceMap,t(b.iridescenceMap,u.iridescenceMapTransform)),b.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=b.iridescenceThicknessMap,t(b.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),b.transmission>0&&(u.transmission.value=b.transmission,u.transmissionSamplerMap.value=U.texture,u.transmissionSamplerSize.value.set(U.width,U.height),b.transmissionMap&&(u.transmissionMap.value=b.transmissionMap,t(b.transmissionMap,u.transmissionMapTransform)),u.thickness.value=b.thickness,b.thicknessMap&&(u.thicknessMap.value=b.thicknessMap,t(b.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=b.attenuationDistance,u.attenuationColor.value.copy(b.attenuationColor)),b.anisotropy>0&&(u.anisotropyVector.value.set(b.anisotropy*Math.cos(b.anisotropyRotation),b.anisotropy*Math.sin(b.anisotropyRotation)),b.anisotropyMap&&(u.anisotropyMap.value=b.anisotropyMap,t(b.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=b.specularIntensity,u.specularColor.value.copy(b.specularColor),b.specularColorMap&&(u.specularColorMap.value=b.specularColorMap,t(b.specularColorMap,u.specularColorMapTransform)),b.specularIntensityMap&&(u.specularIntensityMap.value=b.specularIntensityMap,t(b.specularIntensityMap,u.specularIntensityMapTransform))}function m(u,b){b.matcap&&(u.matcap.value=b.matcap)}function D(u,b){let U=e.get(b).light;u.referencePosition.value.setFromMatrixPosition(U.matrixWorld),u.nearDistance.value=U.shadow.camera.near,u.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function uE(n,e,t,i){let r={},s={};function a(U,y){let Q=y.program;i.uniformBlockBinding(U,Q,r[U.id])}function o(U,y){let Q=r[U.id];Q===void 0&&(m(U),Q=l(U),r[U.id]=Q,U.addEventListener("dispose",u));let L=y.program;i.updateUBOMapping(U,L);let g=e.render.frame;s[U.id]!==g&&(c(U),s[U.id]=g)}function l(U){let y=n.createBuffer(),Q=U.__size,L=U.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,Q,L),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(U){let y=r[U.id],Q=U.uniforms,L=U.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let g=0,E=Q.length;g<E;g++){let S=Q[g];if(Array.isArray(S))for(let A=0,R=S.length;A<R;A++)d(S[A],g,A,L);else d(S,g,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(U,y,Q,L){if(p(U,y,Q,L)===!0){let g=U.__offset,E=U.value;if(Array.isArray(E)){let S=0;for(let A=0;A<E.length;A++){let R=E[A],Y=D(R,!0);f(R,U.__data,S),S+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else f(E,U.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,g,U.__data)}}function f(U,y,Q){typeof U=="number"||typeof U=="boolean"?y[Q]=U:U.isMatrix3?(y[Q]=U.elements[0],y[Q+1]=U.elements[1],y[Q+2]=U.elements[2],y[Q+3]=0,y[Q+4]=U.elements[3],y[Q+5]=U.elements[4],y[Q+6]=U.elements[5],y[Q+7]=0,y[Q+8]=U.elements[6],y[Q+9]=U.elements[7],y[Q+10]=U.elements[8],y[Q+11]=0):ArrayBuffer.isView(U)?y.set(U.subarray(0,y.length-Q),Q):U.toArray(y,Q)}function p(U,y,Q,L){let g=U.value,E=y+"_"+Q;if(Array.isArray(g)){L[E]===void 0&&(L[E]=[]);let S=L[E],A=!1;for(let R=0;R<g.length;R++)h(g[R],S,R)===!0&&(A=!0);return A}return h(g,L,E)}function h(U,y,Q){if(y[Q]===void 0)return typeof U=="number"||typeof U=="boolean"?y[Q]=U:ArrayBuffer.isView(U)?y[Q]=U.slice():y[Q]=U.clone(),!0;{let L=y[Q];if(typeof U=="number"||typeof U=="boolean"){if(L!==U)return y[Q]=U,!0}else{if(ArrayBuffer.isView(U))return!0;if(L.equals(U)===!1)return L.copy(U),!0}}return!1}function m(U){let y=U.uniforms,Q=0,L=16;for(let E=0,S=y.length;E<S;E++){let A=Array.isArray(y[E])?y[E]:[y[E]];for(let R=0,Y=A.length;R<Y;R++){let q=A[R],G=Array.isArray(q.value)?q.value:[q.value],T=Array.isArray(y[E])||Array.isArray(q.value),K=Q;for(let _=0,ie=G.length;_<ie;_++){let Z=G[_],ee=D(Z,T),ne=Q%L,De=ne%ee.boundary,Ke=ne+De;Q+=De,Ke!==0&&L-Ke<ee.storage&&(Q+=L-Ke),_===0&&(K=Q),Q+=ee.storage}let j=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new j((Q-K)/Float32Array.BYTES_PER_ELEMENT),q.__offset=K}}let g=Q%L;return g>0&&(Q+=L-g),U.__size=Q,U.__cache={},this}function D(U,y){let Q={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(Q.boundary=4,Q.storage=4):U.isVector2?(Q.boundary=8,Q.storage=8):U.isVector3||U.isColor?(Q.boundary=16,Q.storage=12):U.isVector4?(Q.boundary=16,Q.storage=16):U.isMatrix3?(Q.boundary=16,Q.storage=48):U.isMatrix4?(Q.boundary=16,Q.storage=64):U.isTexture?ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(U)?(Q.boundary=16,Q.storage=U.byteLength):ve("WebGLRenderer: Unsupported uniform value type.",U),y===!0&&(Q.boundary=16,Q.storage=Math.ceil(Q.storage/16)*16),Q}function u(U){let y=U.target;y.removeEventListener("dispose",u),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function b(){for(let U in r)n.deleteBuffer(r[U]);r={},s={}}return{bind:a,update:o,dispose:b}}var bE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function mE(){return qn===null&&(qn=new ra(bE,16,16,xi,Dn),qn.name="DFG_LUT",qn.minFilter=It,qn.magFilter=It,qn.wrapS=Rn,qn.wrapT=Rn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var po=class{constructor(e={}){let{canvas:t=Fp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=tn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let D=h,u=new Set([Ta,Ra,ya]),b=new Set([tn,xn,ur,Ai,Ba,La]),U=new Uint32Array(4),y=new Int32Array(4),Q={textures:[],min:[],max:[],resolution:[]},L=null,g=null,E=[],S=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,Y=!1,q=null,G=null,T=null,K=null;this._outputColorSpace=Wt;let j=0,_=0,ie=null,Z=-1,ee=null,ne=new Pt,De=new Pt,Ke=null,I=new Oe(0),me=0,Be=t.width,Je=t.height,Pe=1,_e=null,mt=null,Ae=new Pt(0,0,Be,Je),N=new Pt(0,0,Be,Je),ae=!1,le=new pi,Le=new sa,Ye=!1,Ge=!1,z=new xt,oe=new v,Qe=new Pt,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function ct(){return ie===null?Pe:1}let J=i;function Lt(P,M){return t.getContext(P,M)}let lt,pt,he,Ut,Xe,Ze,B,x,X,re,te,de,Ee,$,O,fe,C,H,w,ue,ce,pe,Me;try{let P={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Se,!1),J===null){let M="webgl2";if(J=Lt(M,P),J===null)throw Lt(M)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(P){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),je("WebGLRenderer: "+P.message),P}function $e(){lt=new y1(J),lt.init(),ce=new lE(J,lt),pt=new m1(J,lt,e,ce),he=new oE(J,lt),pt.reversedDepthBuffer&&p&&he.buffers.depth.setReversed(!0),G=J.createFramebuffer(),T=J.createFramebuffer(),K=J.createFramebuffer(),Ut=new C1(J),Xe=new w0,Ze=new cE(J,lt,he,Xe,pt,ce,Ut),B=new L1(R),x=new Ju(J),pe=new u1(J,x),X=new R1(J,x,Ut,pe),re=new J1(J,X,x,pe,Ut),H=new M1(J,pt,Ze),O=new E1(Xe),te=new N0(R,B,lt,pt,pe,O),de=new fE(R,Xe),Ee=new I0,$=new tE(lt),C=new f1(R,B,he,re,m,l),fe=new aE(R,re,pt),Me=new uE(J,Ut,pt,he),w=new b1(J,lt,Ut),ue=new T1(J,lt,Ut),Ut.programs=te.programs,R.capabilities=pt,R.extensions=lt,R.properties=Xe,R.renderLists=Ee,R.shadowMap=fe,R.state=he,R.info=Ut}D!==tn&&(A=new A1(D,t.width,t.height,o,r,s));let se=new al(R,J);this.xr=se,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let P=lt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=lt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(P){P!==void 0&&(Pe=P,this.setSize(Be,Je,!1))},this.getSize=function(P){return P.set(Be,Je)},this.setSize=function(P,M,W=!0){if(se.isPresenting){ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=P,Je=M,t.width=Math.floor(P*Pe),t.height=Math.floor(M*Pe),W===!0&&(t.style.width=P+"px",t.style.height=M+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,P,M)},this.getDrawingBufferSize=function(P){return P.set(Be*Pe,Je*Pe).floor()},this.setDrawingBufferSize=function(P,M,W){Be=P,Je=M,Pe=W,t.width=Math.floor(P*W),t.height=Math.floor(M*W),this.setViewport(0,0,P,M)},this.setEffects=function(P){if(D===tn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let M=0;M<P.length;M++)if(P[M].isOutputPass===!0){ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ne)},this.getViewport=function(P){return P.copy(Ae)},this.setViewport=function(P,M,W,F){P.isVector4?Ae.set(P.x,P.y,P.z,P.w):Ae.set(P,M,W,F),he.viewport(ne.copy(Ae).multiplyScalar(ct()).round())},this.getScissor=function(P){return P.copy(N)},this.setScissor=function(P,M,W,F){P.isVector4?N.set(P.x,P.y,P.z,P.w):N.set(P,M,W,F),he.scissor(De.copy(N).multiplyScalar(ct()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(P){he.setScissorTest(ae=P)},this.setOpaqueSort=function(P){_e=P},this.setTransparentSort=function(P){mt=P},this.getClearColor=function(P){return P.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(P=!0,M=!0,W=!0){let F=0;if(P){let V=!1;if(ie!==null){let xe=ie.texture.format;V=u.has(xe)}if(V){let xe=ie.texture.type,ye=b.has(xe),be=C.getClearColor(),ge=C.getClearAlpha(),Ce=be.r,we=be.g,tt=be.b;ye?(U[0]=Ce,U[1]=we,U[2]=tt,U[3]=ge,J.clearBufferuiv(J.COLOR,0,U)):(y[0]=Ce,y[1]=we,y[2]=tt,y[3]=ge,J.clearBufferiv(J.COLOR,0,y))}else F|=J.COLOR_BUFFER_BIT}M&&(F|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(F|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&J.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),q=P},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),C.dispose(),Ee.dispose(),$.dispose(),Ze.dispose(),Xe.dispose(),B.dispose(),re.dispose(),X.dispose(),pe.dispose(),Me.dispose(),te.dispose(),se.dispose(),se.removeEventListener("sessionstart",Dl),se.removeEventListener("sessionend",Sl),Ui.stop()};function qe(P){P.preventDefault(),_c("WebGLRenderer: Context Lost."),Y=!0}function Ie(){_c("WebGLRenderer: Context Restored."),Y=!1;let P=Ut.autoReset,M=fe.enabled,W=fe.autoUpdate,F=fe.needsUpdate,V=fe.type;$e(),Ut.autoReset=P,fe.enabled=M,fe.autoUpdate=W,fe.needsUpdate=F,fe.type=V}function Se(P){je("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ht(P){let M=P.target;M.removeEventListener("dispose",ht),Mt(M)}function Mt(P){ei(P),Xe.remove(P)}function ei(P){let M=Xe.get(P).programs;M!==void 0&&(M.forEach(function(W){te.releaseProgram(W)}),P.isShaderMaterial&&te.releaseShaderCache(P))}this.renderBufferDirect=function(P,M,W,F,V,xe){M===null&&(M=We);let ye=V.isMesh&&V.matrixWorld.determinantAffine()<0,be=$h(P,M,W,F,V);he.setMaterial(F,ye);let ge=W.index,Ce=1;if(F.wireframe===!0){if(ge=X.getWireframeAttribute(W),ge===void 0)return;Ce=2}let we=W.drawRange,tt=W.attributes.position,Re=we.start*Ce,nt=(we.start+we.count)*Ce;xe!==null&&(Re=Math.max(Re,xe.start*Ce),nt=Math.min(nt,(xe.start+xe.count)*Ce)),ge!==null?(Re=Math.max(Re,0),nt=Math.min(nt,ge.count)):tt!=null&&(Re=Math.max(Re,0),nt=Math.min(nt,tt.count));let Qt=nt-Re;if(Qt<0||Qt===1/0)return;pe.setup(V,F,be,W,ge);let bt,ut=w;if(ge!==null&&(bt=x.get(ge),ut=ue,ut.setIndex(bt)),V.isMesh)F.wireframe===!0?(he.setLineWidth(F.wireframeLinewidth*ct()),ut.setMode(J.LINES)):ut.setMode(J.TRIANGLES);else if(V.isLine){let Kt=F.linewidth;Kt===void 0&&(Kt=1),he.setLineWidth(Kt*ct()),V.isLineSegments?ut.setMode(J.LINES):V.isLineLoop?ut.setMode(J.LINE_LOOP):ut.setMode(J.LINE_STRIP)}else V.isPoints?ut.setMode(J.POINTS):V.isSprite&&ut.setMode(J.TRIANGLES);if(V.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))ut.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Kt=V._multiDrawStarts,Te=V._multiDrawCounts,kt=V._multiDrawCount,ot=ge?x.get(ge).bytesPerElement:1,Qi=Xe.get(F).currentProgram.getUniforms();for(let _t=0;_t<kt;_t++)Qi.setValue(J,"_gl_DrawID",_t),ut.render(Kt[_t]/ot,Te[_t])}else if(V.isInstancedMesh)ut.renderInstances(Re,Qt,V.count);else if(W.isInstancedBufferGeometry){let Kt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Te=Math.min(W.instanceCount,Kt);ut.renderInstances(Re,Qt,Te)}else ut.render(Re,Qt)};function Pl(P,M,W,F){q!==null&&P.isNodeMaterial&&q.setObject(F,P),Ye===!0&&O.setState(P,W,!1),P.transparent===!0&&P.side===Ht&&P.forceSinglePass===!1?(P.side=Ot,P.needsUpdate=!0,Dr(P,M,F),P.side=Ei,P.needsUpdate=!0,Dr(P,M,F),P.side=Ht):Dr(P,M,F)}this.compile=function(P,M,W=null){W===null&&(W=P),q!==null&&q.renderStart(P,M,W),g=$.get(W),g.init(M),S.push(g),W.traverseVisible(function(V){V.isLight&&V.layers.test(M.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),P!==W&&P.traverseVisible(function(V){V.isLight&&V.layers.test(M.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),g.setupLights(),q!==null&&q.updateLights(g.state.lightsArray),Ge=this.localClippingEnabled,Ye=O.init(this.clippingPlanes,Ge),Ye===!0&&O.setGlobalState(this.clippingPlanes,M),q!==null&&fe.render(g.state.shadowsArray,W,M);let F=new Set;return P.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let xe=V.material;if(xe)if(Array.isArray(xe))for(let ye=0;ye<xe.length;ye++){let be=xe[ye];Pl(be,W,M,V),F.add(be)}else Pl(xe,W,M,V),F.add(xe)}),g=S.pop(),q!==null&&q.renderEnd(),F},this.compileAsync=function(P,M,W=null){let F=this.compile(P,M,W);return new Promise(V=>{function xe(){if(F.forEach(function(ye){let ge=Xe.get(ye).currentProgram;(ge===void 0||ge.isReady())&&F.delete(ye)}),F.size===0){V(P);return}setTimeout(xe,10)}lt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Uo=null;function kh(P){Uo&&Uo(P)}function Dl(){Ui.stop()}function Sl(){Ui.start()}let Ui=new fh;Ui.setAnimationLoop(kh),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(P){Uo=P,se.setAnimationLoop(P),P===null?Ui.stop():Ui.start()},se.addEventListener("sessionstart",Dl),se.addEventListener("sessionend",Sl),this.render=function(P,M){if(M!==void 0&&M.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;q!==null&&q.renderStart(P,M);let W=se.enabled===!0&&se.isPresenting===!0,F=A!==null&&(ie===null||W)&&A.begin(R,ie);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),M.parent===null&&M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(M),M=se.getCamera()),P.isScene===!0&&P.onBeforeRender(R,P,M,ie),g=$.get(P,S.length),g.init(M),g.state.textureUnits=Ze.getTextureUnits(),S.push(g),z.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),M.isArrayCamera?Le.setFromArrayCamera(M):le.setFromProjectionMatrix(z,pn,M.reversedDepth),Ge=this.localClippingEnabled,Ye=O.init(this.clippingPlanes,Ge),L=Ee.get(P,E.length),L.init(),E.push(L),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let ye=R.xr.getDepthSensingMesh();ye!==null&&Qo(ye,M,-1/0,R.sortObjects)}Qo(P,M,0,R.sortObjects),L.finish(),q!==null&&q.updateLights(g.state.lightsArray),R.sortObjects===!0&&L.sort(_e,mt),Fe=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Fe&&C.addToRenderList(L,P),this.info.autoReset===!0&&this.info.reset(),Ye===!0&&O.beginShadows();let V=g.state.shadowsArray;if(fe.render(V,P,M),Ye===!0&&O.endShadows(),(F&&A.hasRenderPass())===!1){let ye=L.opaque,be=L.transmissive;if(g.setupLights(),M.isArrayCamera){let ge=M.cameras;if(be.length>0)for(let Ce=0,we=ge.length;Ce<we;Ce++){let tt=ge[Ce];Ql(ye,be,P,tt)}Fe&&C.render(P);for(let Ce=0,we=ge.length;Ce<we;Ce++){let tt=ge[Ce];Ul(L,P,tt,tt.viewport)}}else be.length>0&&Ql(ye,be,P,M),Fe&&C.render(P),Ul(L,P,M)}ie!==null&&_===0&&(Ze.updateMultisampleRenderTarget(ie),Ze.updateRenderTargetMipmap(ie)),F&&A.end(R),P.isScene===!0&&P.onAfterRender(R,P,M),pe.resetDefaultState(),Z=-1,ee=null,S.pop(),S.length>0?(g=S[S.length-1],Ze.setTextureUnits(g.state.textureUnits),Ye===!0&&O.setGlobalState(R.clippingPlanes,g.state.camera)):g=null,E.pop(),E.length>0?L=E[E.length-1]:L=null,q!==null&&q.renderEnd()};function Qo(P,M,W,F){if(P.visible===!1)return;if(P.layers.test(M.layers)){if(P.isGroup)W=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(M);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){let ye=M.isArrayCamera?Le:le;if(!P.frustumCulled||P.intersectsFrustum(ye)){F&&Qe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(z);let be=re.update(P),ge=P.material;ge.visible&&L.push(P,be,ge,W,Qe.z,null,M)}}else if(P.isMesh||P.isLine||P.isPoints){let ye=M.isArrayCamera?Le:le;if(!P.frustumCulled||P.intersectsFrustum(ye)){let be=re.update(P),ge=P.material;if(F&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Qe.copy(P.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Qe.copy(be.boundingSphere.center)),Qe.applyMatrix4(P.matrixWorld).applyMatrix4(z)),Array.isArray(ge)){let Ce=be.groups;for(let we=0,tt=Ce.length;we<tt;we++){let Re=Ce[we],nt=ge[Re.materialIndex];nt&&nt.visible&&L.push(P,be,nt,W,Qe.z,Re,M)}}else ge.visible&&L.push(P,be,ge,W,Qe.z,null,M)}}}let xe=P.children;for(let ye=0,be=xe.length;ye<be;ye++)Qo(xe[ye],M,W,F)}function Ul(P,M,W,F){let{opaque:V,transmissive:xe,transparent:ye}=P;g.setupLightsView(W),Ye===!0&&O.setGlobalState(R.clippingPlanes,W),F&&he.viewport(ne.copy(F)),V.length>0&&ms(V,M,W),xe.length>0&&ms(xe,M,W),ye.length>0&&ms(ye,M,W),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Ql(P,M,W,F){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(g.state.transmissionRenderTarget[F.id]===void 0){let Re=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");g.state.transmissionRenderTarget[F.id]=new on(1,1,{generateMipmaps:!0,type:Re?Dn:tn,minFilter:$n,samples:Math.max(4,pt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let xe=g.state.transmissionRenderTarget[F.id],ye=F.viewport||ne;xe.setSize(ye.z*R.transmissionResolutionScale,ye.w*R.transmissionResolutionScale);let be=R.getRenderTarget(),ge=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(xe),R.getClearColor(I),me=R.getClearAlpha(),me<1&&R.setClearColor(16777215,.5),R.clear(),Fe&&C.render(W);let we=R.toneMapping;R.toneMapping=An;let tt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),g.setupLightsView(F),Ye===!0&&O.setGlobalState(R.clippingPlanes,F),ms(P,W,F),Ze.updateMultisampleRenderTarget(xe),Ze.updateRenderTargetMipmap(xe),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let nt=0,Qt=M.length;nt<Qt;nt++){let bt=M[nt],{object:ut,geometry:Kt,material:Te,group:kt}=bt;if(Te.side===Ht&&ut.layers.test(F.layers)){let ot=Te.side;Te.side=Ot,Te.needsUpdate=!0,gl(ut,W,F,Kt,Te,kt),Te.side=ot,Te.needsUpdate=!0,Re=!0}}Re===!0&&(Ze.updateMultisampleRenderTarget(xe),Ze.updateRenderTargetMipmap(xe))}R.setRenderTarget(be,ge,Ce),R.setClearColor(I,me),tt!==void 0&&(F.viewport=tt),R.toneMapping=we}function ms(P,M,W){let F=M.isScene===!0?M.overrideMaterial:null;for(let V=0,xe=P.length;V<xe;V++){let ye=P[V],{object:be,geometry:ge,group:Ce}=ye,we=ye.material;we.allowOverride===!0&&F!==null&&(we=F),be.layers.test(W.layers)&&gl(be,M,W,ge,we,Ce)}}function gl(P,M,W,F,V,xe){q!==null&&V.isNodeMaterial&&q.setObject(P,V),P.onBeforeRender(R,M,W,F,V,xe),P.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),V.onBeforeRender(R,M,W,F,P,xe),V.transparent===!0&&V.side===Ht&&V.forceSinglePass===!1?(V.side=Ot,V.needsUpdate=!0,R.renderBufferDirect(W,M,F,V,P,xe),V.side=Ei,V.needsUpdate=!0,R.renderBufferDirect(W,M,F,V,P,xe),V.side=Ht):R.renderBufferDirect(W,M,F,V,P,xe),P.onAfterRender(R,M,W,F,V,xe)}function Bl(P){let M=0;for(let W of P)W.texture!==null&&M++;return M}function Dr(P,M,W){M.isScene!==!0&&(M=We);let F=Xe.get(P),V=g.state.lights,xe=g.state.shadowsArray,ye=V.state.version,be=te.getParameters(P,V.state,xe,M,W,g.state.lightProbeGridArray),ge=te.getProgramCacheKey(be),Ce=F.programs;F.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?M.environment:null,F.fog=M.fog;let we=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;F.envMap=B.get(P.envMap||F.environment,we),F.envMapRotation=F.environment!==null&&P.envMap===null?M.environmentRotation:P.envMapRotation,Ce===void 0&&(P.addEventListener("dispose",ht),Ce=new Map,F.programs=Ce,F.programVariants=new Map);let tt=Ce.get(ge);if(tt!==void 0){if(F.currentProgram===tt&&F.lightsStateVersion===ye)return yl(P,be),tt}else be.uniforms=te.getUniforms(P),q!==null&&P.isNodeMaterial&&q.build(P,W,be),P.onBeforeCompile(be,R),tt=te.acquireProgram(be,ge),Ce.set(ge,tt),F.uniforms=be.uniforms;let Re=F.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Re.clippingPlanes=O.uniform),yl(P,be),F.needsLights=Hh(P),F.lightsStateVersion=ye,F.needsLights&&(Re.ambientLightColor.value=V.state.ambient,Re.lightProbe.value=V.state.probe,Re.sunLights.value=V.state.sun,Re.sunLightShadows.value=V.state.sunShadow,Re.directionalLights.value=V.state.directional,Re.directionalLightShadows.value=V.state.directionalShadow,Re.spotLights.value=V.state.spot,Re.spotLightShadows.value=V.state.spotShadow,Re.rectAreaLights.value=V.state.rectArea,Re.ltc_1.value=V.state.rectAreaLTC1,Re.ltc_2.value=V.state.rectAreaLTC2,Re.pointLights.value=V.state.point,Re.pointLightShadows.value=V.state.pointShadow,Re.hemisphereLights.value=V.state.hemi,Re.sunShadowMatrix.value=V.state.sunShadowMatrix,Re.sunShadowCascade.value=V.state.sunShadowCascade,Re.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Re.spotLightMatrix.value=V.state.spotLightMatrix,Re.spotLightMap.value=V.state.spotLightMap,Re.pointShadowMatrix.value=V.state.pointShadowMatrix),F.numLightProbeGrids=Bl(g.state.lightProbeGridArray),F.currentProgram=tt,F.uniformsList=null,tt}function Ih(P,M,W,F,V){let xe=Xe.get(P),ye=xe.currentProgram.id+","+F+","+V,be=xe.programVariants.get(ye);return be===void 0?(be=Dr(P,M,W),xe.programVariants.set(ye,be)):(xe.currentProgram=be,xe.uniformsList=null,xe.outputColorSpace=F,xe.toneMapping=V),be}function Ll(P){if(P.uniformsList===null){let M=P.currentProgram.getUniforms();P.uniformsList=br.seqWithValue(M.seq,P.uniforms)}return P.uniformsList}function yl(P,M){let W=Xe.get(P);W.outputColorSpace=M.outputColorSpace,W.batching=M.batching,W.batchingColor=M.batchingColor,W.instancing=M.instancing,W.instancingColor=M.instancingColor,W.instancingMorph=M.instancingMorph,W.skinning=M.skinning,W.morphTargets=M.morphTargets,W.morphNormals=M.morphNormals,W.morphColors=M.morphColors,W.morphTargetsCount=M.morphTargetsCount,W.numClippingPlanes=M.numClippingPlanes,W.numIntersection=M.numClipIntersection,W.vertexAlphas=M.vertexAlphas,W.vertexTangents=M.vertexTangents,W.toneMapping=M.toneMapping}function $h(P,M,W,F,V){M.isScene!==!0&&(M=We),Ze.resetTextureUnits();let xe=M.fog,ye=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?M.environment:null,be=ie===null?R.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:it.workingColorSpace,ge=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Ce=B.get(F.envMap||ye,ge),we=F.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,tt=!!W.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Re=!!W.morphAttributes.position,nt=!!W.morphAttributes.normal,Qt=!!W.morphAttributes.color,bt=An;F.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(bt=R.toneMapping);let ut=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Kt=ut!==void 0?ut.length:0,Te=Xe.get(F),kt=g.state.lights;if(Ye===!0&&(Ge===!0||P!==ee)){let Dt=P===ee&&F.id===Z;O.setState(F,P,Dt)}let ot=!1,Qi=!1;F.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==kt.state.version||V.isBatchedMesh&&Te.batching===!1||!V.isBatchedMesh&&Te.batching===!0||V.isBatchedMesh&&Te.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Te.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Te.instancing===!1||!V.isInstancedMesh&&Te.instancing===!0||V.isSkinnedMesh&&Te.skinning===!1||!V.isSkinnedMesh&&Te.skinning===!0||V.isInstancedMesh&&Te.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Te.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Te.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Te.instancingMorph===!1&&V.morphTexture!==null||Te.envMap!==Ce||F.fog===!0&&Te.fog!==xe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==O.numPlanes||Te.numIntersection!==O.numIntersection)||Te.vertexAlphas!==we||Te.vertexTangents!==tt||Te.morphTargets!==Re||Te.morphNormals!==nt||Te.morphColors!==Qt||Te.morphTargetsCount!==Kt||Te.numLightProbeGrids!==Bl(g.state.lightProbeGridArray)?ot=!0:(Te.outputColorSpace!==be||Te.toneMapping!==bt)&&(Qi=!0):(ot=!0,Te.__version=F.version);let _t=Te.currentProgram;(ot===!0||Qi===!0)&&(_t=Qi===!0?Ih(F,M,V,be,bt):Dr(F,M,V),q&&F.isNodeMaterial&&q.onUpdateProgram(F,_t,Te));let Es=!1,ti=!1,gi=!1,at=_t.getUniforms(),Ft=Te.uniforms;if(he.useProgram(_t.program)&&(Es=!0,ti=!0,gi=!0),F.id!==Z&&(Z=F.id,ti=!0),Es||ee!==P){he.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),at.setValue(J,"projectionMatrix",P.projectionMatrix),at.setValue(J,"viewMatrix",P.matrixWorldInverse);let Jt=at.map.cameraPosition;Jt!==void 0&&Jt.setValue(J,oe.setFromMatrixPosition(P.matrixWorld)),pt.logarithmicDepthBuffer&&at.setValue(J,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&at.setValue(J,"isOrthographic",P.isOrthographicCamera===!0),ee!==P&&(ee=P,ti=!0,gi=!0)}if(Te.needsLights&&(kt.state.sunShadowMap.length>0&&at.setValue(J,"sunShadowMap",kt.state.sunShadowMap,Ze),kt.state.directionalShadowMap.length>0&&at.setValue(J,"directionalShadowMap",kt.state.directionalShadowMap,Ze),kt.state.spotShadowMap.length>0&&at.setValue(J,"spotShadowMap",kt.state.spotShadowMap,Ze),kt.state.pointShadowMap.length>0&&at.setValue(J,"pointShadowMap",kt.state.pointShadowMap,Ze)),V.isSkinnedMesh){at.setOptional(J,V,"bindMatrix"),at.setOptional(J,V,"bindMatrixInverse");let Dt=V.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),at.setValue(J,"boneTexture",Dt.boneTexture,Ze))}V.isBatchedMesh&&(at.setOptional(J,V,"batchingTexture"),at.setValue(J,"batchingTexture",V._matricesTexture,Ze),at.setOptional(J,V,"batchingIdTexture"),at.setValue(J,"batchingIdTexture",V._indirectTexture,Ze),at.setOptional(J,V,"batchingColorTexture"),V._colorsTexture!==null&&at.setValue(J,"batchingColorTexture",V._colorsTexture,Ze));let hn=W.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&H.update(V,W,_t),(ti||Te.receiveShadow!==V.receiveShadow)&&(Te.receiveShadow=V.receiveShadow,at.setValue(J,"receiveShadow",V.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&M.environment!==null&&(Ft.envMapIntensity.value=M.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=mE()),ti){if(at.setValue(J,"toneMappingExposure",R.toneMappingExposure),Te.needsLights&&Oh(Ft,gi),xe&&F.fog===!0&&de.refreshFogUniforms(Ft,xe),de.refreshMaterialUniforms(Ft,F,Pe,Je,g.state.transmissionRenderTarget[P.id]),Te.needsLights&&Te.numLightProbeGrids>0){let Dt=Q,Jt=0;for(let Vn of g.state.lightProbeGridArray)Vn.texture!==null&&(Dt.textures[Jt]=Vn.texture,Dt.min[Jt]=Vn.boundingBox.min,Dt.max[Jt]=Vn.boundingBox.max,Dt.resolution[Jt]=Vn.resolution,Jt++);for(let Vn in Dt)Dt[Vn].length=Jt;Ft.probesSH.value=Dt.textures,Ft.probesMin.value=Dt.min,Ft.probesMax.value=Dt.max,Ft.probesResolution.value=Dt.resolution}br.upload(J,Ll(Te),Ft,Ze)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(br.upload(J,Ll(Te),Ft,Ze),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&at.setValue(J,"center",V.center),at.setValue(J,"modelViewMatrix",V.modelViewMatrix),at.setValue(J,"normalMatrix",V.normalMatrix),at.setValue(J,"modelMatrix",V.matrixWorld),F.uniformsGroups!==void 0){let Dt=F.uniformsGroups;for(let Jt=0,Vn=Dt.length;Jt<Vn;Jt++){let Tl=Dt[Jt];Me.update(Tl,_t),Me.bind(Tl,_t)}}return _t}function Oh(P,M){P.ambientLightColor.needsUpdate=M,P.lightProbe.needsUpdate=M,P.sunLights.needsUpdate=M,P.sunLightShadows.needsUpdate=M,P.directionalLights.needsUpdate=M,P.directionalLightShadows.needsUpdate=M,P.pointLights.needsUpdate=M,P.pointLightShadows.needsUpdate=M,P.spotLights.needsUpdate=M,P.spotLightShadows.needsUpdate=M,P.rectAreaLights.needsUpdate=M,P.hemisphereLights.needsUpdate=M}function Hh(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(P,M,W){let F=Xe.get(P);F.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Xe.get(P.texture).__webglTexture=M,Xe.get(P.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:W,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,M){let W=Xe.get(P);W.__webglFramebuffer=M,W.__useDefaultFramebuffer=M===void 0},this.setRenderTarget=function(P,M=0,W=0){ie=P,j=M,_=W;let F=null,V=!1,xe=!1;if(P){let be=Xe.get(P);if(be.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(J.FRAMEBUFFER,be.__webglFramebuffer),ne.copy(P.viewport),De.copy(P.scissor),Ke=P.scissorTest,he.viewport(ne),he.scissor(De),he.setScissorTest(Ke),Z=-1;return}else if(be.__webglFramebuffer===void 0)Ze.setupRenderTarget(P);else if(be.__hasExternalTextures)Ze.rebindTextures(P,Xe.get(P.texture).__webglTexture,Xe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let we=P.depthTexture;if(be.__boundDepthTexture!==we){if(we!==null&&Xe.has(we)&&(P.width!==we.image.width||P.height!==we.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(P)}}let ge=P.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(xe=!0);let Ce=Xe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ce[M])?F=Ce[M][W]:F=Ce[M],V=!0):P.samples>0&&Ze.useMultisampledRTT(P)===!1?F=Xe.get(P).__webglMultisampledFramebuffer:Array.isArray(Ce)?F=Ce[W]:F=Ce,ne.copy(P.viewport),De.copy(P.scissor),Ke=P.scissorTest}else ne.copy(Ae).multiplyScalar(Pe).floor(),De.copy(N).multiplyScalar(Pe).floor(),Ke=ae;if(W!==0&&(F=G),he.bindFramebuffer(J.FRAMEBUFFER,F)&&he.drawBuffers(P,F),he.viewport(ne),he.scissor(De),he.setScissorTest(Ke),V){let be=Xe.get(P.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+M,be.__webglTexture,W)}else if(xe){let be=M;for(let ge=0;ge<P.textures.length;ge++){let Ce=Xe.get(P.textures[ge]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+ge,Ce.__webglTexture,W,be)}}else if(P!==null&&W!==0){let be=Xe.get(P.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,be.__webglTexture,W)}Z=-1};function Rl(P){let M=Xe.get(P);return(M.__readFormat!==P.format||M.__readType!==P.type)&&(M.__readFormat=P.format,M.__readType=P.type,M.__formatReadable=pt.textureFormatReadable(P.format),M.__typeReadable=pt.textureTypeReadable(P.type)),M}this.readRenderTargetPixels=function(P,M,W,F,V,xe,ye,be=0){if(!(P&&P.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ye!==void 0&&(ge=ge[ye],Array.isArray(ge)&&(ge=ge[0])),ge){he.bindFramebuffer(J.FRAMEBUFFER,ge);try{let Ce=P.textures[be],we=Ce.format,tt=Ce.type;P.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+be);let Re=Rl(Ce);if(Re.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}M>=0&&M<=P.width-F&&W>=0&&W<=P.height-V&&J.readPixels(M,W,F,V,ce.convert(we),ce.convert(tt),xe)}finally{let Ce=ie!==null?Xe.get(ie).__webglFramebuffer:null;he.bindFramebuffer(J.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(P,M,W,F,V,xe,ye,be=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ye!==void 0&&(ge=ge[ye],Array.isArray(ge)&&(ge=ge[0])),ge)if(M>=0&&M<=P.width-F&&W>=0&&W<=P.height-V){he.bindFramebuffer(J.FRAMEBUFFER,ge);let Ce=P.textures[be],we=Ce.format,tt=Ce.type;P.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+be);let Re=Rl(Ce);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,nt),J.bufferData(J.PIXEL_PACK_BUFFER,xe.byteLength,J.STREAM_READ),J.readPixels(M,W,F,V,ce.convert(we),ce.convert(tt),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let Qt=ie!==null?Xe.get(ie).__webglFramebuffer:null;he.bindFramebuffer(J.FRAMEBUFFER,Qt);let bt=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Kp(J,bt,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,nt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,xe),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(nt),J.deleteSync(bt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,M=null,W=0){let F=Math.pow(2,-W),V=Math.floor(P.image.width*F),xe=Math.floor(P.image.height*F),ye=M!==null?M.x:0,be=M!==null?M.y:0;Ze.setTexture2D(P,0),J.copyTexSubImage2D(J.TEXTURE_2D,W,0,0,ye,be,V,xe),he.unbindTexture()},this.copyTextureToTexture=function(P,M,W=null,F=null,V=0,xe=0){let ye,be,ge,Ce,we,tt,Re,nt,Qt,bt=P.isCompressedTexture?P.mipmaps[xe]:P.image;if(W!==null)ye=W.max.x-W.min.x,be=W.max.y-W.min.y,ge=W.isBox3?W.max.z-W.min.z:1,Ce=W.min.x,we=W.min.y,tt=W.isBox3?W.min.z:0;else{let at=Math.pow(2,-V);ye=Math.floor(bt.width*at),be=Math.floor(bt.height*at),P.isDataArrayTexture?ge=bt.depth:P.isData3DTexture?ge=Math.floor(bt.depth*at):ge=1,Ce=0,we=0,tt=0}F!==null?(Re=F.x,nt=F.y,Qt=F.z):(Re=0,nt=0,Qt=0);let ut=ce.convert(M.format),Kt=ce.convert(M.type),Te;M.isData3DTexture?(Ze.setTexture3D(M,0),Te=J.TEXTURE_3D):M.isDataArrayTexture||M.isCompressedArrayTexture?(Ze.setTexture2DArray(M,0),Te=J.TEXTURE_2D_ARRAY):(Ze.setTexture2D(M,0),Te=J.TEXTURE_2D),he.activeTexture(J.TEXTURE0),he.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),he.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),he.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment);let kt=he.getParameter(J.UNPACK_ROW_LENGTH),ot=he.getParameter(J.UNPACK_IMAGE_HEIGHT),Qi=he.getParameter(J.UNPACK_SKIP_PIXELS),_t=he.getParameter(J.UNPACK_SKIP_ROWS),Es=he.getParameter(J.UNPACK_SKIP_IMAGES);he.pixelStorei(J.UNPACK_ROW_LENGTH,bt.width),he.pixelStorei(J.UNPACK_IMAGE_HEIGHT,bt.height),he.pixelStorei(J.UNPACK_SKIP_PIXELS,Ce),he.pixelStorei(J.UNPACK_SKIP_ROWS,we),he.pixelStorei(J.UNPACK_SKIP_IMAGES,tt);let ti=P.isDataArrayTexture||P.isData3DTexture,gi=M.isDataArrayTexture||M.isData3DTexture;if(P.isDepthTexture){let at=Xe.get(P),Ft=Xe.get(M),hn=Xe.get(at.__renderTarget),Dt=Xe.get(Ft.__renderTarget);he.bindFramebuffer(J.READ_FRAMEBUFFER,hn.__webglFramebuffer),he.bindFramebuffer(J.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Jt=0;Jt<ge;Jt++)ti&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Xe.get(P).__webglTexture,V,tt+Jt),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Xe.get(M).__webglTexture,xe,Qt+Jt)),J.blitFramebuffer(Ce,we,Ce+ye,we+be,Re,nt,Re+ye,nt+be,J.DEPTH_BUFFER_BIT,J.NEAREST);he.bindFramebuffer(J.READ_FRAMEBUFFER,null),he.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(V!==0||P.isRenderTargetTexture||Xe.has(P)){let at=Xe.get(P),Ft=Xe.get(M);he.bindFramebuffer(J.READ_FRAMEBUFFER,T),he.bindFramebuffer(J.DRAW_FRAMEBUFFER,K);for(let hn=0;hn<ge;hn++)ti?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,at.__webglTexture,V,tt+hn):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,at.__webglTexture,V),gi?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ft.__webglTexture,xe,Qt+hn):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ft.__webglTexture,xe),V!==0?J.blitFramebuffer(Ce,we,Ce+ye,we+be,Re,nt,Re+ye,nt+be,J.COLOR_BUFFER_BIT,J.NEAREST):gi?J.copyTexSubImage3D(Te,xe,Re,nt,Qt+hn,Ce,we,ye,be):J.copyTexSubImage2D(Te,xe,Re,nt,Ce,we,ye,be);he.bindFramebuffer(J.READ_FRAMEBUFFER,null),he.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else gi?P.isDataTexture||P.isData3DTexture?J.texSubImage3D(Te,xe,Re,nt,Qt,ye,be,ge,ut,Kt,bt.data):M.isCompressedArrayTexture?J.compressedTexSubImage3D(Te,xe,Re,nt,Qt,ye,be,ge,ut,bt.data):J.texSubImage3D(Te,xe,Re,nt,Qt,ye,be,ge,ut,Kt,bt):P.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,xe,Re,nt,ye,be,ut,Kt,bt.data):P.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,xe,Re,nt,bt.width,bt.height,ut,bt.data):J.texSubImage2D(J.TEXTURE_2D,xe,Re,nt,ye,be,ut,Kt,bt);he.pixelStorei(J.UNPACK_ROW_LENGTH,kt),he.pixelStorei(J.UNPACK_IMAGE_HEIGHT,ot),he.pixelStorei(J.UNPACK_SKIP_PIXELS,Qi),he.pixelStorei(J.UNPACK_SKIP_ROWS,_t),he.pixelStorei(J.UNPACK_SKIP_IMAGES,Es),xe===0&&M.generateMipmaps===!0&&M.mipmapsAutoUpdate===!0&&J.generateMipmap(Te),he.unbindTexture()},this.initRenderTarget=function(P){Xe.get(P).__webglFramebuffer===void 0&&Ze.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ze.setTextureCube(P,0):P.isData3DTexture?Ze.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ze.setTexture2DArray(P,0):Ze.setTexture2D(P,0),he.unbindTexture()},this.resetState=function(){j=0,_=0,ie=null,he.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var gh=Object.freeze({x:-6.2,z:0,yaw:-Math.PI/2,pitch:0}),xE=Object.freeze({living:gh,hall:Object.freeze({x:0,z:.65,yaw:Math.PI,pitch:0}),kitchen:Object.freeze({x:6.2,z:2.15,yaw:Math.PI/2,pitch:0}),bedroom:Object.freeze({x:1.48,z:-3,yaw:Math.PI,pitch:0})}),Un=.28,Bh=2.8,Qn=Object.freeze([Object.freeze({id:"living",xMin:-10,xMax:-2,zMin:-4,zMax:4,outside:Object.freeze(["west","north","south"])}),Object.freeze({id:"hall",xMin:-2,xMax:2,zMin:-2,zMax:2,outside:Object.freeze(["south"])}),Object.freeze({id:"kitchen",xMin:2,xMax:10,zMin:-4,zMax:4,outside:Object.freeze(["east","north","south"])}),Object.freeze({id:"bedroom",xMin:-2,xMax:2,zMin:-9,zMax:-2,outside:Object.freeze(["west","east","north"])})]),PE=Object.freeze([Object.freeze({from:"living",to:"hall",axis:"x",boundary:-2,center:0,halfWidth:1.02}),Object.freeze({from:"hall",to:"kitchen",axis:"x",boundary:2,center:0,halfWidth:1.02}),Object.freeze({from:"hall",to:"bedroom",axis:"z",boundary:-2,center:0,halfWidth:1.02})]),DE=Object.freeze([Object.freeze({room:"hall",xMin:-.82,xMax:.82,zMin:1.12,zMax:1.76}),Object.freeze({room:"kitchen",xMin:2.84,xMax:3.94,zMin:-3.2,zMax:3.2}),Object.freeze({room:"kitchen",xMin:4.42,xMax:6.18,zMin:-1.28,zMax:1.28}),Object.freeze({room:"kitchen",xMin:6.68,xMax:8.92,zMin:-1.72,zMax:1.72}),Object.freeze({room:"kitchen",xMin:7.38,xMax:9.32,zMin:1.38,zMax:2.82}),Object.freeze({room:"bedroom",xMin:-1.38,xMax:1.38,zMin:-8.16,zMax:-4.34}),Object.freeze({room:"bedroom",xMin:-1.42,xMax:-.48,zMin:-3.58,zMax:-2.62})]);function ll(n={}){let e=[...DE];return n.renovations?.sofa&&e.push({room:"living",xMin:-7.68,xMax:-4.72,zMin:.38,zMax:2.12},{room:"living",xMin:-6.92,xMax:-5.48,zMin:-1.02,zMax:-.18}),n.renovations?.fireplace&&e.push({room:"living",xMin:-9.94,xMax:-8.78,zMin:-1.02,zMax:1.1}),e}var cl=(n,e,t)=>Math.max(e,Math.min(t,n)),uo=(n,e)=>Number.isFinite(Number(n))?Number(n):e;function SE(n,e=Un){return{xMin:n.xMin+(n.outside.includes("west")?e:0),xMax:n.xMax-(n.outside.includes("east")?e:0),zMin:n.zMin+(n.outside.includes("north")?e:0),zMax:n.zMax-(n.outside.includes("south")?e:0)}}function Er(n,e,t=Un){let i=Number(n),r=Number(e);return!Number.isFinite(i)||!Number.isFinite(r)?null:Qn.find(a=>{let o=SE(a,t);return i>=o.xMin&&i<=o.xMax&&r>=o.zMin&&r<=o.zMax})?.id||null}function Lh(n,e,t,i){return i.some(r=>{if(r.room!==e)return!1;let s=cl(n.x,r.xMin,r.xMax),a=cl(n.z,r.zMin,r.zMax);return Math.hypot(n.x-s,n.z-a)<t-1e-8})}function ps(n={},e="living",t={}){let i=xE[e]||gh,r=uo(n?.x,i.x),s=uo(n?.z,i.z),a=Er(r,s),o=ll(t),l=a&&!Lh({x:r,z:s},a,Un,o)?{x:r,z:s}:{x:i.x,z:i.z},d=((uo(n?.yaw,i.yaw)+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return{...l,yaw:d,pitch:cl(uo(n?.pitch,i.pitch),-.82,.82)}}function UE(n,e){return PE.find(t=>t.from===n&&t.to===e||t.from===e&&t.to===n)}function QE(n,e,t){let i=t.axis,r=i==="x"?"z":"x",s=e[i]-n[i];if(Math.abs(s)<1e-8)return Number.NaN;let a=(t.boundary-n[i])/s;return a<-1e-7||a>1+1e-7?Number.NaN:n[r]+(e[r]-n[r])*a}function ol(n,e,t=Un,i=[]){let r={x:Number(n?.x),z:Number(n?.z)},s={x:Number(e?.x),z:Number(e?.z)};if(![r.x,r.z,s.x,s.z].every(Number.isFinite))return!1;let a=Er(r.x,r.z,t),o=Er(s.x,s.z,t);if(!a||!o||Lh(s,o,t,i))return!1;if(a===o)return!0;let l=UE(a,o);if(!l)return!1;let c=QE(r,s,l);return Number.isFinite(c)&&Math.abs(c-l.center)<=l.halfWidth-t}function yh(n,e,t,i=Un,r=[]){let s={x:Number(n?.x),z:Number(n?.z)};if(![s.x,s.z,Number(e),Number(t)].every(Number.isFinite))return s;let a=Math.hypot(e,t),o=Math.max(1,Math.ceil(a/.08)),l=e/o,c=t/o,d=s;for(let f=0;f<o;f+=1){let p={x:d.x+l,z:d.z+c};if(ol(d,p,i,r))d=p;else{let h={x:d.x+l,z:d.z},m={x:d.x,z:d.z+c};ol(d,h,i,r)&&(d=h),ol(d,m,i,r)&&(d=m)}}return d}var zn=3.25,bo=.16,Fn=2.34,Rh=.004,gn=(n,e,t)=>Math.max(e,Math.min(t,n));function ze(n,e=.86,t={}){return new or({color:n,roughness:e,...t})}function Ve(n,e,t,i,r=""){let s=new St(new hi(...e),i);return s.position.set(...t),s.name=r,s.castShadow=!1,s.receiveShadow=!1,n.add(s),s}function gE(){let n=document.createElement("canvas");n.width=512,n.height=512;let e=n.getContext("2d");e.fillStyle="#b89066",e.fillRect(0,0,512,512);let t=64;for(let r=0;r<8;r+=1){let s=r%2?-64:0;e.fillStyle=r%3===0?"#c59c70":r%3===1?"#b88f64":"#c09a70",e.fillRect(0,r*t,512,t),e.strokeStyle="rgba(83, 53, 34, .44)",e.lineWidth=3,e.beginPath(),e.moveTo(0,r*t+1.5),e.lineTo(512,r*t+1.5),e.stroke();for(let a=-1;a<3;a+=1){let o=a*192+s;e.strokeStyle="rgba(88, 57, 35, .42)",e.lineWidth=2,e.beginPath(),e.moveTo(o,r*t+2),e.lineTo(o,(r+1)*t-2),e.stroke(),e.strokeStyle="rgba(245, 220, 182, .22)",e.lineWidth=1;for(let l=0;l<5;l+=1){let c=r*t+9+l*11;e.beginPath(),e.moveTo(Math.max(0,o+5),c),e.bezierCurveTo(o+40,c-3,o+105,c+3,Math.min(512,o+182),c-1),e.stroke()}}}let i=new _r(n);return i.colorSpace=Wt,i.wrapS=Ci,i.wrapT=Ci,i.anisotropy=4,i}function BE(n,e,t=[]){let i=t.map(({center:a,halfWidth:o})=>[a-o,a+o]).sort((a,o)=>a[0]-o[0]),r=[],s=n;for(let[a,o]of i)a>s&&r.push([s,Math.min(a,e)]),s=Math.max(s,o);return s<e&&r.push([s,e]),r.filter(([a,o])=>o-a>.04)}function LE(n,e){let t=15656144;return n==="living"&&e==="sage"&&(t=14082244),n==="living"&&e==="rose"&&(t=15520456),n==="kitchen"&&(t=15262158),n==="bedroom"&&(t=14868691),n==="hall"&&(t=15261645),ze(t,.98)}function yE(n,e,t){let i=e.openings||[],r=BE(e.minimum,e.maximum,i);for(let[s,a]of r){let o=a-s,l=(s+a)/2,c=e.axis==="z"?[o,zn,bo]:[bo,zn,o],d=e.axis==="z"?[l,zn/2,e.coordinate]:[e.coordinate,zn/2,l],f=Ve(n,c,d,t,`Villa wall ${e.roomId}`);f.userData.isVillaWall=!0,f.userData.roomId=e.roomId}for(let s of i){let a=s.halfWidth*2,o=e.axis==="z"?[a,zn-Fn,bo]:[bo,zn-Fn,a],l=e.axis==="z"?[s.center,(zn+Fn)/2,e.coordinate]:[e.coordinate,(zn+Fn)/2,s.center],c=Ve(n,o,l,t,`Villa doorway header ${e.roomId}`);c.userData.isVillaWall=!0,c.userData.roomId=e.roomId}}function dl(n,e,t,i,r,s=1){let a=ze(8411966,.72),o=ze(12950378,.72),l=r*2;if(e==="x"){for(let c of[i-r,i+r])Ve(n,[.13,Fn,.13],[t+s*.06,Fn/2,c],a,"Door post");Ve(n,[.15,.13,l+.14],[t+s*.06,Fn+.03,i],o,"Door lintel trim")}else{for(let c of[i-r,i+r])Ve(n,[.13,Fn,.13],[c,Fn/2,t+s*.06],a,"Door post");Ve(n,[l+.14,.13,.15],[i,Fn+.03,t+s*.06],o,"Door lintel trim")}}function RE(n,e,t){let i=e.xMax-e.xMin,r=e.zMax-e.zMin,s=t.clone();s.repeat.set(i/1.35,r/1.35),s.needsUpdate=!0;let a=new or({map:s,roughness:.82}),o=new St(new En(i,r),a);o.rotation.x=-Math.PI/2,o.position.set((e.xMin+e.xMax)/2,0,(e.zMin+e.zMax)/2),n.add(o);let l=new St(new En(i,r),ze(e.id==="bedroom"?16249313:16775142,.99,{side:Ht}));l.rotation.x=Math.PI/2,l.position.set((e.xMin+e.xMax)/2,zn,(e.zMin+e.zMax)/2),n.add(l)}function pl(n,e,t,i,r,s){let a=ze(16116436,.72),o=ze(10340551,.32,{emissive:3563108,emissiveIntensity:.16}),l=s==="north-side"?1:-1,c=t+l*.105;Ve(n,[i,r,.045],[e,2.04,c],o,"Window glass");for(let d of[-i/2,i/2])Ve(n,[.12,r+.18,.09],[e+d,2.04,c+l*.035],a,"Window frame");for(let d of[-r/2,r/2])Ve(n,[i+.12,.12,.09],[e,2.04+d,c+l*.035],a,"Window frame");Ve(n,[.09,r,.1],[e,2.04,c+l*.045],a,"Window mullion"),Ve(n,[i,.08,.1],[e,2.04,c+l*.045],a,"Window rail"),Ve(n,[i+.36,.12,.26],[e,1.39,c+l*.03],ze(10976595,.72),"Window sill")}function Th(n,e,t,i=9727837){let r=new St(new En(e,t),ze(i,.98,{side:Ht}));r.rotation.x=-Math.PI/2,r.position.y=.018,n.add(r);let s=new St(new En(e*.88,t*.88),ze(i===9727837?13215613:15126946,.97,{side:Ht}));s.rotation.x=-Math.PI/2,s.position.y=.021,n.add(s);let a=new St(new En(e*.78,t*.78),ze(i,.98,{side:Ht}));a.rotation.x=-Math.PI/2,a.position.y=.024,n.add(a)}function Ch(n,e=7438430){let t=ze(e,.97),i=ze(e===5468038?7902375:9544313,.96),r=ze(7492925,.8);Ve(n,[2.65,.42,.92],[0,.31,0],r,"Sofa base"),Ve(n,[2.55,.42,.82],[0,.67,-.02],t,"Sofa seat"),Ve(n,[2.66,.82,.27],[0,.93,.33],t,"Sofa back");for(let s of[-1.28,1.28])Ve(n,[.24,.76,.94],[s,.66,.02],i,"Sofa arm"),Ve(n,[.11,.16,.11],[s*.78,.1,0],r,"Sofa foot");for(let s of[-.62,0,.62])Ve(n,[.67,.55,.16],[s,.94,.17],i,"Sofa cushion")}function Mh(n,e=!1){let t=ze(13089184,.93),i=ze(7951418,.72),r=ze(3419173,.95),s=ze(16747320,.35,{emissive:e?16731154:0,emissiveIntensity:e?1.25:0});if(Ve(n,[.34,1.48,1.76],[0,.76,0],t,"Fireplace surround"),Ve(n,[.43,.18,2],[0,1.55,0],i,"Fireplace mantel"),Ve(n,[.13,.77,1.03],[.2,.64,0],r,"Fireplace opening"),Ve(n,[.06,.16,.65],[.12,.28,0],s,"Fireplace hearth glow"),e){let a=new St(new Gr(.16,.46,7),s);a.position.set(.02,.49,0),n.add(a)}}function Jh(n,e=6719066){let t=ze(12089431,.92),i=ze(5586987,.99),r=ze(e,.96),s=new St(new fi(.2,.14,.36,12),t);s.position.y=.18,n.add(s);let a=new St(new fi(.16,.16,.035,12),i);a.position.y=.37,n.add(a);for(let l=0;l<6;l+=1){let c=l*Math.PI/3,d=new St(new ar(.24,10,8),r);d.scale.set(.58,1.15,.55),d.position.set(Math.cos(c)*.19,.68+l%2*.09,Math.sin(c)*.19),d.rotation.z=Math.cos(c)*.25,n.add(d)}let o=new St(new ar(.2,10,8),r);return o.scale.set(.62,1.25,.62),o.position.set(0,.88,0),n.add(o),n}function TE(n){let e=ze(8478530,.78),t=ze(15787471,.98),i=ze(10397831,.98);Ve(n,[2.7,.34,3.7],[0,.33,0],e,"Bed frame"),Ve(n,[2.55,.28,3.45],[0,.61,-.06],t,"Mattress"),Ve(n,[2.48,.17,2.18],[0,.81,.52],i,"Quilt"),Ve(n,[2.8,1.13,.16],[0,.69,-1.86],e,"Headboard");for(let r of[-.68,.68])Ve(n,[.74,.13,.5],[r,.82,-1.23],t,"Pillow")}function CE(n){let e=ze(15656145,.85),t=ze(9792072,.76),i=ze(8617065,.47),r=ze(12162398,.42,{metalness:.45});for(let o=0;o<4;o+=1){let l=-2.6+o*1.45;Ve(n,[.74,1.05,1.35],[3.45,.55,l],e,"Kitchen base cabinet"),Ve(n,[.08,.64,.04],[3.06,.65,l],r,"Kitchen cabinet handle")}Ve(n,[.94,.15,6.15],[3.35,1.12,0],i,"Kitchen counter"),Ve(n,[1.85,.96,3.1],[7.8,.5,0],e,"Kitchen run"),Ve(n,[1.98,.15,3.18],[7.8,1.04,0],i,"Kitchen worktop"),Ve(n,[1,.1,.65],[7.78,1.14,-.48],ze(7507082,.34,{metalness:.25}),"Kitchen sink");let s=new Rt;Ve(s,[1.55,.88,2.35],[0,.47,0],t,"Kitchen island"),Ve(s,[1.72,.12,2.52],[0,.97,0],i,"Kitchen island top"),s.position.set(5.3,0,0),n.add(s);let a=new Rt;Ve(a,[1.65,.14,1.15],[0,.91,0],t,"Kitchen dining table");for(let o of[-.67,.67])for(let l of[-.42,.42])Ve(a,[.12,.84,.12],[o,.42,l],t,"Kitchen table leg");a.position.set(8.35,0,2.1),n.add(a)}function ME(n){let e=ze(8411967,.78),t=ze(15194557,.86);Ve(n,[1.55,.16,.48],[0,.9,1.42],e,"Hall console"),Ve(n,[.11,.9,.11],[-.62,.45,1.42],e,"Hall console leg"),Ve(n,[.11,.9,.11],[.62,.45,1.42],e,"Hall console leg"),Ve(n,[.98,1.05,.07],[0,1.9,-1.82],t,"Hall mirror frame"),Ve(n,[.76,.83,.035],[0,1.9,-1.76],ze(10336180,.18,{metalness:.2}),"Hall mirror");let i=new St(new fi(.19,.13,.12,12),ze(12032612,.7));i.position.set(0,1.06,1.42),n.add(i)}function JE(n,e,t){let i=new Rt,r=Qn.find(({id:f})=>f===t)||Qn[0],s=(gn(Number(e.x)||50,4,96)-4)/92,a=(gn(Number(e.y)||72,4,96)-4)/92,o=r.xMin+.65+s*Math.max(.7,r.xMax-r.xMin-1.3),l=r.zMin+.65+a*Math.max(.7,r.zMax-r.zMin-1.3);i.position.set(o,0,l),i.userData.movableInstance=e.instance,i.userData.decorationKey=e.key,i.userData.roomId=t;let c=e.key||"";if(c.includes("sofa"))Ch(i,7438430);else if(c.includes("rug"))Th(i,1.8,1.25,10188126);else if(c.includes("fireplace"))Mh(i,!0);else if(c.includes("curtains")){let f=ze(9214838,.98);Ve(i,[.48,2.15,.13],[-.31,1.96,0],f,"Curtain"),Ve(i,[.48,2.15,.13],[.31,1.96,0],f,"Curtain")}else c.includes("frame")?(Ve(i,[.95,.78,.09],[0,1.85,0],ze(8411967,.8),"Wall picture frame"),Ve(i,[.74,.57,.045],[0,1.85,.06],ze(9545336,.9),"Wall picture")):Jh(i,c.includes("sunflower")?9939023:6785376);let d=f=>{f.userData.villaMovableRoot=i;for(let p of f.children)d(p)};return d(i),n.add(i),i}function YE(n,e){let t=gE(),i=e.renovations?.wallpaper?.variant||"";for(let p of Qn)RE(n,p,t);let r=[{axis:"x",coordinate:-10,minimum:-4,maximum:4,roomId:"living"},{axis:"z",coordinate:-4,minimum:-10,maximum:-2,roomId:"living"},{axis:"z",coordinate:4,minimum:-10,maximum:-2,roomId:"living"},{axis:"x",coordinate:-2,minimum:-4,maximum:4,roomId:"living",openings:[{center:0,halfWidth:1.02}]},{axis:"x",coordinate:2,minimum:-4,maximum:4,roomId:"kitchen",openings:[{center:0,halfWidth:1.02}]},{axis:"x",coordinate:10,minimum:-4,maximum:4,roomId:"kitchen"},{axis:"z",coordinate:-4,minimum:2,maximum:10,roomId:"kitchen"},{axis:"z",coordinate:4,minimum:2,maximum:10,roomId:"kitchen"},{axis:"z",coordinate:2,minimum:-2,maximum:2,roomId:"hall"},{axis:"z",coordinate:-2,minimum:-2,maximum:2,roomId:"bedroom",openings:[{center:0,halfWidth:1.02}]},{axis:"x",coordinate:-2,minimum:-9,maximum:-2,roomId:"bedroom"},{axis:"x",coordinate:2,minimum:-9,maximum:-2,roomId:"bedroom"},{axis:"z",coordinate:-9,minimum:-2,maximum:2,roomId:"bedroom"}];for(let p of r)yE(n,p,LE(p.roomId,i));dl(n,"x",-2,0,1.02,1),dl(n,"x",2,0,1.02,-1),dl(n,"z",-2,0,1.02,1),pl(n,-6.2,-4,2.3,1.32,"north-side"),pl(n,6.2,4,2.4,1.24,"south-side"),pl(n,0,-9,1.65,1.1,"north-side");let s=ze(14140837,.83);for(let p of Qn){let h=p.xMax-p.xMin,m=p.zMax-p.zMin;Ve(n,[h-.08,.09,m-.08],[(p.xMin+p.xMax)/2,.08,(p.zMin+p.zMax)/2],s,"Room skirting base")}let a=new Rt;if(a.position.set(-6.2,0,-.45),Th(a,3,2.5,e.renovations?.sofa?9400413:10782568),n.add(a),e.renovations?.sofa){let p=new Rt;p.position.set(-6.2,0,1.25),Ch(p,e.renovations.sofa.variant==="blue"?5468038:7438430),n.add(p);let h=new Rt,m=ze(8675137,.77);Ve(h,[1.25,.12,.72],[0,.51,0],m,"Coffee table");for(let D of[-.48,.48])for(let u of[-.22,.22])Ve(h,[.08,.48,.08],[D,.24,u],m,"Coffee table leg");h.position.set(-6.2,0,-.6),n.add(h)}if(e.renovations?.fireplace){let p=new Rt;p.position.set(-9.78,0,.05),p.rotation.y=Math.PI/2,Mh(p,e.renovations.fireplace.variant==="warm"),n.add(p)}let o=new Rt;ME(o),n.add(o);let l=new Rt;CE(l),n.add(l);let c=new Rt;TE(c),c.position.set(0,0,-6.25),n.add(c);let d=ze(9332808,.78);for(let p of[-1.5,1.5])Ve(n,[.62,.7,.58],[p,.35,-7.2],d,"Bedside cabinet"),Ve(n,[.68,.09,.64],[p,.73,-7.2],ze(14075039,.78),"Bedside top");let f=new Rt;Jh(f,7835999),f.position.set(-.95,0,-3.1),n.add(f);for(let p of e.decorations?.villa||[]){let h=Qn.some(({id:m})=>m===p.room)?p.room:"living";JE(n,p,h)}t.dispose()}function AE(n,e){let t=document.createElement("div");return t.className="villa-joystick",t.setAttribute("role","application"),t.setAttribute("aria-label",e),t.innerHTML='<span class="villa-joystick-ring" aria-hidden="true"></span><span class="villa-joystick-knob" aria-hidden="true"></span>',n.appendChild(t),{joystick:t,knob:t.querySelector(".villa-joystick-knob")}}function Yh(n,e,{labels:t={},activePlacement:i=null,onRoomChange:r,onWalkChange:s,onDecorationMove:a,onWallpaperAtWall:o}={}){if(!n)return null;n.classList.add("villa-explorer"),n.replaceChildren();let l=document.createElement("canvas");l.className="villa-3d-canvas",l.setAttribute("aria-label",t.scene||"Begehbare 3D-Ansicht der Villa");let c=document.createElement("div");c.className="villa-walk-hint",c.textContent=t.hint||"Joystick links: gehen \xB7 rechts ziehen: umsehen",n.append(l,c);let{joystick:d,knob:f}=AE(n,t.joystick||"Villa bewegen"),p;try{p=new po({canvas:l,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch(z){return n.classList.add("villa-explorer-unavailable"),c.textContent=t.unavailable||"3D ist auf diesem Ger\xE4t nicht verf\xFCgbar.",console.warn("Die 3D-Villa konnte nicht gestartet werden.",z),{destroy(){n.classList.remove("villa-explorer")}}}let h=new qr;h.background=new Oe(8748137),h.fog=new Ar(8748137,17,34);let m=new Zt(67,1,.08,70),D=ll(e),u=ps(e.villaWalk,e.villaRoom,e),b=Er(u.x,u.z)||"living";m.position.set(u.x,1.62,u.z),m.rotation.order="YXZ",m.rotation.set(u.pitch,u.yaw,0),h.add(new Zr(16773853,7693391,2.25));let U=new Ir(16769724,2.1);U.position.set(-3,8,4),h.add(U);let y=new lr(16767405,32,13,1.8);y.position.set(-5.2,2.72,-.4),h.add(y);let Q=new lr(16772556,24,11,1.8);Q.position.set(6.1,2.65,-.3),h.add(Q),YE(h,e),p.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),p.setSize(Math.max(1,n.clientWidth),Math.max(1,n.clientHeight),!1),p.outputColorSpace=Wt,p.toneMapping=Hr,p.toneMappingExposure=1.22;let L=new $r,g=new et,E={x:0,y:0},S=new Set,A=new Map,R=null,Y=0,q={...u},G=0,T=0,K=!1,j=null,_=()=>{m.position.set(u.x,1.62,u.z),m.rotation.set(u.pitch,u.yaw,0),m.updateMatrixWorld()},ie=()=>{if(K)return;let z=Math.max(1,n.clientWidth),oe=Math.max(1,n.clientHeight);p.setSize(z,oe,!1),m.aspect=z/oe,m.updateProjectionMatrix()},Z=typeof ResizeObserver=="function"?new ResizeObserver(ie):null;Z?.observe(n),window.addEventListener("resize",ie);let ee=(z=!1)=>{let oe=performance.now();!(Math.abs(q.x-u.x)>.02||Math.abs(q.z-u.z)>.02||Math.abs(q.yaw-u.yaw)>.005||Math.abs(q.pitch-u.pitch)>.005)||!z&&oe-Y<1200||(q={...u},Y=oe,s?.({...u}))},ne=z=>{let oe=d.getBoundingClientRect(),Qe=oe.left+oe.width/2,We=oe.top+oe.height/2,Fe=Math.max(20,oe.width*.32),ct=z.clientX-Qe,J=z.clientY-We,Lt=Math.hypot(ct,J),lt=Lt>Fe?Fe/Lt:1,pt=ct*lt,he=J*lt;E.x=gn(pt/Fe,-1,1),E.y=gn(he/Fe,-1,1),f.style.transform=`translate(${pt}px, ${he}px)`},De=()=>{E.x=0,E.y=0,R=null,f.style.transform="translate(0, 0)"},Ke=z=>{z.preventDefault(),R===null&&(R=z.pointerId,d.setPointerCapture?.(z.pointerId),ne(z))},I=z=>{z.pointerId===R&&ne(z)},me=z=>{z.pointerId===R&&De()};d.addEventListener("pointerdown",Ke),d.addEventListener("pointermove",I),d.addEventListener("pointerup",me),d.addEventListener("pointercancel",me);let Be=z=>{let oe=l.getBoundingClientRect();return g.x=(z.clientX-oe.left)/oe.width*2-1,g.y=-((z.clientY-oe.top)/oe.height)*2+1,L.setFromCamera(g,m),L.intersectObjects(h.children,!0)},Je=z=>{let oe=z;for(;oe;){if(oe.userData?.movableInstance)return oe;oe=oe.parent}return null},Pe=new an(new v(0,1,0),-.02),_e=new v,mt=z=>{if(z.button!==void 0&&z.button!==0)return;z.preventDefault(),_();let oe=Be(z),Qe=oe.map(({object:We})=>Je(We)).find(Boolean);Qe?(j={group:Qe,roomId:Qe.userData.roomId},A.set(z.pointerId,{mode:"decoration",x:z.clientX,y:z.clientY,moved:!1})):i?.type==="wallpaper"&&b==="living"&&oe.some(({object:We})=>We.userData?.isVillaWall)?A.set(z.pointerId,{mode:"wallpaper",variant:i.variant,x:z.clientX,y:z.clientY,moved:!1}):A.set(z.pointerId,{mode:"look",x:z.clientX,y:z.clientY}),l.setPointerCapture?.(z.pointerId)},Ae=z=>{let oe=A.get(z.pointerId);if(oe)if(z.preventDefault(),oe.mode==="look"){let Qe=z.clientX-oe.x,We=z.clientY-oe.y;u.yaw-=Qe*Rh,u.pitch=gn(u.pitch-We*Rh,-.82,.82),oe.x=z.clientX,oe.y=z.clientY,_()}else if(oe.mode==="decoration"&&j){if(Math.hypot(z.clientX-oe.x,z.clientY-oe.y)>3&&(oe.moved=!0),Be(z),L.ray.intersectPlane(Pe,_e)){let Qe=Qn.find(({id:We})=>We===j.roomId)||Qn[0];j.group.position.x=gn(_e.x,Qe.xMin+Un+.15,Qe.xMax-Un-.15),j.group.position.z=gn(_e.z,Qe.zMin+Un+.15,Qe.zMax-Un-.15)}}else oe.mode==="wallpaper"&&Math.hypot(z.clientX-oe.x,z.clientY-oe.y)>8&&(oe.moved=!0)},N=z=>{let oe=A.get(z.pointerId);if(oe){if(A.delete(z.pointerId),oe.mode==="decoration"&&j){let{group:Qe,roomId:We}=j;j=null;let Fe=Qn.find(({id:Lt})=>Lt===We)||Qn[0],ct=4+(Qe.position.x-Fe.xMin-.65)/Math.max(.7,Fe.xMax-Fe.xMin-1.3)*92,J=4+(Qe.position.z-Fe.zMin-.65)/Math.max(.7,Fe.zMax-Fe.zMin-1.3)*92;a?.({instance:Qe.userData.movableInstance,key:Qe.userData.decorationKey,room:We,x:gn(ct,4,96),y:gn(J,4,96)})}else oe.mode==="wallpaper"&&!oe.moved&&o?.(oe.variant);ee(!0)}};l.addEventListener("pointerdown",mt),l.addEventListener("pointermove",Ae),l.addEventListener("pointerup",N),l.addEventListener("pointercancel",N);let ae=new Set(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","shift"]),le=z=>{let oe=z.key.toLowerCase();ae.has(oe)&&(z.target?.matches?.("input, textarea, select, button")||(S.add(oe),z.preventDefault()))},Le=z=>S.delete(z.key.toLowerCase()),Ye=()=>{S.clear(),De()};window.addEventListener("keydown",le,{passive:!1}),window.addEventListener("keyup",Le),window.addEventListener("blur",Ye);let Ge=z=>{if(K)return;G=window.requestAnimationFrame(Ge);let oe=T?Math.min(.05,(z-T)/1e3):0;T=z;let Qe=Number(S.has("w")||S.has("arrowup"))-Number(S.has("s")||S.has("arrowdown")),We=Number(S.has("d")||S.has("arrowright"))-Number(S.has("a")||S.has("arrowleft")),Fe=gn(-E.y+Qe,-1,1),ct=gn(E.x+We,-1,1),J=Math.hypot(Fe,ct);if(J>.01&&oe>0){let Lt=Math.min(1,J),lt=Bh*(S.has("shift")?1.65:1)*Lt*oe,pt=-Math.sin(u.yaw),he=-Math.cos(u.yaw),Ut=Math.cos(u.yaw),Xe=-Math.sin(u.yaw),Ze=(pt*Fe+Ut*ct)*lt/J,B=(he*Fe+Xe*ct)*lt/J,x=yh(u,Ze,B,Un,D);u.x=x.x,u.z=x.z;let X=Er(u.x,u.z)||b;X!==b&&(b=X,r?.(b)),_(),ee(!1)}p.render(h,m)};return G=window.requestAnimationFrame(Ge),{getWalk:()=>({...u}),destroy(){K||(K=!0,ee(!0),window.cancelAnimationFrame(G),Z?.disconnect(),window.removeEventListener("resize",ie),window.removeEventListener("keydown",le),window.removeEventListener("keyup",Le),window.removeEventListener("blur",Ye),d.removeEventListener("pointerdown",Ke),d.removeEventListener("pointermove",I),d.removeEventListener("pointerup",me),d.removeEventListener("pointercancel",me),l.removeEventListener("pointerdown",mt),l.removeEventListener("pointermove",Ae),l.removeEventListener("pointerup",N),l.removeEventListener("pointercancel",N),p.dispose(),h.traverse(z=>{z.geometry?.dispose?.();let oe=Qe=>{Qe.map?.dispose?.(),Qe.dispose?.()};Array.isArray(z.material)?z.material.forEach(oe):z.material&&oe(z.material)}),n.classList.remove("villa-explorer","villa-explorer-unavailable"),n.replaceChildren())}}}var hs=(n,e,t)=>Object.freeze({id:n,panorama:e,title:t}),Ah=Object.freeze({living:Object.freeze([hs("center","villaLiving360","villaLocationCenter"),hs("window","villaLivingSide","villaLocationLivingSide")]),hall:Object.freeze([hs("center","villaHall360","villaLocationCenter")]),kitchen:Object.freeze([hs("center","villaKitchen360","villaLocationCenter")]),bedroom:Object.freeze([hs("center","villaBedroom360","villaLocationCenter")])});function Xi(n){return n&&typeof n=="object"&&!Array.isArray(n)?n:{}}function hl(n){return Ah[Fi(n)]||Ah.living}function qE(n,e){let t=hl(n);return t.find(i=>i.id===e)||t[0]}function XE(n,e){return qE(n,e).id}function qh(n={}){let e=Xi(n);return Object.fromEntries(gt.map(({id:t})=>[t,XE(t,e[t])]))}function Xh(n={},e={}){let t=Xi(n),i=Xi(e);return Object.fromEntries(gt.map(({id:r})=>{let s=Xi(t[r]);return[r,Object.fromEntries(hl(r).map(a=>{let o=s[a.id]??(a.id==="center"?i[r]:void 0);return[a.id,nn(o)]}))]}))}function Fh(n={},e={}){let t=Xi(n),i=Xi(e);return Object.fromEntries(gt.map(({id:r})=>{let s=Xi(t[r]);return[r,Object.fromEntries(hl(r).map(a=>{let o=s[a.id]??(a.id==="center"?i[r]:void 0);return[a.id,vt(o)]}))]}))}var mo="lawn",xr=Object.freeze([Object.freeze({id:"lawn",panorama:"garden360",title:"gardenLocationLawn"}),Object.freeze({id:"fountain",panorama:"gardenFountainView",title:"gardenLocationFountain"}),Object.freeze({id:"terrace",panorama:"gardenTerraceView",title:"gardenLocationTerrace"})]);function Eo(n){return xr.find(e=>e.id===n)||xr[0]}function fl(n){return Eo(n).id}function Vh(n,e){let t=n&&typeof n=="object"&&!Array.isArray(n)?n:{};return Object.fromEntries(xr.map(({id:i})=>{let r=t[i]??(i===mo?e:void 0);return[i,nn(r)]}))}function Kh(n,e){let t=n&&typeof n=="object"&&!Array.isArray(n)?n:{};return Object.fromEntries(xr.map(({id:i})=>{let r=t[i]??(i===mo?e:void 0);return[i,vt(r)]}))}var ml="gertrudes-greinwald-garden-save-v2",FE="gertrudes-greinwald-garden-save-v1",VE=Object.freeze({version:2,stars:0,puzzleLevel:1,language:"de",activeScene:"garden",gardenLocation:mo,gardenView:{yaw:0,pitch:0},gardenViews:{lawn:{yaw:0,pitch:0},fountain:{yaw:0,pitch:0},terrace:{yaw:0,pitch:0}},gardenZooms:{lawn:1,fountain:1,terrace:1},villaRoom:"living",villaWalk:{x:-6.2,z:0,yaw:-Math.PI/2,pitch:0},villaRoomView:{living:{yaw:0,pitch:0},hall:{yaw:0,pitch:0},kitchen:{yaw:0,pitch:0},bedroom:{yaw:0,pitch:0}},villaRoomLocations:{},villaRoomLocationViews:{},villaRoomLocationZooms:{},villaRoomPan:{living:{x:0,y:0},hall:{x:0,y:0},kitchen:{x:0,y:0},bedroom:{x:0,y:0}},villaRoomZoom:{living:1,hall:1,kitchen:1,bedroom:1},renovations:{},decorations:{garden:[],villa:[]},scenePan:{garden:{x:0,y:0},villa:{x:0,y:0}},sceneZoom:{garden:1,villa:1},legacyDecor:[]}),Xt=document.querySelector("#gameRoot"),ul=document.querySelector("#match3Root"),fs=null,Si=!1,Pi=!1,bl=null,xo=new Map,bs=new Set,en=null,Bn=null,Po=null,Pr=null;function KE(n){return n==="pt-BR"?"pt-BR":"de"}function El(n={}){let e=n.activeScene==="villa"?"villa":"garden",t=fl(n.gardenLocation),i=Vh(n.gardenViews,n.gardenView),r=Kh(n.gardenZooms,n.sceneZoom?.garden),s=i[t],a=Fi(n.villaRoom),o=ps(n.villaWalk,a,n),l=Td(n.villaRoomView),c=Cd(n.villaRoomZoom,n.sceneZoom?.villa),d=qh(n.villaRoomLocations),f=Xh(n.villaRoomLocationViews,l),p=Fh(n.villaRoomLocationZooms,c),h=Object.fromEntries(gt.map(({id:U})=>[U,f[U][d[U]]])),m=Object.fromEntries(gt.map(({id:U})=>[U,p[U][d[U]]])),D={garden:r[t],villa:m[a]},u=Md(n.villaRoomPan,n.scenePan?.villa,m),b=n.renovations&&typeof n.renovations=="object"?n.renovations:{};return{...VE,...n,version:2,stars:Math.max(0,Math.floor(Number(n.stars)||0)),puzzleLevel:Math.max(1,Math.floor(Number(n.puzzleLevel)||Number(n.level)||1)),language:KE(n.language),activeScene:e,gardenLocation:t,gardenView:s,gardenViews:i,gardenZooms:r,villaRoom:a,villaWalk:o,villaRoomLocations:d,villaRoomLocationViews:f,villaRoomLocationZooms:p,villaRoomView:h,villaRoomPan:u,villaRoomZoom:m,sceneZoom:D,renovations:{...b},decorations:{garden:_h(n.decorations?.garden,"garden"),villa:_h(n.decorations?.villa,"villa")},scenePan:{garden:Bi(n.scenePan?.garden,ni(D.garden,.42)),villa:u[a]},legacyDecor:Array.isArray(n.legacyDecor)?n.legacyDecor:[]}}function _h(n,e){return Array.isArray(n)?n.slice(0,60).flatMap(t=>!t||typeof t!="object"||typeof t.instance!="string"?[]:!/^[a-z0-9-]{1,96}$/i.test(t.instance)||!Ds(t.key,e)&&!(e==="garden"&&t.key==="shed")?[]:[{instance:t.instance,key:t.key,x:yt(t.x),y:yt(t.y),...e==="villa"?{room:Qr(t.room)}:{}}]):[]}function _E(n){let e=El(n),t=n.restored||{};t.fountain&&!e.renovations.fountain&&(e.renovations.fountain={variant:"blue"}),t.bench&&!e.renovations.bench&&(e.renovations.bench={variant:"oak"});let i=[...Array.isArray(n.owned)?n.owned:[],...Array.isArray(n.placedItems)?n.placedItems.map(r=>r?.key).filter(Boolean):[]];return i.includes("flowerBed")&&!e.renovations.flowers&&(e.renovations.flowers={variant:"wild"}),e.legacyDecor=[...new Set([...e.legacyDecor,...i])],e}function vE(){try{let n=localStorage.getItem(ml);if(n)return El(JSON.parse(n));let e=localStorage.getItem(FE);if(e){let t=_E(JSON.parse(e));return localStorage.setItem(ml,JSON.stringify(t)),t}}catch(n){console.warn("Der Spielstand konnte nicht gelesen werden.",n)}return El()}var k=vE();function ln(){try{localStorage.setItem(ml,JSON.stringify(k))}catch(n){console.warn("Der Spielstand konnte nicht gespeichert werden.",n),Di("Speichern ist auf diesem Ger\xE4t gerade nicht verf\xFCgbar.")}}function Do(){return k.activeScene==="villa"?k.villaRoomLocationZooms[k.villaRoom][k.villaRoomLocations[k.villaRoom]]:k.gardenZooms[k.gardenLocation]}function Zh(){return k.activeScene==="villa"?k.villaRoomPan[k.villaRoom]:k.scenePan.garden}function jE(n=Do()){let e=k.activeScene==="villa"?.42:.42;return ni(n,e)}function us(n,e,t){n.style.setProperty("--scene-pan-x",`${e.x*window.innerWidth}px`),n.style.setProperty("--scene-pan-y",`${e.y*window.innerHeight}px`),n.style.setProperty("--scene-zoom",String(t))}function vh(n,e){k.activeScene==="villa"?(k.villaRoomPan[k.villaRoom]={...n},k.villaRoomZoom[k.villaRoom]=e,k.villaRoomLocationZooms[k.villaRoom][k.villaRoomLocations[k.villaRoom]]=e,k.scenePan.villa={...n},k.sceneZoom.villa=e):(k.scenePan.garden={...n},k.sceneZoom.garden=e),ln()}function GE(n,e){if(k.activeScene==="villa"){let t=k.villaRoom,i=k.villaRoomLocations[t];k.villaRoomLocationViews[t][i]={...n},k.villaRoomLocationZooms[t][i]=e,k.villaRoomView[t]={...n},k.villaRoomZoom[t]=e,k.sceneZoom.villa=e}else k.gardenView={...n},k.gardenViews[k.gardenLocation]={...n},k.gardenZooms[k.gardenLocation]=e,k.sceneZoom.garden=e;ln()}function Di(n){let e=Xt.querySelector("#gameToast");e&&(e.textContent=n,e.classList.add("is-visible"),bl&&window.clearTimeout(bl),bl=window.setTimeout(()=>e.classList.remove("is-visible"),2400))}function WE(n){return{path:ke.bush,flowers:k.renovations.flowers?.variant==="sunflower"?ke.renovatedSunflowers:ke.renovatedWildflowers,tree:k.renovations.tree?.variant==="oak"?ke.renovatedOak:ke.renovatedCherry,bench:ke.renovatedBench,fountain:ke.renovatedFountain,shed:ke.shovel,wallpaper:ke.windowFrame,sofa:ke.renovatedSofa,fireplace:ke.renovatedFireplace}[n]||ke.flowerBed}function ZE(n,e){let t=yo(k,n.id),i=document.createElement("details");i.className=`renovation-card${t?" is-complete":""}`,i.open=!t&&bs.has(n.id);let r=document.createElement("summary");r.className="renovation-summary";let s=document.createElement("img");s.className="renovation-icon",s.src=WE(n.id),s.alt="",s.draggable=!1;let a=document.createElement("div");a.className="renovation-details";let o=document.createElement("h3");if(o.textContent=e[n.title],a.append(o),r.append(s,a),t){let h=document.createElement("span");return h.className="renovation-complete",h.textContent=e.done,r.appendChild(h),i.appendChild(r),i}let l=document.createElement("span");l.className="renovation-cost",l.textContent=`${n.cost} \u2605`,r.appendChild(l),r.setAttribute("aria-expanded",String(i.open)),i.appendChild(r);let c=document.createElement("div");c.className="renovation-panel";let d=document.createElement("p");d.className="renovation-description",d.textContent=e[n.description],c.appendChild(d);let f=xo.get(n.id)||To(n);if(n.variants.length>1){let h=document.createElement("div");h.className="renovation-choices",h.setAttribute("role","group"),h.setAttribute("aria-label",e.available);for(let m of n.variants){let D=document.createElement("button");D.type="button",D.className="variant-chip",D.dataset.variant=m.id,D.dataset.task=n.id,D.setAttribute("aria-pressed",String(f===m.id)),D.textContent=e[m.label],h.appendChild(D)}c.appendChild(h)}let p=document.createElement("button");return p.type="button",p.className="renovate-button",p.dataset.renovate=n.id,p.textContent=`${e.renovate} \xB7 ${n.cost} \u2605`,c.appendChild(p),i.appendChild(c),i.addEventListener("toggle",()=>{i.open?bs.add(n.id):bs.delete(n.id),r.setAttribute("aria-expanded",String(i.open))}),i}function Nh(n){let e=Xt.querySelector("#taskList"),t=Lo(k.activeScene);e.replaceChildren();for(let i of t)e.appendChild(ZE(i,n))}function jh(n,e){let t=Ed(e).map(r=>`
    <button class="decoration-choice" type="button" data-place-decoration="${r.id}" aria-label="${n[r.label]}">
      <img src="${r.asset}" alt="" draggable="false"><span>${n[r.label]}</span>
    </button>`).join(""),i=e==="villa"&&k.villaRoom==="living"?`
    <div class="wallpaper-tools" role="group" aria-label="${n.wallpaperTool}">
      <strong>${n.wallpaperTool}</strong>
      <button class="wallpaper-choice${en?.type==="wallpaper"&&en.variant==="sage"?" is-selected":""}" type="button" data-place-wallpaper="sage" aria-pressed="${en?.type==="wallpaper"&&en.variant==="sage"}">${n.wallpaperSage}</button>
      <button class="wallpaper-choice${en?.type==="wallpaper"&&en.variant==="rose"?" is-selected":""}" type="button" data-place-wallpaper="rose" aria-pressed="${en?.type==="wallpaper"&&en.variant==="rose"}">${n.wallpaperRose}</button>
    </div>`:"";return`<section class="placement-tools" aria-labelledby="placementHeading">
    <h3 id="placementHeading">${n.decorHeading}</h3>
    <p class="placement-help" data-placement-help>${en?.type==="wallpaper"?n.wallpaperHint:n.decorHelp}</p>
    ${i}
    <div class="decoration-tray">${t}</div>
  </section>`}function NE(n){return k.activeScene!=="garden"?"":`<div class="garden-location-tabs" role="group" aria-label="${n.gardenLocations}">
    ${xr.map(e=>`<button type="button" data-garden-location-tab="${e.id}" aria-pressed="${k.gardenLocation===e.id}">${n[e.title]}</button>`).join("")}
  </div>`}function wE(n,e){Pr?.destroy(),Pr=null;let t=gt.find(({id:s})=>s===k.villaRoom)||gt[0],i=Eo(k.gardenLocation);Xt.innerHTML=`
    <section class="renovation-fullscreen${Pi?" is-tasks-collapsed":""}" role="dialog" aria-modal="true" aria-labelledby="fullscreenTitle">
      <div id="fullscreenSceneCanvas" class="fullscreen-scene-canvas"></div>
      <header class="fullscreen-topbar">
        <div class="fullscreen-topline">
          <button class="fullscreen-back" type="button" data-exit-fullscreen aria-label="${n.backToEstate}"><span aria-hidden="true">\u2039</span><small>${n.backToEstate}</small></button>
          <div class="fullscreen-title-block"><p class="fullscreen-kicker">${n.title}</p><h1 id="fullscreenTitle">${e?n.gardenScene:n[t.title]}</h1></div>
          <div class="fullscreen-stars" aria-label="${n.stars}: ${k.stars}"><span aria-hidden="true">\u2605</span><strong>${k.stars}</strong></div>
        </div>
        <div class="fullscreen-area-tabs" role="group" aria-label="${n.sceneGarden} / ${n.sceneVilla}">
          <button type="button" data-scene="garden" aria-pressed="${e}">${n.garden}</button>
          <button type="button" data-scene="villa" aria-pressed="${!e}">${n.villa}</button>
        </div>
        ${NE(n)}
      </header>
      <section class="fullscreen-task-panel${Pi?" is-collapsed":""}" aria-label="${e?n.gardenTasks:n.villaTasks}">
        <button class="fullscreen-panel-toggle" type="button" data-toggle-task-panel aria-controls="fullscreen-task-content" aria-expanded="${!Pi}"><span aria-hidden="true">${Pi?"\u2303":"\u2304"}</span>${Pi?n.openTasks:n.closeTasks}</button>
        <div class="fullscreen-task-content" id="fullscreen-task-content"${Pi?" hidden":""}>
          <div class="renovation-heading"><div><p class="section-kicker">${e?n.gardenTasks:n.villaTasks}</p><h2 id="taskHeading">${n.taskHeading}</h2></div><span class="star-reminder">\u2605 ${k.stars}</span></div>
          <p class="task-hint">${n.taskHint}</p>
          <div class="task-list" id="taskList"></div>
          ${jh(n,k.activeScene)}
        </div>
      </section>
      <div class="game-toast" id="gameToast" role="status" aria-live="polite" aria-atomic="true"></div>
    </section>`,Fo(Xt.querySelector("#fullscreenSceneCanvas"),k,k.language);let r=Xt.querySelector(".fullscreen-scene-canvas .diorama");if(r){Bn?.destroy(),Bn=null,Po=null;let s=k.activeScene==="villa",a=r.querySelector(".garden-panorama-view");if(s){let o=r.querySelector(".villa-explorer-host");Pr=Yh(o,k,{activePlacement:en,labels:{scene:n.villaWalkScene,hint:n.villaWalkHint,joystick:n.villaWalkJoystick,unavailable:n.villa3dUnavailable},onRoomChange(l){k.villaRoom=Fi(l);let c=gt.find(({id:p})=>p===k.villaRoom)||gt[0],d=Xt.querySelector("#fullscreenTitle");d&&(d.textContent=n[c.title]),r.dataset.villaRoom=k.villaRoom,r.setAttribute("aria-label",`${n[c.title]} \u2013 ${n.villaAlt}`),r.classList.remove(...gt.map(({id:p})=>`villa-room-${p}`)),r.classList.add(`villa-room-${k.villaRoom}`);let f=Xt.querySelector(".placement-tools");f&&(f.outerHTML=jh(n,"villa")),ln()},onWalkChange(l){k.villaWalk=ps(l,k.villaRoom,k),ln()},onDecorationMove(l){let c=k.decorations.villa.find(({instance:d})=>d===l.instance);c&&Object.assign(c,{x:l.x,y:l.y,room:l.room}),ln()},onWallpaperAtWall:wh})}else if(a){let o=ke[i.panorama],l=k.gardenViews[i.id],c=Rd(a,o,l,Do()),d=yd(r,k,void 0,"garden");d(c.getView(),c.getZoom()),c.setResizeHandler(()=>d(c.getView(),c.getZoom())),Bn=c,Po=d,Gh(Xt.querySelector("#fullscreenSceneCanvas"),r,c,d)}else{let o=Do(),l=Bi(Zh(),jE(o));us(r,l,o),Gh(Xt.querySelector("#fullscreenSceneCanvas"),r)}}Nh(n)}function So(n,e,t){let i=n.dataset.instance,r=n.dataset.decorationKey,s=e==="garden"&&i==="renovation-shed"&&r==="shed";if(!i||!Ds(r,e)&&!s)return;let a=k.decorations[e].find(l=>l.instance===i),o=e==="villa"?k.villaRoom:void 0;a?Object.assign(a,t,o?{room:o}:{}):k.decorations[e].push({instance:i,key:r,x:t.x,y:t.y,...o?{room:o}:{}}),ln()}function wh(n){let e=k.renovations.wallpaper;return!e&&!Ro(k,"wallpaper",n)?(Di(fn(k.language).notEnough),!1):(e&&(e.variant=n),en=null,ln(),zt(),Di(fn(k.language).wallpaperPlaced),!0)}function Gh(n,e,t=null,i=null){let r=null,s=new Map,a=(d,f)=>({x:(d.x+f.x)/2,y:(d.y+f.y)/2}),o=(d,f)=>Math.hypot(f.x-d.x,f.y-d.y),l=(d,f)=>{GE(d,f),i?.(d,f)};n.addEventListener("pointerdown",d=>{if(d.button!==void 0&&d.button!==0)return;let f=d.target.closest?.('[data-scene-movable="true"]');s.set(d.pointerId,{x:d.clientX,y:d.clientY});let p=e.getBoundingClientRect(),h=f?.getBoundingClientRect();if(r){if(r.mode!=="pinch"&&s.size>=2){r.mode==="item"&&(r.movable.classList.remove("is-being-moved"),r.moved&&r.point&&(So(r.movable,k.activeScene,r.point),t&&(r.movable.dataset.panoramaX=String(r.point.x),r.movable.dataset.panoramaY=String(r.point.y))));let m=Array.from(s.keys()).slice(0,2),D=s.get(m[0]),u=s.get(m[1]);r={mode:"pinch",ids:m,startDistance:Math.max(1,o(D,u)),startCenter:a(D,u),startPan:{...r.pan||r.startPan},startView:r.view||r.startView,startZoom:r.zoom??r.startZoom,baseLimit:r.baseLimit},t&&i&&i(t.getView(),t.getZoom())}}else{let m=t?t.getZoom():Do();r={id:d.pointerId,x:d.clientX,y:d.clientY,mode:f?"item":"pan",movable:f,rect:p,offsetX:h?d.clientX-(h.left+h.width/2):0,offsetY:h?d.clientY-(h.top+h.height/2):0,startItemStyle:f?{left:f.style.left,top:f.style.top,right:f.style.right,bottom:f.style.bottom,transform:f.style.transform}:null,startPanoramaPosition:f?{x:f.dataset.panoramaX,y:f.dataset.panoramaY}:null,startPan:{...Zh()},startView:t?.getView(),startZoom:m,baseLimit:k.activeScene==="villa"?.42:.42,moved:!1}}n.setPointerCapture?.(d.pointerId),d.preventDefault()}),n.addEventListener("pointermove",d=>{if(s.has(d.pointerId)&&s.set(d.pointerId,{x:d.clientX,y:d.clientY}),!r)return;if(r.mode==="pinch"){if(!r.ids.includes(d.pointerId))return;let h=s.get(r.ids[0]),m=s.get(r.ids[1]);if(!h||!m)return;let D=a(h,m),u=vt(r.startZoom*o(h,m)/r.startDistance);if(t){let b=Ao(r.startView,D.x-r.startCenter.x,D.y-r.startCenter.y,r.rect?.width||window.innerWidth,r.rect?.height||window.innerHeight);r.view=b,r.zoom=u,t.setView(b,u),i?.(b,u)}else{let b=Sd(r.startPan,r.startZoom,u,r.startCenter,D,window.innerWidth,window.innerHeight,r.baseLimit);r.zoom=b.zoom,r.pan=b.pan,us(e,r.pan,r.zoom)}r.moved=!0;return}if(r.id!==d.pointerId)return;let f=d.clientX-r.x,p=d.clientY-r.y;if(Math.max(Math.abs(f),Math.abs(p))>4&&(r.moved=!0),!!r.moved)if(r.mode==="item"){let h=d.clientX-r.offsetX,m=d.clientY-r.offsetY,D=t?qo(h,m,r.rect,t.getView(),t.getZoom()):Co(h,m,r.rect);t?(r.movable.dataset.panoramaX=String(D.x),r.movable.dataset.panoramaY=String(D.y),Object.assign(r.movable.style,{left:`${h-r.rect.left}px`,top:`${m-r.rect.top}px`,right:"auto",bottom:"auto",transform:"translate(-50%, -50%)"})):Object.assign(r.movable.style,{left:`${D.x}%`,top:`${D.y}%`,right:"auto",bottom:"auto",transform:"translate(-50%, -50%)"}),r.movable.classList.add("is-being-moved"),r.point=D}else t?(r.view=Ao(r.startView,f,p,r.rect.width,r.rect.height),t.setView(r.view,r.startZoom),i?.(r.view,r.startZoom)):(r.pan=Dd(r.startPan,f,p,window.innerWidth,window.innerHeight,ni(r.startZoom,r.baseLimit)),us(e,r.pan,r.startZoom))});let c=(d,f=!1)=>{if(s.delete(d.pointerId),!r)return;if(r.mode==="pinch"){if(!r.ids.includes(d.pointerId))return;let h=r;r=null,s.clear(),f?t?(t.setView(h.startView,h.startZoom),i?.(h.startView,h.startZoom)):us(e,h.startPan,h.startZoom):h.moved&&h.zoom&&(t?l(h.view,h.zoom):h.pan&&vh(h.pan,h.zoom));return}if(r.id!==d.pointerId)return;let p=r;if(r=null,f){p.mode==="item"?(p.movable.classList.remove("is-being-moved"),Object.assign(p.movable.style,p.startItemStyle),t&&p.startPanoramaPosition&&(p.movable.dataset.panoramaX=p.startPanoramaPosition.x,p.movable.dataset.panoramaY=p.startPanoramaPosition.y,i?.(t.getView(),t.getZoom()))):t?(t.setView(p.startView,p.startZoom),i?.(p.startView,p.startZoom)):us(e,p.startPan,p.startZoom);return}if(p.mode==="item"&&p.moved&&p.point)p.movable.classList.remove("is-being-moved"),So(p.movable,k.activeScene,p.point),t&&i?.(t.getView(),t.getZoom());else if(p.mode==="pan"&&p.moved)t&&p.view?l(p.view,p.startZoom):!t&&p.pan&&vh(p.pan,p.startZoom);else if(p.mode==="pan"&&en?.type==="wallpaper"){let h=t?qo(d.clientX,d.clientY,e.getBoundingClientRect(),t.getView(),t.getZoom()):Co(d.clientX,d.clientY,e.getBoundingClientRect()),m=t?h.y>=25&&h.y<=70:h.x>=17&&h.x<=96&&h.y>=22&&h.y<=69;k.activeScene==="villa"&&k.villaRoom==="living"&&m&&wh(en.variant)}};n.addEventListener("pointerup",c),n.addEventListener("pointercancel",d=>c(d,!0))}function zt(){if(!Xt)return;!Si&&Bn&&(Bn.destroy(),Bn=null,Po=null),!Si&&Pr&&(Pr.destroy(),Pr=null);let n=fn(k.language),e=k.activeScene==="garden",t=gt.find(({id:i})=>i===k.villaRoom)||gt[0];if(Si){document.body.classList.add("is-renovation-fullscreen"),wE(n,e);return}document.body.classList.remove("is-renovation-fullscreen"),Xt.innerHTML=`
    <div class="app-shell">
      <header class="app-header">
        <span class="brand-mark" aria-hidden="true">\u273F</span>
        <div class="brand-copy"><p class="brand-kicker">${n.tagline}</p><h1>${n.title}</h1></div>
        <button class="language-button" id="languageButton" type="button" aria-label="${n.language}">${k.language==="de"?"DE":"PT"}</button>
      </header>
      <section class="status-strip" aria-label="${n.level}, ${n.stars}">
        <div class="status-group">
          <div class="status-pill level-pill"><span class="status-symbol" aria-hidden="true">\u273F</span><span><small>${n.level}</small><strong>${k.puzzleLevel}</strong></span></div>
          <div class="status-pill star-pill"><span class="status-symbol" aria-hidden="true">\u2605</span><span><small>${n.stars}</small><strong>${k.stars}</strong></span></div>
        </div>
        <button class="play-button" id="playMatch3" type="button"><span class="play-button-icon" aria-hidden="true">\u25C6</span><span><small>${n.nextPuzzle} ${k.puzzleLevel}</small><strong>${n.play}</strong></span><span class="play-arrow" aria-hidden="true">\u203A</span></button>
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
          <div class="renovation-heading"><div><p class="section-kicker">${e?n.gardenTasks:n.villaTasks}</p><h2 id="taskHeading">${n.taskHeading}</h2></div><span class="star-reminder">\u2605 ${k.stars}</span></div>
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
    </div>`,Fo(Xt.querySelector("#sceneCanvas"),k,k.language),Nh(n)}function Wh(){fs||(ul.hidden=!1,fs=md(ul,{level:k.puzzleLevel,language:k.language,extraTools:!!k.renovations.shed,onReward({nextLevel:n}){k.stars+=1,k.puzzleLevel=n,ln(),zt(),Di(fn(k.language).reward)},onBack(){fs?.destroy(),fs=null,ul.hidden=!0,zt()}}))}Xt.addEventListener("click",n=>{if(n.target.closest("[data-exit-fullscreen]")){Si=!1,zt(),Xt.querySelector("#openFullscreen")?.focus({preventScroll:!0});return}if(n.target.closest("[data-toggle-task-panel]")){Pi=!Pi,zt(),Xt.querySelector("[data-toggle-task-panel]")?.focus({preventScroll:!0});return}if(n.target.closest("[data-open-fullscreen]")){Si=!0,zt(),Xt.querySelector("[data-exit-fullscreen]")?.focus({preventScroll:!0});return}if(n.target.closest("#languageButton")){k.language=k.language==="de"?"pt-BR":"de",ln(),zt(),fs?.setLanguage(k.language);return}let s=n.target.closest("[data-garden-location-tab]");if(s){let p=fl(s.dataset.gardenLocationTab);if(p===k.gardenLocation)return;k.gardenLocation=p,k.gardenView={...k.gardenViews[p]},k.sceneZoom.garden=k.gardenZooms[p],ln(),Xt.querySelectorAll("[data-garden-location-tab]").forEach(m=>{m.setAttribute("aria-pressed",String(m.dataset.gardenLocationTab===p))});let h=Eo(p);Bn?Bn.setSource(ke[h.panorama],k.gardenViews[p],k.gardenZooms[p]):zt();return}let a=n.target.closest("[data-scene], [data-nav]");if(a){let p=a.dataset.scene||a.dataset.nav;if(p==="puzzle"){Wh();return}(p==="garden"||p==="villa")&&(k.activeScene=p,p==="villa"&&(k.scenePan.villa={...k.villaRoomPan[k.villaRoom]},k.sceneZoom.villa=k.villaRoomZoom[k.villaRoom]),a.matches("[data-nav]")&&(Si=!0),ln(),zt());return}let o=n.target.closest("[data-place-wallpaper]");if(o){en={type:"wallpaper",variant:o.dataset.placeWallpaper},zt();return}let l=n.target.closest("[data-place-decoration]");if(l){let p=Ds(l.dataset.placeDecoration,k.activeScene);if(!p)return;if(k.decorations[k.activeScene].length>=60){Di(fn(k.language).decorLimit);return}let h=k.decorations[k.activeScene].length%5*3;k.decorations[k.activeScene].push({instance:`placed-${p.id}-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,key:p.id,x:50+h,y:k.activeScene==="garden"?62-h:76-h,...k.activeScene==="villa"?{room:k.villaRoom}:{}}),en=null,ln(),zt(),Di(fn(k.language).decorAdded);return}if(n.target.closest("#playMatch3")){Wh();return}let d=n.target.closest("[data-variant][data-task]");if(d){xo.set(d.dataset.task,d.dataset.variant),bs.add(d.dataset.task),zt();return}let f=n.target.closest("[data-renovate]");if(f){let p=f.dataset.renovate,h=Lo(k.activeScene).find(D=>D.id===p);if(!h)return;let m=xo.get(h.id)||To(h);if(!Ro(k,h.id,m)){Di(fn(k.language).notEnough);return}xo.delete(p),bs.delete(p),ln(),zt(),Di(fn(k.language).renovated)}});Xt.addEventListener("keydown",n=>{let e=n.target.closest?.('[data-scene-movable="true"]');if(!e||!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.key))return;if(n.preventDefault(),Bn&&e.dataset.panoramaX!==void 0){let o={x:yt(Number(e.dataset.panoramaX)+(n.key==="ArrowLeft"?-1:n.key==="ArrowRight"?1:0)*(n.shiftKey?5:1)),y:yt(Number(e.dataset.panoramaY)+(n.key==="ArrowUp"?-1:n.key==="ArrowDown"?1:0)*(n.shiftKey?5:1))};e.dataset.panoramaX=String(o.x),e.dataset.panoramaY=String(o.y),So(e,k.activeScene,o),Po?.(Bn.getView(),Bn.getZoom());return}let t=e.closest(".diorama").getBoundingClientRect(),i=Number.parseFloat(e.style.left)||50,r=Number.parseFloat(e.style.top)||50,s=n.shiftKey?5:1,a={x:yt(i+(n.key==="ArrowLeft"?-s:n.key==="ArrowRight"?s:0)),y:yt(r+(n.key==="ArrowUp"?-s:n.key==="ArrowDown"?s:0))};Object.assign(e.style,{left:`${a.x}%`,top:`${a.y}%`,right:"auto",bottom:"auto",transform:"translate(-50%, -50%)"}),So(e,k.activeScene,a)});window.addEventListener("keydown",n=>{n.key!=="Escape"||!Si||(Si=!1,zt())});zt();
