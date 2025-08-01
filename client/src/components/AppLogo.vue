<script setup>
</script>

<template>
  <div class="flex items-center">
    <div class="flex items-center space-x-1.5">
      <!-- Rocket/Launch SVG Icon -->
      <div class="h-10 w-auto flex items-center">
        <svg
          viewBox="0 0 40 40"
          class="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <!-- Background circle with gradient -->
          <circle
            cx="20"
            cy="20"
            r="18"
            fill="url(#logoGradient)"
            class="drop-shadow-lg"
          />
          
          <!-- Small stars in background -->
          <g fill="white" opacity="0.8">
            <circle cx="10" cy="8" r="0.5" />
            <circle cx="14" cy="6" r="0.3" />
            <circle cx="30" cy="10" r="0.4" />
            <circle cx="32" cy="15" r="0.3" />
            <circle cx="8" cy="18" r="0.3" />
            <circle cx="12" cy="32" r="0.4" />
            <circle cx="28" cy="30" r="0.3" />
            <circle cx="33" cy="28" r="0.5" />
            <circle cx="7" cy="25" r="0.3" />
            <circle cx="11" cy="14" r="0.2" />
            <circle cx="29" cy="8" r="0.3" />
            <circle cx="6" cy="12" r="0.2" />
          </g>
          
          <!-- Hybrid rocket body - combination design -->
          <path
            d="M20 6L24 14H23V26H17V14H16L20 6Z"
            fill="white"
            class="drop-shadow-md"
          />
          
          <!-- Rocket body widening (more rocket-like) -->
          <rect
            x="15.5"
            y="14"
            width="9"
            height="12"
            rx="1"
            fill="white"
            class="drop-shadow-md"
          />
          
          <!-- Side fins -->
          <path
            d="M15.5 18L12 22L15.5 24V18Z"
            fill="#d1d5db"
          />
          <path
            d="M24.5 18V24L28 22L24.5 18Z"
            fill="#d1d5db"
          />
          
          <!-- Large rocket flames -->
          <path
            d="M15.5 26V34L17.5 32L20 35L22.5 32L24.5 34V26H15.5Z"
            fill="#f59e0b"
            class="drop-shadow-sm"
          />
          <path
            d="M16 26V33L18 31L20 34L22 31L24 33V26H16Z"
            fill="#fbbf24"
          />
          <path
            d="M16.5 26V32L18.5 30.5L20 33L21.5 30.5L23.5 32V26H16.5Z"
            fill="#fcd34d"
          />
          
          <!-- Rocket window -->
          <circle
            cx="20"
            cy="18"
            r="2.5"
            fill="#3b82f6"
            class="drop-shadow-sm"
          />
          <circle
            cx="20"
            cy="18"
            r="1.8"
            fill="#60a5fa"
          />
          <circle
            cx="19.2"
            cy="17.2"
            r="0.4"
            fill="white"
            opacity="0.9"
          />
          
          <!-- Rocket details/rivets -->
          <circle cx="17.5" cy="22" r="0.4" fill="#d1d5db" />
          <circle cx="22.5" cy="22" r="0.4" fill="#d1d5db" />
          <circle cx="17.5" cy="24" r="0.4" fill="#d1d5db" />
          <circle cx="22.5" cy="24" r="0.4" fill="#d1d5db" />
          
          <!-- Gradient definition -->
          <defs>
            <linearGradient
              id="logoGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stop-color="#3b82f6" />
              <stop offset="100%" stop-color="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
  
      <!-- Text Logo (dynamic) -->
      <div class="flex flex-col">
        <span class="tracking-tight leading-none">
            Boilerplate
        </span>
      </div>

    </div>
  </div>
</template>
