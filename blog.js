function computer(){let c=document.querySelector('canvas');if(!c)return
let ctx=c.getContext('2d'),ink='#172627',hi='#dce7d7',mid='#97ada5',lo='#56746e',mint='#52e6bc'
function r(x,y,w,h,f){ctx.fillStyle=f;ctx.fillRect(x,y,w,h)}
r(9,65,79,3,lo);r(19,6,53,36,ink);r(21,4,48,37,hi);r(69,6,5,34,lo);r(22,39,47,3,mid);r(25,8,40,28,lo);r(27,10,37,25,ink);r(29,12,33,21,'#133c37')
for(let i=0;i<3;i++){r(33+i*2,16+i*2,2,2,mint);r(33+i*2,24-i*2,2,2,mint)}
r(41,24,8,2,mint);r(59,37,5,1,lo);r(30,42,33,3,lo);r(14,45,63,12,ink);r(15,45,55,10,hi);r(70,45,7,10,lo);r(19,49,5,2,lo);r(45,48,21,4,mid);r(47,49,17,1,ink)
for(let i=0;i<5;i++){r(14-i,58+i*2,54,2,hi);for(let j=0;j<11;j++)r(16-i+j*4,58+i*2,i===4&&j===3?20:3,1,lo)}
r(10,68,54,2,lo);r(76,58,10,7,mid);r(77,57,8,6,hi);r(81,57,1,3,ink);r(81,42,1,15,lo);r(77,42,4,1,lo)
}
computer()
const theme=document.querySelector('#theme')
function label(){theme.textContent=document.body.classList.contains('light')?'Dark':'Light'}
label()
theme.onclick=()=>{let l=document.body.classList.toggle('light');label();try{localStorage.cap=l?'light':'dark'}catch{}}
const search=document.querySelector('#search')
if(search){
 const controls=['category','tag'].map(id=>document.getElementById(id))
 function filter(){
 let n=0
 for(const el of document.querySelectorAll('article')){
 el.hidden=!el.textContent.toLowerCase().includes(search.value.trim().toLowerCase())||controls.some(c=>c.value&&!JSON.parse(el.dataset[c.id]).includes(c.value))
 if(!el.hidden)n++
 }
 document.querySelector('#none').hidden=n>0
 }
 for(const el of [search,...controls])el.oninput=filter
 filter()
}
const headings=document.querySelectorAll('#post h2')
if(headings.length>=3){
 const toc=document.querySelector('#contents')
 toc.innerHTML='<h2>In this post</h2>'
 headings.forEach((h,i)=>{h.id=h.id||'section-'+i;let a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent;toc.append(a)})
}
document.querySelectorAll('pre code').forEach(code=>{
 const b=document.createElement('button');b.textContent='Copy code';b.className='copy'
 b.onclick=async()=>{try{await navigator.clipboard.writeText(code.textContent);b.textContent='Copied'}catch{b.textContent='Select the code and copy manually'}setTimeout(()=>b.textContent='Copy code',2200)}
 code.closest('pre').before(b)
})
// CAP image lightbox

;(() => {
  const post = document.querySelector('#post')
  const viewer = document.createElement('dialog')

  if (!post || !viewer.showModal) return

  viewer.setAttribute('aria-label', 'Enlarged image')

  viewer.innerHTML = `
    <style>
      #cap-viewer {
        padding: 0;
        border: 0;
        background: transparent;
        max-width: 96vw;
        outline: none;
      }

      #cap-viewer::backdrop {
        background: rgba(0, 0, 0, 0.88);
        backdrop-filter: blur(4px);
      }

      #cap-viewer img {
        display: block;
        max-width: 95vw;
        max-height: 85vh;
        width: auto;
        height: auto;
        border-radius: 6px;
        cursor: zoom-out;
      }

      #cap-viewer button {
        display: block;
        margin-left: auto;
        padding: 12px;
        color: #ffffff;
        font-size: 24px;
        background: none;
        border: none;
        cursor: pointer;
      }

      #cap-viewer button:hover {
        color: #64debf;
        text-decoration: none;
      }

      html:has(#cap-viewer[open]) {
        overflow: hidden;
      }
    </style>

    <button type="button" aria-label="Close image">×</button>
    <img alt="">
  `

  viewer.id = 'cap-viewer'
  document.body.append(viewer)

  const large = viewer.querySelector('img')

  viewer.onclick = () => viewer.close()

  post.querySelectorAll('a[href] img').forEach(img => {
    const link = img.closest('a')

    if (link.href !== img.src) return

    link.setAttribute('aria-haspopup', 'dialog')

    link.addEventListener('click', event => {
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) return

      event.preventDefault()

      large.src = img.src
      large.alt = img.alt

      viewer.showModal()
    })
  })
})()
