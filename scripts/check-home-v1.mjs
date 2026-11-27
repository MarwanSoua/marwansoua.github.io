import assert from 'node:assert/strict';
import {physicsStep,placeBodies,steerOrbit} from '../assets/js/satellite-physics.js';
const b=[{x:100,y:100,r:20,vx:10,vy:0,speed:10},{x:128,y:100,r:20,vx:-10,vy:0,speed:10}];physicsStep(b,{w:500,h:400},[],null,.016);assert(Math.hypot(b[1].x-b[0].x,b[1].y-b[0].y)>=43.99);
const f={x:100,y:100,r:20,vx:10,vy:10,speed:14,frozen:true};physicsStep([f],{w:500,h:400},[],{x:110,y:110},.03);assert.equal(f.x,100);assert.equal(f.y,100);
const near={x:10,y:0,vx:-12,vy:0,r:21,speed:16};steerOrbit(near,{x:0,y:0},.033);assert(near.vx>-12&&near.vy>0);
const far={x:500,y:0,vx:5,vy:10,r:21,speed:16};steerOrbit(far,{x:0,y:0},.033);assert.equal(far.vx,5);assert.equal(far.vy,10);
const o={x:820,y:600,r:21,vx:0,vy:20,speed:16};let min=Infinity,max=0,angle=0,prev=0;for(let i=0;i<3600;i++){physicsStep([o],{w:1200,h:1200},[],{x:600,y:600},1/60);const dx=o.x-600,dy=o.y-600,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx);min=Math.min(min,d);max=Math.max(max,d);angle+=Math.atan2(Math.sin(a-prev),Math.cos(a-prev));prev=a}assert(min>=200&&max<=270&&angle>3);console.log('V1.1.1: collision, hover, steering, orbit', {min,max,angle});
