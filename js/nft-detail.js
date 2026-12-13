(function () {
    const ETH_USD = 3200;

    const NFTS = {
        'digi-boy': {
            title: 'Digi Boy',
            creator: 'Negar',
            collection: 'Urban Pixels',
            image: 'img/image 5.png',
            priceEth: '2.78',
            status: 'مزایده',
            priceLabel: 'آخرین پیشنهاد',
            timer: ['8s', '34m', '2h'],
            tokenId: '#4821',
            contract: '0x8a3f…c91e',
            description:
                'Digi Boy نمادی از نسل دیجیتال هنر ایران است؛ ترکیب رنگ‌های نئونی و خطوط شهری در قالبی منحصربه‌فرد روی پلیگان ثبت شده است.',
            traits: [
                { name: 'سبک', value: 'دیجیتال آرت' },
                { name: 'نسخه', value: '۱ از ۱' },
                { name: 'رزولوشن', value: '۴K' },
                { name: 'سال ساخت', value: '۱۴۰۳' },
            ],
            bids: [
                { user: 'karim.eth', amount: '2.78', time: '۲ ساعت پیش' },
                { user: 'sara_wallet', amount: '2.65', time: '۵ ساعت پیش' },
                { user: 'nft_lover', amount: '2.40', time: '۱ روز پیش' },
            ],
        },
        'angry-ape': {
            title: 'Angry Ape',
            creator: 'Farshad',
            collection: 'Primate Lab',
            image: 'img/image 5 (2).png',
            priceEth: '2.78',
            status: 'مزایده',
            priceLabel: 'آخرین پیشنهاد',
            timer: ['12s', '08m', '3h'],
            tokenId: '#3094',
            contract: '0x4b2c…a07f',
            description:
                'Angry Ape شخصیتی تند و پرانرژی دارد؛ الهام‌گرفته از فرهنگ پاپ و هنر خیابانی با جزئیات بافت‌دار و سایه‌های عمیق.',
            traits: [
                { name: 'پس‌زمینه', value: 'قرمز تیره' },
                { name: 'نسخه', value: '۱ از ۵' },
                { name: 'دسترسی', value: 'اجتماع مالکان' },
                { name: 'رنگ غالب', value: 'نارنجی' },
            ],
            bids: [
                { user: 'ape_hunter', amount: '2.78', time: '۳ ساعت پیش' },
                { user: 'meta_art', amount: '2.50', time: '۸ ساعت پیش' },
            ],
        },
        virtualland: {
            title: 'Virtualland',
            creator: 'Amirhossein',
            collection: 'Meta Estates',
            image: 'img/image 5 (3).png',
            priceEth: '2.78',
            status: 'مزایده',
            priceLabel: 'آخرین پیشنهاد',
            timer: ['45s', '22m', '1h'],
            tokenId: '#7102',
            contract: '0x9d1e…f42b',
            description:
                'Virtualland یک قطعه زمین مجازی با معماری سوررئال است؛ مناسب برای نمایش آثار سه‌بعدی و رویدادهای آنلاین در متاورس.',
            traits: [
                { name: 'نوع', value: 'لند مجازی' },
                { name: 'مساحت', value: '۱۰۰×۱۰۰' },
                { name: 'نسخه', value: '۱ از ۱' },
                { name: 'کاربری', value: 'تجاری / هنری' },
            ],
            bids: [
                { user: 'land_io', amount: '2.78', time: '۱ ساعت پیش' },
                { user: 'poly_dev', amount: '2.70', time: '۴ ساعت پیش' },
            ],
        },
        'devols-mahsa': {
            title: "D'EVOLs",
            creator: 'Mahsa',
            collection: "D'EVOLs Genesis",
            image: 'img/image 6.png',
            priceEth: '2.78',
            status: 'قیمت ثابت',
            priceLabel: 'قیمت فروش',
            timer: null,
            tokenId: '#0112',
            contract: '0x1f88…b3ac',
            description:
                'اولین نسل مجموعه D\'EVOLs با تم تکامل دیجیتال؛ هر قطعه داستان مشترکی از رشد و دگردیسی در دنیای بلاکچین را روایت می‌کند.',
            traits: [
                { name: 'نسخه', value: 'Genesis' },
                { name: 'نادر بودن', value: 'اسطوره‌ای' },
                { name: 'افکت', value: 'Holographic' },
                { name: 'زنجیره', value: 'Polygon' },
            ],
            bids: [
                { user: 'collector_77', amount: '2.78', time: 'فروش فعال' },
            ],
        },
        'devols-amir': {
            title: "D'EVOLs",
            creator: 'Amir',
            collection: "D'EVOLs Genesis",
            image: 'img/image 6 (2).png',
            priceEth: '2.78',
            status: 'قیمت ثابت',
            priceLabel: 'قیمت فروش',
            timer: null,
            tokenId: '#0118',
            contract: '0x1f88…b3ac',
            description:
                'نسخه‌ای از D\'EVOLs با پالت سرد و ساختار هندسی؛ گزینه‌ای برجسته برای کلکسیونرهایی که به مینیمالیسم علمی علاقه دارند.',
            traits: [
                { name: 'نسخه', value: 'Genesis' },
                { name: 'نادر بودن', value: 'نادر' },
                { name: 'افکت', value: 'Glass' },
                { name: 'زنجیره', value: 'Polygon' },
            ],
            bids: [
                { user: 'amir_fan', amount: '2.78', time: 'فروش فعال' },
            ],
        },
        'devols-reza': {
            title: "D'EVOLs",
            creator: 'Reza',
            collection: "D'EVOLs Genesis",
            image: 'img/image 6 (3).png',
            priceEth: '2.78',
            status: 'قیمت ثابت',
            priceLabel: 'قیمت فروش',
            timer: null,
            tokenId: '#0124',
            contract: '0x1f88…b3ac',
            description:
                'ترکیب گرادیان آتشین و بافت نویز در این D\'EVOLs، انرژی خلاقانه هنرمند ایرانی را در قالب NFT متمایز نشان می‌دهد.',
            traits: [
                { name: 'نسخه', value: 'Genesis' },
                { name: 'نادر بودن', value: 'کمیاب' },
                { name: 'افکت', value: 'Ember' },
                { name: 'زنجیره', value: 'Polygon' },
            ],
            bids: [
                { user: 'reza_art', amount: '2.78', time: 'فروش فعال' },
            ],
        },
    };

    const DEFAULT_ID = 'digi-boy';

    function getNftId() {
        const params = new URLSearchParams(window.location.search);
        const id = params.get('id');
        return id && NFTS[id] ? id : DEFAULT_ID;
    }

    function formatUsd(ethStr) {
        const eth = parseFloat(ethStr.replace(',', '.'));
        if (Number.isNaN(eth)) return '';
        const usd = Math.round(eth * ETH_USD);
        return `حدود ${usd.toLocaleString('fa-IR')} دلار`;
    }

    function renderTraits(traits) {
        const container = document.getElementById('nft-traits');
        container.innerHTML = traits
            .map(
                (t) => `
            <div class="col-6 col-md-3">
                <div class="nft-trait bg_blur rounded-3 p-3 text-center h-100">
                    <span class="text-secondary d-block fs-6 mb-1">${t.name}</span>
                    <span class="text-light fw-bold fs-6">${t.value}</span>
                </div>
            </div>`
            )
            .join('');
    }

    function renderBids(bids) {
        const list = document.getElementById('nft-bid-history');
        list.innerHTML = bids
            .map(
                (b, i) => `
            <li class="nft-bid-row d-flex justify-content-between align-items-center px-4 py-3 ${i < bids.length - 1 ? 'border-bottom border-secondary border-opacity-25' : ''}">
                <div>
                    <span class="text-light fw-bold d-block">${b.user}</span>
                    <span class="text-secondary fs-6">${b.time}</span>
                </div>
                <span class="text-light fw-bold fs-5">${b.amount} ETH</span>
            </li>`
            )
            .join('');
    }

    function renderRelated(currentId) {
        const container = document.getElementById('nft-related');
        const others = Object.entries(NFTS)
            .filter(([id]) => id !== currentId)
            .slice(0, 3);

        container.innerHTML = others
            .map(
                ([id, nft]) => `
            <div class="col-12 col-sm-6 col-lg-4">
                <a href="nft-detail.html?id=${id}" class="text-decoration-none d-block box_hot_bids p-3 rounded-4">
                    <img src="${nft.image}" alt="" class="w-100 rounded-4 mb-3">
                    <h5 class="text-light fw-bold fs-4 text-end">${nft.title}</h5>
                    <p class="text-secondary fs-5 text-end mb-2">By ${nft.creator}</p>
                    <span class="text-light fw-medium">${nft.priceEth} ETH</span>
                </a>
            </div>`
            )
            .join('');
    }

    function renderTimer(timer) {
        const el = document.getElementById('nft-timer');
        if (!timer) {
            el.classList.add('d-none');
            return;
        }
        el.classList.remove('d-none');
        el.innerHTML = timer.map((t) => `<span>${t}</span>`).join('');
    }

    function render() {
        const id = getNftId();
        const nft = NFTS[id];

        document.title = `${nft.title} | Iran NFT`;
        document.getElementById('breadcrumb-title').textContent = nft.title;
        document.getElementById('nft-image').src = nft.image;
        document.getElementById('nft-image').alt = nft.title;
        document.getElementById('nft-title').textContent = nft.title;
        document.getElementById('nft-creator').textContent = nft.creator;
        document.getElementById('nft-collection').textContent = nft.collection;
        document.getElementById('nft-description').textContent = nft.description;
        document.getElementById('nft-price').textContent = `${nft.priceEth} ETH`;
        document.getElementById('nft-price-label').textContent = nft.priceLabel;
        document.getElementById('nft-status').textContent = nft.status;
        document.getElementById('nft-usd').textContent = formatUsd(nft.priceEth);
        document.getElementById('nft-token-id').textContent = nft.tokenId;
        document.getElementById('nft-contract').textContent = nft.contract;

        renderTimer(nft.timer);
        renderTraits(nft.traits);
        renderBids(nft.bids);
        renderRelated(id);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', render);
    } else {
        render();
    }
})();