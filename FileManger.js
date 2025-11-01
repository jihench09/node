const fs=require('fs')
fs.writeFile('welcome.txt','hello node',(err)=>{
    if(err)throw err
    console.log('fichier crée avec succes')
})
fs.readFile('welcome.txt','utf-8',(err,data)=>{
    if(err) {console.log(err)}
    else {console.log(data)}

})