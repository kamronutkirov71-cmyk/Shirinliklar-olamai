
const Products = [
  {
    id: 101, nomi: "Klassik shokoladli tort", tur: "tort", kategoriya: "Shokoladli", narx: 180000,
    tavsif: "Belg'iya shokoladi asosida, 3 qatlamli krem bilan bezatilgan klassik tort.",
    rasm: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
  },
  {
    id: 102, nomi: "Malina mousse tort", tur: "tort", kategoriya: "Mevali", narx: 220000,
    tavsif: "Yangi malina va yumshoq mousse krem kombinatsiyasi. Yengil va nafis.",
    rasm: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500"
  },
  {
    id: 103, nomi: "Tiramisu tort", tur: "tort", kategoriya: "Klassik", narx: 195000,
    tavsif: "Italyan klassikasi — mascarpone, espresso va kakao asosida.",
    rasm: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500"
  },
  {
    id: 104, nomi: "Strawberry cheesecake", tur: "tort", kategoriya: "Mevali", narx: 240000,
    tavsif: "Kremli pishloq asosi va yangi qulupnay jeli bilan qoplangan.",
    rasm: "https://images.unsplash.com/photo-1567171466295-4afa63d45416?w=500"
  },
  {
    id: 105, nomi: "Karamel-toffee tort", tur: "tort", kategoriya: "Klassik", narx: 210000,
    tavsif: "Sho'r karamel sousi va krujevo kremi bilan qatlamli premium tort.",
    rasm: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=500"
  },
  {
    id: 106, nomi: "Pushti velvet tort", tur: "tort", kategoriya: "Shokoladli", narx: 260000,
    tavsif: "Red velvet asosi, pushti rang va qaymoq krem. Bayramlar uchun ideal.",
    rasm: "https://images.unsplash.com/photo-1612203985729-70726954388c?w=500"
  },


  {
    id: 201, nomi: "Yong'oqli brownies", tur: "pechenye", kategoriya: "Brownies", narx: 45000,
    tavsif: "Issiq fudge ichli, cho'zluvchan va krispli brownies. 6 dona.",
    rasm: "https://i.ytimg.com/vi/UcVA6xcgaiY/maxresdefault.jpg"
  },
  {
    id: 202, nomi: "Frantsuz macarons (12 dona)", tur: "pechenye", kategoriya: "Macarons", narx: 95000,
    tavsif: "Har xil rangda, 6 ta aromatli ta'm. Parij usulida pishirilgan.",
    rasm: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500"
  },
  {
    id: 203, nomi: "Shokolad chip cookies (10 dona)", tur: "pechenye", kategoriya: "Cookies", narx: 38000,
    tavsif: "Tashqarisi krizpli, ichi yumshoq. Original Amerika uslubida.",
    rasm: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500"
  },
  {
    id: 204, nomi: "Lavanda macarons (6 dona)", tur: "pechenye", kategoriya: "Macarons", narx: 55000,
    tavsif: "Lavanda va vanilli ganash to'ldirilgan, fotosuratga tushadigan macarons.",
    rasm: "https://images.unsplash.com/photo-1558326567-98ae2405596b?w=500"
  },
  {
    id: 205, nomi: "Zanjabil cookies (12 dona)", tur: "pechenye", kategoriya: "Cookies", narx: 42000,
    tavsif: "Zanjabil va darçin aralashmas bilan aromatli, Rojdestvo uslubida.",
    rasm: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=500"
  },

  {
    id: 301, nomi: "Belg'iya trufflelari (16 dona)", tur: "shirinlik", kategoriya: "Shokoladlar", narx: 120000,
    tavsif: "Qo'lda ishlangan Belg'iya shokoladi trufflelari. Premium sovg'a uchun.",
    rasm: "https://images.unsplash.com/photo-1548907040-4baa42d10919?w=500"
  },
  {
    id: 302, nomi: "Turk qandigari assortisi", tur: "shirinlik", kategoriya: "Sharq shirinliklari", narx: 85000,
    tavsif: "Gul suvi, pistachko va asal bilan tayyorlangan klassik lokum to'plami.",
    rasm: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=500"
  },
  {
    id: 303, nomi: "Praline assortisi (24 dona)", tur: "shirinlik", kategoriya: "Shokoladlar", narx: 145000,
    tavsif: "Sut, qora va oq shokolad pralinelar kombinatsiyasi, premium qutida.",
    rasm: "https://tea-cat.ru/uploads/product/1200/1204/10099574-Praline_20Selection_2024er_20Packung_1_2_2025-01-30_19-06-37.webp"
  },
  {
    id: 304, nomi: "Asal-pistachko baklava", tur: "shirinlik", kategoriya: "Sharq shirinliklari", narx: 68000,
    tavsif: "Qo'l bilan yiltiratilgan yufka, to'la pistachko va gulob sherbet.",
    rasm: "https://i.ytimg.com/vi/gme1ALI89ho/maxresdefault.jpg"
  },
  {
    id: 305, nomi: "Karamel fudge (200g)", tur: "shirinlik", kategoriya: "Fudge", narx: 55000,
    tavsif: "Qo'l solingan sho'r karamel fudge, mayda dengiz tuzi bilan.",
    rasm: "https://i.lezzet.com.tr/images-xxlarge-recipe/salted-caramel-fudge-b015b9a3-9147-4998-9b16-1e9aaa25b22b.jpg"
  },


  {
    id: 401, nomi: "Issiq shokolad (3 porsiya)", tur: "ichimlik", kategoriya: "Issiq ichimliklar", narx: 35000,
    tavsif: "Belg'iya qoq shokoladidan tayyorlangan premium issiq kakao mix.",
    rasm: "https://i.ytimg.com/vi/yQdtA9_dsUY/maxresdefault.jpg"
  },
  {
    id: 402, nomi: "Lavanda latte syrop (250ml)", tur: "ichimlik", kategoriya: "Siroplar", narx: 48000,
    tavsif: "Tabiiy lavanda va qand asosida, kofe yoki sutga qo'shiladigan sirop.",
    rasm: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500"
  },
  {
    id: 403, nomi: "Shokoladli fondue to'plami", tur: "ichimlik", kategoriya: "Issiq ichimliklar", narx: 72000,
    tavsif: "Fondyu idishi, 2 ta vilcha va premium shokolad tableti bilan.",
    rasm: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
  },


  {
    id: 501, nomi: "Premium sovg'a qutiси – Kichik", tur: "sovga", kategoriya: "Sovg'a qutilar", narx: 165000,
    tavsif: "Macarons, truffle va shokolad kombinatsiyasi. Bayramlar uchun.",
    rasm: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=500"
  },
  {
    id: 502, nomi: "Premium sovg'a qutiси – Katta", tur: "sovga", kategoriya: "Sovg'a qutilar", narx: 295000,
    tavsif: "12 ta mahsulot: tort bo'lagi, macarons, truffle, lokum va cookies.",
    rasm: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=500"
  },
  {
    id: 503, nomi: "To'y shirinliklari seti", tur: "sovga", kategoriya: "Maxsus buyurtma", narx: 450000,
    tavsif: "50 ta mehmon uchun individual qutilarda bezatilgan shirinliklar.",
    rasm: "https://дамасскийпекарь.рф/upload/iblock/8b7/8b7bb46f94bfac7157c8a5c3fab0c03f.png"
  },
];

let Cart = [];
try { const s = localStorage.getItem('sw_cart'); if (s) Cart = JSON.parse(s); } catch (e) { }

function saveCart() { try { localStorage.setItem('sw_cart', JSON.stringify(Cart)); } catch (e) { } }

function addToCart(productId) {
  const pid = Number(productId);
  const p = Products.find(x => x.id === pid);
  if (!p) return;
  const ex = Cart.find(c => c.id === pid);
  if (ex) ex.miqdor++;
  else Cart.push({ id: pid, miqdor: 1 });
  saveCart();
  updateCartBadge();
  showCartToast(p.nomi);
}

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  const total = Cart.reduce((s, c) => s + c.miqdor, 0);
  badge.textContent = total;
  badge.style.display = total > 0 ? 'flex' : 'none';
}

function showCartToast(name) {
  const t = document.getElementById('cart-toast');
  if (!t) return;
  const nm = document.getElementById('toast-product-name');
  if (nm) nm.textContent = name;
  try { new bootstrap.Toast(t, { delay: 2500 }).show(); } catch (e) { }
}