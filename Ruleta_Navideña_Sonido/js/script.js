
const nombres=["Denis","Alejandra","Jose Manuel","Edith","Rosario","Yaneth","Maite","Oscar","Jacky","Adriana","Jorge","Marcos","Fabiola","Jessi"];
const db=firebase.database();
const audio=document.getElementById("audio");

document.getElementById("girar").onclick=async()=>{
 audio.currentTime=0;
 audio.play();
 const ref=db.ref("ruleta_navidena/nombres");
 const snap=await ref.get();
 let disp=[];
 if(!snap.exists()){disp=[...nombres];ref.set(disp);} else{disp=snap.val();}
 if(disp.length===0){alert("Sin nombres disponibles");return;}
 const i=Math.floor(Math.random()*disp.length);
 const elegido=disp[i];
 document.getElementById("resultado").innerText="🎁 Te tocó: "+elegido;
 disp.splice(i,1);
 ref.set(disp);
};
