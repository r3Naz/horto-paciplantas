(function(){
"use strict";
var d=document,q=function(s,e){return (e||d).querySelector(s)},qa=function(s,e){return Array.prototype.slice.call((e||d).querySelectorAll(s))};
d.documentElement.classList.add("js");
var m=q(".menu"),t=q(".topo");
function fecha(){t.classList.remove("aberto");m.setAttribute("aria-expanded","false");m.textContent="Menu"}
m.addEventListener("click",function(){if(t.classList.contains("aberto"))return fecha();t.classList.add("aberto");m.setAttribute("aria-expanded","true");m.textContent="Fechar"});
d.addEventListener("keydown",function(e){if(e.key==="Escape"&&t.classList.contains("aberto")){fecha();m.focus()}});
var h=new Date();
qa(".hor tr").forEach(function(r){if(+r.dataset.d===h.getDay())r.className="hoje"});
qa(".ano li").forEach(function(l){if(l.dataset.m.split(",").indexOf(String(h.getMonth()+1))>-1)l.className="agora"});
qa(".ano .agora").reverse().forEach(function(l){l.parentNode.insertBefore(l,l.parentNode.firstChild)});
var f=q("#pedido");
if(f){
 var s=new URLSearchParams(location.search).get("servico");
 if(s&&qa("option",f.servico).some(function(o){return o.value===s}))f.servico.value=s;
 var erro=function(c,x){q("#e-"+c.id).textContent=x;if(x)c.setAttribute("aria-invalid","true");else c.removeAttribute("aria-invalid");return !x};
 var ver={nome:function(){return erro(f.nome,f.nome.value.trim()?"":"Escreva o seu nome.")},
  tel:function(){return erro(f.tel,f.tel.value.replace(/\D/g,"").length>=9?"":"Escreva um número com 9 algarismos.")},
  servico:function(){return erro(f.servico,f.servico.value?"":"Escolha uma opção.")}},ks=Object.keys(ver);
 ks.forEach(function(k){f[k].addEventListener("change",ver[k])});
 f.addEventListener("submit",function(e){e.preventDefault();
  var mau=ks.filter(function(k){return !ver[k]()});if(mau.length){f[mau[0]].focus();return}
  var sv=f.servico.selectedOptions[0].text,l=["Bom dia,","","Chamo-me "+f.nome.value.trim()+" e escrevo a partir do vosso site.","","Pedido: "+sv,"Telefone: "+f.tel.value.trim()];
  if(f.local.value.trim())l.push("Localidade: "+f.local.value.trim());
  if(f.msg.value.trim())l.push("",f.msg.value.trim());
  var txt=l.join("\r\n"),ok=q(".ok",f);
  ok.textContent="Se o email não abriu, copie o texto e envie para paciplantas@sapo.pt, ou ligue 255 724 460.";
  var b=d.createElement("button");b.type="button";b.textContent="Copiar texto";b.addEventListener("click",function(){navigator.clipboard.writeText(txt).then(function(){b.textContent="Copiado"},function(){b.textContent="Não foi possível copiar"})});
  ok.appendChild(d.createElement("br"));ok.appendChild(b);
  location.href="mailto:paciplantas@sapo.pt?subject="+encodeURIComponent("Pedido pelo site: "+sv)+"&body="+encodeURIComponent(txt);
 });
}
var vm=q("#vermapa");
if(vm)vm.addEventListener("click",function(){var i=d.createElement("iframe");i.title="Mapa: Horto Paciplantas";i.src="https://www.google.com/maps?q=Paciplantas,+Avenida+25+de+Abril+1059,+4560-126+Galegos,+Penafiel&hl=pt-PT&z=15&output=embed";var p=q(".mapa");p.textContent="";p.appendChild(i)});
})();
