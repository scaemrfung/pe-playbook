/* Shared by the site build and the weekly New Games importer. */
const fs=require("fs"), path=require("path"), vm=require("vm"), {execFileSync}=require("child_process");

const MON=["Jan","Feb","Mar","Apr","May","June","July","Aug","Sept","Oct","Nov","Dec"];

function isoZ(d){return d.toISOString().replace(/\.\d{3}Z$/,"Z");}
function hasTime(iso){return /^\d{4}-\d{2}-\d{2}T/.test(iso||"");}
function formatStamp(d){
  const parts=new Intl.DateTimeFormat("en-US",{
    timeZone:"America/Edmonton", weekday:"short", year:"numeric", month:"numeric", day:"numeric",
    hour:"numeric", minute:"2-digit", hour12:true
  }).formatToParts(d);
  const g=t=>{const p=parts.find(x=>x.type===t); return p?p.value:"";};
  const mon=MON[Number(g("month"))-1]||g("month");
  const ap=String(g("dayPeriod")||"").toUpperCase().replace(/\./g,"").replace(/[^APM]/g,"").slice(0,2)||"AM";
  return `${g("weekday")}, ${mon} ${Number(g("day"))}, ${g("year")}, ${Number(g("hour"))}:${g("minute")} ${ap} MT`;
}
function parseGames(txt){
  const ctx={console};ctx.window=ctx;vm.createContext(ctx);
  vm.runInContext(txt,ctx,{filename:"new-games-data.js"});
  return ctx.NEW_GAMES;
}
function fingerprint(data){
  const copy=JSON.parse(JSON.stringify(data||{}));
  delete copy.lastUpdated; delete copy.lastUpdatedLabel;
  return JSON.stringify(copy);
}
/* Stamp from the latest real change to the New Games data, not the visitor's clock.
   If new-games-data.js changed since HEAD (or the saved stamp is still date-only), use now.
   Otherwise keep the saved stamp so a weekly-plan build does not move this time. */
function resolveStamp(ROOT,data){
  const file=path.join(ROOT,"new-games-data.js");
  const cur=fs.readFileSync(file,"utf8");
  let contentChanged=true;
  try{
    const head=execFileSync("git",["show","HEAD:new-games-data.js"],{cwd:ROOT,encoding:"utf8",stdio:["ignore","pipe","ignore"]});
    contentChanged=fingerprint(parseGames(head))!==fingerprint(parseGames(cur));
  }catch(e){ contentChanged=true; }
  if(contentChanged||!hasTime(data.lastUpdated)){
    const now=new Date();
    return {iso:isoZ(now),label:formatStamp(now)};
  }
  return {iso:data.lastUpdated,label:data.lastUpdatedLabel||formatStamp(new Date(data.lastUpdated))};
}
function writeStamp(ROOT,iso,label){
  const file=path.join(ROOT,"new-games-data.js");
  const txt=fs.readFileSync(file,"utf8");
  const next=txt.replace(/"lastUpdated": "[^"]*"/,`"lastUpdated": "${iso}"`)
                .replace(/"lastUpdatedLabel": "[^"]*"/,`"lastUpdatedLabel": "${label}"`);
  if(next!==txt && !process.argv.includes("--check")) fs.writeFileSync(file,next);
}

module.exports=function(ROOT) {
  const s={console};s.window=s;vm.createContext(s);
  vm.runInContext(fs.readFileSync(path.join(ROOT,"new-games-data.js"),"utf8"),s,{filename:"new-games-data.js"});
  const stamp=resolveStamp(ROOT,s.NEW_GAMES);
  s.NEW_GAMES.lastUpdated=stamp.iso;
  s.NEW_GAMES.lastUpdatedLabel=stamp.label;
  writeStamp(ROOT,stamp.iso,stamp.label);
  console.log("New Games last updated: "+stamp.label);
  vm.runInContext(fs.readFileSync(path.join(ROOT,"new-games.js"),"utf8"),s,{filename:"new-games.js"});
  const data=s.NEW_GAMES, latest=(data.weeks[0] || {}).key;
  const start={...data,partial:true,games:data.games.map(g=>g.added===latest?g:Object.fromEntries(["id","name","added","addedOn","aliases","oldNames","aka","suggestedMonth","unit","typeLabel","section","bestBand","alsoBand"].filter(k=>g[k]!==undefined).map(k=>[k,g[k]])))};
  const template=fs.readFileSync(path.join(ROOT,"new-games.html"),"utf8");
  const bake=(html,content)=>html.replace(/(<!-- newgames:start[^>]*-->)[\s\S]*?(<!-- newgames:end -->)/,(_,a,b)=>a+"\n"+content+"\n"+b).replace(/(<!-- newgames-updated:start -->)[\s\S]*?(<!-- newgames-updated:end -->)/,(_,a,b)=>a+s.NewGamesRender.updatedLine(data)+b);
  const E=x=>String(x || "").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const button=(key,value,label,on=false)=>`<button type="button" data-${key}="${E(value)}"${on?' class="on"':""}>${E(label)}</button>`;
  const types=[...new Set(data.games.map(g=>g.typeLabel || String(g.section || "").replace(/\s*\(.*?\)\s*/g," ").replace(/\s+/g," ").trim()).filter(Boolean))];
  const markup={
    "ng-view-filters":[["week","By week added"],["type","By type"],["month","By month"],["grade","By grade"]].map(([v,l])=>button("view",v,l,v==="week")).join(""),
    "ng-grade-filters":button("band","all","All grades",true)+["1–2","3–4","5–6"].map(b=>button("band",b,"Gr "+b)).join(""),
    "ng-type-filters":button("type","all","All types",true)+types.map(t=>button("type",t,t)).join(""),
    "ng-unit-filters":button("unit","all","All months",true)+data.units.filter(u=>data.games.some(g=>(g.suggestedMonth || g.unit)===u.month)).map(u=>button("unit",u.month,u.month.slice(0,3)+" · "+u.sport)).join("")
  };
  let initial=bake(template,s.NewGamesRender.render(start,"week",{compact:true,initial:true})).replace('<div id="ng-tools" hidden>','<div id="ng-tools">');
  for(const [id,html] of Object.entries(markup)) initial=initial.replace(new RegExp(`(<div[^>]*id="${id}"[^>]*>)[\\s\\S]*?(<\\/div>)`),(_,a,b)=>a+html+b);

  let archive=bake(template,s.NewGamesRender.render(data));
  archive=archive.replace(/<div id="ng-tools"(?: hidden)?>[\s\S]*?<p class="meta" id="ng-count"[^>]*><\/p>\s*<\/div>/,"");
  archive=archive.replace(/<script src="new-games-(?:start|data)\.js[^>]*><\/script>/g,"").replace(/<script src="new-games\.js[^>]*><\/script>/g,"").replace(/<h1([^>]*)>New Games[^<]*<\/h1>/,'<h1$1>New Games — full archive</h1><p class="meta back-links no-print"><a href="games-hub.html">← Games Hub</a> · <a href="games.html">Big-Group Games</a> · <a href="new-games.html">New Games</a></p>').replace(/<a href="new-games-archive.html">[^<]*<\/a>[^<]*/, '<a href="new-games.html">← Latest New Games and filters</a>. All teaching cards are below.');
  return {"new-games.html":initial,"new-games-start.js":"/* Generated by tools/new-games-build.js; latest cards plus lightweight archive names. */\nwindow.NEW_GAMES = "+JSON.stringify(start)+";\n","new-games-archive.html":archive};
};
if(require.main===module){const ROOT=path.resolve(process.argv[2] || path.join(__dirname,".."));for(const [f,txt] of Object.entries(module.exports(ROOT)))fs.writeFileSync(path.join(ROOT,f),txt);}
