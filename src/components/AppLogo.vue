<script setup>
defineProps({
  size: { type: [Number, String], default: 34 }
})
</script>

<template>
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    :width="size"
    :height="size"
    aria-label="لوگوی چک‌لیست هوشمند"
    role="img"
    class="shrink-0 drop-shadow-sm select-none"
  >
    <defs>
      <!-- Base Background Gradient -->
      <linearGradient id="clLogoBg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#3B82F6" />
        <stop offset="45%" stop-color="#2563EB" />
        <stop offset="100%" stop-color="#1D4ED8" />
      </linearGradient>

      <!-- Sparkle Star Gradient -->
      <linearGradient id="clLogoSparkle" x1="33" y1="6" x2="43" y2="16" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FDE047" />
        <stop offset="100%" stop-color="#F59E0B" />
      </linearGradient>

      <!-- Clipboard paper subtle gradient -->
      <linearGradient id="clLogoPaper" x1="12" y1="10" x2="36" y2="38" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.08" />
      </linearGradient>
    </defs>

    <!-- Squircle Canvas Base -->
    <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#clLogoBg)" />
    <!-- Inner border light sheen -->
    <rect x="2.5" y="2.5" width="43" height="43" rx="11.5" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="1" />

    <!-- Clipboard Body -->
    <rect
      x="12"
      y="11"
      width="24"
      height="28"
      rx="4"
      fill="url(#clLogoPaper)"
      stroke="#FFFFFF"
      stroke-width="2.2"
    />

    <!-- Clipboard Top Clip -->
    <path
      d="M19 11 V9 C19 7.9 19.9 7 21 7 H27 C28.1 7 29 7.9 29 9 V11"
      stroke="#FFFFFF"
      stroke-width="2.2"
      stroke-linecap="round"
      fill="none"
    />

    <!-- Checklist Item Lines -->
    <path
      d="M17 19 H31 M17 25 H25 M17 31 H27"
      stroke="#FFFFFF"
      stroke-width="1.8"
      stroke-linecap="round"
      opacity="0.45"
    />

    <!-- Smart Verified Checkmark -->
    <path
      d="M20 28 L24.5 32.5 L34 21"
      stroke="#38BDF8"
      stroke-width="3.2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />

    <!-- AI Intelligence Sparkle (Top-Right) -->
    <path
      d="M37 6.5 C37 9.5 39.5 10.5 41.5 10.5 C39.5 10.5 37 11.5 37 14.5 C37 11.5 34.5 10.5 32.5 10.5 C34.5 10.5 37 9.5 37 6.5 Z"
      fill="url(#clLogoSparkle)"
    />
  </svg>
</template>
