const { triggerAsyncId } = require("async_hooks");
const fs = require("fs");
fs.writeFileSync("./output/temp.txt","This is a temp file");
console.log("temp file created");

if(fs.existsSync("./output/temp.txt")) {
    console.log("file exist !!!")

    fs.unlinkSync("./output/temp.txt");
    console.log("file deleted")
}
try {
    fs.unlinkSync("./output/temp.txt")
} catch (error) {
    console.log("ERROR:", error.message)
    
}

fs.writeFile("./output/temp2.txt","Another temp file",(err)=>{
    fs.unlink("./output/temp2.txt",(err) =>{
        if(err){
            console.log("ERROR:", err.message)
        }else {
            console.log("Temp2 deleted")
        }
    })

})