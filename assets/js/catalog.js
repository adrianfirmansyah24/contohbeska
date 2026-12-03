'use strict';
(async function () {
  const grid = document.querySelector('[data-catalog]');
  if (!grid) return;
  const kind = grid.dataset.catalog;
  if (!['menu', 'beans'].includes(kind)) return;
  const valid = p => p && typeof p.name === 'string' && p.name.trim();
  try {
    const response = await fetch(`/data/${kind}.json`);
    if (!response.ok) throw new Error('Catalog unavailable');
    const official = await response.json();
    if (!Array.isArray(official)) throw new Error('Invalid catalog');
    let items = official.filter(p => valid(p) && p.publicationStatus === 'published');
    let demo = false;
    if (!items.length && grid.dataset.preview === 'true') {
      const preview = await fetch(`/data/demo-${kind}.json`);
      if (!preview.ok) throw new Error('Preview unavailable');
      const raw = await preview.json();
      if (!Array.isArray(raw)) throw new Error('Invalid preview');
      items = raw.filter(p => valid(p) && p.isDemo === true && p.publicationStatus === 'demo');
      demo = true;
    }
    if (!items.length) return;
    document.querySelector('#catalog-placeholder').hidden = true;
    const notice = document.querySelector('.preview-notice');
    if (notice) notice.hidden = !demo;
    const controls = document.querySelector('.catalog-controls');
    controls.hidden = false;
    const search = document.querySelector('#catalog-search');
    const category = document.querySelector('#catalog-category');
    const status = document.querySelector('.catalog-result');
    const chips = document.querySelector('.category-chips');
    status.hidden = false;
    const categories = [...new Set(items.map(p => p.category).filter(c => typeof c === 'string' && c))];
    for (const c of categories) {
      const option = Beska.element('option', '', c);option.value = c;category.append(option);
    }
    const query = new URLSearchParams(location.search);
    search.value = query.get('q') || '';
    const initialCategory = query.get('kategori');
    category.parentElement.hidden = true;
    if (categories.includes(initialCategory)) category.value = initialCategory;
    if (chips) {
      chips.hidden = false;
      for (const [value,label] of [['all','Semua pilihan'],...categories.map(c => [c,c])]) {
        const button = Beska.element('button','category-chip',label);
        button.type = 'button';button.dataset.category = value;
        button.addEventListener('click', () => {category.value=value;render();});
        chips.append(button);
      }
    }
    const money = new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0});
    const safeImage = src => typeof src === 'string' && /^\/assets\/images\/(?:products\/)?[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/.test(src);
    const dialog = Beska.element('dialog','product-dialog');
    dialog.setAttribute('aria-labelledby','product-dialog-title');
    document.body.append(dialog);
    function detail(p) {
      const close = Beska.element('button','dialog-close','Tutup');close.type='button';close.addEventListener('click',()=>dialog.close());
      dialog.replaceChildren(close);
      if(safeImage(p.image)) {
        const img=Beska.element('img','dialog-image');img.src=p.image;img.alt=(demo||p.imageIsIllustration===true)?'Foto ilustrasi kategori, bukan foto produk resmi':p.name;if(p.imageIsIllustration===false)img.classList.add('product-image-original');img.width=p.imageIsIllustration===false?1400:600;img.height=p.imageIsIllustration===false?1400:450;dialog.append(img);
      }
      const content=Beska.element('div','dialog-content');
      content.append(Beska.element('p','eyebrow',p.category));
      const title=Beska.element('h2','',p.name);title.id='product-dialog-title';content.append(title);
      if(p.character)content.append(Beska.element('p','product-character',p.character));
      if(p.description)content.append(Beska.element('p','',p.description));
      if(demo)content.append(Beska.element('p','dialog-disclaimer',kind==='menu'?'Panduan jenis minuman dan teman kopi. Untuk pilihan yang tersedia, bahan, dan harga di Beskabean, tanyakan kepada tim café.':'Panduan mengenali karakter kopi. Untuk biji kopi Beskabean yang tersedia, tanyakan kepada roastery atau lihat toko Shopee.'));
      const account=kind==='beans'?'beskabean.roastery':'beskabean';
      content.append(Beska.external(kind==='beans'?'Tanya roastery di Instagram':'Tanya menu di Instagram',`https://www.instagram.com/${account}/`,'button primary'));
      dialog.append(content);dialog.showModal();
    }
    dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
    const emptyState = Beska.element('div','catalog-empty');
    emptyState.hidden = true;
    emptyState.append(Beska.element('h2','','Belum ketemu yang kamu cari?'),Beska.element('p','','Coba kata kunci lain, atau tampilkan semua pilihan.'));
    const reset = Beska.element('button','button secondary','Tampilkan semua pilihan');
    reset.type = 'button';
    reset.addEventListener('click',()=>{search.value='';category.value='all';render();search.focus();});
    emptyState.append(reset);
    grid.after(emptyState);
    function render() {
      const keyword=search.value.toLocaleLowerCase('id').trim();
      const visible=items.filter(p=>(category.value==='all'||p.category===category.value)&&[p.name,p.description,p.origin,p.tastingNotes,p.character].filter(Boolean).join(' ').toLocaleLowerCase('id').includes(keyword));
      chips?.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===category.value)));
      const fragment=document.createDocumentFragment();
      for(const p of visible){
        const card=Beska.element('article','catalog-card');
        if(safeImage(p.image)){
          const figure=Beska.element('figure','product-photo');const img=Beska.element('img');img.src=p.image;img.alt=(demo||p.imageIsIllustration===true)?`Foto ilustrasi kategori ${p.category}, bukan foto produk ${p.name}`:p.name;if(p.imageIsIllustration===false)img.classList.add('product-image-original');img.width=p.imageIsIllustration===false?1400:600;img.height=p.imageIsIllustration===false?1400:450;img.loading='lazy';figure.append(img);if(demo||p.imageIsIllustration===true)figure.append(Beska.element('figcaption','','FOTO ILUSTRASI'));card.append(figure);
        }
        const body=Beska.element('div','product-body');
        if(p.category)body.append(Beska.element('p','eyebrow',p.category));body.append(Beska.element('h2','',p.name));
        if(p.character)body.append(Beska.element('p','product-character',p.character));
        if(p.description)body.append(Beska.element('p','',p.description));
        const fields=kind==='beans'?{origin:'Asal',type:'Jenis / blend',process:'Proses',roast:'Tingkat sangrai',tastingNotes:'Karakter rasa',weight:'Berat kemasan',brewGuide:'Rekomendasi seduh'}:{branchLabel:'Berlaku di cabang',variant:'Varian'};
        const dl=Beska.element('dl');Object.entries(fields).forEach(([key,label])=>{if(p[key])dl.append(Beska.element('dt','',label),Beska.element('dd','',p[key]));});if(dl.childNodes.length)body.append(dl);
        if(!demo&&Number.isFinite(p.price)&&p.price>=0)body.append(Beska.element('p','price',money.format(p.price)));
        const detailButton=Beska.element('button','text-link product-detail','Lihat detail');detailButton.type='button';detailButton.setAttribute('aria-label',`Kenali ${p.name}`);detailButton.addEventListener('click',()=>detail(p));body.append(detailButton);
        if(!demo)for(const [key,label,type]of [['shopeeUrl','Beli di Shopee','shop'],['tokopediaUrl','Beli di Tokopedia','shop'],['whatsappUrl','Tanya ketersediaan','whatsapp']]){const u=Beska.safeUrl(p[key],type);if(u)body.append(Beska.external(label,u));}
        card.append(body);fragment.append(card);
      }
      grid.replaceChildren(fragment);
      emptyState.hidden = visible.length > 0;
      const url = new URL(location.href);
      if(category.value==='all')url.searchParams.delete('kategori');else url.searchParams.set('kategori',category.value);
      if(search.value.trim())url.searchParams.set('q',search.value.trim());else url.searchParams.delete('q');
      history.replaceState(null,'',url);
      status.textContent=visible.length?`${visible.length} ${demo?(kind==='menu'?'jenis minuman & teman kopi':'profil rasa'):(kind==='menu'?'menu':'pilihan biji kopi')} ditampilkan.`:'Belum ada yang cocok. Coba kata kunci atau kategori lain.';
    }
    search.addEventListener('input',render);category.addEventListener('change',render);render();
  } catch {console.info('Daftar di HTML tetap tersedia. Filter menunggu koneksi data.');}
})();
