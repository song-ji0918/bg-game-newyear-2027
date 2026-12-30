// Prepare identical irregular activation times on every visit. No timer or storage is needed between visits.
window.lanternClock=function(plan,start,end,goal){
 const timeline=[];
 const day=86400000;
 if(plan?.enabled){
  const {days,totals,hour,maxStep,seed,checkpoints}=plan;
  const explicit=Array.isArray(checkpoints);
  const times=explicit?checkpoints.map(x=>Date.parse(x)):Array.isArray(days)&&Number.isInteger(hour)&&hour>=0&&hour<=23?days.map(d=>Number.isInteger(d)?start+(d-1)*day+hour*3600000:NaN):[];
  let from=start,lit=0;
  if(!Array.isArray(totals)||times.length!==totals.length||
    !Number.isInteger(maxStep)||maxStep<1||maxStep>3||
    !Number.isSafeInteger(seed)||seed<1||seed>=2147483647)throw Error('Invalid lantern plan');
  for(let j=0;j<times.length;j++){
   const until=times[j];
   if(!Number.isFinite(until)||until<=from||until>=end||!Number.isInteger(totals[j])||
      totals[j]<lit||totals[j]>goal)throw Error('Invalid lantern checkpoint '+(j+1));
   let state=(seed+104729*(j+1))%2147483647||1;
   const random=()=>{state=(state*48271)%2147483647;return state/2147483647};
   const batches=[];let weight=0;
   while(lit<totals[j]){
    const step=Math.min(maxStep,totals[j]-lit,1+Math.floor(random()**1.7*3));
    lit+=step;
    weight+=.42+random()*1.16;
    batches.push({lit,weight});
   }
   for(const batch of batches){
    timeline.push({at:from+Math.round((until-from)*(batch.weight/weight)),lit:batch.lit});
   }
   from=until;
  }
 }
 return {timeline,at(now){
  let a=0,b=timeline.length;
  while(a<b){const m=(a+b)>>>1;if(timeline[m].at<=now)a=m+1;else b=m}
  return a?timeline[a-1].lit:0;
 }};
};
