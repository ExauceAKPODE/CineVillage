export function formatDateFR(d){if(!d||d==='N/A')return'Non disponible';return new Date(d).toLocaleDateString('fr-FR')}
export function createMovieLink(id){return`movie.html?id=${id}`}