"use client";
import { useState } from "react";
export default function DriveModel() {
  const [left,setLeft]=useState(3),[right,setRight]=useState(5),[radius,setRadius]=useState(.05),[track,setTrack]=useState(.25);
  const v=radius*(right+left)/2, omega=radius*(right-left)/track;
  const straight=Math.abs(omega)<1e-9;
  const controls=[{label:"Left wheel (rad/s)",value:left,set:setLeft,min:-10,max:10,step:.1},{label:"Right wheel (rad/s)",value:right,set:setRight,min:-10,max:10,step:.1},{label:"Wheel radius (m)",value:radius,set:setRadius,min:.02,max:.15,step:.01},{label:"Track width (m)",value:track,set:setTrack,min:.1,max:.6,step:.01}];
  const path=Array.from({length:61},(_,i)=>{const t=i/60*2;const x=straight?v*t:v/omega*Math.sin(omega*t);const y=straight?0:v/omega*(1-Math.cos(omega*t));return (i===0?"M":"L")+" "+(160+x*70).toFixed(2)+" "+(110-y*70).toFixed(2)}).join(" ");
  return <div className="space-y-5 rounded-lg border border-border bg-card p-4 sm:p-6">
    {controls.map(c=><label key={c.label} className="block"><span className="flex justify-between text-sm"><span>{c.label}</span><strong className="font-mono">{c.value.toFixed(2)}</strong></span><input type="range" className="w-full accent-current" min={c.min} max={c.max} step={c.step} value={c.value} onChange={e=>c.set(Number(e.target.value))}/></label>)}
    <div className="grid grid-cols-2 gap-3" aria-live="polite"><div className="rounded border border-border p-3"><p className="text-xs text-muted-foreground">Forward velocity (m/s)</p><strong className="font-mono text-xl">{v.toFixed(3)}</strong></div><div className="rounded border border-border p-3"><p className="text-xs text-muted-foreground">Yaw rate (rad/s)</p><strong className="font-mono text-xl">{omega.toFixed(3)}</strong></div></div>
    <svg viewBox="0 0 320 220" role="img" aria-label="Ideal two-second motion trajectory" className="w-full rounded border border-border bg-background"><path d="M 0 110 H 320 M 160 0 V 220" stroke="currentColor" opacity=".15"/><path d={path} stroke="currentColor" strokeWidth="2.5" fill="none"/><circle cx="160" cy="110" r="4" fill="currentColor"/></svg>
    <p className="text-sm text-muted-foreground">Ideal trajectory over two seconds, starting toward the right. Equal wheel speeds produce straight motion; opposite speeds produce rotation in place. No slip, acceleration, motor saturation or collision model.</p>
  </div>;
}
