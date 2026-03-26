// navbar.js — Sethji Matka shared navbar component
function renderNavbar(activePage = 'home') {
  const nav = document.createElement('nav');
  nav.className = 'sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100';

  nav.innerHTML = `
    <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

      <!-- LOGO -->
      <a href="index.html" class="flex items-center gap-2">
        <div class="w-12 h-12 rounded-full overflow-hidden shadow-lg flex items-center justify-center">
          <img src="assets/logo.png" alt="logo" class="scale-150 w-full h-full" />
        </div>
        <span class="text-xl font-extrabold tracking-tighter uppercase" style="color:#14271a">
          Sethji <span style="color:#d4af37">Matka</span>
        </span>
      </a>

      <!-- DESKTOP LINKS -->
      <div class="hidden md:flex items-center gap-10 font-bold text-slate-600 uppercase text-sm tracking-wide">
        <a href="index.html#home"     class="nav-link hover:text-green-700 transition ${activePage==='home'?'text-green-700':''}">Home</a>
        <a href="index.html#about"    class="nav-link hover:text-green-700 transition">About Us</a>
        <a href="index.html#features" class="nav-link hover:text-green-700 transition">App Features</a>
        <a href="index.html#contact"  class="nav-link hover:text-green-700 transition">Contact Us</a>
      </div>

      <!-- DOWNLOAD BUTTON -->
      <button
        onclick="window.location.href='index.html#features'"
        class="relative group overflow-hidden bg-gradient-to-br from-[#14271a] to-[#1f3d26] text-amber-400 px-8 py-3.5 rounded-full font-bold shadow-2xl flex items-center gap-3 border border-amber-400/20 hover:border-amber-400/60 transition-all duration-300 hover:shadow-amber-400/20 hover:shadow-xl"
      >
        <span class="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-amber-400/10 to-transparent"></span>
        <svg class="w-5 h-5 group-hover:animate-bounce" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16"/>
        </svg>
        <span class="text-sm tracking-wide">Download Now</span>
      </button>

      <!-- MOBILE HAMBURGER -->
      <button id="mobile-menu-btn" class="md:hidden flex flex-col gap-1.5 p-2" onclick="toggleMobileMenu()">
        <span class="w-6 h-0.5 bg-slate-700 rounded transition-all duration-300" id="ham1"></span>
        <span class="w-6 h-0.5 bg-slate-700 rounded transition-all duration-300" id="ham2"></span>
        <span class="w-6 h-0.5 bg-slate-700 rounded transition-all duration-300" id="ham3"></span>
      </button>
    </div>

    <!-- MOBILE MENU -->
    <div id="mobile-menu" class="hidden md:hidden bg-white border-t border-slate-100 px-6 py-4 flex flex-col gap-4 font-bold text-slate-600 uppercase text-sm tracking-wide">
      <a href="index.html#home"     class="hover:text-green-700 transition py-2 border-b border-slate-50">Home</a>
      <a href="index.html#about"    class="hover:text-green-700 transition py-2 border-b border-slate-50">About Us</a>
      <a href="index.html#features" class="hover:text-green-700 transition py-2 border-b border-slate-50">App Features</a>
      <a href="index.html#contact"  class="hover:text-green-700 transition py-2">Contact Us</a>
    </div>
  `;

  document.body.prepend(nav);
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const ham1 = document.getElementById('ham1');
  const ham2 = document.getElementById('ham2');
  const ham3 = document.getElementById('ham3');
  const isOpen = !menu.classList.contains('hidden');

  menu.classList.toggle('hidden');
  ham1.style.transform = isOpen ? '' : 'translateY(8px) rotate(45deg)';
  ham2.style.opacity   = isOpen ? '1' : '0';
  ham3.style.transform = isOpen ? '' : 'translateY(-8px) rotate(-45deg)';
}
