(function(){var $=function(s){return document.querySelector(s)},cat='all',lv=0,LV=['','やさしい','ふつう','むずかしい'];
function catName(k){var c=PCAT.filter(function(x){return x[0]===k})[0];return c?c[1]:''}
function render(){var L=POSES.filter(function(p){return (cat==='all'||p[3]===cat)&&(!lv||p[4]===lv)});
 $('#agrid').innerHTML=L.map(function(p){return '<button class="ac" data-p="'+p[0]+'">'+poseSVG(p,120)+'<b>'+p[1]+'</b><small>'+p[2]+'</small><em>'+catName(p[3])+'・'+LV[p[4]]+'</em></button>'}).join('')}
function chips(){ $('#acat').innerHTML='<button class="chip'+(cat==='all'?' on':'')+'" data-c="all">すべて</button>'+PCAT.map(function(c){return '<button class="chip'+(cat===c[0]?' on':'')+'" data-c="'+c[0]+'">'+c[1]+'</button>'}).join('');
 $('#alv').innerHTML=[0,1,2,3].map(function(i){return '<button class="chip'+(lv===i?' on':'')+'" data-l="'+i+'">'+(i?LV[i]:'むずかしさ:すべて')+'</button>'}).join('')}
document.addEventListener('DOMContentLoaded',function(){
 $('#aheroart').innerHTML=poseSVG(POSES[1],300);chips();render();
 $('#acat').onclick=function(e){var b=e.target.closest('[data-c]');if(b){cat=b.dataset.c;chips();render()}};
 $('#alv').onclick=function(e){var b=e.target.closest('[data-l]');if(b){lv=+b.dataset.l;chips();render()}};
 $('#agrid').onclick=function(e){var b=e.target.closest('.ac');if(!b)return;var p=POSES.filter(function(x){return x[0]===b.dataset.p})[0];
  $('#adlgb').innerHTML='<div class="ah">'+poseSVG(p,150)+'<div><p class="en">'+p[2]+'</p><h2>'+p[1]+'</h2><p class="zs">'+catName(p[3])+'・'+LV[p[4]]+'</p></div></div><p>'+p[6]+'</p><b>やり方</b><ol>'+p[7].map(function(s){return '<li>'+s+'</li>'}).join('')+'</ol><div class="af"><b>伝えられている効果</b>'+p[8]+'</div><div class="af"><b>気をつけること</b>'+p[9]+'</div><p><a class="lk" href="../yogaday/">毎日のヨガ・ガイドで練習する →</a></p>';
  $('#adlg').showModal()};
 $('#adlgx').onclick=function(){$('#adlg').close()};$('#adlg').addEventListener('click',function(e){if(e.target===$('#adlg'))$('#adlg').close()});
});})();
