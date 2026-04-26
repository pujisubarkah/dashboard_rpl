<template>
  <section class="py-12 bg-linear-to-br from-blue-50 via-white to-primary-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 min-h-[80vh]">
    <div class="container mx-auto px-4 xl:px-0">
      <div class="grid items-start gap-10 md:gap-14 grid-cols-1 md:grid-cols-12">
        <div class="md:col-span-5 flex justify-center w-full">
          <div class="rounded-3xl shadow-xl bg-white/80 dark:bg-slate-800/80 p-8 flex flex-col items-center justify-center min-h-45">
            <span class="text-2xl md:text-3xl font-extrabold text-primary-700 dark:text-primary-300 tracking-widest uppercase bg-primary-50 dark:bg-primary-900/30 px-6 py-3 rounded-full shadow-md">LAN</span>
          </div>
        </div>
        <div class="md:col-span-7">
          <span class="inline-block rounded-full bg-linear-to-r from-primary-200 to-blue-200 text-primary-900 dark:bg-primary-900/30 dark:text-primary-300 px-4 py-1 text-sm font-bold tracking-wide uppercase shadow-sm">
            Informasi Kontak
          </span>
          <h2 class="mt-4 text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight drop-shadow-sm">
            Layanan Terpadu Lembaga Administrasi Negara
          </h2>
          <p class="mt-6 text-slate-600 dark:text-slate-300 text-base md:text-lg leading-relaxed max-w-2xl">
            Wujud komitmen pemerintah dalam meningkatkan akses dan kualitas layanan.
          </p>
          <div class="grid md:grid-cols-2 gap-6 border-b pb-10 border-gray-200 dark:border-gray-700 pt-8">
            <div class="flex items-start gap-4 bg-white/70 dark:bg-slate-900/60 rounded-xl p-4 shadow-sm hover:shadow-md transition">
              <svg class="w-7 h-7 text-blue-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
              <div>
                <p class="text-xs text-gray-500 dark:text-gray-400 font-semibold">Alamat</p>
                <p class="font-bold text-gray-900 dark:text-gray-100">
                  Gedung B Lantai 5 LAN Jl. Veteran No.10, Jakarta Pusat 10110
                </p>
              </div>
            </div>
            <div class="flex items-start gap-4 bg-white/70 dark:bg-slate-900/60 rounded-xl p-4 shadow-sm hover:shadow-md transition">
              <svg class="w-7 h-7 text-green-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2.08"/><path d="M16 2v4"/><path d="M8 2v4"/><rect width="20" height="16" x="2" y="6" rx="2"/></svg>
              <div>
                <p class="text-xs text-gray-500 dark:text-gray-400 font-semibold">Telepon</p>
                <a href="tel:0215703303" class="font-bold text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition">
                  021 3868201
                </a>
              </div>
            </div>
            <div class="flex items-start gap-4 bg-white/70 dark:bg-slate-900/60 rounded-xl p-4 shadow-sm hover:shadow-md transition">
              <svg class="w-7 h-7 text-amber-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
              <div>
                <p class="text-xs text-gray-500 dark:text-gray-400 font-semibold">Pusat Panggilan</p>
                <a href="tel:177" class="font-bold text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition">
                  177
                </a>
              </div>
            </div>
            <div class="flex items-start gap-4 bg-white/70 dark:bg-slate-900/60 rounded-xl p-4 shadow-sm hover:shadow-md transition">
              <svg class="w-7 h-7 text-purple-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M7 10h.01"/><path d="M7 14h.01"/><path d="M10 10h.01"/><path d="M10 14h.01"/><path d="M14 10h.01"/><path d="M14 14h.01"/><path d="M17 10h.01"/><path d="M17 14h.01"/></svg>
              <div>
                <p class="text-xs text-gray-500 dark:text-gray-400 font-semibold">Unit Layanan Terpadu</p>
                <a href="https://lan.go.id" target="_blank" class="font-bold text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition">
                  lan.go.id
                </a>
              </div>
            </div>
            <div class="flex items-start gap-4 bg-white/70 dark:bg-slate-900/60 rounded-xl p-4 shadow-sm hover:shadow-md transition md:col-span-2">
              <svg class="w-7 h-7 text-red-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 4h16v16H4z"/><path d="M22 6l-10 7L2 6"/></svg>
              <div>
                <p class="text-xs text-gray-500 dark:text-gray-400 font-semibold">Email</p>
                <a href="mailto:pengaduan@kemendikdasmen.go.id" class="font-bold text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition">
                  pengaduan@lan.go.id
                </a>
              </div>
            </div>
          </div>
          <div class="mt-10 flex flex-col md:flex-row gap-4">
            <a href="lan.go.id" target="_blank" class="inline-block px-6 py-3 rounded-xl bg-linear-to-r from-primary-500 to-blue-500 text-white font-bold shadow-lg hover:scale-105 hover:shadow-xl transition text-center">
              Hubungi Layanan Terpadu
            </a>
            <a href="mailto:pengaduan@lan.go.id" class="inline-block px-6 py-3 rounded-xl bg-linear-to-r from-pink-500 to-red-500 text-white font-bold shadow-lg hover:scale-105 hover:shadow-xl transition text-center">
              Kirim Email Pengaduan
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
