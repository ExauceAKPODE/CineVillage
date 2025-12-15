import{searchMovies}from"./api.js";import{createMovieLink}from"./utils.js";
const i=document.getElementById("searchInput"),r=document.getElementById("results"),b=document.getElementById("loadMore");
let p=1,q="";
i.addEventListener("input",()=>{q=i.value.trim();if(q.length<3)return;p=1;r.innerHTML="";load()});
b.addEventListener("click",load);
async function load(){const m=await searchMovies(q,p);
m.forEach(x=>{const d=document.createElement("div");
d.innerHTML=`<img src="${x.Poster}" alt="${x.Title}"><h3>${x.Title}</h3><a href="${createMovieLink(x.imdbID)}">En savoir plus</a>`;
r.appendChild(d)});p++}