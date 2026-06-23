/* Knox Roofing — certifications marquee builder (real badges from the live site) */
(function(){
var SEAL='<svg class="seal" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 2l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V5z"/><path d="M9 12l2 2 4-4"/></svg>';
var CERTS=[
 'GAF Master Elite',
 'CertainTeed ShingleMaster',
 'Malarkey Certified Residential',
 'DaVinci Masterpiece',
 'McElroy Metal',
 'Tile Roofing Industry Alliance',
 'Mule-Hide Certified',
 'NRCA Member',
 'BBB A+ Accredited'
];
var track=document.getElementById('certtrack');
if(!track)return;
function chip(name){return '<span class="cchip">'+SEAL+name+'</span>';}
var one=CERTS.map(chip).join('');
// duplicate for seamless -50% loop
track.innerHTML=one+one;
})();
