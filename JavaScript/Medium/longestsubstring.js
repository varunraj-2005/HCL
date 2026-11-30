var a = "abcadefd";
var max = 0;
for(let i = 0;i<a.length;i++){
  var b  = new Set();
  for(let j = i;j<a.length;j++){
    if(!b.has(a[j])){
      b.add(a[j]);
    }
    else{
      console.log(b);
      if(b.size>max){
        max = b.size;
      }
      break;
    }
  }
}
console.log(max);
