var a = String(prompt());
var b = String(prompt());
var aa = a.split('');
var ba = b.split('');
aa.sort();
ba.sort();
var isequal = a.length === b.length && aa.every((v,i)=>v===ba[i]);
console.log(isequal)
