var a = new Array(1,2,3,4,5,6);
var b = new Array(3,4,5,6,7,8);
var as = new Set();
var bs = new Set();
for(i of a){
  as.add(i);
}
for(i of b){
  bs.add(i);
}
for(i of as){
  if(bs.has(i)) {
    console.log(i+" ");
  }
}
console.log(as+" "+bs);
