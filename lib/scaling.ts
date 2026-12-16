export type Evidence = { category:string; a:number; b:number; weight:number; n:number; uncertainty:number };
export function compare(rows: Evidence[]) {
 if (!rows.length || rows.some(r=>![r.a,r.b,r.weight,r.n,r.uncertainty].every(Number.isFinite)||r.a<0||r.a>100||r.b<0||r.b>100||r.weight<0||r.n<1||r.uncertainty<0||r.uncertainty>100)) return {winner:"Inconclusive",difficulty:"Inconclusive",margin:null};
 const total=rows.reduce((s,r)=>s+r.weight,0);
 if(!total)return {winner:"Inconclusive",difficulty:"Inconclusive",margin:null};
 const margin=rows.reduce((s,r)=>s+r.weight*(r.a-r.b),0)/total;
 const uncertainty=rows.reduce((s,r)=>s+r.weight*r.uncertainty,0)/total;
 const d=Math.abs(margin);
 if(d<=uncertainty)return {winner:"Inconclusive",difficulty:"Inconclusive",margin};
 const labels=["Extreme diff","High-extreme diff","High diff","Mid-high diff","Mid diff","Low-mid diff","Low diff","No-low diff","No diff","Neg diff"];
 return {winner:margin>0?"A":"B",difficulty:labels[Math.min(9,Math.floor(d/10))],margin};
}