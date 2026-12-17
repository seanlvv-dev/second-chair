"use strict"
const Rehearsal=(()=>{
const actors=['June','Len','Ari','Cam','Lee']
const seed=()=>({actors:[...actors],free:['11111000','11101111','00111111','01111011','11111100'].map(x=>[...x].map(Number)),scenes:[['Tuning fork',0,1],['Platform duet',2,3],['Home late',1,3,4],['Paper moon',0,2],['Blue hour',0,4],['Night bus',1,2],['I am here',3,4]].map(([name,...who])=>({name,who}))})
function solve(data){
 const {actors,free,scenes}=data, n=scenes.length, slots=free[0].length
 if(!n||n>7||slots!==8||!actors.length||actors.length>6||scenes.some(x=>!x.who.length))throw Error('Use one to seven scenes, at least one actor per scene and eight slots.')
 let best=null,visited=0
 const legal=scenes.map(s=>Array.from({length:slots},(_,h)=>h).filter(h=>s.who.every(i=>!!free[i][h])))
 const slot=Array(slots).fill(-1),order=legal.map((x,i)=>i).sort((a,b)=>legal[a].length-legal[b].length)
 function go(pos,count){
 if(best&&count+n-pos<best.count)return
 if(pos<n){
 const k=order[pos]
 for(const h of legal[k])if(slot[h]===-1){slot[h]=k;go(pos+1,count+1);slot[h]=-1}
 go(pos+1,count);return
 }
 visited++
 let wait=0,last=0,spread=0
 const called=actors.map((a,j)=>{
 let times=[];for(let h=0;h<slots;h++)if(slot[h]!==-1&&scenes[slot[h]].who.includes(j))times.push(h)
 const gaps=times.length?times.at(-1)-times[0]+1-times.length:0;wait+=gaps;spread=Math.max(spread,gaps);last=Math.max(last,times.at(-1)??0)
 return {times,gaps}
 })
 const score=(n-count)*100000+spread*1000+wait*10+last
 if(!best||score<best.score)best={score,slot:slot.slice(),called,count,wait,spread}
 }
 go(0,0)
 best.blockers=scenes.map((s,i)=>{
 if(best.slot.includes(i))return null
 const options=best.slot.map((v,h)=>({h,taken:v>=0,missing:s.who.filter(j=>!free[j][h])})).sort((a,b)=>Number(a.taken)-Number(b.taken)||a.missing.length-b.missing.length||a.h-b.h)
 return {i,...options[0]}
 }).filter(Boolean)
 return {...best,visited}
}
function minutes(slot){let t=18*60+slot*20;return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
return {seed,solve,minutes}
})()
if(typeof module!=='undefined')module.exports=Rehearsal
