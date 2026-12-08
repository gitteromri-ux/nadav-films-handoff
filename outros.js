{
const root='https://github.com/gitteromri-ux/nadav-films-handoff/releases/download/v1/';
const section=document.createElement('section');section.id='outros';
section.innerHTML='<h2>Outros and camera originals</h2><p><a class="dl" href="https://drive.google.com/drive/folders/1b8UJzz5niEg1M4Sc-EB6yeMcojHfAVlb">Open original camera clips in Drive</a> · Original folder permissions apply.</p><div class="tiles">'+[['Academy graphic outro','GRAPHIC_LLA_OUTRO_CARD.mp4'],['Academy final outro','LLA_OUTRO_FINAL.3.mp4'],['Live it well endplate','SOURCE_live_it_well_endplate_FULL.mp4']].map(([label,file])=>'<article><video controls playsinline preload="none" src="'+root+file+'"></video><div class="tilebody"><h3>'+label+'</h3><a class="dl" href="'+root+file+'">Download MP4</a></div></article>').join('')+'</div>';
document.querySelector('#docs').before(section);
}
