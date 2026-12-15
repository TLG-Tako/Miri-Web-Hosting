const search = document.querySelector("#search");
const category = document.querySelector("#category");
const kind = document.querySelector("#kind");
const results = document.querySelector("#results");
const groups = [...new Set(abilities.map(item => item.group))].sort();
for (const group of groups) category.add(new Option(group,group));
function element(tag, text, style){
  const node = document.createElement(tag);
  node.textContent = text;
  if(style) node.className = style;
  return node;
}
function render(){
  const query = search.value.toLowerCase().trim().replaceAll("_"," ");
  const matches = abilities.filter(item => {
    if(category.value && item.group !== category.value) return false;
    if(kind.value === "Web" ? !item.url : kind.value && ![item.kind,item.access].includes(kind.value)) return false;
    return [item.name,item.description,item.group,...(item.subcommands || [])].join(" ").toLowerCase().includes(query);
  });
  document.querySelector("#count").textContent = matches.length + (matches.length === 1 ? " ability" : " abilities");
  results.replaceChildren();
  if(!matches.length) results.append(element("p","No matches. Try a shorter search or reset the filters."));
  for(const group of groups){
    const rows = matches.filter(entry => entry.group === group);
    if(!rows.length) continue;
    const section = document.createElement("section");
    const grid = element("div","","ability-grid");
    section.append(element("h2",group),grid);
    for(const item of rows){
      const card = element("article","","card ability");
      card.append(element("span",[item.kind, item.access === "Discord" ? "" : item.access].filter(Boolean).join(" · "),"micro"),
        element("h3",item.kind === "Ask Miri" ? item.name[0].toUpperCase() + item.name.slice(1) : item.name),element("p",item.description,"muted"));
      if(item.subcommands?.length) card.append(element("small",item.subcommands.join(" · "),"muted"));
      if(item.url){
        const link = element("a","Open on web →");
        link.href = "/" + item.url;
        card.append(link);
      } else if(item.kind === "Command"){
        const button = element("button","Copy command","minor");
        button.onclick = async () => {
          try { await navigator.clipboard.writeText(item.name); button.textContent = "Copied"; }
          catch { button.textContent = "Select the command above to copy"; }
        };
        card.append(button);
      } else card.append(element("span",item.access === "Creator" ? "Creator DM" : "Discord","platform"));
      grid.append(card);
    }
    results.append(section);
  }
}
for(const field of [search,category,kind]) field.addEventListener("input",render);
document.querySelector("#reset").onclick = () => {
  search.value = category.value = kind.value = "";
  render();
  search.focus();
};
async function bootAbilities(){
  await hydrateShell();
  if(await requirePageAccess("abilities")) render();
}
bootAbilities();
