var a = "abc";
var arr = a.split('');
function per(arr,i){
  if(i===arr.length){
    var b = arr.join('');
    console.log(b);
    return;
  }
  for(let j=i;j<arr.length;j++){
    swap(arr,i,j);
    per(arr,i+1);
    swap(arr,i,j);
  }
}
function swap(arr,i,j){
  var temp = arr[i];
  arr[i]=arr[j];
  arr[j]=temp;
}
per(arr,0)
