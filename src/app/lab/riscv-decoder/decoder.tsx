"use client";
import { useState } from "react";
const presets = [{label:"ADDI x5, x0, 42",word:"02a00293"},{label:"ADDI x5, x5, -1",word:"fff28293"},{label:"LW x5, 8(x6)",word:"00832283"}];
const fields = [{name:"imm[11:0]",width:12,shift:20},{name:"rs1",width:5,shift:15},{name:"funct3",width:3,shift:12},{name:"rd",width:5,shift:7},{name:"opcode",width:7,shift:0}];
export default function Decoder() {
  const [hex,setHex]=useState(presets[0].word);
  const normalized=hex.trim().replace(/^0x/i,"");
  const valid=/^[0-9a-f]{1,8}$/i.test(normalized);
  const word=valid ? Number.parseInt(normalized,16) >>> 0 : 0;
  const opcode=word & 0x7f;
  const iType=[0x03,0x13,0x1b,0x67].includes(opcode);
  return <div className="space-y-5 rounded-lg border border-border bg-card p-4 sm:p-6">
    <label className="block text-sm font-medium" htmlFor="word">32-bit hexadecimal instruction</label>
    <input id="word" value={hex} onChange={e=>setHex(e.target.value)} spellCheck={false} className="w-full rounded-md border border-border bg-background p-3 font-mono text-lg" aria-invalid={!valid}/>
    <div className="flex flex-wrap gap-2">{presets.map(p=><button type="button" key={p.word} onClick={()=>setHex(p.word)} className="rounded-md border border-border px-3 py-2 font-mono text-xs hover:bg-accent">{p.label}</button>)}</div>
    {!valid ? <p role="alert">Enter one to eight hexadecimal digits.</p> : <>
      <p className="break-all font-mono text-sm text-primary">{word.toString(2).padStart(32,"0")}</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">{fields.map(field=>{const value=(word>>>field.shift)&((1<<field.width)-1);return <div key={field.name} className="min-w-0 rounded border border-border p-2"><p className="text-xs text-muted-foreground">{field.name}</p><p className="break-all font-mono text-xs">{value.toString(2).padStart(field.width,"0")}</p><p className="font-mono text-lg">{value}</p></div>})}</div>
      <p aria-live="polite">{iType ? "I-type opcode candidate. Signed 12-bit field: "+(word>>20) : "Raw fields only: this opcode is outside the selected I-type families."}</p>
    </>}
    <p className="text-xs text-muted-foreground">Field viewer only, not an instruction legality checker. Shift encodings may interpret the upper field differently. Compressed and non-I-type instructions require separate decoding.</p>
  </div>;
}
