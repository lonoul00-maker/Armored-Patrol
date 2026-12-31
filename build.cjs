const fs=require("fs"),{execFileSync}=require("child_process")
execFileSync("node_modules/@esbuild/win32-x64/esbuild.exe",["src/main.js","--bundle","--minify","--legal-comments=none","--outfile=work/bundle.js"])
const get=f=>fs.readFileSync(f,"utf8")
const html=get('src/index.html').replace('/*STYLE*/',()=>get('src/style.css')).replace('/*JS*/',()=>get('work/bundle.js').replace(/<\/script/gi,'<\\/script'))+'\n<!-- Three.js\n'+get('node_modules/three/LICENSE')+' -->'
fs.mkdirSync('dist',{recursive:true})
fs.writeFileSync('dist/ArmoredPatrol.html',html)
const serverFile='dist/ArmoredPatrolServer.cjs'
execFileSync("node_modules/@esbuild/win32-x64/esbuild.exe",["src/server.js","--bundle","--platform=node","--target=node20","--minify","--external:bufferutil","--external:utf-8-validate","--outfile="+serverFile])
fs.appendFileSync(serverFile,'\n/*\n'+get('node_modules/ws/LICENSE')+'\n'+get('node_modules/three/LICENSE')+'\n*/\n')
const folder='work/patrol/resources/app/'
if(fs.existsSync(folder)){
 fs.writeFileSync(folder+'index.html',html)
 fs.copyFileSync(serverFile,folder+'server.cjs')
 fs.copyFileSync('src/preload.cjs',folder+'preload.cjs')
 fs.copyFileSync('src/desktop.cjs',folder+'desktop.cjs')
 fs.writeFileSync(folder+'package.json',JSON.stringify({name:"ArmoredPatrol",version:"1.0.0",main:"desktop.cjs"}))
}
