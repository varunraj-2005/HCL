let students = [
    { name: "Arun", department: "IT" },
    { name: "Kumar", department: "CSE" },
    { name: "Ravi", department: "IT" },
    { name: "Priya", department: "CSE" }
];
let ans = students.reduce((acc,s)=>{
  if(!acc[s.department]){
    acc[s.department]=[];
  }
acc[s.department].push(s.name);
  return acc;
},{});
console.log(ans);
