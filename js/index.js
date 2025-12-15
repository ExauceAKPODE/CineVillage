import{getMovieByTitle}from"./api.js";import{createMovieLink}from"./utils.js";
const c=document.getElementById("movies"),b=document.getElementById("loadMore");
const t=["Inception","Interstellar","The Dark Knight","Avatar","Gladiator"];let i=0;
async function load(){for(let j=0;j<3&&i<t.length;j++,i++){const m=await getMovieByTitle(t[i]);
const a=document.createElement("article");
a.innerHTML=`<img src="${m.Poster}" alt="${m.Title}"><h2>${m.Title}</h2><p>${m.Plot}</p><a href="${createMovieLink(m.imdbID)}">En savoir plus</a>`;
c.appendChild(a)}}b.addEventListener("click",load);load();