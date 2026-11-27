import assert from 'node:assert/strict';
import {physicsStep,placeBodies} from '../assets/js/satellite-physics.js';
const b=[{x:100,y:100,r:20,vx:10,vy:0,speed:10},{x:128,y:100,r:20,vx:-10,vy:0,speed:10}];physicsStep(b,{w:500,h:400},[],null,.016);assert(Math.hypot(b[1].x-b[0].x,b[1].y-b[0].y)>=43.99);
const g={x:200,y:200,r:20,vx:0,vy:15,speed:15};physicsStep([g],{w:500,h:500},[],{x:250,y:200},.03);assert(g.vx>0);
const f={x:100,y:100,r:20,vx:10,vy:10,speed:14,frozen:true};physicsStep([f],{w:500,h:400},[],null,.03);assert.equal(f.x,100);assert.equal(f.y,100);
console.log('Contrôles physiques V1.1 réussis.');
