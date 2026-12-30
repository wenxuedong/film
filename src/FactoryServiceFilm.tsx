import React from 'react';
import {
  AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig,
} from 'remotion';

const FPS = 30;
const TOTAL_SECONDS = 260.911;
const TOTAL_FRAMES = Math.ceil(TOTAL_SECONDS * FPS);
const C = {
  bg: '#061321', panel: '#0b2235', cyan: '#38d5ed', blue: '#1688c7',
  white: '#f2f8fc', muted: '#91adbd', orange: '#ffad54', red: '#ff5b5b', green: '#62dfc0',
};
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

type SceneData = {
  id: string; title: string; eyebrow: string; lead: string; sub: string;
  facts: string[]; labels: string[]; lines: string[]; narration: string[];
};

// Each narration sentence is treated as a timed animation beat. No subtitle track is rendered.
const SCENES: SceneData[] = [
 {id:'opening',title:'动力保障 · 支撑生产',eyebrow:'POWER SYSTEM / RELIABLE OPERATION',lead:'长春整车制造部 · 工厂服务科',sub:'统筹管理  ·  运行保障',facts:['887','21'],labels:['套动力设备','座动力站房'],lines:['压缩空气','循环水','冷冻水'],narration:[
  '长春整车制造部工厂服务科，',
  '负责全厂动力设施的统筹管理与运行保障。',
  '887套设备、21座站房稳定运行，',
  '压缩空气、循环水、冷冻水等动力介质昼夜不间断供应，',
  '为全厂生产提供坚实可靠的动力保障。',
 ]},
 {id:'question',title:'安全责任 · 如何落实到岗',eyebrow:'SAFETY RESPONSIBILITY',lead:'设备多 · 介质复杂',sub:'安全责任怎么落到每个岗位？',facts:['设备多','介质复杂'],labels:['设备运行场景','多种动力介质'],lines:['安全责任','落实到岗'],narration:[
  '设备多、介质复杂，',
  '安全责任怎么落到每个岗位，',
  '接下来汇报一下动力检修班的做法。',
 ]},
 {id:'grid',title:'构建全员安全责任网格',eyebrow:'GRID RESPONSIBILITY',lead:'全员有责 · 全域覆盖',sub:'全链贯穿 · 全时管控',facts:['科级','专业组','专业工程师','班组','岗位'],labels:['逐级管理','专业落实','责任传递','一线执行','落实到人'],lines:['全员有责','全域覆盖','全链贯穿','全时管控'],narration:[
  '安全生产法要求“三管三必须”，',
  '企业必须建立全员安全生产责任制，',
  '明确各岗位的责任、范围和考核标准。',
  '按照部署，工厂服务科构建起“全员有责、全域覆盖、全链贯穿、全时管控”的网格架构，',
  '从科级到专业组、专业工程师、班组，层层压实到岗位。',
 ]},
 {id:'risk',title:'动力检修班 · 责任与风险',eyebrow:'FRONTLINE RISK CONTROL',lead:'14座站房',sub:'设备维修维护 · 风险辨识到岗',facts:['压力容器','触电','噪声','物体打击'],labels:['设备压力风险','电气安全风险','职业健康风险','现场作业风险'],lines:['责任压到一线','守护每位员工'],narration:[
  '动力检修班负责14座站房的设备维修维护，',
  '主要涉及压力容器、触电、噪声、物体打击等风险。',
  '责任压到一线，',
  '就是为了让每位员工不受伤害，',
  '这是对生命的守护。',
 ]},
 {id:'method',title:'班组落实 · 核心管理方法',eyebrow:'SAFETY MANAGEMENT METHOD',lead:'1制  ·  3单  ·  2卡',sub:'再加  1会  ·  1红线',facts:['1制','3单','2卡','1会','1红线'],labels:['制度','清单','作业卡','班前会','安全底线'],lines:['责任制度','岗位清单','风险清单','标准化作业卡','事故卡'],narration:[
  '班组怎么落？',
  '核心是“1制3单2卡”，',
  '再加“1会1红线”。',
  '“1制”：公司级《安全生产责任制度》，',
  '逐级签订安全责任书，',
  '先把“谁负责、负什么责”立起来，',
  '依规履职是每个岗位的标准动作。',
 ]},
 {id:'lists',title:'3单 · 责任清单与风险清单',eyebrow:'RESPONSIBILITY / ACTION / RISK',lead:'责任清晰 · 履职可查',sub:'从岗位要求到现场重点风险',facts:['12','19','8','17'],labels:['班长责任','班长履职','技工责任','技工履职'],lines:['岗位安全责任清单','岗位履职清单','重点安全风险应知应会清单'],narration:[
  '“3单”：前两单把岗位安全责任清单与履职清单合二为一，',
  '细化到班长和员工：',
  '班长12条责任、19条履职，',
  '机电技工8条责任、17条履职；',
  '动作有频次、产出有记录，可检查、可追溯，',
  '还做成手机口袋书随时对照。',
  '第三单，是重点安全风险应知应会清单：',
  '把原来7条偏宽泛的危险因素辨识，',
  '结合现场提炼成班组5条重点风险，',
  '让一线一眼看清本岗位该重点防什么。',
  '推进时按节点分段，',
  '自上而下宣贯、自下而上反馈，充分讨论再定稿，',
  '让大家不仅知道“要我做什么”，更清楚“我该怎么干”。',
 ]},
 {id:'cards',title:'2卡 · 标准化作业与事故警示',eyebrow:'STANDARD WORK / LESSONS LEARNED',lead:'标准化作业卡',sub:'事故卡 · 扫码学习 · 操作前提醒',facts:['作业组 A','作业组 B','作业组 C'],labels:['图文步骤','操作要点','安全提醒'],lines:['场景','原因','怎么规避'],narration:[
  '“2卡”：标准化作业卡按三个作业组分别制定，',
  '图文并茂，覆盖日常全部维修维护，',
  '拿起来就能照着做；',
  '事故卡把同类设备、同类场景发生过的事故悬挂到现场，',
  '配二维码随时学。',
  '场景、原因、怎么规避，',
  '就摆在设备旁边，成为操作前的一次提醒。',
 ]},
 {id:'meeting',title:'1会 · 班前会与AI听记',eyebrow:'DAILY SAFETY MEETING',lead:'3讲 · 2看 · 1交流',sub:'讲风险 / 讲变更 / 讲事故',facts:['3讲','2看','1交流'],labels:['风险 · 变更 · 事故','劳保穿戴 · 安全锁 · 精神状态','重点风险点评交流'],lines:['高高兴兴上班来','安安全全回家去'],narration:[
  '“1会”：每天班前会落实“3讲、2看、1交流”——',
  '讲风险、讲变更、讲事故；',
  '看劳保穿戴与安全锁使用、看人员精神状态；',
  '再围绕重点风险点评交流，',
  '最后一句安全喊话：',
  '“高高兴兴上班来，安安全全回家去”。',
  '钉钉AI听记每日提醒开会与上传，',
  '从问题回顾、人员与劳保确认，到风险识别、管控措施、安全喊话，逐项打分排名；',
  '各维保班组已全面推广，',
  '均达到内部合格标准。',
 ]},
 {id:'redline',title:'1红线 · 守住安全底线',eyebrow:'SAFETY BOUNDARY',lead:'公司级 5条',sub:'制造部 7条安全红线',facts:['5条','7条','148','39'],labels:['公司级安全红线','制造部安全红线','项重大事故隐患','项班组涉及隐患'],lines:['筛选班组作业涉及项','明确到具体人员'],narration:[
  '“1红线”：从公司级5条、制造部7条安全红线中，',
  '筛出班组作业涉及项，范围更小、记得更牢；',
  '同时从148项重大事故隐患中，',
  '整理出班组涉及的39项，',
  '明确到具体人员。',
 ]},
 {id:'ending',title:'责任到岗 · 守护到人',eyebrow:'SAFETY IS EVERYONE’S RESPONSIBILITY',lead:'责任到岗 · 履职到点',sub:'风险到边 · 守护到人',facts:['该做什么','不该碰什么','发现问题找谁'],labels:['清单有要求','红线有边界','问题有责任人'],lines:['高高兴兴上班来','安安全全回家去'],narration:[
  '从一张清单到一张卡，',
  '从班前会一句提醒到现场一条红线，',
  '网格化不是多了一本台账，',
  '而是让每个人拿起工具前，',
  '都清楚该做什么、不该碰什么、发现问题找谁。',
  '责任到岗、履职到点、风险到边、守护到人。',
  '高高兴兴上班来，安安全全回家去——',
  '这就是动力检修班的答卷。',
 ]},
];

// Existing chapter boundaries are retained as anchors; sentence beats are distributed by spoken-text weight.
const CHAPTER_ANCHORS = [0, 22, 42, 68, 88, 118, 147, 187, 209, 224, TOTAL_SECONDS];
const phraseWeight = (s: string) => {
  const chars = [...s.replace(/[“”‘’《》、，。！？；：,.!?;:\s]/g, '')].length;
  const punctuationPause = (s.match(/[，、；：]/g)?.length || 0) * 0.20 + (s.match(/[。！？]/g)?.length || 0) * 0.42;
  return Math.max(2.2, chars / 4.15 + punctuationPause);
};
const TIMED_SCENES = SCENES.map((scene, index) => {
  const start = CHAPTER_ANCHORS[index];
  const end = CHAPTER_ANCHORS[index + 1];
  const weights = scene.narration.map(phraseWeight);
  const total = weights.reduce((a, b) => a + b, 0);
  let t = start;
  const beats = scene.narration.map((text, i) => {
    const beatStart = t;
    t = i === scene.narration.length - 1 ? end : t + (end - start) * weights[i] / total;
    return {text, start: beatStart, end: t};
  });
  return {...scene, start, end, beats};
});

function Background({seed}:{seed:number}) {
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:'radial-gradient(ellipse at 52% 42%, #123b55 0%, #081d30 48%, #030b14 100%)'}}>
  <div style={{position:'absolute',inset:0,opacity:.12,backgroundImage:'linear-gradient(rgba(65,190,225,.45) 1px,transparent 1px),linear-gradient(90deg,rgba(65,190,225,.45) 1px,transparent 1px)',backgroundSize:'72px 72px',transform:`perspective(800px) rotateX(52deg) scale(${1+Math.sin((f+seed*13)/80)*.025})`,transformOrigin:'center 70%'}}/>
  <svg viewBox="0 0 1920 1080" style={{position:'absolute',inset:0,width:'100%',height:'100%',opacity:.58}}>
   <defs><linearGradient id={`steel-${seed}`} x2="0" y2="1"><stop stopColor="#1b526e"/><stop offset="1" stopColor="#092033"/></linearGradient></defs>
   <path d="M0 780L180 780V550H320V710H470V480H650V660H790V530H930V750H1110V510H1280V690H1440V460H1630V710H1920V1080H0Z" fill={`url(#steel-${seed})`} opacity=".58"/>
   {Array.from({length:18},(_,i)=><path key={i} d={`M${i*115} 780v-${100+(i%4)*35}h70v${100+(i%4)*35}`} stroke="#5ba6c5" opacity=".24" fill="none"/>)}
  </svg>
  <AbsoluteFill style={{background:'linear-gradient(180deg,rgba(2,8,15,.12),transparent 55%,rgba(2,8,15,.72))'}}/>
 </AbsoluteFill>;
}

function KineticText({text,progress,large=false}:{text:string;progress:number;large?:boolean}) {
 const chars=[...text];
 const shown=Math.max(1,Math.ceil(chars.length*clamp((progress-.05)/.68)));
 return <div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',alignItems:'center',gap:large?5:3,lineHeight:1.5,textAlign:'center'}}>
  {chars.map((ch,i)=>{
   const p=clamp((progress-.04-i/Math.max(chars.length,1)*.72)*4.8);
   return <span key={i} style={{display:'inline-block',opacity:p,transform:`translateY(${(1-p)*24}px) scale(${.92+p*.08})`,filter:`blur(${(1-p)*5}px)`,color:/[0-9一二三四五六七八九十]/.test(ch)?C.cyan:C.white,fontSize:large?52:36,fontWeight:ch===' '?400:750,textShadow:'0 4px 20px rgba(0,0,0,.5)'}}>{i<shown?ch:''}</span>;
  })}
 </div>;
}

function Header({scene,progress}:{scene:any;progress:number}) {
 const p=ease(progress,0,.18);
 return <div style={{position:'absolute',left:100,top:55,right:100,opacity:p,transform:`translateY(${(1-p)*-18}px)`}}>
  <div style={{display:'flex',alignItems:'center',gap:16}}><div style={{width:5,height:34,background:C.cyan,boxShadow:'0 0 18px #38d5ed'}}/><div style={{fontSize:20,letterSpacing:4,color:'#b9d4e2',fontWeight:600}}>长春整车制造部 · 工厂服务科</div></div>
  <div style={{fontSize:15,color:C.cyan,letterSpacing:5,marginTop:42}}>{scene.eyebrow}</div>
  <div style={{fontSize:46,fontWeight:800,color:C.white,letterSpacing:3,marginTop:10,textShadow:'0 6px 24px #000'}}>{scene.title}</div>
 </div>;
}

function AnimatedFacts({scene,beatIndex,beatProgress}:{scene:any;beatIndex:number;beatProgress:number}) {
 const active = Math.min(scene.facts.length-1, Math.floor(beatProgress * scene.facts.length));
 return <div style={{position:'absolute',right:115,top:330,width:760,minHeight:400,display:'grid',gridTemplateColumns:scene.facts.length===2?'1fr 1fr':scene.facts.length===3?'1fr 1fr 1fr':'1fr 1fr',gridAutoRows:'minmax(145px,auto)',gap:18,alignContent:'center'}}>
  {scene.facts.map((v:string,i:number)=>{
   const isActive=i===active;
   const reveal=clamp((beatProgress*scene.facts.length-i+.15)*2.2);
   const passed=i<active;
   return <div key={i} style={{position:'relative',border:`1px solid ${isActive?C.cyan:'rgba(68,199,229,.25)'}`,background:isActive?'linear-gradient(140deg,rgba(15,65,88,.96),rgba(5,20,34,.94))':'rgba(5,20,34,.68)',padding:'24px 26px',minHeight:130,display:'flex',flexDirection:'column',justifyContent:'center',opacity:passed?0.72:Math.max(.25,reveal),transform:`translateY(${(1-reveal)*28}px) scale(${isActive?1.025:1})`,boxShadow:isActive?'0 0 32px rgba(56,213,237,.16)':'0 15px 45px rgba(0,0,0,.18)',transition:'none'}}>
    <div style={{fontSize:v.length>6?27:44,fontWeight:850,color:i===scene.facts.length-1&&scene.id==='redline'?C.orange:C.cyan,letterSpacing:1}}>{v}</div>
    <div style={{fontSize:18,color:'#a9c5d3',marginTop:12,letterSpacing:1}}>{scene.labels[i]||''}</div>
    <div style={{position:'absolute',left:0,bottom:0,height:3,width:`${reveal*100}%`,background:C.cyan,boxShadow:'0 0 12px #38d5ed'}}/>
   </div>;
  })}
 </div>;
}


// Visual-only beat for the narration:
// “负责全厂动力设施的统筹管理与运行保障。”
// No caption or kinetic text is shown during this beat.
function PowerCoordinationAnimation({progress, frame}:{progress:number;frame:number}) {
 const reveal=ease(progress,0.03,0.42);
 const flow=frame*2.2;
 const nodes=[
  {x:170,y:115},{x:170,y:245},{x:170,y:375},
  {x:590,y:115},{x:590,y:245},{x:590,y:375},
 ];
 return <div style={{position:'absolute',left:105,right:105,top:205,bottom:105,overflow:'hidden'}}>
  <svg viewBox="0 0 1710 650" width="100%" height="100%" style={{overflow:'visible'}}>
   <defs>
    <linearGradient id="powerPanel" x1="0" y1="0" x2="1" y2="1">
     <stop offset="0" stopColor="#123e59"/><stop offset="1" stopColor="#071a2c"/>
    </linearGradient>
    <linearGradient id="powerLine" x1="0" y1="0" x2="1" y2="0">
     <stop offset="0" stopColor="#38d5ed" stopOpacity=".08"/>
     <stop offset=".5" stopColor="#38d5ed"/>
     <stop offset="1" stopColor="#38d5ed" stopOpacity=".1"/>
    </linearGradient>
    <filter id="powerGlow"><feGaussianBlur stdDeviation="7" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   </defs>
   {/* Blueprint floor and factory footprint */}
   <g opacity={.16*reveal} stroke="#5bbbd5" fill="none" strokeWidth="1">
    {Array.from({length:15},(_,i)=><path key={'v'+i} d={`M${i*122} 25V610`}/>)}
    {Array.from({length:6},(_,i)=><path key={'h'+i} d={`M15 ${i*105+35}H1695`}/>)}
   </g>
   <g transform="translate(640 105)" opacity={reveal}>
    <path d="M0 370V150L85 150V70H210V150H290V110H420V370Z" fill="url(#powerPanel)" stroke="#4fcbe5" strokeWidth="3"/>
    <path d="M25 370V205H95V370M125 370V180H190V370M225 370V205H280V370M315 370V165H390V370" fill="#0b263b" stroke="#3288a8" strokeWidth="2"/>
    <path d="M85 70V25H210V70M290 110V55H420V110" fill="none" stroke="#58d7ed" strokeWidth="3"/>
    {Array.from({length:12},(_,i)=><rect key={i} x={25+(i%6)*63} y={390+Math.floor(i/6)*18} width="42" height="5" rx="2" fill="#3ca9c7" opacity=".6"/>)}
    <path d="M-25 405H450" stroke="#38d5ed" strokeWidth="3" opacity=".55"/>
   </g>
   {/* Central energy dispatch / coordination hub */}
   <g transform="translate(1390 265)" opacity={reveal}>
    <circle r="105" fill="#0a263b" stroke="#38d5ed" strokeWidth="2" opacity=".9"/>
    <circle r="82" fill="none" stroke="#38d5ed" strokeWidth="2" strokeDasharray="8 10" strokeDashoffset={-flow}/>
    <circle r="58" fill="#0f3a52" stroke="#8cecff" strokeWidth="2" filter="url(#powerGlow)"/>
    <path d="M-32 8H32M-23 -12H23M-13 -32H13M-23 28H23" stroke="#b8f5ff" strokeWidth="5" strokeLinecap="round"/>
    <path d="M0 -46V-20M-46 0H-20M46 0H20M0 46V20" stroke="#38d5ed" strokeWidth="3"/>
   </g>
   {/* Main energy trunk and branches */}
   <g fill="none" strokeWidth="4" opacity={reveal}>
    <path d="M0 325H520Q575 325 610 290L650 250" stroke="#38d5ed" strokeOpacity=".45"/>
    <path d="M610 250H640" stroke="#38d5ed"/>
    <path d="M1060 250H1285" stroke="#38d5ed" strokeDasharray="12 10" strokeDashoffset={-flow}/>
    <path d="M1285 250H1390" stroke="#38d5ed"/>
    <path d="M1060 250Q1115 250 1140 205L1210 135H1280" stroke="#4e9cff" strokeDasharray="12 10" strokeDashoffset={flow}/>
    <path d="M1060 250Q1115 250 1140 295L1210 365H1280" stroke="#62dfc0" strokeDasharray="12 10" strokeDashoffset={-flow}/>
   </g>
   {/* Equipment and utility stations */}
   {nodes.map((n,i)=>{
    const active=ease(progress,.12+i*.075,.42+i*.075);
    return <g key={i} transform={`translate(${n.x} ${n.y})`} opacity={active}>
     <rect x="-52" y="-35" width="104" height="70" rx="8" fill="#0c2b40" stroke={i%3===0?'#38d5ed':i%3===1?'#4e9cff':'#62dfc0'} strokeWidth="2"/>
     <path d="M-34 18V-7H-15V18M-5 18V-22H14V18M24 18V-1H39V18" stroke="#a8eaf5" strokeWidth="3" fill="none"/>
     <circle cx="0" cy="-48" r="5" fill="#72efff" filter="url(#powerGlow)"/>
    </g>;
   })}
   {/* Pulses travelling from facilities through the network */}
   {[0,1,2,3,4,5].map((i)=>{
    const x=170+((frame*4+i*230)%1120);
    const y=115+(i%3)*130;
    return <circle key={i} cx={x} cy={y} r="5" fill="#b8f7ff" filter="url(#powerGlow)" opacity={reveal*.9}/>;
   })}
   {/* Rotating scan over the whole coordinated system */}
   <g transform="translate(850 325)" opacity={.18*reveal}>
    <circle r={220+Math.sin(frame/18)*8} fill="none" stroke="#38d5ed" strokeWidth="1.5"/>
    <path d={`M0 0L${Math.cos(frame/24)*220} ${Math.sin(frame/24)*220}`} stroke="#8cecff" strokeWidth="2"/>
   </g>
  </svg>
 </div>;
}

function Scene({scene,index}:{scene:any;index:number}) {
 const f=useCurrentFrame();
 const {fps}=useVideoConfig();
 const localSeconds=f/fps;
 const activeIndex=Math.max(0,scene.beats.findIndex((b:any)=>localSeconds>=b.start-scene.start && localSeconds<b.end-scene.start));
 const beat=scene.beats[Math.min(activeIndex,scene.beats.length-1)];
 const beatStart=(beat.start-scene.start)*fps;
 const beatEnd=(beat.end-scene.start)*fps;
 const beatProgress=clamp((f-beatStart)/Math.max(1,beatEnd-beatStart));
 const entrance=spring({frame:f,fps,config:{damping:22,stiffness:55}});
 const beatChange=ease(f,beatStart,beatStart+10);
 const titleSize=beat.text.length>30?40:beat.text.length>19?46:54;
 return <AbsoluteFill>
  <Background seed={index}/><Header scene={scene} progress={entrance}/>
  {!(scene.id==='opening' && activeIndex===1) && <>
   <div style={{position:'absolute',left:105,right:105,top:320,height:280,display:'flex',alignItems:'center',justifyContent:'center'}}>
    <div key={`${scene.id}-${activeIndex}`} style={{width:'100%',padding:'32px 42px',background:'linear-gradient(100deg,rgba(3,17,29,.88),rgba(8,35,53,.66))',borderLeft:`5px solid ${scene.id==='redline'?C.red:C.cyan}`,boxShadow:'0 20px 70px rgba(0,0,0,.25)',transform:`translateX(${(1-beatChange)*-38}px)`,opacity:beatChange}}>
     <div style={{fontSize:16,color:scene.id==='redline'?C.orange:C.cyan,letterSpacing:5,marginBottom:18}}>LIVE NARRATION · {String(activeIndex+1).padStart(2,'0')} / {String(scene.beats.length).padStart(2,'0')}</div>
     <div style={{fontSize:titleSize,fontWeight:800,letterSpacing:2,minHeight:95}}><KineticText text={beat.text} progress={beatProgress} large/></div>
    </div>
   </div>
   <AnimatedFacts scene={scene} beatIndex={activeIndex} beatProgress={beatProgress}/>
   <div style={{position:'absolute',left:110,bottom:165,width:650}}>
    <div style={{fontSize:28,color:'#c3dce7',letterSpacing:2,opacity:ease(beatProgress,.25,.65),transform:`translateY(${(1-ease(beatProgress,.25,.65))*14}px)`}}>{scene.lead}</div>
    <div style={{fontSize:22,color:C.muted,marginTop:16,letterSpacing:2,opacity:ease(beatProgress,.45,.82)}}>{scene.sub}</div>
    <div style={{height:3,width:500,marginTop:26,background:'rgba(70,180,210,.18)'}}><div style={{height:3,width:`${beatProgress*100}%`,background:C.cyan,boxShadow:'0 0 16px #38d5ed'}}/></div>
   </div>
  </>}
  {scene.id==='opening' && activeIndex===1 && <PowerCoordinationAnimation progress={beatProgress} frame={f}/>}
  {scene.id==='grid'&&<div style={{position:'absolute',left:150,right:150,bottom:300,display:'flex',justifyContent:'space-between',alignItems:'center',opacity:ease(beatProgress,.18,.7)}}>{scene.facts.map((v:string,i:number)=><React.Fragment key={v}><div style={{border:'1px solid rgba(65,200,230,.5)',background:'#0b263a',padding:'13px 20px',color:'#e8f5fa',fontSize:19,boxShadow:'0 0 18px rgba(56,213,237,.12)'}}>{v}</div>{i<4&&<div style={{height:2,flex:1,background:'linear-gradient(90deg,#38d5ed,rgba(56,213,237,.15))'}}/>}</React.Fragment>)}</div>}
  {scene.id==='risk'&&<div style={{position:'absolute',right:150,bottom:170,display:'flex',gap:16,opacity:ease(beatProgress,.2,.65)}}>{['壓力容器','触电','噪声','物体打击'].map((v:string,i:number)=><div key={v} style={{width:132,height:110,borderRadius:12,border:'1px solid rgba(255,173,84,.55)',background:'rgba(70,35,20,.35)',display:'flex',alignItems:'center',justifyContent:'center',color:C.orange,fontSize:19,transform:`translateY(${Math.sin((f+i*9)/12)*4}px)`}}>{v}</div>)}</div>}
  {scene.id==='cards'&&<div style={{position:'absolute',right:155,bottom:170,display:'flex',gap:15,opacity:ease(beatProgress,.15,.65)}}>{scene.lines.map((v:string,i:number)=><div key={v} style={{width:150,height:110,background:'linear-gradient(145deg,#123d56,#081a2b)',border:'1px solid rgba(65,200,230,.5)',display:'flex',alignItems:'center',justifyContent:'center',color:i===2?C.orange:C.white,fontSize:22,transform:`translateY(${(1-ease(beatProgress,.2+i*.12,.62+i*.12))*28}px)`}}>{v}</div>)}</div>}
  {scene.id==='redline'&&<div style={{position:'absolute',left:110,right:110,bottom:125,height:4,background:C.red,boxShadow:'0 0 22px rgba(255,91,91,.7)',transform:`scaleX(${ease(beatProgress,.15,.65)})`,transformOrigin:'left'}}/>}
  {scene.id==='ending'&&<div style={{position:'absolute',left:0,right:0,bottom:115,textAlign:'center',fontSize:38,fontWeight:750,letterSpacing:7,color:C.white,opacity:ease(beatProgress,.25,.7),textShadow:'0 0 25px rgba(56,213,237,.35)'}}>高高兴兴上班来  ·  安安全全回家去</div>}
  <div style={{position:'absolute',left:95,right:95,bottom:45,height:2,background:'rgba(120,180,205,.2)'}}><div style={{height:2,width:`${clamp(f/Math.max(1,(scene.end-scene.start)*fps))*100}%`,background:C.cyan,boxShadow:'0 0 12px #38d5ed'}}/></div>
 </AbsoluteFill>;
}

export const FactoryServiceFilm:React.FC=()=> <AbsoluteFill style={{background:C.bg,fontFamily:'Microsoft YaHei, Noto Sans CJK SC, sans-serif'}}>
 {TIMED_SCENES.map((scene,i)=><Sequence key={scene.id} from={Math.round(scene.start*FPS)} durationInFrames={Math.round((scene.end-scene.start)*FPS)}><Scene scene={scene} index={i}/></Sequence>)}
 {/* Narration is the master track. There is intentionally no subtitle/caption component. */}
 <Audio src={staticFile('audio/narration.mp3')} volume={1}/>
 </AbsoluteFill>;
