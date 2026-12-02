document.documentElement.classList.add('js');
// nunca deixar uma palavra sozinha na última linha
document.querySelectorAll('h1,h2,h3,p,summary,.card p,.lines span,h1 em,h2 em').forEach(function(el){
  var n=el.lastChild;
  while(n&&n.nodeType===1&&(n.tagName==='SPAN'&&n.getAttribute('aria-hidden'))) n=n.previousSibling;
  while(n&&n.nodeType===1) n=n.lastChild;
  if(n&&n.nodeType===3) n.textContent=n.textContent.replace(/\s+(\S{1,20})\s*$/,'\u00a0$1');
});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
var run=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('run',e.isIntersecting)})});
document.querySelectorAll('[data-mq],#orbs,#trail').forEach(function(el){run.observe(el)});
var top_=document.getElementById('top'),hero=document.getElementById('hero'),fl=document.getElementById('float'),foot=document.getElementById('foot');
function onScroll(){
  fl.classList.toggle('inicio',scrollY<200);
  top_.classList.toggle('on',hero.getBoundingClientRect().bottom<80);
  fl.classList.toggle('off',foot.getBoundingClientRect().top<innerHeight-60||(innerWidth<600&&scrollY<innerHeight*.8));
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
document.querySelector('#bubble button').addEventListener('click',function(){document.getElementById('bubble').hidden=true});
// cards avançam ao toque
var cards=document.querySelectorAll('.list .card,.orb,.mq .card,.serv li>a,#funciona .steps li,.tile');
cards.forEach(function(c){c.classList.add('pc');c.addEventListener('touchstart',function(){},{passive:true});
  c.addEventListener('click',function(){var on=c.classList.contains('pop');cards.forEach(function(o){o.classList.remove('pop')});if(!on&&matchMedia('(hover:none)').matches)c.classList.add('pop')})});
document.addEventListener('click',function(e){if(!e.target.closest('.pc'))cards.forEach(function(o){o.classList.remove('pop')})});
