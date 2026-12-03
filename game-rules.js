export function towerStable(widths){return widths.length>=2&&widths.every((w,i)=>i===0||w<=widths[i-1]);}
export function foodSelectionComplete(selected){return [0,1,2,3].every(g=>selected[g]!==undefined)}
export function treePoint(x,y){return y>=.13&&y<=.85&&Math.abs(x-.5)<(.11+(y-.13)*.37)}
export function validTreePoint(x,y,name){return Number.isFinite(x)&&Number.isFinite(y)&&(treePoint(x,y)||(name==='star'&&x>=.42&&x<=.58&&y>=.02&&y<=.17))}
export function materialDestinations(name){return name==='Cardboard box'?['Reuse','Recycle']:name==='Clean paper'?['Reuse','Recycle']:['Reuse']}
