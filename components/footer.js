// footer.js — Sethji Matka shared footer component
function renderFooter() {
  const footer = document.createElement('footer');
  footer.id = 'contact';
  footer.style.backgroundColor = '#0f2118';

  footer.innerHTML = `
    <!-- MAIN FOOTER GRID -->
    <div class="max-w-7xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-12 items-start">

      <!-- Brand -->
      <div>
        <div class="flex items-center gap-3 mb-6">
          <div class="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center">
            <img src="assets/logo.png" class="scale-150" alt="logo" />
          </div>
          <div class="flex items-center gap-2">
            <div class="w-px h-10 bg-white opacity-30"></div>
            <span class="text-2xl font-black tracking-wide text-white">
              Sethji<span style="color:#d4af37">Matka</span>
            </span>
          </div>
        </div>
        <p class="text-base leading-relaxed mb-8" style="color:#94a3b8">
          Join our community of winners and discover the thrill of live bidding like never before.
          <strong class="text-white"> Your next win starts here.</strong>
        </p>
      </div>

      <!-- Contact -->
      <div>
        <h4 class="text-xs font-bold uppercase tracking-[0.2em] mb-8" style="color:#d4af37">Contact Us</h4>
        <div class="mb-7">
          <p class="text-xs font-semibold uppercase tracking-widest mb-2" style="color:#64748b">Call Us Anytime</p>
          <p class="text-2xl font-bold text-white">+91 1245 43210</p>
        </div>
        <div>
          <p class="text-xs font-semibold uppercase tracking-widest mb-2" style="color:#64748b">Email Support</p>
          <p class="text-xl font-bold text-white">hello@sethjimatka.com</p>
        </div>
      </div>

      <!-- Social -->
      <div>
        <h4 class="text-xs font-bold uppercase tracking-[0.2em] mb-4" style="color:#d4af37">Follow Us</h4>
        <p class="text-sm leading-relaxed mb-6" style="color:#94a3b8">
          Stay connected for the latest updates, results, and community stories.
        </p>
        <div class="flex flex-col gap-3">

          <!-- Facebook -->
          <a href="#" class="flex items-center gap-4 px-4 py-3 rounded-xl hover:opacity-80 transition-all" style="background-color:#ffffff10;border:1px solid #ffffff15">
            <div class="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style="background-color:#1877f2">
              <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
            </div>
            <span class="text-sm font-semibold text-white">Facebook</span>
            <svg class="w-4 h-4 ml-auto" style="color:#64748b" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </a>

          <!-- Instagram -->
          <a href="#" class="flex items-center gap-4 px-4 py-3 rounded-xl hover:opacity-80 transition-all" style="background-color:#ffffff10;border:1px solid #ffffff15">
            <div class="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style="background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)">
              <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.975.975 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.975.975-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.975-.975-1.246-2.242-1.308-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.975-.975 2.242-1.246 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0 2a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </div>
            <span class="text-sm font-semibold text-white">Instagram</span>
            <svg class="w-4 h-4 ml-auto" style="color:#64748b" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </a>

          <!-- YouTube -->
          <a href="#" class="flex items-center gap-4 px-4 py-3 rounded-xl hover:opacity-80 transition-all" style="background-color:#ffffff10;border:1px solid #ffffff15">
            <div class="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style="background-color:#ff0000">
              <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </div>
            <span class="text-sm font-semibold text-white">YouTube</span>
            <svg class="w-4 h-4 ml-auto" style="color:#64748b" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </a>

        </div>
      </div>
    </div>

    <!-- DIVIDER -->
    <div class="max-w-7xl mx-auto px-8">
      <div class="border-t" style="border-color:#ffffff15"></div>
    </div>

    <!-- BOTTOM BAR -->
    <div class="max-w-7xl mx-auto px-8 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div>
        <p class="text-xs uppercase tracking-widest" style="color:#475569">© 2026 Sethji Matka App. All Rights Reserved.</p>
        <p class="text-xs uppercase tracking-widest mt-1" style="color:#475569">
          Designed &amp; Developed by <span class="font-bold" style="color:#d4af37">BMDU</span>
        </p>
      </div>
      <div class="flex gap-8">
        <a href="privacy.html" class="text-xs font-bold uppercase tracking-widest hover:opacity-70 transition-opacity" style="color:#94a3b8">Privacy Policy</a>
        <a href="terms.html"   class="text-xs font-bold uppercase tracking-widest hover:opacity-70 transition-opacity" style="color:#94a3b8">Terms &amp; Conditions</a>
      </div>
    </div>
  `;

  document.body.appendChild(footer);
}
