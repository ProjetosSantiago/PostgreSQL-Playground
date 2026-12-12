function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function fmt(v){
 if(v===null||v===undefined)return null;
 if(v instanceof Date)return isNaN(v)?'Invalid Date':v.toISOString();
 if(v instanceof Uint8Array)return '\\x'+[...v].map(b=>b.toString(16).padStart(2,'0')).join('');
 if(typeof v==='object')return JSON.stringify(v);
 return String(v);
}
function statementAtCursor(source, cursor){
 let start=0, end=source.length, i=0, state='normal', dollarTag='';
 const boundaries=[];
 while(i<source.length){
  const c=source[i], n=source[i+1];
  if(state==='single'){
   if(c==="'"&&n==="'"){i+=2;continue}
   if(c==="'")state='normal';
   else if(c==='\\'){i+=2;continue}
  }else if(state==='double'){
   if(c==='"'&&n==='"'){i+=2;continue}
   if(c==='"')state='normal';
  }else if(state==='line'){if(c==='\n')state='normal'}
  else if(state==='block'){
   if(c==='/'&&n==='*'){state='block-nested';i+=2;continue}
   if(c==='*'&&n==='/')state='normal';
  }else if(state==='block-nested'){
   if(c==='*'&&n==='/')state='block';
   else if(c==='/'&&n==='*')state='block-nested';
  }else if(state==='dollar'){
   if(source.startsWith(dollarTag,i)){i+=dollarTag.length;state='normal';continue}
  }else{
   if(c==="'"){state='single'}
   else if(c==='"'){state='double'}
   else if(c==='-'&&n==='-'){state='line';i+=2;continue}
   else if(c==='/'&&n==='*'){state='block';i+=2;continue}
   else if(c==='$'){
    const m=source.slice(i).match(/^\$[A-Za-z_][A-Za-z0-9_]*\$|^\$\$/);
    if(m){dollarTag=m[0];state='dollar';i+=dollarTag.length;continue}
   }else if(c===';')boundaries.push(i);
  }
  i++;
 }
 let prev=-1,next=source.length;
 for(const b of boundaries){if(b<cursor)prev=b;else{next=b;break}}
 start=prev+1;end=next;
 // Não deixa o cursor em uma região vazia entre comandos executar tudo.
 const sql=source.slice(start,end).trim();
 if(!sql)return '';
 return source.slice(start,end);
}
async function runQuery(){
 if(QT.active.kind==='ddl')return ddlRun(QT.active);
 const tab=QT.active;
 if(!db){setMsg(tab,'Primeiro carregue um banco (ou crie um vazio).','error');return}
 const selection=query.value.slice(query.selectionStart,query.selectionEnd);
 const hasSelection=!!selection.trim();
 const start=hasSelection?query.selectionStart:query.value.lastIndexOf(';',Math.max(0,query.selectionStart-1))+1;
 const sql=hasSelection?selection:statementAtCursor(query.value,query.selectionStart);
 if(!sql||!sql.trim()){setMsg(tab,'Não há um comando SQL na posição do cursor. Selecione um comando ou posicione o cursor dentro dele.','muted');return}
 const t0=performance.now();ERRL=0;gutUpd();histAdd(sql);SB.start();
 tab.running++;syncTabs();
 try{
  if(TX.open)await db.exec('SAVEPOINT pq');let out;
  try{out=await db.exec(sql,{rowMode:'array'});if(TX.open)try{await db.exec('RELEASE pq')}catch(_){}}catch(e){if(TX.open)try{await db.exec('ROLLBACK TO pq;RELEASE pq')}catch(_){}throw e}
  if(/\b(commit|rollback|abort)\b/i.test(sql)){TX.open=false;TX.stack=[];updUndo()}
  const ms=Math.round(performance.now()-t0);
  const sets=out.filter(o=>o.fields&&o.fields.length).map(newSet);
  if(sets.length)setSets(tab,sets);
  else{const n=out.reduce((a,o)=>a+(o.affectedRows||0),0);setResults(tab,'Comando executado com sucesso ('+n+' linha(s) afetada(s)).','')}
  SB.ok(ms,out.reduce((a,o)=>a+((o.fields&&o.fields.length)?o.rows.length:(o.affectedRows||0)),0));
  setMsg(tab,'Execução concluída em '+ms+' ms.','muted');
  if(tab===QT.active)document.querySelector('[data-tab=p-res]').click();
  await afterChange();
 }catch(err){setResults(tab,'','');let m=err.message;const p=+err.position;
  if(p>0){const base=(hasSelection?query.value.slice(0,query.selectionStart):query.value.slice(0,start)).split('\n').length-1;ERRL=base+sql.slice(0,p-1).split('\n').length;m+=' (linha '+ERRL+')';gutUpd()}
  SB.err(performance.now()-t0,m);setMsg(tab,m,'error')}
 finally{tab.running--;syncTabs()}
}
$('run').addEventListener('click',runQuery);
query.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();runQuery()}});
$('clear').addEventListener('click',()=>{setResults(QT.active,'Resultados limpos.','muted');setMsg(QT.active,'','muted')});

document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.tabs button,.pane').forEach(x=>x.classList.remove('on'));
 b.classList.add('on');$(b.dataset.tab).classList.add('on');
 if(b.dataset.tab==='p-er')erRender(true);
 if(b.dataset.tab==='p-dat'&&DV&&DV.dirty)dvLoad();
}));
