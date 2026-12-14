'use strict';
const questions = [
  {
    title: '本局打 7，哪张牌是“赖子”？',
    cards: ['S7','H7','C7','D7'],
    choices: ['黑桃 7','红桃 7','梅花 7','方块 7'],
    key: 1, label: '认赖子',
    why: '赖子又叫“逢人配”，只有红桃花色的级牌能当赖子。打 7 时，四种花色的 7 都是级牌，其中只有红桃 7 可以替代其他普通牌参与组牌。'
  },
  {
    title: '对家打出一对 K，手里还剩一张。两位对手也各剩一张，怎么打能保证对家拿头游？',
    note: '本局打 7，你手里还有一对 A、四张 6 和一张 3。',
    choices: ['出对 A，拿到牌权再送 3','炸掉对 K，再出 3','过牌，不接对家的牌','出对 A，再把四张 6 打掉'],
    key: 2, label: '不接对家牌',
    why: '两名对手各剩一张，都压不住对 K。你过牌，对家就能直接领出最后一张。接过来再送 3，反而可能让对手先走。“不接对家牌”的关键是看对家能否保住牌权。'
  },
  {
    title: '上局你拿头游，对家是末游。按南新社的桌规，你能把一张 A 还给对家吗？',
    choices: ['不能，还贡最大只能还 10','可以，A 也能当作 1','不能，只能还到 9','可以，只要这局不打 A'],
    key: 0, label: '还贡能不能还 A',
    why: '南新社约定还贡只能还 10 及以下，10 可以还，A 不可以。A 在 A、2、3、4、5 这类连续牌型里可以作 1，这个用法不适用于还贡。'
  },
  {
    title: '本局打 7。下面哪种赖子用法不成立？',
    choices: ['配上三张 K，凑成四张 K 的炸弹','当黑桃 9，补成黑桃同花顺','当一张 6，凑成三连对','配上一张大王，凑成一对大王'],
    key: 3, label: '赖子的使用限制',
    why: '红桃 7 可以替代任意花色的普通牌，能补炸弹、同花顺或三连对。大小王是例外，赖子不能变成王。'
  },
  {
    title: '本局打 6。对手炸出五张 A，哪手牌能压住它？',
    choices: ['四张 6','黑桃 5、6、7、8、9','五张 K','杂花 10、J、Q、K、A'],
    groups: ['S6 H6 C6 D6','S5 S6 S7 S8 S9','SK HK CK DK SK','S10 HJ CQ DK SA'],
    key: 1, label: '炸弹和同花顺',
    why: '同花顺能压五张及以下的炸弹。四张 6 虽然是级牌炸弹，但张数少了一张。五张 K 点数不够，杂花顺子也压不住炸弹。'
  },
  {
    title: '本局打 9。对手出了三张 Q 带一对 A，下面哪手三带对能压住它？',
    choices: ['三张 J 带一对 9','三张 Q 带一对 9','三张 9 带一对 3','三张 8 带一对 K'],
    groups: ['SJ HJ CJ S9 D9','SQ HQ CQ C9 D9','S9 D9 C9 H3 D3','S8 D8 H8 CK HK'],
    key: 2, label: '三带对比大小',
    why: '三带对只比三张的点数，所带的对子不参与比较。本局 9 是级牌，三张 9 压得住三张 Q。拿一对 9 搭三张 Q 仍然只是打平。'
  },
  {
    title: '对家打出最后一手牌，拿到头游。其余三家全都过牌，接下来轮到谁领出？',
    choices: ['我来接风，任意领出一手','对家的下家先出','谁剩牌最少谁先出','最后喊过的人先出'],
    key: 0, label: '接风',
    why: '头游的最后一手无人压过，就由头游的对家接风，重新选择牌型领出。这里刚好是你接风。'
  },
  {
    title: '本局打 7。下面这六张牌，能组成哪两种不同的牌型？',
    hand: 'S8 D8 C9 S9 H7 H7',
    choices: ['三连对和六张炸弹','三连对和两连三','两连三和六张炸弹','只能组成三连对'],
    key: 1, label: '双赖子组牌',
    why: '两张红桃 7 都按 7 使用，就是 77、88、99 三连对。让它们分别补一张 8 和一张 9，就成了 888、999 两连三（钢板）。原牌中有 8 和 9，无法凑成同点数的六张炸弹。'
  },
  {
    title: '上局我方包揽头游和二游。这局两个对手各抓到一张大王，进贡和首出怎么处理？',
    choices: ['两人照常进贡，进大牌的人先出','只有一人可以免贡，另一人先出','两人一起抗贡，上局二游先出','两人一起抗贡，上局头游先出'],
    key: 3, label: '双下与抗贡',
    why: '双下时，两名进贡者合计拿到两张大王就能一起抗贡，不要求两张大王在同一人手里。抗贡后不进贡也不还贡，由上局头游先出。'
  },
  {
    title: '本局打 7，你先出。下面哪手牌打出去后，余牌刚好能一次出完？',
    hand: 'S3 H3 C3 D3 S4 H4 C4 S5 D5 H7',
    choices: ['四张 3','三张 3 带一对 4','一对 5','33、44、55 三连对'],
    key: 0, label: '残局拆牌',
    why: '先打四张 3，留下 444、55 和红桃 7。用赖子补一张 5，正好组成 444、555 两连三。另三种出法分别剩下 3、4、55 加赖子，八张杂牌，或 33、4 加赖子，都无法一手出完。'
  }
];
const $=s=>document.querySelector(s);
const sheet=$('#sheet'), actions=$('#actions'), modal=$('#modal'), body=$('#modal-body');
const N=questions.length, letters='ABCD', storageKey='nanxin.exam.v1';
const fresh=()=>({answers:Array(N).fill(-1),q:0,done:false});
let state=fresh(), sound=false, ctx;
try{
  const old=JSON.parse(localStorage.getItem(storageKey));
  if(old && Number.isInteger(old.q) && old.q>=0 && old.q<N &&
    Array.isArray(old.answers) && old.answers.length===N &&
    old.answers.every(a=>Number.isInteger(a)&&a>=-1&&a<4) &&
    typeof old.done==='boolean' && !(old.done&&old.answers.includes(-1))) state=old;
  sound=localStorage.getItem('nanxin.sound')==='on';
}catch{}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{}}
const icon=id=>'<svg aria-hidden="true" class="icon"><use href="#'+id+'"/></svg>';
const suit=id=>'<svg aria-hidden="true" class="suit"><use href="#'+id+'"/></svg>';
function draw(code,mini=false){
  const s=code[0], rank=code.slice(1);
  const corner='<span class="rank">'+rank+suit(s)+'</span>';
  const cn={S:'黑桃',H:'红桃',C:'梅花',D:'方块'}[s]+rank;
  return '<span role="img" aria-label="'+cn+'" class="playing '+(mini?'mini ':'')+('HD'.includes(s)?'red':'')+'">'+(mini?rank+suit(s):corner+suit(s)+corner)+'</span>';
}
function hand(codes){
  return '<span class="hand">'+codes.split(' ').map(c=>draw(c,true)).join('')+'</span>';
}
const num=i=>String(i).padStart(2,'0');
const count=()=>state.answers.filter(v=>v!==-1).length;
function ping(win=false){
  if(!sound)return;
  try{
    ctx??=new (window.AudioContext||window.webkitAudioContext)();
    if(ctx.state==='suspended')ctx.resume();
    (win?[523,659,784]:[530]).forEach((hz,n)=>{
      const osc=ctx.createOscillator(), vol=ctx.createGain(), now=ctx.currentTime+n*.10;
      osc.type='sine'; osc.frequency.setValueAtTime(hz,now);
      if(!win)osc.frequency.exponentialRampToValueAtTime(230,now+.06);
      vol.gain.setValueAtTime(.0001,now);vol.gain.exponentialRampToValueAtTime(.085,now+.008);
      vol.gain.exponentialRampToValueAtTime(.0001,now+(win?.35:.10));
      osc.connect(vol);vol.connect(ctx.destination);osc.start(now);osc.stop(now+.40);
    });
  }catch{}
}
function updateSound(){
  const b=$('#sound'); b.innerHTML=icon(sound?'audible':'muted');
  b.title=sound?'关闭音效':'开启音效';
  b.setAttribute('aria-label', b.title);b.setAttribute('aria-pressed',String(sound));
}
$('#sound').onclick=()=>{sound=!sound;updateSound();ping();try{localStorage.setItem('nanxin.sound',sound?'on':'off')}catch{}};
function dialog(title,html){
  $('#dialog-heading').textContent=title;body.innerHTML=html;
  if(!modal.open)modal.showModal();
}
$('#dismiss').onclick=()=>modal.close();
modal.addEventListener('click',e=>{
  if(e.target!==modal)return;
  const rect=modal.getBoundingClientRect();
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)modal.close();
});
$('#rules').onclick=()=>{
  dialog('考试须知','<section class="rules"><h3>怎么考</h3><p>共 10 道单选题，每题 10 分，满分 100 分。达到 80 分即通过，不限时。</p><h3>南新社桌规</h3><p>四人两副牌，坐在对面的是你的搭档。还贡按南新社的约定判分。各题相互独立，级牌以题干为准。</p><h3>作答与交卷</h3><p>点选答案后可以改选，也可以用答题卡跳题。全部答完后交卷，查看得分和解析。进度仅保存在当前浏览器中。</p></section><button class="btn primary wide" data-act="dismiss">知道了</button>');
};
function board(){
  const n=count();
  dialog('答题卡','<p class="desc">已答 '+n+' / '+N+' 题，点击题号可跳转。</p><div class="board">'+state.answers.map((a,i)=>
    '<button data-q="'+i+'" aria-label="第'+(i+1)+'题，'+(a>=0?'已答 '+letters[a]:'未答')+'" class="'+(i===state.q?'current ':'')+(a>=0?'filled':'')+'">'+num(i+1)+'<small>'+(a>=0?letters[a]:'—')+'</small></button>').join('')+'</div>'+
    '<button data-act="'+(n===N?'submit':'missing')+'" class="btn primary wide">'+(n===N?'交卷':'继续未答题')+'</button>');
}
function askSubmit(){
  if(count()!==N){board();return}
  dialog('确认交卷？','<p class="desc">10 道题已全部作答。交卷后将显示成绩和逐题解析，本次答案将不能修改。</p><div class="pair"><button class="btn secondary" data-act="dismiss">再检查一下</button><button class="btn primary" data-act="finish">确认交卷</button></div>');
}
function askReset(){
  dialog('重新考试？','<p class="desc">重新开始会清除本次成绩和答题记录。</p><div class="pair"><button class="btn secondary" data-act="dismiss">保留成绩</button><button class="btn primary" data-act="reset">重新考试</button></div>');
}
body.onclick=e=>{
  const b=e.target.closest('button'); if(!b)return;
  if(b.dataset.q!==undefined){modal.close();go(+b.dataset.q);return}
  const a=b.dataset.act;
  if(a==='submit'){askSubmit();return}
  modal.close();
  if(a==='reset'){state=fresh();go(0)}
  if(a==='missing')go(state.answers.indexOf(-1));
  if(a==='finish'&&count()===N){state.done=true;save();ping(true);render(true)}
};
function go(i){
  if(i<0||i>=N)return;
  state.q=i;save();render(true);
}
function progress(){
  const bars=$('#progress');
  bars.setAttribute('aria-label','已答 '+count()+' 题，共 10 题');
  bars.innerHTML=state.answers.map((a,i)=>'<span class="'+(a>=0?'answered':i===state.q?'here':'')+'"></span>').join('');
}
function render(focus=false){
  if(state.done)results();else exam();
  if(focus){
    $('#status').textContent='';
    const title=sheet.querySelector('h2');title.focus({preventScroll:true});
    const top=$('#paper').getBoundingClientRect().top;
    if(top<0||state.done||(state.q===0&&count()===0))window.scrollTo({top:0,behavior:'instant'});
  }
}
function exam(){
  const i=state.q, q=questions[i], a=state.answers[i];
  sheet.innerHTML='<div class="topline"><div class="counter"><strong>'+num(i+1)+'</strong><span class="slash">/</span><span>10</span><b>单选题</b></div><div id="progress" role="img"></div></div>'+
  '<h2 tabindex="-1" id="prompt">'+q.title+'</h2>'+
  (q.note?'<p class="note">'+q.note+'</p>':'')+(q.hand?'<div class="given">'+hand(q.hand)+'</div>':'')+
  '<div class="choices '+(q.cards?'picture':q.groups?'combos':'textual')+'" role="radiogroup" aria-labelledby="prompt">'+
  q.choices.map((v,j)=>'<label class="opt"><input type="radio" name="answer" aria-label="'+letters[j]+'，'+v+'" value="'+j+'" '+(a===j?'checked':'')+'><span class="letter">'+letters[j]+'</span>'+
  (q.cards?draw(q.cards[j]):q.groups?hand(q.groups[j]):'<span class="option-text">'+v+'</span>')+'<span class="tick">'+icon('check')+'</span></label>').join('')+'</div>';
  progress();
  sheet.onchange=e=>{
    const value=+e.target.value;
    if(e.target.name!=='answer'||state.done)return;
    state.answers[i]=value;save();progress();ping();updateNext();
    $('#status').textContent='第 '+(i+1)+' 题选择了 '+letters[value]+'，已答 '+count()+' 题';
  };
  actions.innerHTML='<button class="btn secondary" id="prev" '+(!i?'disabled':'')+'>上一题</button><button id="navcard">'+icon('grid')+'答题卡</button><button class="btn primary" id="next"></button>';
  $('#prev').onclick=()=>go(i-1);$('#navcard').onclick=board;updateNext();
}
function updateNext(){
  const b=$('#next');
  if(state.q===N-1 || count()===N){
    b.textContent=count()===N?'交卷':'查看未答题';b.onclick=askSubmit;
  }else{b.textContent='下一题';b.onclick=()=>go(state.q+1)}
}
function results(){
  const correct=questions.map((q,i)=>q.key===state.answers[i]);
  const n=correct.filter(Boolean).length;
  const passed=n>=8;
  sheet.innerHTML='<div class="result-head"><div><span class="eyebrow">掼蛋水平测试成绩</span><h2 tabindex="-1">'+(n===10?'满分通过，牌技不凡！':passed?'恭喜通过入社考试！':'还差 '+(80-n*10)+' 分通过')+'</h2><p>答对 '+n+' 题 · 答错 '+(N-n)+' 题</p></div><div class="score">'+n*10+'<small> 分</small></div></div><div class="review-top"><h3>逐题解析</h3><button id="all">全部展开</button></div><div id="reviews">'+
  questions.map((q,i)=>{
    const a=state.answers[i];
    return '<details '+(!correct[i]?'open':'')+'><summary><span class="qnum">'+num(i+1)+'</span><b>'+q.label+'</b><span class="verdict '+(correct[i]?'ok':'err')+'">'+(correct[i]?'正确':'错误')+'</span></summary><div class="analysis"><h4>'+q.title+'</h4>'+
    (q.note?'<p>'+q.note+'</p>':'')+(q.hand?'<div class="given">'+hand(q.hand)+'</div>':'')+
    '<div class="review-options">'+q.choices.map((v,j)=>'<span class="'+(j===q.key?'ok':a===j?'err':'')+'">'+letters[j]+'. '+v+(a===j?'（你的选择）':'')+'</span>').join('')+'</div>'+
    '<p><strong>正确答案 '+letters[q.key]+'。</strong>'+q.why+'</p></div></details>';
  }).join('')+'</div>';
  const details=[...document.querySelectorAll('details')];
  const all=$('#all');
  const update=()=>all.textContent=details.every(d=>d.open)?'全部收起':'全部展开';
  details.forEach(d=>d.ontoggle=update);update();
  all.onclick=()=>{const expand=details.some(d=>!d.open);details.forEach(d=>d.open=expand);update()};
  actions.innerHTML='<button id="retry" class="btn primary">'+icon('again')+'重新考试</button>';
  $('#retry').onclick=askReset;
}
updateSound();render();
