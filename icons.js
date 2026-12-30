const paths={
 Alle:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 Digital:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10',
 Elektro:'M14 2L4 14h7l-1 8 10-12h-7z',
 Textil:'M9 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0M21 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0M8 15L19 3M16 15L5 3',
 Holz:'M3 4h18v16H3zM3 8q5-2 10 0t8 0M3 15q4-4 9-1t9 0M7 17h2',
 Audio:'M2 10v4m4-8v12m4-16v20m4-14v8m4-11v14m4-9v4',
 Medien:'M3 5h18v14H3zM10 9l5 3-5 3z',
 Web:'M14 3h7v7m0-7L10 14m0-10H4v16h16v-6',
 Files:'M2 6h7l2 2h11v12H2z',
 Desktop:'M2 4h20v13H2zM12 17v4m-5 0h10'
}
function icon(name){
 return `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`
}
