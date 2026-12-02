function validWord(word){return typeof word==='string'&&!/\s/.test(word)&&Array.from(word).length>=2&&Array.from(word).length<=12;}
function renderAssociation(q,c){
 const hints=document.createElement('div');hints.className='association-hints';c.append(hints);
 let count=0;const next=createQuizButton('次のヒント','secondary');
 function reveal(){if(answered||count>=q.hints.length)return;const row=document.createElement('div');row.textContent=`${count+1}. ${q.hints[count++]}`;hints.append(row);next.disabled=count===q.hints.length;}
 next.onclick=reveal;c.append(next);reveal();renderSingleChoice(q,c);
}
function renderWord(q,c){
 const isPanel=q.type==='panel', target=Array.from(q.word), tiles=isPanel?[...q.panels]:shuffle(target);
 if(!isPanel&&tiles.join('')===q.word&&new Set(tiles).size>1){const i=tiles.findIndex(x=>x!==tiles[0]);[tiles[0],tiles[i]]=[tiles[i],tiles[0]];}
 let selected=[];const display=document.createElement('div');display.className='word-display';display.setAttribute('aria-live','polite');c.append(display);
 const area=document.createElement('div');area.className='word-tiles';c.append(area);
 const buttons=tiles.map((t,i)=>{const b=createQuizButton(t,'choice-button');b.onclick=()=>{if(answered||selected.length>=target.length||(!isPanel&&selected.includes(i)))return;selected.push(i);refresh();};area.append(b);return b;});
 const undo=createQuizButton('1文字戻す','secondary');undo.onclick=()=>{if(!answered){selected.pop();refresh();}};c.append(undo);
 const submit=advancedControls(c,()=>{if(!answered){selected=[];refresh();}},()=>{if(answered||selected.length!==target.length)return;const ok=selected.map(i=>tiles[i]).join('')===q.word;lockControls(c);display.classList.add(ok?'correct-text':'incorrect-text');finishAnswer(ok);});
 function refresh(){display.textContent=Array.from({length:target.length},(_,i)=>i<selected.length?tiles[selected[i]]:'□').join(' ');buttons.forEach((b,i)=>b.disabled=selected.length>=target.length||(!isPanel&&selected.includes(i)));undo.disabled=!selected.length;submit.disabled=selected.length!==target.length;}
 refresh();
}
