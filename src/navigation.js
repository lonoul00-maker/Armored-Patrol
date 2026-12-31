// Spatial lookup for both circular rocks and rectangular buildings.
export function obstacles(blocks){
 const bins=new Map(),cell=x=>Math.floor(x/32),key=(i,j)=>i*128+j,empty=[]
 for(let b of blocks){
 let w=(b.w||b.r)+3,d=(b.d||b.r)+3
 for(let x=cell(b.x-w);x<=cell(b.x+w);x++)for(let z=cell(b.z-d);z<=cell(b.z+d);z++){
 let k=key(x,z)
 if(!bins.has(k))bins.set(k,[])
 bins.get(k).push(b)
 }}
 function at(x,z,y=-Infinity,pad=0){
 for(let b of bins.get(key(cell(x),cell(z)))||empty){
 if(y>b.y)continue
 let dx=Math.abs(b.x-x),dz=Math.abs(b.z-z)
 if(b.w?dx<b.w+pad&&dz<b.d+pad:dx*dx+dz*dz<(b.r+pad)**2)return b
 }
 }
 function visible(a,b){
 let n=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/3)
 for(let j=1;j<n;j++){
 let t=j/n
 if(at(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t,1.9+a.y+(b.y-a.y)*t))return false
 }
 return true
 }
 return {at,visible}
}
// Build one shortest-path field per objective. Units steer toward a visible
// waypoint along that path and approach the flag independently at close range.
export function routes(sites,at){
 const S=8,N=129,half=(N-1)/2,index=(x,z)=>Math.round(x/S)+half+N*(Math.round(z/S)+half)
 const world=i=>({x:(i%N-half)*S,z:(Math.floor(i/N)-half)*S})
 const blocked=Uint8Array.from({length:N*N},(_,i)=>{
 const {x,z}=world(i);return at(x,z,-Infinity,3)?1:0
 })
 const fields=sites.map(site=>{
 let queue=[index(site.x,site.z)],next=new Int32Array(N*N).fill(-1)
 next[queue[0]]=queue[0]
 for(let j=0;j<queue.length;j++){
 let i=queue[j]
 for(let d of [1,-1,N,-N]){
 let k=i+d
 if(k<0||k>=N*N||next[k]!==-1||blocked[k]||Math.abs(i%N-k%N)>1)continue
 next[k]=i;queue.push(k)
 }}
 return next
 })
 return (u,goal)=>{
 let next=fields[u.goal],x=u.p.x,z=u.p.z
 if(Math.hypot(x-goal.x,z-goal.z)<24)return goal
 let i=index(Math.max(-512,Math.min(512,x)),Math.max(-512,Math.min(512,z)))
 if(next[i]<0){
 let best=Infinity,near=-1
 for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++){
 let q=i+j+k*N
 if(next[q]>=0&&j*j+k*k<best){best=j*j+k*k;near=q}
 }
 if(near<0)return goal
 i=near
 }
 let point=world(i)
 for(let j=0;j<7;j++){
 let q=world(next[i]),ok=true
 for(let t=1;t<=14;t++){
 if(at(x+(q.x-x)*t/14,z+(q.z-z)*t/14,-Infinity,2.2)){ok=false;break}
 }
 if(!ok||next[i]===i)break
 i=next[i];point=q
 }
 return point
 }
}
