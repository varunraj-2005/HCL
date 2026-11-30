var a = "aabbcdeeff";
var m = new Map();
for(i of a){
  m.set(i,(m.get(i)?m.get(i):0)+1);
}
console.log(m);
for(var[c,b] of m){
  if(b===1){
    console.log(c);
    return;
  }
}
