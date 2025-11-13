// const express = require('express');
// const app=express()



// app.get('/',(req,res)=>{
//     res.send("Hello World");
// })//localhost:8888/


// app.get('/about',(req,res)=>{
//     res.send("This is the about page");
// })//localhost:8888/about


// app.listen(8888,()=>{
//     console.log("server is running on port 8888");
// })

function areAnagrams(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }

  const charCount = {};

  for (let char of str1) {
    charCount[char] = (charCount[char] || 0) + 1;
    console.log(charCount);
  }

  for (let char of str2) {
    if (!charCount[char]) {
      return false;
    }
    charCount[char]--;
    console.log(charCount);
  }

  return true;
}
const str1 = "mmma";
const str2 = "amam";

console.log(areAnagrams(str1, str2));  // Output: true

