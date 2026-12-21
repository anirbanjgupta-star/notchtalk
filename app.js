(function(){
  var text=["Good evening, everyone.","Thank you for having me tonight.","I want to tell you a short story","about looking people in the eye","while reading every word I say.","It begins with a very small notch."];
  var box=document.getElementById("lines");
  var still=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lineEls=[],words=[],pos=0,first=0;
  function build(){
    box.textContent="";lineEls=[];words=[];
    text.forEach(function(t){
      var d=document.createElement("div");
      t.split(" ").forEach(function(w,i,a){
        var s=document.createElement("span");s.className="w";s.textContent=w+(i<a.length-1?" ":"");d.appendChild(s);words.push(s);
      });
      lineEls.push(d);
    });
  }
  function show(){
    box.textContent="";
    for(var i=first;i<first+3&&i<lineEls.length;i++)box.appendChild(lineEls[i]);
  }
  build();show();
  var panel=document.querySelector(".panel");
  var panel=document.querySelector(".panel");
  if(still){ for(var k=0;k<4;k++)words[k].className="w said"; panel.className+=" hover"; return; }
  var bounds=[];var c=0;text.forEach(function(t){c+=t.split(" ").length;bounds.push(c);});
  var mode="idle"; // idle, scroll, voice, pause
  function tick(){
    if(mode==="scroll"||mode==="voice"){
      if(pos<words.length){words[pos].className="w said";pos++;
        if(mode==="voice"&&pos<words.length)words[pos].className="w now";
        for(var l=0;l<bounds.length;l++){ if(pos===bounds[l]&&l+1>first+1&&first+3<lineEls.length){first++;show();} }
        setTimeout(tick,mode==="scroll"?330:(pos%4===0?560:240));
        return;
      }
      pos=0;first=0;build();show();
    }
    setTimeout(tick,200);
  }
  tick();
  var step=document.getElementById("step"),cur=panel.querySelector(".cur");
  function say(t){step.textContent=t;}
  var hintEl=panel.querySelector(".hint");
  function h(t){hintEl.textContent=t||"";hintEl.className="hint"+(t?" on":"");}
  function clearNow(){ if(words[pos])words[pos].className="w"; }
  function at(cls){cur.className.baseVal="cur show"+(cls?" "+cls:"");}
  function click(){var b=cur.className.baseVal;cur.className.baseVal=b+" click";setTimeout(function(){cur.className.baseVal=b;},160);}
  function set(cls,on){var has=(" "+panel.className+" ").indexOf(" "+cls+" ")>-1;if(on&&!has)panel.className+=" "+cls;if(!on&&has)panel.className=(" "+panel.className+" ").replace(" "+cls+" "," ").trim();}
  var plan=[
    [0,function(){h("");pos=0;first=0;build();show();set("gone",0);set("hover",0);set("mic",0);set("scrolling",0);mode="idle";cur.className.baseVal="cur";say("The prompter waits, still. Only a tiny dot shows the microphone.");}],
    [2600,function(){at("");set("hover",1);say("Move the mouse over it and three small buttons appear.");}],
    [4600,function(){at("at-scroll");h("Scroll");}],
    [5700,function(){h("Pause scrolling");click();set("scrolling",1);mode="scroll";say("Press the arrows for automatic scrolling. You can adjust the speed any time from the menu.");}],
    [10500,function(){h("Scroll");click();set("scrolling",0);mode="pause";say("Press again and the scrolling pauses where it is.");}],
    [13500,function(){at("at-mic");h("Talk");}],
    [14600,function(){h("Stop talking");click();set("mic",1);mode="voice";if(words[pos])words[pos].className="w now";say("Press the microphone and talk. It understands your speech and highlights each word as you say it.");}],
    [20500,function(){h("Talk");click();set("mic",0);mode="pause";clearNow();say("Press again and it stops listening.");}],
    [23500,function(){at("at-min");h("Minimize");}],
    [24600,function(){h("");click();say("Press the minus and the prompter minimizes.");setTimeout(function(){cur.className.baseVal="cur";set("gone",1);},300);}],
    [28800,function(){set("gone",0);set("hover",0);say("Ctrl Option H, or the menu bar icon, brings it back where you left off.");}],
    [31500,function(){}]
  ];
  function run(){var t=0;plan.forEach(function(p){t=p[0];setTimeout(p[1],p[0]);});setTimeout(run,t+500);}
  run();
})();

(function(){
  document.documentElement.className+=" js";
  var tabs=[].slice.call(document.querySelectorAll(".tab"));
  if(!tabs.length)return;
  function open(id,focus){
    var found=false;
    tabs.forEach(function(t){
      var on=t.getAttribute("aria-controls")===id; if(on)found=true;
      t.setAttribute("aria-selected",on?"true":"false");t.tabIndex=on?0:-1;
      document.getElementById(t.getAttribute("aria-controls")).hidden=!on;
      if(on){ if(focus)t.focus(); moveThumb(t); }
    });
    return found;
  }
  var thumb=document.querySelector(".tab-thumb");
  function moveThumb(t){ if(!thumb)return; thumb.style.left=t.offsetLeft+"px"; thumb.style.width=t.offsetWidth+"px"; var bar=t.parentNode; if(bar.scrollWidth>bar.clientWidth)bar.scrollLeft=t.offsetLeft-(bar.clientWidth-t.offsetWidth)/2; }
  window.addEventListener("resize",function(){ var s=document.querySelector(".tab[aria-selected=true]"); if(s)moveThumb(s); });
  tabs.forEach(function(t,i){
    t.addEventListener("click",function(){open(t.getAttribute("aria-controls"));history.replaceState(null,"","#"+t.getAttribute("aria-controls"));});
    t.addEventListener("keydown",function(e){
      var n=e.key==="ArrowRight"?i+1:e.key==="ArrowLeft"?i-1:e.key==="Home"?0:e.key==="End"?tabs.length-1:-1;
      if(n<0)return; e.preventDefault(); open(tabs[(n+tabs.length)%tabs.length].getAttribute("aria-controls"),true);
    });
  });
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){var s=document.querySelector(".tab[aria-selected=true]");if(s)moveThumb(s);});
  window.addEventListener("load",function(){var s=document.querySelector(".tab[aria-selected=true]");if(s)moveThumb(s);});
  var h=location.hash.slice(1);
  if(!open(h||tabs[0].getAttribute("aria-controls")))open(tabs[0].getAttribute("aria-controls"));
  window.addEventListener("hashchange",function(){open(location.hash.slice(1));});
})();
