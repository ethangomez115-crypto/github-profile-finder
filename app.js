const form=document.querySelector("#search-form");
const input=document.querySelector("#username");
const statusBox=document.querySelector("#status");
const profileBox=document.querySelector("#profile");
const API="https://api.github.com";

function el(tag,className,text){const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node;}
async function fetchJSON(url){const response=await fetch(url,{headers:{Accept:"application/vnd.github+json"}});if(!response.ok){if(response.status===404)throw new Error("No user found with that username.");if(response.status===403)throw new Error("GitHub API rate limit reached. Please wait and try again.");throw new Error("GitHub request failed ("+response.status+").");}return response.json();}
function link(url,text){const a=el("a","",text);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a;}
async function search(username){
 statusBox.textContent="Searching GitHub…";profileBox.replaceChildren();
 try{
  const user=await fetchJSON(API+"/users/"+encodeURIComponent(username));
  const repos=await fetchJSON(API+"/users/"+encodeURIComponent(username)+"/repos?sort=updated&per_page=8");
  const card=el("article","card"),head=el("div","profile-head");
  const avatar=el("img","avatar");avatar.src=user.avatar_url;avatar.alt="";head.append(avatar);
  const info=el("div");info.append(el("div","name",user.name||user.login),link(user.html_url,"@"+user.login));
  info.append(el("p","muted",user.bio||"No bio provided."));head.append(info);card.append(head);
  const stats=el("div","stats");[["Repositories",user.public_repos],["Followers",user.followers],["Following",user.following]].forEach(([label,value])=>{const span=el("span");const strong=el("strong","",String(value));span.append(strong,document.createTextNode(" "+label));stats.append(span);});card.append(stats);
  if(user.location)card.append(el("p","muted","📍 "+user.location));
  card.append(el("h2","","Recently updated repositories"));
  const grid=el("div","repos");
  repos.forEach(repo=>{const box=el("article","repo");box.append(link(repo.html_url,repo.name));box.append(el("p","",repo.description||"No description."));box.append(el("small","muted",(repo.language||"No language")+" · ★ "+repo.stargazers_count));grid.append(box);});
  if(!repos.length)grid.append(el("p","muted","No public repositories yet."));
  card.append(grid);profileBox.append(card);statusBox.textContent="";
 }catch(error){statusBox.textContent=error.message;}
}
form.addEventListener("submit",event=>{event.preventDefault();const username=input.value.trim();if(username)search(username);});
