const entryChoice=document.querySelector('#entry-choice');
if(entryChoice&&!document.documentElement.classList.contains('skip-launch')){
  document.documentElement.classList.add('choosing');
  entryChoice.hidden=false;
  window.setTimeout(()=>{
    entryChoice.tabIndex=-1;
    entryChoice.focus({preventScroll:true});
  },6800);
  entryChoice.querySelector('#entry-explore')?.addEventListener('click',()=>{
    entryChoice.hidden=true;
    document.documentElement.classList.remove('choosing');
    const main=document.querySelector('#main');
    if(main){main.tabIndex=-1;main.focus({preventScroll:true})}
    window.scrollTo({top:0,left:0,behavior:'instant'});
  });
}
