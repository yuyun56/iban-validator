import {readFileSync,readdirSync,writeFileSync,mkdirSync} from 'fs';
let buf,fromFile='';
try{buf=readFileSync(0);}catch{buf=Buffer.alloc(0);}
if(!buf.length){try{const f=readdirSync('/input').filter(x=>x.endsWith('.in')).sort()[0];if(f){fromFile=f;buf=readFileSync('/input/'+f);}}catch{}}
// Single scan over the whole input: spaces stripped, letters
// uppercased, mod-97 accumulated from the 5th character on and
// finished with the first four, so no per-line arrays are built.
const s=buf.toString('latin1'),n=s.length;
let out='',i=0;
while(i<n){
  let cnt=0,c0=0,c1=0,c2=0,c3=0,rem=0,bad=false;
  while(i<n){
    let c=s.charCodeAt(i++);
    if(c===10)break;
    if(c===32||c===13)continue;
    if(c>=97&&c<=122)c-=32;
    if(cnt===0)c0=c;else if(cnt===1)c1=c;
    else if(cnt===2)c2=c;else if(cnt===3)c3=c;
    else if(c>=48&&c<=57)rem=(rem*10+c-48)%97;
    else if(c>=65&&c<=90)rem=(rem*100+c-55)%97;
    else bad=true;
    cnt++;
  }
  const cc=c0>=65&&c0<=90&&c1>=65&&c1<=90
    ?String.fromCharCode(c0,c1):'XX';
  let valid=!bad&&cnt>=15&&cnt<=34&&cc!=='XX'
    &&c2>=48&&c2<=57&&c3>=48&&c3<=57;
  if(valid){
    rem=(rem*100+c0-55)%97;
    rem=(rem*100+c1-55)%97;
    rem=(rem*10+c2-48)%97;
    rem=(rem*10+c3-48)%97;
    valid=rem===1;
  }
  out+=cc+(valid?' VALID\n':' INVALID\n');
}
if(fromFile){try{mkdirSync('/output',{recursive:true});writeFileSync('/output/'+fromFile.slice(0,-3)+'.out',out);}catch{}}
process.stdout.write(out);
