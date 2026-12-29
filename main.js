var scale=1.5,/*try 2 or 3 or 4 or 5 or 10*/
cnv,ctx,w,h,player,camera,Game,interval,score=0,hscore=0,playerbg=0,s,angle=-Math.PI/4;
function yf(){
  getdata();
  document.getElementById("menu").setAttribute("hscore", "High Score: " + hscore);
  document.body.removeChild(document.getElementById("loading"));
  cnv=document.getElementById("cnv");
  ctx=cnv.getContext("2d");
  w=cnv.offsetWidth;
  h=cnv.offsetHeight;
  if(w>document.body.offsetWidth){
    w=document.body.offsetWidth;
  }
  if(h>document.body.offsetHeight){
    h=document.body.offsetHeight;
  }

  document.getElementById("menu").style="width:"+w+"px;height:"+h+"px;transform:translateX(-50%) translateY(-50%);";
  h = Math.max(h, 480);
  w = Math.max(w, 300);
  w*=scale;
  h*=scale;
  cnv.width=w;
  cnv.height=h;
  cnv.style="transform:translateX(-50%) translateY(-50%) scale("+(1/scale)+");";
  ctx.translate(w/2,h/2);
  ctx.rotate(angle)
  s=Math.sqrt(w*w+h*h);
  
  if (!Number.isSafeInteger(playerbg) || playerbg < 0 || playerbg > 5) playerbg = 0;
  player=new Player();
  fit();
  window.addEventListener("resize", fit);
  camera=new Camera();
  var menu={
    draw:function(){
      ctx.save()
      ctx.fillStyle="rgba(0,0,0,0.85)";
      if(Game.state==Game.states.START){
        ctx.rotate(-angle);
        ctx.fillRect(player.x-w/2,player.y-h/2,w,h);
      }else{

        ctx.fillRect(player.x-w,player.y-h,w*2,h*2);
      }
      ctx.restore()
    }
  };
  Game={
    map:[],
    speed:22,
    v:0,
    states:{PLAY:0,START:1,GAMEOVER:2},
    state:1,
    res:function(){
      clearInterval(interval);
      score=0;
      document.getElementById("menu").setAttribute("score",""+score);
      document.getElementById("msg1").innerText="Play";
      player.x-=camera.x;
      player.y-=camera.y;
      player.Particles=[];
      if(player.speedy==0){
        player.speedy=-player.speedx;
        player.speedx=0;
      }
      ctx.translate(camera.x,camera.y);
      camera.x=0;camera.y=0;
      this.map=[];
      generateMap(10);
      this.v=0;
      animate();
    },
    update:function(){
      player.update();
      camera.update();
      if(this.map[0].dir=="v"){
        if(this.map[0].y-this.map[0].t>player.y+h/2){
          this.map.shift();
          generateMap(1);
        }
      }else{
        if(this.map[0].y-this.map[0].w>player.y+h/2){
          this.map.shift();
          generateMap(1);
        }
      }

    },
    draw:function(){
      for(i=0;i<this.map.length;i++){
        this.map[i].update();
        this.map[i].draw();
      }
      if(this.state!=this.states.PLAY)
        menu.draw()
      if(this.state!=this.states.GAMEOVER)
        player.draw();
      else{
        for(p=0;p<player.Particles.length;p++){
        try{
          player.Particles[p].update();
          player.Particles[p].draw();
        }catch(e){}
        }
      }
    }
  };
  generateMap(10);
  
  cnv.onclick=function(){
    changedir()
  }
  onkeydown=function(event){
    if (event.code === "Space") {
      event.preventDefault();
      if (!event.repeat) changedir();
    }
  }
animate();
}

function animate(){
  if(interval) clearInterval(interval);
  interval=setInterval(function(){run()},Game.speed+Game.v);
}
function run(){
  ctx.clearRect(camera.x-s/2,camera.y-s/2,s,s);
  if(Game.state==Game.states.PLAY)
    Game.update();
  Game.draw();
}

/***Player***/
var Player=function(){
  this.x=0;
  this.y=0;
  this.r=25*scale;
  this.speedx=0;
  this.speedy=-Math.floor(this.r/3);
  this.bgs=["#0099ff","#00ff99","#ffcc00","#ff99cc","#ffffff","#b888ff"]; 
  this.clrs=["rgba(0,200,250,0.3)","rgba(0,250,200,0.3)","rgba(250,200,0,0.3)","rgba(250,150,200,0.3)","rgba(250,250,250,0.3)","rgba(184,136,255,0.3)"]; 
  this.bg=this.bgs[playerbg];
  this.clr=this.clrs[playerbg];
  this.p=new Path(0,0,0,0,"v",0,0);
  this.Particles=[];
};
Player.prototype.draw=function(){
  this.clr=this.clrs[playerbg];
  this.bg=this.bgs[playerbg];
  ctx.save();
  ctx.beginPath();
  ctx.shadowOffsetX=0;
  ctx.shadowOffsetY=0;
  ctx.shadowBlur=Math.random()*4*scale+4*scale;
  ctx.shadowColor=this.bg;
  ctx.fillStyle=this.bg;
  ctx.arc(this.x,this.y,this.r-this.p.linew/2,0,Math.PI*2);
  ctx.fill();
  ctx.restore();
  for(i=0;i<this.Particles.length;i++){
    this.Particles[i].update();
    this.Particles[i].draw();
  }
};
Player.prototype.update=function(){
  this.x+=this.speedx;
  this.y+=this.speedy;
  for(i=-3;i<3;i++){
    var bg=this.clr;
  if(this.speedy==0){
    this.Particles.push(new Particle(this.x,this.y+i*this.r/(20*scale),0,0,bg));
    //this.Particles.push(new Particle(this.x+this.r/5,this.y+i*this.r/(25*scale),0,0,bg));
  }else{
    this.Particles.push(new Particle(this.x+i*this.r/(20*scale),this.y,0,0,bg));
    //this.Particles.push(new Particle(this.x+i*this.r/(25*scale),this.y+this.r/5,0,0,bg));
  }
  }
}
/******/

/***Camera***/
var Camera=function(){
  this.x=0;
  this.y=0;
};
Camera.prototype.update=function(){
  ctx.translate(-player.speedx,-player.speedy);
  this.x+=player.speedx;
  this.y+=player.speedy;
};
/******/

/***Path***/
var Path=function(x,y,w,t,dir,lw,lt){
  this.x=x-lw/2;
  this.y=y;
  this.w=w;
  this.t=t;
  this.dir=dir;
  this.lw=lw;
  this.lt=lt;
  this.linew=8*scale;
  this.bg="#000011";
}
Path.prototype.draw=function(){
  ctx.strokeStyle="#00aacc";
  ctx.lineWidth=""+this.linew+"";
  if(this.dir=="h"){
    ctx.beginPath();
    ctx.fillStyle=this.bg;
    ctx.fillRect(this.x-this.lw,this.y-this.w,this.t+this.lw,this.w);
    ctx.beginPath();
    ctx.moveTo(this.x,this.y+this.linew/2);
    ctx.lineTo(this.x+this.t,this.y+this.linew/2);
    ctx.moveTo(this.x,this.y-this.w);
    ctx.lineTo(this.x+this.t,this.y-this.w);
    ctx.moveTo(this.x-this.lw,this.y);
    ctx.lineTo(this.x-this.lw,this.y-this.w);
    ctx.lineTo(this.x,this.y-this.w);
  }else{
    ctx.beginPath();
    ctx.fillStyle=this.bg;
    ctx.fillRect(this.x,this.y-this.t,this.w,this.t+this.lw);
    ctx.beginPath();
    ctx.moveTo(this.x,this.y+this.linew/2);
    ctx.lineTo(this.x,this.y-this.t);
    ctx.moveTo(this.x+this.w,this.y);
    ctx.lineTo(this.x+this.w,this.y-this.t);
    ctx.moveTo(this.x+this.w,this.y);
    ctx.lineTo(this.x+this.w,this.y+this.lw+this.linew/2);
    ctx.lineTo(this.x,this.y+this.lw+this.linew/2);
  }
  ctx.stroke();
  ctx.closePath()
}
Path.prototype.update=function(){
if(Game.state!=Game.states.GAMEOVER){
  if(this.dir=="h"){
    if(player.y-player.r<=this.y-this.w && player.x-player.r>=this.x-this.lw && player.x-player.r<=this.x+this.t){
      Game.state=Game.states.GAMEOVER;
      explosion(player.x,player.y,"v");
      ongover();
    }
  }else{
    if(player.x+player.r>=this.x+this.w && player.y+player.r<=this.y+this.lw && player.y+player.r>=this.y-this.t){
      Game.state=Game.states.GAMEOVER;
      explosion(player.x,player.y,"h");
      ongover();
    }
  }
  }
}
/******/
/***Particle***/
var Particle=function(x,y,sx,sy,clr){
  this.x=x;this.y=y;
  this.r=25*scale;
  this.sx=sx;this.sy=sy;
  this.clr=clr;
};
Particle.prototype.draw=function(){
  ctx.beginPath();
  ctx.fillStyle=this.clr;
  ctx.arc(this.x,this.y,this.r,0,Math.PI*2);
  ctx.fill();
}
Particle.prototype.update=function(){
  this.r*=Math.random()*0.2+0.8;
  this.x+=this.sx;
  this.y+=this.sy
  if(this.r<=25*scale*0.15){
    player.Particles.splice(player.Particles.indexOf(this),1);
  }
}
/******/

/***functions***/
function changedir(){
if(Game.state==Game.states.PLAY){
  if(player.speedy==0){
    player.speedy=-player.speedx;
    player.speedx=0;
  }else{
    player.speedx=-player.speedy;
    player.speedy=0;
  }
  score++;
  if(score>hscore){
    hscore=score;
    savedata();
  }
  if(score%20==0 && Game.v>-4){
    Game.v-=1;
    animate();
  }
  document.getElementById("menu").setAttribute("score",""+score);
  document.getElementById("menu").setAttribute("hscore","High Score: "+hscore);
}else{
  Game.state--;
  if(Game.state==Game.states.START){
    Game.res();
    document.getElementById("menu").setAttribute("class","start");
  }else{
    document.getElementById("menu").setAttribute("class","play");
    effect(580, 0.08);
  }
}
}
function generateMap(n){
  var pw=[160*scale,150*scale,180*scale,0*scale];
  var piw=2;
  var pt=[300*scale,180*scale,150*scale,0*scale,50*scale];
  var pit=5;
  if(Game.map.length==0){
    Game.map.push(new Path(0,h/2,pw[2]*1.2,(h*0.8>pt[0]*1.8 ? h*0.8 : pt[0]*1.8),"v",pw[0],pt[0]));
  }
  var maplength=Game.map.length;
  for(i=maplength;i<maplength+n;i++){
    var iw=Math.floor(Math.random()*piw);
    var ip=Math.floor(Math.random()*pit);
    var lpath=Game.map[i-1];
    if(lpath.dir=="h"){
      Game.map.push(new Path(lpath.x+lpath.t+lpath.w/2,lpath.y-lpath.w,pw[iw],pt[ip],"v",lpath.w,lpath.t));
    }else{
      Game.map.push(new Path(lpath.x+lpath.w*1.5,lpath.y-lpath.t,pw[iw],pt[ip],"h",lpath.w,lpath.t));
    }
  }
}
function ongover(){
  document.getElementById("menu").setAttribute("class","gover");
  document.getElementById("msg1").innerText="GameOver";
  document.getElementById("msg2").innerHTML=(score==hscore && score>0?"New Record":"High Score")+"</br><span style=\"font-size:40px;\">"+hscore+"<span>";
  document.getElementById("msg3").innerHTML=(score==hscore && score>0?"":"Your Score</br><span style=\"font-size:40px;\">"+score+"<span>");
}
function explosion(x,y,dir){
  effect(170, 0.23);
  player.Particles=[];
  var sx=0,sy=0;
  for(n=0;n<20;n++){
  if(dir=="h"){
    var nx=x+player.r;
    var ny=y;
    sx=-5*scale*Math.cos(Math.random()*Math.PI/2);
    sy=3*scale*Math.sin(Math.random()*Math.PI/2);
  }else{
    var nx=x;
    var ny=y-player.r;
    sx=-3*scale*Math.cos(-Math.random()*Math.PI/2);
    sy=-5*scale*Math.sin(-Math.random()*Math.PI/2);
  }
    player.Particles.push(new Particle(nx,ny,Math.random()*sx,Math.random()*sy,player.clr));
  }
}
function changeplayerbg(v){
  if(playerbg+v<0){
    playerbg=player.bgs.length-1;
  }else if(playerbg+v==player.bgs.length){
    playerbg=0;
  }else{
    playerbg+=v;
  }
  savedata();
}
function savedata(){
  try{
    localStorage.setItem("zhscore",hscore);
    localStorage.setItem("zplayerBg",playerbg);
  }catch(e){}
}
function getdata(){
  try{
    if(localStorage.getItem("zhscore")){
      hscore=Number(localStorage.getItem("zhscore"));
      if (!Number.isSafeInteger(hscore) || hscore < 0) hscore=0;
      playerbg=1*localStorage.getItem("zplayerBg");
    }
  }catch(e){}
}
/******/

// Keep the existing Canvas coordinates and running game on rotation.
function fit() {
  const menu = document.getElementById("menu");
  const ratio = Math.min(1, document.body.clientWidth * scale / w,
    document.body.clientHeight * scale / h);
  menu.style.width = w / scale + "px";
  menu.style.height = h / scale + "px";
  menu.style.transform = "translate(-50%, -50%) scale(" + ratio + ")";
  cnv.style.transform = "translate(-50%, -50%) scale(" + ratio / scale + ")";
}

// Original short UI sounds. No recordings or remote audio.
let audio;
function effect(frequency, duration) {
  try {
    audio ??= new AudioContext();
    if (audio.state === "suspended") audio.resume().catch(() => {});
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    const now = audio.currentTime;
    tone.frequency.setValueAtTime(frequency, now);
    tone.frequency.exponentialRampToValueAtTime(55, now + duration);
    volume.gain.setValueAtTime(0.075, now);
    volume.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    tone.connect(volume).connect(audio.destination);
    tone.start(now);
    tone.stop(now + duration);
  } catch { /* Continue silently if audio is unavailable. */ }
}
document.getElementById("playbtn").onclick = changedir;
document.getElementById("last").onclick = () => changeplayerbg(-1);
document.getElementById("next").onclick = () => changeplayerbg(1);
yf();
