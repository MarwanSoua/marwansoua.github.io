export function steerOrbit(b,pointer,dt){
 if(!pointer)return;
 const dx=b.x-pointer.x,dy=b.y-pointer.y,d=Math.hypot(dx,dy);
 if(d>=330)return;
 const fallbackAngle=Math.atan2(b.vy,b.vx);
 const nx=d>.01?dx/d:Math.cos(fallbackAngle),ny=d>.01?dy/d:Math.sin(fallbackAngle);
 const radius=72.5+Math.max(0,Math.min(25,(b.r-21)*25/12));
 const tangent=16+Math.max(0,Math.min(7,((b.speed||16)-11)*.48));
 // Feed-forward inward velocity compensates for steering lag on smaller curves.
 const radial=Math.max(-15,Math.min(20,(radius-d)*.10-tangent*tangent/(1.35*radius)));
 const fade=Math.min(1,Math.max(0,(330-d)/85));
 const blend=1-Math.exp(-dt*1.35*fade);
 const vx=nx*radial-ny*tangent,vy=ny*radial+nx*tangent;
 b.vx+=(vx-b.vx)*blend;b.vy+=(vy-b.vy)*blend;
}

export function physicsStep(bodies, bounds, obstacles, pointer, dt) {
 const margin=7; const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));dt=clamp(dt,0,.033);
 for(const b of bodies){
   if(b.frozen)continue;
   steerOrbit(b,pointer,dt);
   const speed=Math.hypot(b.vx,b.vy)||1; const target=b.speed||16; const newSpeed=clamp(speed+(target-speed)*dt*.65,7,38);b.vx*=newSpeed/speed;b.vy*=newSpeed/speed;b.x+=b.vx*dt;b.y+=b.vy*dt;
 }
 function constrain(b){
   if(b.frozen)return;
   const r=b.r;
   if(b.x<r+margin){b.x=r+margin;b.vx=Math.abs(b.vx)}
   if(b.x>bounds.w-r-margin){b.x=bounds.w-r-margin;b.vx=-Math.abs(b.vx)}
   if(b.y<r+margin){b.y=r+margin;b.vy=Math.abs(b.vy)}
   if(b.y>bounds.h-r-margin){b.y=bounds.h-r-margin;b.vy=-Math.abs(b.vy)}
   for(const o of obstacles){const left=o.x-r-margin,right=o.x+o.w+r+margin,top=o.y-r-margin,bottom=o.y+o.h+r+margin;if(b.x>left&&b.x<right&&b.y>top&&b.y<bottom){const distances=[b.x-left,right-b.x,b.y-top,bottom-b.y];const side=distances.indexOf(Math.min(...distances));if(side===0){b.x=left;b.vx=-Math.abs(b.vx)}else if(side===1){b.x=right;b.vx=Math.abs(b.vx)}else if(side===2){b.y=top;b.vy=-Math.abs(b.vy)}else{b.y=bottom;b.vy=Math.abs(b.vy)}}}
 }
 for(let pass=0;pass<3;pass++){
   for(const b of bodies)constrain(b);
   for(let i=0;i<bodies.length;i++)for(let j=i+1;j<bodies.length;j++){const a=bodies[i],b=bodies[j];if(a.frozen&&b.frozen)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),min=a.r+b.r+4;if(d>=min)continue;const nx=d>1e-6?dx/d:1,ny=d>1e-6?dy/d:0;const penetration=min-d;const wa=a.frozen?0:b.frozen?1:.5,wb=b.frozen?0:a.frozen?1:.5;a.x-=nx*penetration*wa;a.y-=ny*penetration*wa;b.x+=nx*penetration*wb;b.y+=ny*penetration*wb;const closing=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(closing<0){const impulse=-closing*.8;if(!a.frozen){a.vx-=impulse*nx*wa;a.vy-=impulse*ny*wa}if(!b.frozen){b.vx+=impulse*nx*wb;b.vy+=impulse*ny*wb}}}
 }
 for(const b of bodies)constrain(b);
}

export function placeBodies(bodies,bounds,obstacles){
 const placed=[],sorted=[...bodies].sort((a,b)=>b.r-a.r);
 for(const b of sorted){const r=b.r;let best=null,bestScore=-Infinity;
   for(let y=r+10;y<=bounds.h-r-10;y+=18)for(let x=r+10;x<=bounds.w-r-10;x+=18){
     if(obstacles.some(o=>x>o.x-r-10&&x<o.x+o.w+r+10&&y>o.y-r-10&&y<o.y+o.h+r+10))continue;
     if(placed.some(p=>Math.hypot(p.x-x,p.y-y)<p.r+r+10))continue;
     const score=placed.length?Math.min(...placed.map(p=>Math.hypot(p.x-x,p.y-y))):Math.min(x,bounds.w-x,y,bounds.h-y);
     if(score>bestScore){bestScore=score;best={x,y}}
   }
   if(!best)return false;Object.assign(b,best);placed.push(b);
 }return true;
}
