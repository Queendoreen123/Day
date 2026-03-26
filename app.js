// READING FILES

const fs = require("fs");
fs.readFile("test.txt","utf8",(err,data)=>{
    if (err) throw err;
    console.log(data);
});
console.log("Data is");

// CREATING AND WRITING TEXT

const fs =require("fs");
fs.writeFile("file.txt","Hello I'm Crating File",(err)=>{
    if (err) throw err;
    console.log("File created");
})

// USING MODULE

const add =require("./math");
console.log(add(6,9));