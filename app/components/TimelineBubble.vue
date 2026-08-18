<template>
  <div class="relative mb-6">
    <div
      class="absolute top-4 left-1 bg-gradient-to-b from-primary-100/40 to-transparent w-px h-12"
    />

    <div
      class="absolute top-4 left-[3px] bg-primary-100 rounded-full w-[3px] h-[3px]"
    />

    <div class="pl-5 pt-0.5">
      <slot />
    </div>
  </div>
</template>