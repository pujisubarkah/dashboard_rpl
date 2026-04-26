<template>
  <nav class="flex flex-1 items-center justify-center h-20.5 text-md text-gray-800 dark:text-gray-200">
    <NuxtLink
      to="/"
      class="relative pb-2 font-semibold h-full content-center hidden lg:inline-flex"
      active-class="text-primary after:absolute after:left-0 after:bottom-0 after:h-[5px] after:w-full after:rounded-t-full after:bg-primary"
      exact
    >
      <span class="px-4 py-2 cursor-pointer hover:rounded-md hover:bg-surface-100 dark:hover:bg-slate-800">Beranda</span>
    </NuxtLink>

    <!--
    <NuxtLink
      to="/lemdik"
      class="relative pb-2 font-semibold h-full content-center hidden lg:inline-flex"
      active-class="text-primary after:absolute after:left-0 after:bottom-0 after:h-[5px] after:w-full after:rounded-t-full after:bg-primary"
    >
      <span class="px-4 py-2 cursor-pointer hover:rounded-md hover:bg-surface-100 dark:hover:bg-slate-800">Lemdik</span>
    </NuxtLink>

    <NuxtLink
      to="/peta-lemdik"
      class="relative pb-2 font-semibold h-full content-center hidden lg:inline-flex"
      active-class="text-primary after:absolute after:left-0 after:bottom-0 after:h-[5px] after:w-full after:rounded-t-full after:bg-primary"
    >
      <span class="px-4 py-2 cursor-pointer hover:rounded-md hover:bg-surface-100 dark:hover:bg-slate-800">Peta Lemdik</span>
    </NuxtLink>
    -->

    <NuxtLink
      to="/map"
      class="relative pb-2 font-semibold h-full content-center hidden lg:inline-flex"
      active-class="text-primary after:absolute after:left-0 after:bottom-0 after:h-[5px] after:w-full after:rounded-t-full after:bg-primary"
    >
      <span class="px-4 py-2 cursor-pointer hover:rounded-md hover:bg-surface-100 dark:hover:bg-slate-800">Peta Kebutuhan RPL</span>
    </NuxtLink>

    <NuxtLink
      to="/informasi-kontak"
      class="relative pb-2 font-semibold h-full content-center hidden lg:inline-flex"
      active-class="text-primary after:absolute after:left-0 after:bottom-0 after:h-[5px] after:w-full after:rounded-t-full after:bg-primary"
    >
      <span class="px-4 py-2 cursor-pointer hover:rounded-md hover:bg-surface-100 dark:hover:bg-slate-800">Informasi Kontak</span>
    </NuxtLink>

    <div class="block lg:hidden text-sm text-color-secondary flex-1 text-center">
      Theme Light
    </div>
  </nav>
</template>
