const API_KEY="53c811e4";
const BASE_URL="https://www.omdbapi.com/";
export async function searchMovies(q,p=1){const r=await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${q}&page=${p}`);const d=await r.json();return d.Search||[]}
export async function getMovieById(id){const r=await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`);return await r.json()}
export async function getMovieByTitle(t){const r=await fetch(`${BASE_URL}?apikey=${API_KEY}&t=${t}&plot=short`);return await r.json()}