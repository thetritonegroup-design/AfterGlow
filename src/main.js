(function(){
  "use strict";
  var $=function(s){return document.querySelector(s);};
  var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s));};

  // heat 1..5 ; escalation maps roll position -> target heat band
  var ACTS=[
    // ============ HEAT 1 — sweet, mostly clothed, teasing ============
    {h:1,x:"Kiss them somewhere they don't expect"},
    {h:1,x:"Give a slow neck and shoulder massage"},
    {h:1,x:"Whisper exactly what you want to do to them later"},
    {h:1,x:"Trace your fingertips slowly down their spine"},
    {h:1,x:"Kiss slowly up the side of their neck"},
    {h:1,x:"Run your hands through their hair and pull gently"},
    {h:1,x:"Undress one item of their clothing — your pick"},
    {h:1,x:"Kiss along their collarbone"},
    {h:1,x:"Nibble and kiss their earlobe"},
    {h:1,x:"Hold eye contact and kiss them deeply"},
    {h:1,x:"Slow dance against them, no music needed"},
    {h:1,x:"Kiss from their wrist all the way up to their shoulder"},
    {h:1,x:"Blindfold them and tease them with light touches"},
    {h:1,x:"Trail kisses across their lower back"},
    {h:1,x:"Lightly scratch your nails down their chest"},
    {h:1,x:"Kiss their hipbones and nowhere else"},
    {h:1,x:"Trace your lips along their jaw without kissing"},
    {h:1,x:"Press up behind them and kiss the back of their neck"},
    {h:1,x:"Read them one filthy thing you want, then kiss them"},
    {h:1,x:"Cup their face and kiss them like it's the first time"},
    {h:1,x:"Sit them down and slowly take off their shoes and socks"},
    {h:1,x:"Trace shapes on their bare skin and make them guess"},
    {h:1,x:"Kiss each of their fingers, slowly"},
    {h:1,x:"Lean in close and breathe against their ear without touching"},
    {h:1,x:"Gently bite their bottom lip while you kiss"},
    {h:1,x:"Massage their hands and wrists"},
    {h:1,x:"Pull them onto your lap and just hold them, kissing slowly"},
    {h:1,x:"Trail a single fingertip from their throat to their navel"},
    {h:1,x:"Kiss the corner of their mouth, then make them wait"},
    {h:1,x:"Whisper three things you find irresistible about their body"},
    {h:1,x:"Rest your hand on their thigh and kiss them slow"},
    {h:1,x:"Brush their hair aside and kiss the nape of their neck"},
    {h:1,x:"Run your nails lightly up the inside of their arm"},
    {h:1,x:"Slowly unbutton their shirt, kissing each new bit of skin"},
    {h:1,x:"Tilt their chin up and kiss down their throat"},
    {h:1,x:"Press your palm flat against their chest and feel them breathe"},
    {h:1,x:"Trace your lips just above their waistband, then stop"},

    // ============ HEAT 2 — heating up, light touch over/under clothes ============
    {h:2,x:"Kiss your way slowly down their stomach"},
    {h:2,x:"Tease them with your lips just above the waistline"},
    {h:2,x:"Massage their inner thighs, slowly moving up"},
    {h:2,x:"Kiss and tease their chest"},
    {h:2,x:"Drag your nails lightly down their back"},
    {h:2,x:"Bite and kiss their shoulders and neck"},
    {h:2,x:"Tease them through their underwear"},
    {h:2,x:"Suck and kiss their fingertips, one by one"},
    {h:2,x:"Straddle their lap and grind slowly"},
    {h:2,x:"Kiss the backs of their knees and up their thighs"},
    {h:2,x:"Pin their hands above their head and tease them"},
    {h:2,x:"Suck their toes while looking up at them"},
    {h:2,x:"Lick and kiss along the arch of their foot"},
    {h:2,x:"Kiss everywhere except where they want it most"},
    {h:2,x:"Slowly strip for them — no touching allowed"},
    {h:2,x:"Tease their nipples with your tongue"},
    {h:2,x:"Grind against their thigh, still half-dressed"},
    {h:2,x:"Trace your tongue from their navel down, then stop short"},
    {h:2,x:"Kiss the insides of their wrists and palms"},
    {h:2,x:"Run an ice cube over their chest and stomach"},
    {h:2,x:"Massage oil into their whole body, then lower"},
    {h:2,x:"Lay them on their stomach and kiss down their spine"},
    {h:2,x:"Tease the waistband of their underwear with your teeth"},
    {h:2,x:"Press your hips against them and move, slow and deliberate"},
    {h:2,x:"Kiss along their ribs and down to their hip"},
    {h:2,x:"Run your hands everywhere but keep your mouth on their neck"},
    {h:2,x:"Have them lie still while you explore them with your mouth"},
    {h:2,x:"Lightly drag your teeth along their inner thigh"},
    {h:2,x:"Palm them through their clothes until they push into your hand"},
    {h:2,x:"Kiss the soft spot behind their knee and work upward"},
    {h:2,x:"Trace your tongue around their nipple without quite touching it"},
    {h:2,x:"Suck a slow mark onto their neck or thigh"},
    {h:2,x:"Pull their hips back against you and grind"},
    {h:2,x:"Tease the inside of their thigh with your fingertips, almost there"},
    {h:2,x:"Kiss down their stomach and stop right at the waistband"},
    {h:2,x:"Take their hand and show them exactly where you want to be touched"},
    {h:2,x:"Lick a slow line up the side of their neck to their ear"},
    {h:2,x:"Run warm hands up under their shirt, slowly"},
    {h:2,x:"Have them sit on the edge and kiss up from their knees"},
    {h:2,x:"Trace a fingertip along the seam of their underwear"},
    {h:2,x:"Press them against you and slow-grind until they're breathing hard"},

    // ============ HEAT 3 — direct, hands & mouth ============
    {h:3,x:"Use your hands to pleasure them"},
    {h:3,x:"Go down on your partner"},
    {h:3,x:"Grind against them with nothing in the way"},
    {h:3,x:"Use your mouth wherever they want it most"},
    {h:3,x:"Tease them right to the edge, then stop"},
    {h:3,x:"Lie back and let them ride your face"},
    {h:3,x:"Stroke and tease them while kissing their neck"},
    {h:3,x:"Worship their body from the neck all the way down"},
    {h:3,x:"Give oral, slow and teasing — no rushing to finish"},
    {h:3,x:"Use your hand and mouth together on them"},
    {h:3,x:"Have them stand while you kneel and use your mouth"},
    {h:3,x:"Lay them back, spread their legs, and take your time"},
    {h:3,x:"Tease their entrance with your fingers, slowly"},
    {h:3,x:"Two-finger tease while you kiss them deeply"},
    {h:3,x:"Suck them while holding eye contact the whole time"},
    {h:3,x:"Let them guide your head exactly where they want it"},
    {h:3,x:"Press them to the bed and grind until they're desperate"},
    {h:3,x:"Use only your tongue, everywhere, for as long as it lasts"},
    {h:3,x:"Trace your tongue slow enough to drive them mad"},
    {h:3,x:"Go down on them with their legs over your shoulders"},
    {h:3,x:"Use your fingers and watch their face the whole time"},
    {h:3,x:"Tease them with your tongue, then add your fingers"},
    {h:3,x:"Lick slow circles exactly where they're most sensitive"},
    {h:3,x:"Have them sit on the edge and use your mouth on them"},
    {h:3,x:"Stroke them slowly while they tell you what they want"},
    {h:3,x:"Bring them close with your hand, stop, then start again"},
    {h:3,x:"Kneel between their legs and don't stop until they're shaking"},
    {h:3,x:"Use your mouth on them while your hands roam everywhere"},
    {h:3,x:"Have them grind against your mouth at their own pace"},
    {h:3,x:"Finger them slowly while sucking on their neck"},
    {h:3,x:"Lick them from behind while they're bent forward"},
    {h:3,x:"Edge them with your hand until they're begging"},
    {h:3,x:"Take them in your mouth deep and slow, no hands"},
    {h:3,x:"Spread them open and tease with just the tip of your tongue"},
    {h:3,x:"Press two fingers in and curl them while you kiss them"},
    {h:3,x:"Use your mouth and a free hand at the same time"},
    {h:3,x:"Have them lie back and lift their hips into your mouth"},

    // ============ HEAT 4 — positions, full sex ============
    {h:4,x:"Take them in missionary, slow and deep"},
    {h:4,x:"Bend them over — doggy style"},
    {h:4,x:"Let them ride you on top, their pace"},
    {h:4,x:"Spoon them from behind and don't hold back"},
    {h:4,x:"Sit them on top facing you, chest to chest"},
    {h:4,x:"Pin them down and take the lead"},
    {h:4,x:"Stand them against the wall and lift them"},
    {h:4,x:"Edge them, then finish them with your mouth"},
    {h:4,x:"Have them on their knees, you behind them"},
    {h:4,x:"Reverse cowgirl — let them set the rhythm"},
    {h:4,x:"Take them at the edge of the bed, you standing"},
    {h:4,x:"Give them a rim job while they're on all fours"},
    {h:4,x:"Lick them from behind, slow and filthy"},
    {h:4,x:"Bend them over a surface and take them there"},
    {h:4,x:"Have them ride your thigh, then take over"},
    {h:4,x:"Legs over your shoulders, deep and steady"},
    {h:4,x:"Take them on their side while you kiss their neck"},
    {h:4,x:"69 — both at once, no winner"},
    {h:4,x:"Tie their hands and pleasure them however you like"},
    {h:4,x:"Have them face down, hips up, and go slow"},
    {h:4,x:"Take them in the shower with the water running"},
    {h:4,x:"Have them sit on your face while they lean over you"},
    {h:4,x:"Pull them into your lap and let them ride you sitting up"},
    {h:4,x:"Take them slow in missionary, foreheads touching"},
    {h:4,x:"Have them on hands and knees and tease before going in"},
    {h:4,x:"Lift one of their legs and take them standing"},
    {h:4,x:"Let them face the headboard and ride you from above"},
    {h:4,x:"Take them bent over the edge of the bed, hands gripping it"},
    {h:4,x:"Have them straddle you on a chair"},
    {h:4,x:"Press their knees to their chest and go deep"},
    {h:4,x:"Take them from behind while reaching around to tease them"},
    {h:4,x:"Have them ride you while you hold their hips down"},
    {h:4,x:"Flip them onto their stomach and slide in slow"},
    {h:4,x:"Take them slow against the headboard, both kneeling"},
    {h:4,x:"Have them lie at the edge while you stand and set the pace"},
    {h:4,x:"Eat them out from behind, then slide in"},
    {h:4,x:"Pin their wrists and rock into them slowly"},
    {h:4,x:"Let them ride you backwards, hands on your thighs"},
    {h:4,x:"Take them on the couch, one knee up"},
    {h:4,x:"Hold them close and grind deep without pulling out"},

    // ============ HEAT 5 — most intense / they choose ============
    {h:5,x:"Doggy style — grip their hips and go hard"},
    {h:5,x:"Their favourite position, their pace, no limits"},
    {h:5,x:"Pin them down and don't stop until they're done"},
    {h:5,x:"Switch between two positions without stopping"},
    {h:5,x:"Make them finish however they beg you to"},
    {h:5,x:"Take full control and use them how they want"},
    {h:5,x:"Edge them three times before you let them finish"},
    {h:5,x:"Pull their hair and take them from behind"},
    {h:5,x:"Have them ride you hard while you hold them close"},
    {h:5,x:"Flip them over mid-way and keep going"},
    {h:5,x:"Against the wall, legs wrapped around you"},
    {h:5,x:"Rim them, then take them from behind"},
    {h:5,x:"Hold their wrists down and set a relentless pace"},
    {h:5,x:"Take them however you've both been wanting all night"},
    {h:5,x:"Let them ride you facing away, hands on their hips"},
    {h:5,x:"Three positions, your choice — don't stop between them"},
    {h:5,x:"Finish where they ask you to"},
    {h:5,x:"Give and receive at the same time until you both break"},
    {h:5,x:"Don't let them finish until they say please"},
    {h:5,x:"Take them hard and fast, then slow right down to torture them"},
    {h:5,x:"Bend them over and don't let up until they're done"},
    {h:5,x:"Have them on top, then flip and pin them without slowing"},
    {h:5,x:"Edge them with your mouth, then take them rough"},
    {h:5,x:"Drive into them deep while they grip the sheets"},
    {h:5,x:"Make them come once with your mouth, then again your way"},
    {h:5,x:"Take them against the wall, then carry them to the bed without stopping"},
    {h:5,x:"Hold them by the hips and set the pace they can't control"},
    {h:5,x:"Let them ride you until they're close, then take over and finish it"},
    {h:5,x:"Pin them face down and go deep and slow until they beg for more"},
    {h:5,x:"Have them beg for it before you give them what they want"},
    {h:5,x:"Two of their favourite things back to back, no break"},
    {h:5,x:"Take them every way you can in the time on the clock"}
  ];

  var STYLES=[
    // heat 1
    {h:1,x:"gently"},{h:1,x:"slowly"},{h:1,x:"teasingly"},{h:1,x:"tenderly"},
    {h:1,x:"barely touching"},{h:1,x:"playfully"},{h:1,x:"feather-light"},
    {h:1,x:"with a wicked smile"},{h:1,x:"taking your sweet time"},
    // heat 2
    {h:2,x:"with intent"},{h:2,x:"painfully slowly"},{h:2,x:"holding eye contact the whole time"},
    {h:2,x:"warm and unhurried"},{h:2,x:"hands only — no rushing"},{h:2,x:"with a little bite"},
    {h:2,x:"on your knees"},{h:2,x:"whispering filth in their ear"},{h:2,x:"blindfolded — them or you"},
    {h:2,x:"making them stay completely still"},
    // heat 3
    {h:3,x:"a lot rougher"},{h:3,x:"like you mean it"},{h:3,x:"switching pace to keep them guessing"},
    {h:3,x:"without breaking eye contact"},{h:3,x:"deep and steady"},{h:3,x:"while they beg for more"},
    {h:3,x:"with their hands pinned down"},{h:3,x:"slow then sudden, over and over"},
    {h:3,x:"telling them exactly what to do"},
    // heat 4
    {h:4,x:"as hard as they can take"},{h:4,x:"relentlessly"},{h:4,x:"however they're begging for it"},
    {h:4,x:"with their hair in your fist"},{h:4,x:"making them ask for it first"},
    {h:4,x:"face to face, foreheads touching"},{h:4,x:"taking total control"},
    // heat 5
    {h:5,x:"with everything you've got"},{h:5,x:"until they can't take any more"},{h:5,x:"no mercy"},
    {h:5,x:"until they're shaking"},{h:5,x:"making them earn every second"}
  ];

  var S={
    names:["Partner A","Partner B"],
    rollsEach:3,
    durMode:"fixed", fixedSec:30,
    player:0,
    turnIndex:[0,0],
    current:{act:null,style:null,dur:null},
    recent:[],
    tLeft:0,tTotal:0,tHandle:null,tRunning:false
  };
  var C=2*Math.PI*82;
  $("#prog").style.strokeDasharray=C; $("#prog").style.strokeDashoffset=C;

  var pick=function(a){return a[Math.floor(Math.random()*a.length)];};
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v));};

  function targetHeat(){
    if(S.durMode==="surprise") return pick([1,2,3,4,5]);
    var n=S.rollsEach, i=S.turnIndex[S.player];
    if(n<=1) return 3;
    return clamp(Math.round(1 + (i/(n-1))*4), 1, 5);
  }
  function nearHeat(arr,target,avoid){
    var band=arr.filter(function(o){return o.h===target;});
    if(!band.length)band=arr.filter(function(o){return Math.abs(o.h-target)===1;});
    if(!band.length)band=arr;
    if(avoid){var f=band.filter(function(o){return avoid.indexOf(o.x)===-1;});if(f.length)band=f;}
    return pick(band);
  }

  function rollDurSec(){return pick([30,45,60,90,120,180,240,300,420,600]);}
  function durLabel(sec){
    if(sec%60===0)return (sec/60)+" min";
    if(sec<60)return sec+" sec";
    return Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0")+" min";
  }
  function nextDur(){
    if(S.durMode==="fixed")return {sec:S.fixedSec,label:durLabel(S.fixedSec)};
    var sec=rollDurSec();return {sec:sec,label:durLabel(sec)};
  }

  var rollsCap=function(n){
    if(n<=2) return "quick & hot";
    if(n<=4) return "a real build";
    if(n<=7) return "the long way";
    if(n<=12) return "a long, slow burn";
    return "all night";
  };
  var rollsSlider=$("#rolls-slider");
  function syncSlider(){
    var n=+rollsSlider.value; S.rollsEach=n;
    $("#rolls-val").textContent=n;
    $("#rolls-cap").textContent="rolls each · "+rollsCap(n);
    var pct=((n-1)/(20-1))*100;
    rollsSlider.style.setProperty("--fill", pct+"%");
  }
  rollsSlider.addEventListener("input",syncSlider);
  syncSlider();
  $$("#durmode button").forEach(function(b){b.addEventListener("click",function(){
    $$("#durmode button").forEach(function(x){x.setAttribute("aria-pressed","false");});
    b.setAttribute("aria-pressed","true");
    S.durMode=b.dataset.mode;
    if(S.durMode==="fixed")S.fixedSec=+b.dataset.sec;
  });});

  var show=function(id){$$(".screen").forEach(function(s){s.classList.add("hidden");});$(id).classList.remove("hidden");window.scrollTo(0,0);};
  $("#go-setup").addEventListener("click",function(){show("#s-setup");});
  $("#back-intro").addEventListener("click",function(){show("#s-intro");});
  $("#start-game").addEventListener("click",function(){
    S.names=[$("#p1").value.trim()||"Partner A",$("#p2").value.trim()||"Partner B"];
    S.player=0;S.turnIndex=[0,0];S.recent=[];
    $("#roll-tot").textContent=S.rollsEach;
    resetForRoll(); paintTurn(); show("#s-game");
  });

  function paintTurn(){
    $("#turn-name").textContent=S.names[S.player];
    $("#roll-i").textContent=S.turnIndex[S.player]+1;
    $("#roll-tot").textContent=S.rollsEach;
    var frac=S.rollsEach<=1?1:(S.turnIndex[S.player])/(S.rollsEach-1);
    $("#heat-bar").style.width=(clamp(frac,0,1)*100)+"%";
  }
  function resetForRoll(){
    $$(".die").forEach(function(d){d.classList.remove("lit","act","dur");d.querySelector(".face").textContent="·";});
    $("#prompt").classList.remove("show"); $("#prompt").innerHTML="";
    $("#cta-roll").classList.remove("hidden");
    $("#timer-wrap").classList.remove("show");
    stopTimer(true);
  }

  function chooseAll(){
    var th=targetHeat();
    var a=nearHeat(ACTS,th,S.recent);
    S.recent.push(a.x); if(S.recent.length>4)S.recent.shift();
    S.current.act=a;
    S.current.style=nearHeat(STYLES,th);
    S.current.dur=nextDur();
  }
  function chooseOne(slot){
    var th=targetHeat();
    if(slot==="act"){var a=nearHeat(ACTS,th,S.recent);S.recent.push(a.x);if(S.recent.length>4)S.recent.shift();S.current.act=a;}
    if(slot==="style")S.current.style=nearHeat(STYLES,th);
    if(slot==="dur")S.current.dur=nextDur();
  }

  function dieEl(slot){return $('.die[data-slot="'+slot+'"]');}
  function faceText(slot){
    if(slot==="act")return S.current.act.x;
    if(slot==="style")return S.current.style.x;
    return S.current.dur.label;
  }
  function animateDice(slots,done){
    var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
    slots.forEach(function(s){var d=dieEl(s);d.classList.remove("lit","act","dur","settle");d.classList.add("rolling");});
    setTimeout(function(){
      slots.forEach(function(s,i){setTimeout(function(){
        var d=dieEl(s);d.classList.remove("rolling");
        d.querySelector(".face").textContent=faceText(s);
        d.classList.add("settle","lit");
        if(s==="act")d.classList.add("act");
        if(s==="dur")d.classList.add("dur");
      }, reduce?0:i*150);});
      setTimeout(done, reduce?20:slots.length*150+200);
    }, reduce?60:560);
  }

  function revealPrompt(){
    var a=S.current.act, st=S.current.style, du=S.current.dur;
    $("#prompt").innerHTML=a.x+' <span class="em">'+st.x+'</span><br>for <span class="em">'+du.label+'</span>';
    $("#prompt").classList.add("show");
    $("#cta-roll").classList.add("hidden");
    armTimerUI();
  }

  $("#roll").addEventListener("click",function(){ if(S.tRunning)return; chooseAll(); animateDice(["act","style","dur"],revealPrompt); });
  $$(".reroll").forEach(function(b){b.addEventListener("click",function(e){
    e.stopPropagation(); if(S.tRunning)return;
    chooseOne(b.dataset.r); animateDice([b.dataset.r],revealPrompt);
  });});

  function fmt(s){return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");}
  function setRing(frac){$("#prog").style.strokeDashoffset=C*(1-clamp(frac,0,1));}
  function armTimerUI(){
    stopTimer(true);$("#ring").classList.remove("done");
    $("#timer-wrap").classList.add("show");
    var sec=Math.min(S.current.dur.sec,600);
    S.tTotal=sec;S.tLeft=sec;
    $("#t-read").textContent=fmt(sec);$("#t-sub").textContent="ready";
    setRing(1);$("#t-toggle").textContent="Start";
  }
  function tick(){S.tLeft--;$("#t-read").textContent=fmt(Math.max(S.tLeft,0));setRing(S.tLeft/S.tTotal);if(S.tLeft<=0)finishTimer();}
  function startTimer(){S.tRunning=true;$("#t-sub").textContent="go";$("#t-toggle").textContent="Pause";S.tHandle=setInterval(tick,1000);}
  function pauseTimer(){S.tRunning=false;clearInterval(S.tHandle);$("#t-sub").textContent="paused";$("#t-toggle").textContent="Resume";}
  function stopTimer(silent){clearInterval(S.tHandle);S.tRunning=false;if(!silent)$("#t-toggle").textContent="Start";}
  function finishTimer(){clearInterval(S.tHandle);S.tRunning=false;setRing(1);$("#ring").classList.add("done");
    $("#t-read").textContent="0:00";$("#t-sub").textContent="time's up";$("#t-toggle").textContent="Start";buzz();openNext();}
  $("#t-toggle").addEventListener("click",function(){
    var lbl=$("#t-toggle").textContent;
    if(S.tRunning)pauseTimer(); else if(lbl==="Resume"||lbl==="Start")startTimer();
  });
  $("#t-skip").addEventListener("click",function(){stopTimer(true);openNext();});
  function buzz(){if(navigator.vibrate)navigator.vibrate([90,60,90]);}

  function openNext(){
    S.turnIndex[S.player]++;
    var nextP=(S.player+1)%2;
    if(S.turnIndex[0]>=S.rollsEach && S.turnIndex[1]>=S.rollsEach){
      $("#done-modal").classList.remove("hidden"); return;
    }
    $("#next-title").textContent="Time's up";
    $("#next-sub").textContent="Nicely done, "+S.names[S.player]+".";
    if(S.turnIndex[nextP]>=S.rollsEach) nextP=S.player;
    $("#next-name").textContent=S.names[nextP];
    $("#next-modal").classList.remove("hidden");
  }
  $("#next-go").addEventListener("click",function(){
    $("#next-modal").classList.add("hidden");
    var nextP=(S.player+1)%2;
    if(S.turnIndex[nextP]>=S.rollsEach) nextP=S.player;
    S.player=nextP;
    resetForRoll(); paintTurn();
  });
  $("#next-again").addEventListener("click",function(){
    S.turnIndex[S.player]--;
    $("#next-modal").classList.add("hidden");
    paintTurn(); armTimerUI();
  });

  $("#again-go").addEventListener("click",function(){
    $("#done-modal").classList.add("hidden");
    S.player=0;S.turnIndex=[0,0];S.recent=[];
    resetForRoll(); paintTurn();
  });
  $("#done-home").addEventListener("click",function(){$("#done-modal").classList.add("hidden");show("#s-intro");});

  $("#end-game").addEventListener("click",function(){stopTimer(true);$("#next-modal").classList.add("hidden");show("#s-intro");});
  document.addEventListener("visibilitychange",function(){if(document.hidden&&S.tRunning)pauseTimer();});
})();
