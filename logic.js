export function isActivityAvailable(day){return Number.isInteger(day)&&day>=1&&day<=24;}
export function suggestedDiscovery(date=new Date()){const d=date.getDate();return date.getMonth()===11&&d<=24?d:null;}
export function cleanProgress(value) { return [...new Set(Array.isArray(value)?value:[])].filter(n=>Number.isInteger(n)&&n>=1&&n<=24).sort((a,b)=>a-b); }
export function award(progress,day) {return cleanProgress([...progress,day]);}
export function moveRobot(pos,cmd,obstacles,size=5){let p={...pos};if(cmd==='left')p.dir=(p.dir+3)%4;if(cmd==='right')p.dir=(p.dir+1)%4;if(cmd==='forward'){const delta=[[0,-1],[1,0],[0,1],[-1,0]][p.dir];const x=p.x+delta[0],y=p.y+delta[1];if(x<0||y<0||x>=size||y>=size||obstacles.some(a=>a[0]===x&&a[1]===y))return null;p.x=x;p.y=y;}return p;}
// The personalized celebration is part of the single public experience.
export function birthdayRevealEnabled(config,day){return day===6&&config.personalizedBirthday===true;}

export function certificateEligible(progress){return cleanProgress(progress).length===24;}

// Preserve normal discoveries and legacy practice discoveries without deleting old keys.
export function mergeSavedProgress(normal,legacy){return cleanProgress([...cleanProgress(normal),...cleanProgress(legacy)]);}
