import React from "react";
import {
  AbsoluteFill, Audio, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig,
  staticFile,
} from "remotion";

const C = {
  bg: "#061321", panel: "#0b2235", cyan: "#38d5ed",
  blue: "#1688c7", white: "#f2f8fc", muted: "#8da8ba",
  line: "rgba(65,190,225,.28)", orange: "#ffad54",
};

const ease = (f:number, a:number, b:number) => interpolate(f,[a,b],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
const fade = (f:number, a:number, b:number, c:number, d:number) =>
  interpolate(f,[a,b,c,d],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});

function FactoryBackdrop() {
  const f=useCurrentFrame();
  const glow=ease(f,0,75);
  return <AbsoluteFill style={{background:"radial-gradient(ellipse at 52% 52%, #123c56 0%, #081d30 48%, #040d18 100%)"}}>
    <div style={{position:"absolute",inset:0,opacity:.16,backgroundImage:"linear-gradient(rgba(65,190,225,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(65,190,225,.35) 1px,transparent 1px)",backgroundSize:"72px 72px",transform:`perspective(700px) rotateX(58deg) scale(${1+glow*.1})`,transformOrigin:"center 70%"}}/>
    <svg viewBox="0 0 1920 1080" style={{position:"absolute",width:"100%",height:"100%",opacity:.78}}>
      <defs><linearGradient id="steel" x2="0" y2="1"><stop stopColor="#1b526e"/><stop offset="1" stopColor="#092033"/></linearGradient></defs>
      <path d="M0 770 L180 770 180 540 320 540 320 700 470 700 470 470 650 470 650 650 790 650 790 520 930 520 930 740 1110 740 1110 500 1280 500 1280 680 1440 680 1440 450 1630 450 1630 700 1920 700 1920 1080 0 1080Z" fill="url(#steel)" opacity=".7"/>
      {Array.from({length:15},(_,i)=><g key={i} stroke="#5ba6c5" opacity=".35" fill="none"><path d={`M${i*140} 770 v-${100+(i%4)*45} h90 v${100+(i%4)*45}`}/><path d={`M${i*140+12} 720 h65`}/></g>)}
      <path d="M0 860 H1920" stroke="#38d5ed" strokeWidth="2" opacity=".35"/>
    </svg>
    <div style={{position:"absolute",left:0,right:0,bottom:0,height:260,background:"linear-gradient(transparent,rgba(2,8,15,.8))"}}/>
  </AbsoluteFill>
}

function Header({small=false}:{small?:boolean}) {
 return <div style={{position:"absolute",top:62,left:100,display:"flex",alignItems:"center",gap:18,opacity:.9}}>
   <div style={{width:5,height:38,background:C.cyan,boxShadow:"0 0 18px #38d5ed"}}/>
   <div style={{fontSize:small?20:24,letterSpacing:5,color:"#b9d4e2",fontWeight:600}}>长春整车制造部 · 工厂服务科</div>
 </div>
}
function Opening() {
 const f=useCurrentFrame();
 const {fps}=useVideoConfig();
 const p=spring({frame:f-8,fps,config:{damping:18,stiffness:75}});
 const line=ease(f,20,65);
 return <AbsoluteFill>
   <FactoryBackdrop/><Header/>
   <div style={{position:"absolute",left:110,top:320,opacity:p,transform:`translateY(${(1-p)*35}px)`}}>
     <div style={{fontSize:23,color:C.cyan,letterSpacing:9,marginBottom:28}}>POWER · OPERATION · SAFETY</div>
     <div style={{fontSize:76,fontWeight:800,color:C.white,letterSpacing:5,textShadow:"0 8px 35px #000"}}>工厂服务科</div>
     <div style={{marginTop:24,fontSize:34,color:"#c5dbe7",letterSpacing:5}}>统筹管理 · 运行保障</div>
     <div style={{marginTop:35,width:500,height:3,background:"rgba(80,180,210,.18)"}}>
       <div style={{height:"100%",width:`${line*100}%`,background:C.cyan,boxShadow:"0 0 14px #38d5ed"}}/>
     </div>
   </div>
   <div style={{position:"absolute",right:95,bottom:105,width:650,height:570,opacity:ease(f,12,55),transform:`translateY(${(1-ease(f,12,55))*28}px)`}}>
     <svg viewBox="0 0 650 570" width="100%" height="100%">
       <defs>
         <linearGradient id="openingPipe" x1="0" y1="0" x2="1" y2="0">
           <stop stopColor="#167b9c"/><stop offset=".5" stopColor="#b8f8ff"/><stop offset="1" stopColor="#1688c7"/>
         </linearGradient>
         <filter id="openingGlow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
         <linearGradient id="openingBuilding" x1="0" y1="0" x2="0" y2="1">
           <stop stopColor="#174967"/><stop offset="1" stopColor="#071a2b"/>
         </linearGradient>
       </defs>
       {/* central utility station */}
       <g transform={`translate(18 ${95+(1-ease(f,15,48))*25})`} opacity={ease(f,15,48)}>
         <rect x="0" y="0" width="205" height="300" rx="12" fill="url(#openingBuilding)" stroke="#43cce8" strokeWidth="2"/>
         <path d="M18 270V105H55V65H150V105H187V270Z" fill="#0d3048" stroke="#4ccde8" strokeWidth="2"/>
         {[0,1,2].map((i)=><g key={i} transform={`translate(${49+i*54} 145)`}>
           <circle r="22" fill="#082338" stroke={["#38d5ed","#4e9cff","#62dfc0"][i]} strokeWidth="2"/>
           <g transform={`rotate(${f*(i%2?-.9:1.1)})`} fill={["#38d5ed","#4e9cff","#62dfc0"][i]}>
             <path d="M0 -18Q15 -7 0 0Q-15 7 0 18Q-5 0 0 -18Z"/>
             <path transform="rotate(120)" d="M0 -18Q15 -7 0 0Q-15 7 0 18Q-5 0 0 -18Z"/>
             <path transform="rotate(240)" d="M0 -18Q15 -7 0 0Q-15 7 0 18Q-5 0 0 -18Z"/>
           </g>
           <circle r="3.5" fill="#e9fdff"/>
         </g>)}
         <path d="M20 280H185" stroke="#4dd8ef" strokeWidth="3" opacity=".7"/>
       </g>
       {/* control hub: rotating scan ring and connected nodes */}
       <g transform="translate(325 225)" opacity={ease(f,28,60)}>
         <circle r="83" fill="#0a263b" fillOpacity=".75" stroke="#2b8eae" strokeWidth="2"/>
         <circle r="69" fill="none" stroke="#51d9ef" strokeWidth="2" strokeDasharray="7 9" strokeDashoffset={-f*2.6}/>
         <circle r="48" fill="none" stroke="#2e91b5" strokeWidth="2" strokeDasharray="3 7" strokeDashoffset={f*3}/>
         <path d="M-95 0H95M0 -95V95" stroke="#3db9d5" strokeWidth="1" opacity=".4"/>
         <circle r="25" fill="#0c405a" stroke="#75efff" strokeWidth="3" filter="url(#openingGlow)"/>
         <circle r={8+2*Math.sin(f/4)} fill="#c4fbff" filter="url(#openingGlow)"/>
         {[0,1,2,3,4,5].map((i)=><g key={i} transform={`rotate(${i*60+f*1.7})`}>
           <path d="M0 -82V-103" stroke="#62e5f5" strokeWidth="3"/>
           <circle cx="0" cy="-110" r="5" fill="#9af4ff" filter="url(#openingGlow)"/>
         </g>)}
       </g>
       {/* three live utility feeds from station through the management hub */}
       <g fill="none" strokeLinecap="round">
         {[174,225,276].map((y,i)=><g key={i}>
           <path d={`M223 ${y} C255 ${y} 260 ${y} 285 ${y}`} stroke="#164d68" strokeWidth="10"/>
           <path d={`M223 ${y} C255 ${y} 260 ${y} 285 ${y}`} stroke={["#38d5ed","#4e9cff","#62dfc0"][i]} strokeWidth="3" strokeDasharray="10 8" strokeDashoffset={-f*3*(i+1)} filter="url(#openingGlow)"/>
         </g>)}
         <path d="M325 308V390H410" stroke="#1b526e" strokeWidth="18"/>
         <path d="M325 308V390H410" stroke="url(#openingPipe)" strokeWidth="5" strokeDasharray="12 10" strokeDashoffset={-f*4} filter="url(#openingGlow)"/>
       </g>
       {/* production buildings receiving the utilities */}
       <g transform={`translate(410 ${315+(1-ease(f,45,78))*28})`} opacity={ease(f,45,78)}>
         <rect x="0" y="0" width="220" height="170" rx="10" fill="url(#openingBuilding)" stroke="#43cce8" strokeWidth="2"/>
         <path d="M14 135V65H58V42H112V65H160V50H205V135Z" fill="#0b2b42" stroke="#4ccde8" strokeWidth="2"/>
         {Array.from({length:9},(_,i)=><rect key={i} x={25+(i%3)*57} y={82+Math.floor(i/3)*25} width="28" height="14" rx="2" fill="#4bd8ef" opacity={.22+.45*Math.abs(Math.sin(f/8+i))}/>)}
         <path d="M10 145H210" stroke="#50d9ef" strokeWidth="4" opacity=".75"/>
         {Array.from({length:4},(_,i)=><circle key={i} cx={28+((f*2.8+i*48)%160)} cy="155" r="4" fill="#bafaff" filter="url(#openingGlow)"/>)}
       </g>
       {/* moving energy packets along the outgoing supply line */}
       {Array.from({length:7},(_,i)=>{
         const x=340+((f*4.2+i*43)%260);
         return <g key={i} opacity={ease(f,40,70)} filter="url(#openingGlow)">
           <circle cx={x} cy="390" r="4.5" fill="#d5fcff"/>
           <circle cx={x} cy="390" r="10" fill="none" stroke="#55dff2" strokeWidth="1.5" opacity=".7"/>
         </g>;
       })}
       {/* subtle scan beam communicates unified scheduling */}
       <path d={`M325 142 L${325+Math.sin(f/12)*115} ${225+Math.cos(f/12)*115}`} stroke="#8bf4ff" strokeWidth="2" opacity=".6" filter="url(#openingGlow)"/>
     </svg>
   </div>
   <div style={{position:"absolute",bottom:55,left:110,color:"#66879b",fontSize:16,letterSpacing:3}}>POWER SYSTEM · RELIABLE OPERATION</div>
 </AbsoluteFill>
}
function NumberCard({x,label,value,unit,delay}:{x:number,label:string,value:number,unit:string,delay:number}) {
 const f=useCurrentFrame(); const {fps}=useVideoConfig();
 const q=spring({frame:f-delay,fps,config:{damping:16,stiffness:65}});
 const n=Math.round(interpolate(f,[delay,delay+55],[0,value],{extrapolateLeft:"clamp",extrapolateRight:"clamp"}));
 return <div style={{position:"absolute",left:x,top:320,width:530,height:330,padding:"42px 48px",boxSizing:"border-box",border:"1px solid rgba(70,205,235,.45)",background:"linear-gradient(135deg,rgba(13,49,70,.94),rgba(5,22,38,.9))",boxShadow:"0 20px 70px rgba(0,0,0,.35)",opacity:q,transform:`translateY(${(1-q)*45}px)`}}>
   <div style={{fontSize:25,color:"#9dbdcd",letterSpacing:4}}>{label}</div>
   <div style={{display:"flex",alignItems:"baseline",gap:14,marginTop:42}}>
     <div style={{fontSize:106,fontWeight:800,color:C.white,fontVariantNumeric:"tabular-nums",textShadow:"0 0 28px rgba(56,213,237,.3)"}}>{n}</div>
     <div style={{fontSize:34,color:C.cyan,fontWeight:600}}>{unit}</div>
   </div>
   <div style={{position:"absolute",left:48,bottom:36,width:430,height:3,background:"rgba(60,160,190,.18)"}}>
     <div style={{height:"100%",width:`${q*100}%`,background:C.cyan}}/>
   </div>
 </div>
}
function Stats() {
 const f=useCurrentFrame();
 return <AbsoluteFill>
  <FactoryBackdrop/><Header/>
  <div style={{position:"absolute",top:190,left:0,right:0,textAlign:"center",fontSize:30,color:"#d4e8f1",letterSpacing:8,opacity:ease(f,0,25)}}>动力设施 · 稳定运行</div>
  <NumberCard x={350} label="全厂动力设备" value={887} unit="套设备" delay={8}/>
  <NumberCard x={1040} label="动力站房" value={21} unit="座站房" delay={22}/>
  <div style={{position:"absolute",bottom:155,left:0,right:0,textAlign:"center",fontSize:22,color:"#7fa7ba",letterSpacing:5,opacity:ease(f,45,75)}}>规模化保障 · 全天候运行</div>
 </AbsoluteFill>
}
function FlowScene() {
 const f=useCurrentFrame();
 const items=[["压缩空气","#44d7ef"],["循环水","#4e9cff"],["冷冻水","#66e0c2"]];
 const a=ease(f,0,24), b=ease(f,20,48);
 return <AbsoluteFill>
  <FactoryBackdrop/><Header/>
  <div style={{position:"absolute",top:180,left:0,right:0,textAlign:"center",fontSize:34,color:C.white,letterSpacing:5,opacity:a}}>动力介质 · 昼夜不间断供应</div>
  <div style={{position:"absolute",left:170,top:330,width:580}}>
   {items.map(([name,color],i)=><div key={name} style={{height:92,marginBottom:24,display:"flex",alignItems:"center",gap:25,opacity:ease(f,10+i*9,35+i*9),transform:`translateX(${(1-ease(f,10+i*9,35+i*9))*-45}px)`}}>
     <div style={{width:13,height:13,borderRadius:20,background:color,boxShadow:`0 0 20px ${color}`}}/>
     <div style={{fontSize:34,color:"#e4f2f7",width:190}}>{name}</div>
     <div style={{height:3,width:300,background:"rgba(120,180,205,.2)",position:"relative",overflow:"hidden"}}>
       <div style={{position:"absolute",height:3,width:`${b*100}%`,background:color,boxShadow:`0 0 16px ${color}`}}/>
     </div>
   </div>)}
  </div>
  <svg viewBox="0 0 1920 1080" style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"}}>
   <g fill="none" strokeWidth="4" opacity={b}>
    <path d="M760 375 C930 375 900 500 1100 500 L1370 500" stroke="#44d7ef" strokeDasharray="14 12" strokeDashoffset={-f*5}/>
    <path d="M760 490 C940 490 930 530 1100 530 L1370 530" stroke="#4e9cff" strokeDasharray="14 12" strokeDashoffset={-f*5}/>
    <path d="M760 605 C930 605 930 560 1100 560 L1370 560" stroke="#66e0c2" strokeDasharray="14 12" strokeDashoffset={-f*5}/>
   </g>
   <g opacity={b} transform={`translate(1400 420)`}>
    <rect x="0" y="0" width="300" height="220" rx="12" fill="#0b2a40" stroke="#45cce8" strokeWidth="2"/>
    <path d="M35 145h230M55 115v-55h55v55M135 115V35h55v80M215 115V75h35v40" stroke="#68d9ed" strokeWidth="4" fill="none"/>
    <text x="150" y="185" textAnchor="middle" fill="#e4f7fc" fontSize="24" letterSpacing="4">生产系统</text>
   </g>
  </svg>
 </AbsoluteFill>
}

function ContinuousSupplyScene() {
 const f=useCurrentFrame();
 const p=ease(f,0,24);
 const dash=-f*5.5;
 const glow=.55+.45*Math.sin(f/5);
 const spin=f*7;
 return <AbsoluteFill>
  <FactoryBackdrop/>
  {/* day-to-night transition: supply remains visibly active */}
  <div style={{position:"absolute",inset:0,background:`linear-gradient(115deg,rgba(12,45,67,${.08+.10*Math.sin(f/18)}),rgba(2,9,20,.38))`}}/>
  <Header/>
  <svg viewBox="0 0 1920 1080" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
   <defs>
    <linearGradient id="supplyPipe" x1="0" y1="0" x2="1" y2="0">
     <stop stopColor="#167b9c"/><stop offset=".48" stopColor="#b1f8ff"/><stop offset="1" stopColor="#1688c7"/>
    </linearGradient>
    <filter id="supplyGlow"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <linearGradient id="supplyGlass" x1="0" y1="0" x2="0" y2="1">
     <stop stopColor="#164766"/><stop offset="1" stopColor="#071b2d"/>
    </linearGradient>
   </defs>
   {/* utility station */}
   <g opacity={p} transform={`translate(115 260) translate(${(1-p)*-45} 0)`}>
    <rect x="0" y="0" width="420" height="520" rx="18" fill="url(#supplyGlass)" stroke="#3cbddc" strokeWidth="3"/>
    <path d="M35 450V170H115V105H270V170H385V450Z" fill="#0c2c43" stroke="#58d7ed" strokeWidth="3"/>
    <path d="M65 450V235H130V450M155 450V205H225V450M250 450V225H350V450" fill="#123b55" stroke="#3288a8" strokeWidth="2"/>
    {[0,1,2].map((i)=><g key={i} transform={`translate(${105+i*105} 150)`}>
      <circle r="34" fill="#09263b" stroke={["#38d5ed","#4e9cff","#62dfc0"][i]} strokeWidth="3"/>
      <g transform={`rotate(${spin*(i%2?-.8:1)})`} fill={["#38d5ed","#4e9cff","#62dfc0"][i]}>
       <path d="M0 -27Q22 -12 0 0Q-22 12 0 27Q-8 0 0 -27Z"/>
       <path transform="rotate(120)" d="M0 -27Q22 -12 0 0Q-22 12 0 27Q-8 0 0 -27Z"/>
       <path transform="rotate(240)" d="M0 -27Q22 -12 0 0Q-22 12 0 27Q-8 0 0 -27Z"/>
      </g>
      <circle r="5" fill="#e5fdff"/>
    </g>)}
    <path d="M25 470H395" stroke="#57d9ef" strokeWidth="3" opacity=".6"/>
  </g>
   {/* three large supply pipes */}
   <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    {[390,520,650].map((y,i)=><g key={i}>
      <path d={`M535 ${y}H1135`} stroke="#0c4561" strokeWidth="28" opacity=".85"/>
      <path d={`M535 ${y}H1135`} stroke={["#38d5ed","#4e9cff","#62dfc0"][i]} strokeWidth="7" strokeDasharray="24 18" strokeDashoffset={dash*(i+1)} filter="url(#supplyGlow)"/>
      {Array.from({length:8},(_,j)=><circle key={j} cx={560+((f*8+j*83+i*29)%555)} cy={y} r="7" fill="#e0fdff" filter="url(#supplyGlow)"/>)}
    </g>)}
   </g>
   {/* production plant receiving stable utilities */}
   <g opacity={p} transform={`translate(1115 245) translate(${(1-p)*55} 0)`}>
    <rect x="0" y="0" width="690" height="535" rx="18" fill="url(#supplyGlass)" stroke="#3cbddc" strokeWidth="3"/>
    <path d="M35 420V190L140 190V125H300V190H390V145H555V190H650V420Z" fill="#0c2c43" stroke="#58d7ed" strokeWidth="3"/>
    <path d="M65 420V265H150V420M175 420V235H265V420M290 420V250H385V420M410 420V220H530V420M550 420V275H625V420" fill="#123b55" stroke="#3288a8" strokeWidth="2"/>
    {/* windows and active production cells */}
    {Array.from({length:18},(_,i)=><rect key={i} x={70+(i%9)*67} y={285+Math.floor(i/9)*70} width="38" height="28" rx="3" fill="#48d5ef" opacity={.22+.28*Math.abs(Math.sin(f/9+i))}/>)}
    {/* conveyor */}
    <path d="M30 455H660" stroke="#4ecce7" strokeWidth="8" opacity=".65"/>
    {Array.from({length:7},(_,i)=><g key={i} transform={`translate(${55+((f*4+i*88)%560)} 0)`}>
      <rect x="0" y="420" width="55" height="24" rx="5" fill="#5bd9ee" opacity=".7"/>
      <circle cx="12" cy="447" r="7" fill="#061321" stroke="#8eeeff" strokeWidth="2"/>
      <circle cx="43" cy="447" r="7" fill="#061321" stroke="#8eeeff" strokeWidth="2"/>
    </g>)}
    {/* robotic arm silhouette */}
    <g transform="translate(510 335)">
      <path d="M0 75H55L75 15L125 -15" stroke="#70e6f5" strokeWidth="15" strokeLinecap="round" fill="none"/>
      <path d="M125 -15L145 -48M125 -15L155 5" stroke="#a9f6ff" strokeWidth="8" strokeLinecap="round"/>
      <circle cx="55" cy="75" r="12" fill="#0b2438" stroke="#6ce5f5" strokeWidth="4"/>
      <circle cx="75" cy="15" r="10" fill="#0b2438" stroke="#6ce5f5" strokeWidth="4"/>
    </g>
   </g>
   {/* continuous 24-hour cycle: sun and moon orbit, without captions */}
   <g transform="translate(960 130)" opacity={p*.9}>
    <circle r="64" fill="none" stroke="#4ac9e5" strokeWidth="2" strokeDasharray="5 10" strokeDashoffset={dash}/>
    <circle cx={Math.cos(f/26)*64} cy={Math.sin(f/26)*64} r="18" fill="#ffd27b" filter="url(#supplyGlow)"/>
    <path d={`M${Math.cos(f/26+Math.PI)*64} ${Math.sin(f/26+Math.PI)*64}a18 18 0 1 0 22 -27a16 16 0 1 1 -22 27`} fill="#d5eaff" opacity=".9"/>
  </g>
   {/* stable status pulse across all lines */}
   <g opacity={p*.85}>
    {Array.from({length:14},(_,i)=><circle key={i} cx={550+i*58} cy={815} r={4+2*glow} fill="#8ef4ff" filter="url(#supplyGlow)"/>)}
    <path d="M530 850H1745" stroke="#38d5ed" strokeWidth="2" opacity=".5"/>
    <path d="M530 850H1745" stroke="#b5faff" strokeWidth="2" strokeDasharray="10 20" strokeDashoffset={dash}/>
   </g>
  </svg>
 </AbsoluteFill>;
}


function PowerGuaranteeText() {
 const f=useCurrentFrame();
 const chars=Array.from("为全厂生产提供坚实可靠的动力保障");
 const easeOut=(x:number)=>1-Math.pow(1-Math.max(0,Math.min(1,x)),3);
 const entrance=easeOut(f/14);
 const exit=1-easeOut((f-78)/12);
 const pulse=.5+.5*Math.sin(f/4.5);
 return <AbsoluteFill style={{pointerEvents:"none"}}>
  <div style={{
   position:"absolute",left:0,right:0,bottom:92,
   display:"flex",justifyContent:"center",alignItems:"center",
   opacity:entrance*exit,
   transform:`translateY(${(1-entrance)*18}px)`,
  }}>
   <div style={{
    display:"flex",alignItems:"center",justifyContent:"center",
    padding:"13px 30px 16px",
    background:"linear-gradient(90deg,rgba(3,18,32,0),rgba(3,18,32,.58) 12%,rgba(3,18,32,.58) 88%,rgba(3,18,32,0))",
    borderBottom:"1px solid rgba(80,218,245,.38)",
    boxShadow:"0 8px 28px rgba(0,0,0,.18)",
   }}>
    {chars.map((ch,i)=>{
     const t=easeOut((f-(5+i*1.65))/10);
     const emph=i>=11;
     const active=emph?pulse:0.35;
     return <span key={i} style={{
      display:"inline-block",
      fontSize:emph?37:31,
      fontWeight:emph?800:650,
      letterSpacing:1,
      color:emph?"#e9fcff":"#c8e4ef",
      opacity:t,
      transform:`translateY(${(1-t)*20}px) scale(${.92+.08*t})`,
      textShadow:emph
       ?`0 0 ${10+active*16}px rgba(69,220,255,${.42+active*.28}), 0 0 2px #d9fbff`
       :"0 0 10px rgba(66,190,220,.28)",
     }}>{ch}</span>
    })}
   </div>
  </div>
  <div style={{
   position:"absolute",left:"22%",right:"22%",bottom:82,height:2,
   background:"linear-gradient(90deg,transparent,rgba(65,215,245,.9),transparent)",
   transform:`scaleX(${Math.max(0,Math.min(1,(f-8)/28))})`,
   transformOrigin:"center",opacity:exit*.8,
   boxShadow:"0 0 12px rgba(69,220,255,.8)"
  }}/>
 </AbsoluteFill>;
}


function MaintenanceIntroScene() {
 const f=useCurrentFrame();
 const {fps}=useVideoConfig();
 const inA=ease(f,0,18);
 const phase1=fade(f,0,12,82,96);
 const phase2=fade(f,76,92,166,180);
 const phase3=ease(f,158,190);
 const flow=-f*5;
 const pulse=.5+.5*Math.sin(f/5);
 const nodes=[
  {x:420,y:350,c:"#38d5ed",label:"电力"},
  {x:420,y:490,c:"#4e9cff",label:"循环水"},
  {x:420,y:630,c:"#62dfc0",label:"压缩空气"},
  {x:420,y:770,c:"#ffad54",label:"蒸汽 / 燃气"},
 ];
 return <AbsoluteFill>
  <FactoryBackdrop/>
  <div style={{position:"absolute",inset:0,background:"linear-gradient(110deg,rgba(3,12,24,.20),rgba(3,12,24,.55))"}}/>
  <Header/>
  {/* 22s–24.7s: many devices and multiple utility media */}
  <div style={{position:"absolute",top:155,left:100,opacity:phase1,transform:`translateY(${(1-phase1)*18}px)`}}>
   <div style={{fontSize:20,letterSpacing:6,color:"#67dff3",marginBottom:14}}>COMPLEX UTILITY SYSTEM</div>
   <div style={{fontSize:46,fontWeight:800,color:"#edfaff",letterSpacing:3,textShadow:"0 0 24px rgba(56,213,237,.28)"}}>设备多 · 介质复杂</div>
   <div style={{marginTop:15,width:360,height:2,background:"linear-gradient(90deg,#38d5ed,transparent)"}}/>
  </div>
  <svg viewBox="0 0 1920 1080" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
   <defs>
    <linearGradient id="maintPanel" x1="0" y1="0" x2="0" y2="1">
     <stop stopColor="#16435d"/><stop offset="1" stopColor="#071a2c"/>
    </linearGradient>
    <filter id="maintGlow"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   </defs>
   <g opacity={phase1}>
    {nodes.map((n,i)=><g key={n.label} transform={`translate(0 ${(1-ease(f,i*5,i*5+18))*20})`}>
      <rect x="105" y={n.y-43} width="390" height="86" rx="12" fill="url(#maintPanel)" stroke={n.c} strokeWidth="2" opacity=".95"/>
      <circle cx="155" cy={n.y} r="20" fill="#061a2b" stroke={n.c} strokeWidth="3"/>
      <circle cx="155" cy={n.y} r={5+3*pulse} fill={n.c} filter="url(#maintGlow)"/>
      <text x="195" y={n.y+9} fill="#e4f8ff" fontSize="28" letterSpacing="3">{n.label}</text>
      <path d={`M500 ${n.y}H845`} stroke={n.c} strokeWidth="6" strokeLinecap="round" opacity=".65"/>
      <path d={`M500 ${n.y}H845`} stroke="#d8fbff" strokeWidth="2" strokeDasharray="12 18" strokeDashoffset={flow*(i+1)} filter="url(#maintGlow)"/>
      {Array.from({length:4},(_,j)=><circle key={j} cx={530+((f*7+j*86+i*31)%290)} cy={n.y} r="5" fill="#e7fdff" filter="url(#maintGlow)"/>)}
    </g>)}
    {/* equipment bank */}
    <g transform="translate(900 285)">
     <rect width="770" height="560" rx="18" fill="rgba(5,22,37,.72)" stroke="#398aa9" strokeWidth="3"/>
     <text x="38" y="52" fill="#a9d7e7" fontSize="22" letterSpacing="4">EQUIPMENT NETWORK</text>
     {[0,1,2,3,4,5].map((i)=><g key={i} transform={`translate(${70+(i%3)*220} ${115+Math.floor(i/3)*205})`}>
       <rect width="160" height="140" rx="10" fill="#0b2b42" stroke={["#38d5ed","#4e9cff","#62dfc0"][i%3]} strokeWidth="2"/>
       <circle cx="80" cy="54" r="30" fill="#061a2b" stroke={["#38d5ed","#4e9cff","#62dfc0"][i%3]} strokeWidth="3"/>
       <path d="M80 29V79M55 54H105M62 36L98 72M98 36L62 72" stroke="#b5f7ff" strokeWidth="3" opacity=".8"/>
       <path d="M25 112H135" stroke="#4a9bb8" strokeWidth="3"/>
       <circle cx={80+Math.sin(f/7+i)*18} cy="54" r="5" fill="#e5fdff" filter="url(#maintGlow)"/>
     </g>)}
    </g>
   </g>
   {/* 24.7s–27.4s: safety responsibility cascades to each post */}
   <g opacity={phase2}>
    <text x="960" y="190" textAnchor="middle" fill="#e9faff" fontSize="43" fontWeight="700" letterSpacing="4">安全责任 · 落实到岗</text>
    <path d="M960 275V360M960 360L430 500M960 360L760 500M960 360L1160 500M960 360L1490 500" stroke="#46cde8" strokeWidth="4" fill="none" strokeDasharray="10 12" strokeDashoffset={flow}/>
    <g transform="translate(780 245)">
      <rect width="360" height="94" rx="14" fill="#0b2d45" stroke="#5adcf1" strokeWidth="3"/>
      <circle cx="48" cy="47" r="17" fill="#53d9ef" opacity=".9"/>
      <text x="88" y="59" fill="#effbff" fontSize="29" letterSpacing="3">安全责任体系</text>
    </g>
    {["设备点检","风险辨识","作业监护","隐患闭环"].map((label,i)=>{
      const x=[430,760,1160,1490][i];
      const c=["#38d5ed","#4e9cff","#62dfc0","#ffad54"][i];
      const pop=ease(f,92+i*8,111+i*8);
      return <g key={label} transform={`translate(${x} 500)`} opacity={pop}>
       <circle r="68" fill="#082239" stroke={c} strokeWidth="4"/>
       <circle r="49" fill="none" stroke={c} strokeWidth="2" strokeDasharray="7 8" strokeDashoffset={flow}/>
       <path d="M-17 8L-4 22L24 -16" fill="none" stroke="#e5fcff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" filter="url(#maintGlow)"/>
       <text y="112" textAnchor="middle" fill="#e7f8ff" fontSize="25" letterSpacing="2">{label}</text>
       <circle cx="0" cy="0" r={76+4*pulse} fill="none" stroke={c} strokeWidth="2" opacity=".35"/>
      </g>
    })}
   </g>
   {/* 27.4s–29s: introduce the maintenance team and its practical method */}
   <g opacity={phase3}>
    <path d="M960 270V365" stroke="#42d1ed" strokeWidth="4" strokeDasharray="8 10" strokeDashoffset={flow}/>
    <rect x="540" y="365" width="840" height="440" rx="20" fill="url(#maintPanel)" stroke="#42c9e5" strokeWidth="3"/>
    <text x="960" y="445" textAnchor="middle" fill="#8eeeff" fontSize="23" letterSpacing="7">MAINTENANCE TEAM</text>
    {/* technician silhouette */}
    <g transform="translate(700 500)">
      <circle cx="100" cy="54" r="42" fill="#0a2438" stroke="#68dff1" strokeWidth="4"/>
      <path d="M55 43Q100 -5 145 43L135 22Q100 -8 65 22Z" fill="#53cde5"/>
      <path d="M35 220Q40 125 100 125Q160 125 165 220Z" fill="#0d3651" stroke="#58cfe7" strokeWidth="4"/>
      <path d="M58 145L100 180L142 145" fill="none" stroke="#8deeff" strokeWidth="4"/>
      <path d="M158 150L205 105" stroke="#8deeff" strokeWidth="10" strokeLinecap="round"/>
      <circle cx="210" cy="100" r="22" fill="#09243a" stroke="#8deeff" strokeWidth="5"/>
      <path d="M199 89L221 111M221 89L199 111" stroke="#8deeff" strokeWidth="4"/>
    </g>
    <g transform="translate(1010 520)">
      {["标准点检","规范检修","协同处置"].map((label,i)=><g key={label} transform={`translate(0 ${i*78})`}>
       <rect width="300" height="56" rx="9" fill="#09263c" stroke={["#38d5ed","#4e9cff","#62dfc0"][i]} strokeWidth="2"/>
       <circle cx="30" cy="28" r="10" fill={["#38d5ed","#4e9cff","#62dfc0"][i]} filter="url(#maintGlow)"/>
       <text x="58" y="38" fill="#e8faff" fontSize="25" letterSpacing="2">{label}</text>
      </g>)}
    </g>
   </g>
  </svg>
  <div style={{position:"absolute",right:105,bottom:92,opacity:phase3*.8,color:"#8fb7c9",fontSize:18,letterSpacing:4}}>动力检修班 · 现场实践</div>
 </AbsoluteFill>;
}


function SafetyResponsibilityScene() {
 const f=useCurrentFrame();
 const phaseLaw=fade(f,0,16,82,96);
 const phaseSystem=fade(f,82,100,190,208);
 const phasePosts=ease(f,196,224);
 const pulse=.5+.5*Math.sin(f/6);
 const dash=-f*4.5;
 const cyan="#38d5ed", blue="#4e9cff", mint="#62dfc0", amber="#ffad54";
 const lawItems=[
  {x:440,c:cyan,title:"管行业",sub:"行业安全管理"},
  {x:960,c:blue,title:"管业务",sub:"业务工作必须管安全"},
  {x:1480,c:mint,title:"管生产经营",sub:"生产经营必须管安全"},
 ];
 return <AbsoluteFill>
  <FactoryBackdrop/>
  <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 48%,rgba(9,46,68,.18),rgba(2,9,18,.48))"}}/>
  <Header/>
  {/* 29s–32.2s: the legal principle, visualized as three coordinated pillars */}
  <div style={{position:"absolute",left:100,top:150,opacity:phaseLaw,transform:`translateY(${(1-phaseLaw)*18}px)`}}>
   <div style={{fontSize:19,letterSpacing:6,color:"#70e3f4"}}>SAFETY PRODUCTION LAW</div>
   <div style={{fontSize:43,fontWeight:800,letterSpacing:3,color:"#f0fbff",marginTop:13}}>安全生产法 · 三管三必须</div>
  </div>
  <svg viewBox="0 0 1920 1080" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
   <defs>
    <linearGradient id="safetyGlass" x1="0" y1="0" x2="0" y2="1">
     <stop stopColor="#174967"/><stop offset="1" stopColor="#071a2b"/>
    </linearGradient>
    <filter id="safetyGlow"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   </defs>
   <g opacity={phaseLaw}>
    <path d="M260 820H1660" stroke="#3aaac8" strokeWidth="3" opacity=".5"/>
    {lawItems.map((item,i)=>{
     const p=ease(f,i*8,i*8+24);
     return <g key={item.title} opacity={p} transform={`translate(${item.x} ${440+(1-p)*55})`}>
      <ellipse cy="320" rx="190" ry="25" fill={item.c} opacity={.10+.12*pulse}/>
      <path d="M-132 285V-85Q0 -145 132 -85V285Z" fill="url(#safetyGlass)" stroke={item.c} strokeWidth="3"/>
      <path d="M-150 -85H150M-150 285H150" stroke={item.c} strokeWidth="8" strokeLinecap="round" filter="url(#safetyGlow)"/>
      <path d="M-92 -54V245M92 -54V245" stroke={item.c} strokeWidth="2" opacity=".35"/>
      <circle cy="48" r="64" fill="#061a2b" stroke={item.c} strokeWidth="3"/>
      <circle cy="48" r={43+3*pulse} fill="none" stroke={item.c} strokeWidth="2" strokeDasharray="7 8" strokeDashoffset={dash}/>
      {i===0?<g stroke={item.c} strokeWidth="8" fill="none" strokeLinecap="round"><path d="M-30 75V12H30V75M-42 12H42M0 -22V12"/></g>:i===1?<g stroke={item.c} strokeWidth="8" fill="none" strokeLinecap="round"><path d="M-34 70V-12H34V70M-48 70H48M-20 18H20"/></g>:<g stroke={item.c} strokeWidth="8" fill="none" strokeLinecap="round"><path d="M-42 55H42V-10H-42ZM-20 -10V-38H20V-10M-20 20H20"/></g>}
      <text y="165" textAnchor="middle" fill="#f0fbff" fontSize="39" fontWeight="800" letterSpacing="3">{item.title}</text>
      <text y="215" textAnchor="middle" fill="#9fc5d5" fontSize="20" letterSpacing="1">{item.sub}</text>
     </g>
    })}
    <g opacity={ease(f,54,78)}>
     <path d="M440 820V885H1480V820M960 820V900" stroke="#5edcf0" strokeWidth="3" fill="none" strokeDasharray="9 12" strokeDashoffset={dash}/>
     <rect x="740" y="890" width="440" height="72" rx="12" fill="#08243a" stroke="#55d9ee" strokeWidth="2"/>
     <text x="960" y="936" textAnchor="middle" fill="#dffaff" fontSize="27" letterSpacing="4">安全责任 · 同向落实</text>
    </g>
   </g>
   {/* 32.2s–36s: build the all-employee safety responsibility system */}
   <g opacity={phaseSystem}>
    <text x="960" y="185" textAnchor="middle" fill="#eafaff" fontSize="43" fontWeight="800" letterSpacing="4">建立全员安全生产责任制</text>
    <text x="960" y="230" textAnchor="middle" fill="#8fb8c9" fontSize="20" letterSpacing="4">ONE RESPONSIBILITY SYSTEM · EVERY EMPLOYEE</text>
    <path d="M960 330V400M960 400L400 540M960 400L700 540M960 400L1220 540M960 400L1520 540" stroke="#45cce8" strokeWidth="3" fill="none" strokeDasharray="10 13" strokeDashoffset={dash}/>
    <rect x="710" y="275" width="500" height="100" rx="15" fill="url(#safetyGlass)" stroke="#55d9ee" strokeWidth="3"/>
    <circle cx="770" cy="325" r="23" fill="#0b334b" stroke="#5ce0f2" strokeWidth="3"/>
    <path d="M758 325L768 336L786 312" stroke="#e5fcff" strokeWidth="5" fill="none" strokeLinecap="round"/>
    <text x="820" y="338" fill="#f0fbff" fontSize="31" fontWeight="700" letterSpacing="3">企业安全责任体系</text>
    {["管理岗位","专业岗位","班组岗位","一线员工"].map((label,i)=>{
     const x=[400,700,1220,1520][i], c=[cyan,blue,mint,amber][i];
     const p=ease(f,102+i*9,124+i*9);
     return <g key={label} transform={`translate(${x} 550)`} opacity={p}>
      <rect x="-118" y="-75" width="236" height="205" rx="15" fill="#09263c" stroke={c} strokeWidth="3"/>
      <circle cy="-18" r="39" fill="#071b2d" stroke={c} strokeWidth="3"/>
      <circle cy="-18" r="10" fill={c} filter="url(#safetyGlow)"/>
      <path d="M-48 53Q0 12 48 53V75H-48Z" fill="#12425b" stroke={c} strokeWidth="2"/>
      <text y="112" textAnchor="middle" fill="#e7faff" fontSize="25" letterSpacing="2">{label}</text>
      <path d="M-72 150H72" stroke={c} strokeWidth="3" opacity=".65"/>
     </g>
    })}
    <g opacity={ease(f,155,178)}>
     <path d="M400 725V780H1520V725" stroke="#4ccfe8" strokeWidth="3" fill="none"/>
     <text x="960" y="835" textAnchor="middle" fill="#bfe9f4" fontSize="28" letterSpacing="4">责任链条 · 覆盖每一个岗位</text>
    </g>
   </g>
   {/* 36s–40s: clarify responsibility, scope and assessment standards */}
   <g opacity={phasePosts}>
    <text x="960" y="190" textAnchor="middle" fill="#effaff" fontSize="43" fontWeight="800" letterSpacing="4">岗位责任 · 范围清晰 · 考核有据</text>
    <text x="960" y="235" textAnchor="middle" fill="#8fb8c9" fontSize="20" letterSpacing="5">DUTY · SCOPE · ASSESSMENT</text>
    {[
     {x:340,c:cyan,title:"责任",sub:"谁来负责",lines:["岗位职责明确","责任到人"]},
     {x:960,c:blue,title:"范围",sub:"管什么、管到哪",lines:["工作边界清晰","管理要求具体"]},
     {x:1580,c:mint,title:"考核标准",sub:"做得怎么样",lines:["量化检查指标","结果考核闭环"]},
    ].map((item,i)=>{
     const p=ease(f,220+i*9,244+i*9);
     return <g key={item.title} transform={`translate(${item.x} 500) translate(0 ${(1-p)*38})`} opacity={p}>
      <rect x="-225" y="-145" width="450" height="390" rx="18" fill="url(#safetyGlass)" stroke={item.c} strokeWidth="3"/>
      <path d="M-225 -82H225" stroke={item.c} strokeWidth="2" opacity=".55"/>
      <circle cy="-30" r="48" fill="#061a2b" stroke={item.c} strokeWidth="3"/>
      {i===0?<path d="M-18 -30L-4 -15L24 -48" stroke={item.c} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>:i===1?<g stroke={item.c} strokeWidth="6" fill="none"><path d="M-28 -48H28V-12H-28Z M-16 -59V-48M16 -59V-48M-16 -30H16"/></g>:<g stroke={item.c} strokeWidth="6" fill="none"><path d="M-34 -50H34V-8H-34Z M-20 -32L-7 -19L20 -42"/></g>}
      <text y="58" textAnchor="middle" fill="#f1fbff" fontSize="37" fontWeight="800" letterSpacing="3">{item.title}</text>
      <text y="102" textAnchor="middle" fill={item.c} fontSize="21" letterSpacing="2">{item.sub}</text>
      {item.lines.map((line,j)=><g key={line} transform={`translate(-150 ${155+j*48})`}>
       <circle r="6" fill={item.c} filter="url(#safetyGlow)"/>
       <text x="22" y="8" fill="#cde5ee" fontSize="22" letterSpacing="1">{line}</text>
      </g>)}
     </g>
    })}
    <path d="M565 500H735M1185 500H1355" stroke="#55d8ef" strokeWidth="3" strokeDasharray="9 12" strokeDashoffset={dash}/>
    <g opacity={ease(f,285,310)}>
     <rect x="650" y="825" width="620" height="78" rx="12" fill="#08243a" stroke="#4dcfe8" strokeWidth="2"/>
     <text x="960" y="875" textAnchor="middle" fill="#e7faff" fontSize="28" letterSpacing="4">职责明确 · 边界清楚 · 考核可执行</text>
    </g>
   </g>
  </svg>
 </AbsoluteFill>;
}



function GridResponsibilityScene() {
 const f=useCurrentFrame();
 const intro=ease(f,0,22);
 const pillars=ease(f,42,82);
 const network=ease(f,170,205);
 const pulse=.5+.5*Math.sin(f/6);
 const dash=-f*4.5;
 const items=[
  {title:"全员有责",sub:"责任落实到每个人",c:"#38d5ed",kind:0},
  {title:"全域覆盖",sub:"安全管理无盲区",c:"#4e9cff",kind:1},
  {title:"全链贯穿",sub:"管理流程全贯通",c:"#62dfc0",kind:2},
  {title:"全时管控",sub:"风险管控不断档",c:"#ffad54",kind:3},
 ];
 return <AbsoluteFill>
  <FactoryBackdrop/>
  <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 48%,rgba(8,48,72,.18),rgba(2,9,18,.58))"}}/>
  <Header/>
  {/* 38s–40s: establish the factory-wide grid */}
  <div style={{position:"absolute",left:100,top:150,opacity:intro,transform:`translateY(${(1-intro)*18}px)`}}>
   <div style={{fontSize:19,letterSpacing:6,color:"#70e3f4"}}>FACTORY-WIDE SAFETY GRID</div>
   <div style={{fontSize:43,fontWeight:800,letterSpacing:3,color:"#effaff",marginTop:13}}>构建网格化安全管理架构</div>
  </div>
  <svg viewBox="0 0 1920 1080" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
   <defs>
    <linearGradient id="gridPillar" x1="0" y1="0" x2="0" y2="1">
     <stop stopColor="#174967"/><stop offset="1" stopColor="#071a2b"/>
    </linearGradient>
    <filter id="gridPillarGlow"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   </defs>
   {/* Four principles enter as four coordinated pillars */}
   <g opacity={pillars}>
    <path d="M150 805H1770" stroke="#45cce8" strokeWidth="2" opacity=".35"/>
    {items.map((item,i)=>{
     const p=ease(f,42+i*12,70+i*12);
     const x=255+i*470;
     return <g key={item.title} transform={`translate(${x} ${475+(1-p)*42})`} opacity={p}>
      <ellipse cy="310" rx="190" ry="22" fill={item.c} opacity={.13+.1*pulse}/>
      <rect x="-188" y="-155" width="376" height="345" rx="18" fill="url(#gridPillar)" stroke={item.c} strokeWidth="3"/>
      <path d="M-188 -105H188" stroke={item.c} strokeWidth="2" opacity=".65"/>
      <circle cy="-40" r="66" fill="#061b2d" stroke={item.c} strokeWidth="3"/>
      <circle cy="-40" r={50+4*pulse} fill="none" stroke={item.c} strokeWidth="2" strokeDasharray="8 9" strokeDashoffset={dash}/>
      {item.kind===0?<g fill="none" stroke={item.c} strokeWidth="7" strokeLinecap="round"><circle cy="-64" r="14"/><path d="M-30 -7Q-27 -40 0 -40Q27 -40 30 -7M-42 12H42"/></g>
       :item.kind===1?<g fill="none" stroke={item.c} strokeWidth="6"><path d="M-38 -68H38V-20H-38Z M-38 -4H38V30H-38Z M-8 -68V-4M8 -4V30"/></g>
       :item.kind===2?<g fill="none" stroke={item.c} strokeWidth="6" strokeLinecap="round"><path d="M-38 -54H28L14 -68M28 -54L14 -40M38 0H-28L-14 -14M-28 0L-14 14"/></g>
       :<g fill="none" stroke={item.c} strokeWidth="6" strokeLinecap="round"><circle r="38"/><path d="M0 -25V2L19 17"/></g>}
      <text y="77" textAnchor="middle" fill="#f0fbff" fontSize="36" fontWeight="800" letterSpacing="3">{item.title}</text>
      <text y="128" textAnchor="middle" fill="#a8cbd9" fontSize="21" letterSpacing="2">{item.sub}</text>
      <path d="M-112 160H112" stroke={item.c} strokeWidth="3" opacity=".75" filter="url(#gridPillarGlow)"/>
     </g>
    })}
   </g>

  </svg>
 </AbsoluteFill>;
}


function MaintenanceScopeRiskScene() {
 const f=useCurrentFrame();
 const hierarchy=fade(f,0,16,120,138);
 const station=fade(f,125,145,270,290);
 const risks=ease(f,280,315);
 const pulse=.5+.5*Math.sin(f/6);
 const dash=-f*4.2;
 const cyan="#38d5ed", blue="#4e9cff", mint="#62dfc0", amber="#ffad54";
 return <AbsoluteFill>
  <FactoryBackdrop/>
  <div style={{position:"absolute",inset:0,background:"linear-gradient(110deg,rgba(2,11,22,.22),rgba(3,12,24,.58))"}}/>
  <Header/>
  <svg viewBox="0 0 1920 1080" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
   <defs>
    <linearGradient id="scopePanel" x1="0" y1="0" x2="0" y2="1">
     <stop stopColor="#174967"/><stop offset="1" stopColor="#071a2b"/>
    </linearGradient>
    <filter id="scopeGlow"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   </defs>
   {/* 48s–52s: responsibility is transmitted level by level */}
   <g opacity={hierarchy}>
    <text x="960" y="160" textAnchor="middle" fill="#effaff" fontSize="42" fontWeight="800" letterSpacing="4">层层压实 · 责任到岗</text>
    <text x="960" y="205" textAnchor="middle" fill="#8fb8c9" fontSize="19" letterSpacing="5">RESPONSIBILITY CASCADE</text>
    <path d="M960 320V770" stroke="#55d9ee" strokeWidth="4" strokeDasharray="10 12" strokeDashoffset={dash} filter="url(#scopeGlow)"/>
    {[
     {label:"科级",sub:"统筹部署",c:cyan},
     {label:"专业组",sub:"专业管理",c:blue},
     {label:"专业工程师",sub:"技术把关",c:mint},
     {label:"班组",sub:"现场落实",c:amber},
    ].map((item,i)=>{
     const p=ease(f,12+i*13,34+i*13);
     const y=290+i*155;
     return <g key={item.label} opacity={p} transform={`translate(960 ${y})`}>
      <rect x="-340" y="-48" width="680" height="96" rx="14" fill="url(#scopePanel)" stroke={item.c} strokeWidth="3"/>
      <circle cx="-275" cy="0" r="23" fill="#061a2b" stroke={item.c} strokeWidth="3"/>
      <path d="M-286 0L-277 10L-260 -12" stroke="#e7fcff" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <text x="-225" y="11" fill="#f0fbff" fontSize="31" fontWeight="800" letterSpacing="3">{item.label}</text>
      <text x="285" y="8" textAnchor="end" fill="#b5d4df" fontSize="22" letterSpacing="2">{item.sub}</text>
      <path d="M-70 62H70" stroke={item.c} strokeWidth="2" opacity=".55"/>
     </g>
    })}
    <g opacity={ease(f,88,110)}>
     <rect x="610" y="930" width="700" height="66" rx="10" fill="#08243a" stroke="#4dcfe8" strokeWidth="2"/>
     <text x="960" y="972" textAnchor="middle" fill="#e7faff" fontSize="25" letterSpacing="4">从科级到班组 · 层层压实到岗位</text>
    </g>
   </g>
   {/* 52s–57s: maintenance team responsibility across fourteen station houses */}
   <g opacity={station}>
    <text x="960" y="155" textAnchor="middle" fill="#effaff" fontSize="42" fontWeight="800" letterSpacing="4">动力检修班 · 负责 14 座站房</text>
    <text x="960" y="200" textAnchor="middle" fill="#8fb8c9" fontSize="19" letterSpacing="5">EQUIPMENT MAINTENANCE & SERVICE</text>
    <rect x="205" y="260" width="1510" height="610" rx="20" fill="rgba(5,22,37,.76)" stroke="#3d9dbb" strokeWidth="3"/>
    <text x="255" y="315" fill="#a9d7e7" fontSize="21" letterSpacing="4">14 UTILITY STATIONS</text>
    {Array.from({length:14},(_,i)=>{
     const col=i%7,row=Math.floor(i/7);
     const x=260+col*202,y=360+row*220;
     const c=[cyan,blue,mint,amber][i%4];
     const p=ease(f,145+i*5,165+i*5);
     return <g key={i} opacity={p} transform={`translate(${x} ${y})`}>
      <rect width="165" height="165" rx="12" fill="url(#scopePanel)" stroke={c} strokeWidth="2.5"/>
      <path d="M22 125V65H55V45H112V65H143V125Z" fill="#0b3048" stroke={c} strokeWidth="2"/>
      <path d="M35 125V88H60V125M72 125V75H96V125M108 125V94H130V125" fill="#123e58" stroke="#4b9fba" strokeWidth="1.5"/>
      <circle cx="82" cy="35" r="7" fill={c} filter="url(#scopeGlow)"/>
      <text x="82" y="153" textAnchor="middle" fill="#e8faff" fontSize="19" letterSpacing="1">站房 {String(i+1).padStart(2,"0")}</text>
     </g>
    })}
    <g opacity={.65+.3*pulse}>
     <path d="M260 820H1660" stroke="#55d9ee" strokeWidth="2" strokeDasharray="10 15" strokeDashoffset={dash}/>
     <circle cx={270+((f*8)%1370)} cy="820" r="7" fill="#e5fdff" filter="url(#scopeGlow)"/>
    </g>
   </g>
   {/* 57s–66s: introduce the principal occupational and equipment risks */}
   <g opacity={risks}>
    <text x="960" y="155" textAnchor="middle" fill="#effaff" fontSize="42" fontWeight="800" letterSpacing="4">设备维修维护 · 重点风险识别</text>
    <text x="960" y="200" textAnchor="middle" fill="#8fb8c9" fontSize="19" letterSpacing="5">KEY RISKS IN MAINTENANCE OPERATIONS</text>
    {[
     {x:270,c:cyan,title:"压力容器",sub:"承压设备风险",kind:0},
     {x:730,c:blue,title:"触电",sub:"电气作业风险",kind:1},
     {x:1190,c:mint,title:"噪声",sub:"职业健康风险",kind:2},
     {x:1650,c:amber,title:"物体打击",sub:"现场作业风险",kind:3},
    ].map((item,i)=>{
     const p=ease(f,305+i*12,330+i*12);
     return <g key={item.title} transform={`translate(${item.x} 535) translate(0 ${(1-p)*35})`} opacity={p}>
      <rect x="-195" y="-190" width="390" height="390" rx="18" fill="url(#scopePanel)" stroke={item.c} strokeWidth="3"/>
      <circle cy="-75" r="76" fill="#061b2d" stroke={item.c} strokeWidth="3"/>
      <circle cy="-75" r={60+4*pulse} fill="none" stroke={item.c} strokeWidth="2" strokeDasharray="8 10" strokeDashoffset={dash}/>
      {item.kind===0?<g fill="none" stroke={item.c} strokeWidth="7"><rect x="-38" y="-130" width="76" height="110" rx="30"/><path d="M-50 -20H50M-25 -140V-125M25 -140V-125"/></g>
       :item.kind===1?<path d="M8 -140L-35 -68H-2L-18 -10L42 -91H8Z" fill={item.c} stroke="#c9f7ff" strokeWidth="2"/>
       :item.kind===2?<g fill="none" stroke={item.c} strokeWidth="6" strokeLinecap="round"><path d="M-42 -115Q-70 -75 -42 -35M-10 -130Q-38 -75 -10 -20M22 -115Q-6 -75 22 -35M52 -95Q24 -75 52 -55"/></g>
       :<g fill="none" stroke={item.c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"><path d="M-45 -30L0 -125L45 -30Z"/><path d="M0 -95V-62M0 -48V-45"/></g>}
      <text y="65" textAnchor="middle" fill="#f0fbff" fontSize="34" fontWeight="800" letterSpacing="3">{item.title}</text>
      <text y="112" textAnchor="middle" fill="#b3d2df" fontSize="21" letterSpacing="2">{item.sub}</text>
      <path d="M-100 155H100" stroke={item.c} strokeWidth="3" filter="url(#scopeGlow)"/>
     </g>
    })}
    <g opacity={ease(f,480,515)}>
     <rect x="550" y="850" width="820" height="76" rx="12" fill="#08243a" stroke="#4dcfe8" strokeWidth="2"/>
     <text x="960" y="898" textAnchor="middle" fill="#e7faff" fontSize="27" letterSpacing="4">识别风险 · 落实管控 · 保障安全检修</text>
    </g>
   </g>
  </svg>
 </AbsoluteFill>;
}

export const Opening15:React.FC=()=>{
 return <AbsoluteFill style={{background:C.bg,fontFamily:'"Microsoft YaHei","Noto Sans CJK SC",sans-serif'}}>
   <Sequence from={0} durationInFrames={150}><Opening/></Sequence>
   <Sequence from={150} durationInFrames={150}><Stats/></Sequence>
   {/* Utility-media animation continues through the narration ending at ~17.7s. */}
   <Sequence from={300} durationInFrames={231}><FlowScene/></Sequence>
   {/* 17.7s–22s: uninterrupted supply to the production plant. */}
   <Sequence from={531} durationInFrames={129}><ContinuousSupplyScene/></Sequence>
   {/* 17s–20s: subtitle animation layered over the existing footage only. */}
   <Sequence from={510} durationInFrames={90}><PowerGuaranteeText/></Sequence>
   {/* 22s–29s: continue the established industrial visual language; narration audio stays continuous. */}
   <Sequence from={660} durationInFrames={210}><MaintenanceIntroScene/></Sequence>
   {/* 29s–40s: safety production responsibility system; original narration track remains continuous. */}
   <Sequence from={870} durationInFrames={330}><SafetyResponsibilityScene/></Sequence>
   {/* 38s–56s: grid architecture and layered responsibility deployment. */}
   <Sequence from={1140} durationInFrames={300}><GridResponsibilityScene/></Sequence>
   {/* 48s–66s: hierarchy, fourteen station houses, and maintenance risk categories. */}
   <Sequence from={1440} durationInFrames={540}><MaintenanceScopeRiskScene/></Sequence>
   <Audio src={staticFile("audio/narration.mp3")} volume={1}/>
   <Audio src={staticFile("audio/animation-fx.wav")} volume={0.28}/>
 </AbsoluteFill>
}
