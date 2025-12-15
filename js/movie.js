import{getMovieById}from"./api.js";import{formatDateFR}from"./utils.js";
const c=document.getElementById("movie"),id=new URLSearchParams(window.location.search).get("id");
async function load(){const m=await getMovieById(id);
c.innerHTML=`<h1>${m.Title}</h1><img src="${m.Poster}" alt="${m.Title}">
<p><strong>Résumé :</strong> ${m.Plot}</p>
<p><strong>Genre :</strong> ${m.Genre}</p>
<p><strong>Acteurs :</strong> ${m.Actors}</p>
<p><strong>Note IMDb :</strong> ${m.imdbRating}</p>
<p><strong>DVD :</strong> ${formatDateFR(m.DVD)}</p>`}load();