import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type KategoriTipi = 'mama' | 'akvaryum' | 'canli' | 'kafes' | 'toptan';

interface UrunKarti {
    baslik: string;
    etiket: string;
    kategori: KategoriTipi;
    gorsel: string;
}

const urunler: UrunKarti[] = [
    // Kedi & Köpek (8)
    { baslik: 'Premium Kuru Mamalar', etiket: 'Kedi & Köpek', kategori: 'mama', gorsel: 'public/assets/mama-1.jpg' },
    { baslik: 'Açık Taze Mama Otomatı', etiket: 'Kedi & Köpek', kategori: 'mama', gorsel: 'public/assets/mama-2.jpg' },
    { baslik: 'Yaş Mama & Konserveler', etiket: 'Kedi & Köpek', kategori: 'mama', gorsel: 'public/assets/mama-3.jpg' },
    { baslik: 'Ödül Mamaları & Malt', etiket: 'Kedi & Köpek', kategori: 'mama', gorsel: 'public/assets/mama-4.jpg' },
    { baslik: 'Süper Beyaz Bentonit Kum', etiket: 'Kedi & Köpek', kategori: 'mama', gorsel: 'public/assets/mama-5.jpg' },
    { baslik: 'Şampuan, Vitamin & Bakım', etiket: 'Kedi & Köpek', kategori: 'mama', gorsel: 'public/assets/mama-6.jpg' },
    { baslik: '15 KG Çuval & Koli Mamalar', etiket: 'Kedi & Köpek', kategori: 'mama', gorsel: 'public/assets/mama-7.jpg' },
    { baslik: 'Yavru Kedi & Köpek Özel', etiket: 'Kedi & Köpek', kategori: 'mama', gorsel: 'public/assets/mama-8.jpg' },

    // Akvaryum & Balıklar (8)
    { baslik: 'Dekorlu Cam Akvaryumlar', etiket: 'Akvaryum', kategori: 'akvaryum', gorsel: 'public/assets/akvaryum-1.jpg' },
    { baslik: 'İç Filtre & Hava Motorları', etiket: 'Akvaryum', kategori: 'akvaryum', gorsel: 'public/assets/akvaryum-2.jpg' },
    { baslik: 'Balık & Kaplumbağa Yemleri', etiket: 'Akvaryum', kategori: 'akvaryum', gorsel: 'public/assets/akvaryum-3.jpg' },
    { baslik: 'Su Düzenleyici & Aktif Karbon', etiket: 'Akvaryum', kategori: 'akvaryum', gorsel: 'public/assets/akvaryum-4.jpg' },
    { baslik: 'Melek & Ciklet Balıkları', etiket: 'Akvaryum', kategori: 'akvaryum', gorsel: 'public/assets/akvaryum-5.jpg' },
    { baslik: 'Japon & Neon Tetra Balıkları', etiket: 'Akvaryum', kategori: 'akvaryum', gorsel: 'public/assets/akvaryum-6.jpg' },
    { baslik: 'Isıtıcı, LED & Dip Süpürgesi', etiket: 'Akvaryum', kategori: 'akvaryum', gorsel: 'public/assets/akvaryum-7.jpg' },
    { baslik: 'Mangrow Kökü, Kum & Bitkiler', etiket: 'Akvaryum', kategori: 'akvaryum', gorsel: 'public/assets/akvaryum-8.jpg' },

    // Canlı Dostlar (7)
    { baslik: 'Tavşan & Kemirgen Yemleri', etiket: 'Canlı Dostlar', kategori: 'canli', gorsel: 'public/assets/canli-1.jpg' },
    { baslik: 'Kuş Yemleri & Dal Darı', etiket: 'Canlı Dostlar', kategori: 'canli', gorsel: 'public/assets/canli-2.jpg' },
    { baslik: 'Beyaz Cüce Tavşanlar', etiket: 'Canlı Dostlar', kategori: 'canli', gorsel: 'public/assets/canli-3.jpg' },
    { baslik: 'Sevimli Hamsterlar', etiket: 'Canlı Dostlar', kategori: 'canli', gorsel: 'public/assets/canli-4.jpg' },
    { baslik: 'Renkli Muhabbet Kuşları', etiket: 'Canlı Dostlar', kategori: 'canli', gorsel: 'public/assets/canli-5.jpg' },
    { baslik: 'Sarı Kanarya', etiket: 'Canlı Dostlar', kategori: 'canli', gorsel: 'public/assets/canli-6.jpg' },
    { baslik: 'Vitamin & Mineral Bakım Seti', etiket: 'Canlı Dostlar', kategori: 'canli', gorsel: 'public/assets/canli-7.jpg' },

    // Kafes & Aksesuar (7)
    { baslik: 'Çok Katlı Kedi Tırmalama', etiket: 'Kafes & Aksesuar', kategori: 'kafes', gorsel: 'public/assets/kafes-1.jpg' },
    { baslik: 'Kapalı Tuvalet & Taşıma', etiket: 'Kafes & Aksesuar', kategori: 'kafes', gorsel: 'public/assets/kafes-2.jpg' },
    { baslik: 'Renkli Kuş Kafesleri', etiket: 'Kafes & Aksesuar', kategori: 'kafes', gorsel: 'public/assets/kafes-3.jpg' },
    { baslik: 'Hamster Kafesi & Çarkı', etiket: 'Kafes & Aksesuar', kategori: 'kafes', gorsel: 'public/assets/kafes-4.jpg' },
    { baslik: 'Kedi & Köpek Kıyafetleri', etiket: 'Kafes & Aksesuar', kategori: 'kafes', gorsel: 'public/assets/kafes-5.jpg' },
    { baslik: 'Tasma & Gezdirme Kayışları', etiket: 'Kafes & Aksesuar', kategori: 'kafes', gorsel: 'public/assets/kafes-6.jpg' },
    { baslik: 'Suluk, Yemlik & Kafes Tülü', etiket: 'Kafes & Aksesuar', kategori: 'kafes', gorsel: 'public/assets/kafes-7.jpg' },

    // Toptan & Perakende (5)
    { baslik: 'Toptan Kedi Kumu Paletleri', etiket: 'Toptan & Perakende', kategori: 'toptan', gorsel: 'public/assets/toptan-1.jpg' },
    { baslik: 'Toptan Kafes & Akvaryum', etiket: 'Toptan & Perakende', kategori: 'toptan', gorsel: 'public/assets/toptan-2.jpg' },
    { baslik: 'Toptan Filtre & Kova Yem', etiket: 'Toptan & Perakende', kategori: 'toptan', gorsel: 'public/assets/toptan-3.jpg' },
    { baslik: 'Perakende Tartılı Mama Satışı', etiket: 'Toptan & Perakende', kategori: 'toptan', gorsel: 'public/assets/toptan-4.jpg' },
    { baslik: 'Toptan Ödül & Aksesuar', etiket: 'Toptan & Perakende', kategori: 'toptan', gorsel: 'public/assets/toptan-5.jpg' },
];

const vitrinAlani = document.getElementById('vitrin') as HTMLElement;
const grid = document.getElementById('vitrinGrid') as HTMLElement;
const filtreButonlari = document.querySelectorAll<HTMLButtonElement>('.filtreBtn');
const lightbox = document.getElementById('lightbox') as HTMLElement;
const lightboxImg = document.getElementById('lightboxImg') as HTMLImageElement;
const lightboxBaslik = document.getElementById('lightboxBaslik') as HTMLElement;

function kartlariCiz(secilen: string): void {
    vitrinAlani.className = 'vitrinAlani';
    if (secilen !== 'tumu') vitrinAlani.classList.add(`tema-${secilen}`);

    const liste =
        secilen === 'tumu'
            ? urunler
            : secilen === 'toptan'
            ? urunler.filter((u) => u.kategori === 'toptan' || u.kategori === 'kafes')
            : urunler.filter((u) => u.kategori === secilen);

    grid.innerHTML = liste
        .map((u) => `<div class="urunKart">
                <img src="${u.gorsel}" alt="${u.baslik}" loading="lazy" />
                <div class="urunBilgi">
                    <span class="urunEtiket">${u.etiket}</span>
                    <h3>${u.baslik}</h3>
                </div>
            </div>`)
        .join('');

    const animAyar: gsap.TweenVars =
        secilen === 'akvaryum'
            ? { y: 35, opacity: 0, duration: 0.6, stagger: 0.05, ease: 'sine.out' }
            : secilen === 'canli'
            ? { scale: 0.8, y: 20, opacity: 0, duration: 0.55, stagger: 0.05, ease: 'back.out(1.6)' }
            : secilen === 'kafes'
            ? { rotation: -2, scale: 0.92, opacity: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out' }
            : { scale: 0.94, y: 24, opacity: 0, duration: 0.45, stagger: 0.04, ease: 'power3.out' };

    gsap.from('.urunKart', animAyar);

    document.querySelectorAll<HTMLElement>('.urunKart').forEach((kart) => {
        kart.addEventListener('mousemove', (e) => {
            const r = kart.getBoundingClientRect();
            kart.style.setProperty('--mx', `${e.clientX - r.left}px`);
            kart.style.setProperty('--my', `${e.clientY - r.top}px`);
        });
        kart.addEventListener('click', () => {
            const img = kart.querySelector('img') as HTMLImageElement;
            const h3 = kart.querySelector('h3') as HTMLElement;
            lightboxImg.src = img.src;
            lightboxBaslik.textContent = h3.textContent || '';
            lightbox.classList.add('acik');
        });
    });
}

// İlk Açılış & Hero
kartlariCiz('tumu');
gsap.from('.heroSol > *', { x: -40, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' });
gsap.from('.bentoKart', { scale: 0.9, y: 20, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(1.4)' });

filtreButonlari.forEach((btn) => {
    btn.addEventListener('click', () => {
        filtreButonlari.forEach((b) => b.classList.remove('aktif'));
        btn.classList.add('aktif');
        kartlariCiz(btn.dataset.kategori || 'tumu');
    });
});

document.getElementById('lightboxKapat')?.addEventListener('click', () => lightbox.classList.remove('acik'));
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('acik');
});

// === AKVARYUMA DALIŞ SCROLL EFEKTİ (SCROLLTRIGGER SCRUB) ===
const dalisTl = gsap.timeline({
    scrollTrigger: {
        trigger: '#dalisAlani',
        start: 'top top',
        end: '+=900',
        scrub: 1,
        pin: true,
    },
});

dalisTl
    .to('#dalisBalik1', { x: '95vw', y: 40, duration: 1 }, 0)
    .to('#dalisBalik2', { x: '-95vw', y: -30, duration: 1 }, 0)
    .to('#dalisBaloncuklar span', { y: -500, opacity: 0, stagger: 0.08, duration: 1 }, 0)
    .from('#dalisYuva', { y: 90, scale: 0.9, opacity: 0, duration: 0.7 }, 0.3);

// === EL SALLAYAN TAVŞAN & AI SOHBET BOTU ===
const aiPencere = document.getElementById('aiSohbetPenceresi') as HTMLElement;
const aiMesajlar = document.getElementById('aiMesajlar') as HTMLElement;
const aiForm = document.getElementById('aiGirisForm') as HTMLFormElement;
const aiInput = document.getElementById('aiInput') as HTMLInputElement;

const tavsanTl = gsap.timeline({ repeat: -1, repeatDelay: 3.5, delay: 0.6 });

tavsanTl
    .to('#tavsanMaskot', { bottom: -78, duration: 0.45, ease: 'power2.out' })
    .to('#tavsanGozler', { scaleY: 0.1, duration: 0.08, repeat: 1, yoyo: true })
    .to('#tavsanMaskot', { bottom: -10, duration: 0.55, ease: 'back.out(2.2)' }, '+=0.15')
    .to('#tavsanBalon', { opacity: 1, y: -4, duration: 0.25 }, '-=0.25')
    .to('#tavsanKafa', { rotation: -7, duration: 0.25, repeat: 3, yoyo: true, ease: 'sine.inOut' }, '<')
    .to('#tavsanPati', { rotation: -28, duration: 0.14, repeat: 7, yoyo: true, ease: 'sine.inOut' }, '<')
    .to('#tavsanGozler', { scaleY: 0.1, duration: 0.08, repeat: 1, yoyo: true }, '+=0.6')
    .to('#tavsanBalon', { opacity: 0, y: 6, duration: 0.25 })
    .to('#tavsanMaskot', { bottom: -92, duration: 0.5, ease: 'back.in(1.6)' });

const tavsanEl = document.getElementById('tavsanMaskot');
tavsanEl?.addEventListener('mouseenter', () => {
    tavsanTl.pause();
    gsap.to('#tavsanMaskot', { bottom: -10, duration: 0.35, ease: 'back.out(1.7)' });
    gsap.to('#tavsanBalon', { opacity: 1, duration: 0.2 });
});

tavsanEl?.addEventListener('mouseleave', () => {
    if (!aiPencere.classList.contains('acik')) {
        tavsanTl.resume();
    }
});

function botCevapUret(soru: string): string {
    const s = soru.toLowerCase();
    if (s.includes('mama') || s.includes('kedi') || s.includes('köpek') || s.includes('kum')) {
        return 'Royal Canin, Felicia, Spectrum, Reflex Plus ve açık taze mama çeşitlerimiz ile Fresh Paty 10L kedi kumlarımız stokta! <br><a href="https://wa.me/905385270522?text=Mama%20fiyat%C4%B1%20almak%20istiyorum" target="_blank">💬 WhatsApp\'tan Stok & Fiyat Sor</a>';
    }
    if (s.includes('akvaryum') || s.includes('balık') || s.includes('filtre')) {
        return 'Melek, ciklet, japon, transgenik tetra balıkları, canlı bitkiler, Sobo filtreler ve Art Akua yemlerimiz mağazamızda hazır. <br><a href="https://wa.me/905385270522?text=Akvaryum%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum" target="_blank">💬 WhatsApp\'tan Sor</a>';
    }
    if (s.includes('tavşan') || s.includes('kuş') || s.includes('hamster') || s.includes('canlı')) {
        return 'Beyaz cüce tavşanlar, hamsterlar, muhabbet kuşları ve sarı kanaryalarımız ile kafes/yem çeşitlerimiz sizi bekliyor! <br><a href="https://wa.me/905385270522?text=Canl%C4%B1%20dostlar%20hakk%C4%B1nda%20bilgi%20istiyorum" target="_blank">💬 Güncel Fotoğraf İste</a>';
    }
    if (s.includes('toptan') || s.includes('çuval') || s.includes('koli')) {
        return '15 kg çuval mamalar, koli yaş mamalar, kedi kumu paletleri ve kafeslerde toptan fiyatlarımız mevcut! <br><a href="https://wa.me/905385270522?text=Toptan%20fiyat%20listesi%20almak%20istiyorum" target="_blank">📦 Toptan Fiyat Listesi İste</a>';
    }
    return 'Size en hızlı şekilde yardımcı olmamız için doğrudan mağaza hattımıza yazabilirsiniz: <br><a href="https://wa.me/905385270522" target="_blank">💬 0538 527 05 22 WhatsApp</a>';
}

function mesajGonder(metin: string): void {
    if (!metin.trim()) return;
    aiMesajlar.innerHTML += `<div class="aiMesaj kullanici">${metin}</div>`;
    setTimeout(() => {
        aiMesajlar.innerHTML += `<div class="aiMesaj bot">${botCevapUret(metin)}</div>`;
        aiMesajlar.scrollTop = aiMesajlar.scrollHeight;
    }, 350);
    aiMesajlar.scrollTop = aiMesajlar.scrollHeight;
}

document.getElementById('tavsanMaskot')?.addEventListener('click', () => {
    aiPencere.classList.toggle('acik');
    gsap.fromTo(aiPencere, { scale: 0.85, y: 20, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.35, ease: 'back.out(1.5)' });
});
document.getElementById('aiKapat')?.addEventListener('click', () => aiPencere.classList.remove('acik'));
document.querySelectorAll<HTMLButtonElement>('#aiHizliSorular button').forEach((b) => {
    b.addEventListener('click', () => mesajGonder(b.dataset.soru || ''));
});
aiForm.addEventListener('submit', (e) => {
    e.preventDefault();
    mesajGonder(aiInput.value);
    aiInput.value = '';
});