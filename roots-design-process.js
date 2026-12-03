const frameObserver=new ResizeObserver(entries=>{for(const entry of entries){const frame=entry.target.querySelector('iframe');entry.target.style.setProperty('--frame-scale',entry.contentRect.width/Number(frame.dataset.width));}});
document.querySelectorAll('.device-screen').forEach(screen=>frameObserver.observe(screen));


const caseHeader=document.querySelector('.case-header');
if(caseHeader){
 const syncCaseHeader=()=>document.documentElement.style.scrollPaddingTop=caseHeader.getBoundingClientRect().height+'px';
 new ResizeObserver(syncCaseHeader).observe(caseHeader);syncCaseHeader();
}
