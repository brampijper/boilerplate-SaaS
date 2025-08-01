<script setup>
import AppLogo from './AppLogo.vue';
</script>

<template>
  <footer class="">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <!-- Main footer content -->
      <div class="py-16">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <!-- Company Info -->
          <div class="lg:col-span-2">
            <AppLogo size="lg" class="mb-6" />
            <p class="">
              Launch Fast is an open-source boilerplate designed to help developers build and launch SaaS applications quickly and efficiently.
            </p>

            <!-- Social Media Links -->
            <div class="flex space-x-4">
              <!-- <SocialLink
                url="https://x.com/bram_o"
                icon="simple-icons:twitter"
                color="gray"
              />
              <SocialLink
                url="https://github.com/brampijper"
                icon="simple-icons:github"
                color="gray"
              /> -->
            </div>
          </div>

          <!-- Quick Links -->
          <div>
            <h3 class="">Product</h3>
            <ul class="space-y-4">
              <li><a href="#features" class="">Features</a></li>
              <li><a href="#pricing" class="">Pricing</a></li>
            </ul>
          </div>

          <!-- Support Links -->
          <div>
            <h3 class="font-semibold mb-6">Support</h3>
            <ul class="space-y-4">
              <li><a href="#contact" class="">Contact Us</a></li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Bottom footer -->
      <div class="py-6 border-t border-gray-200/50 dark:border-gray-700/50">
        <div class="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p class="">
            © {{ new Date().getFullYear() }} Launch Fast. All rights reserved.
          </p>
          <div class="flex space-x-6">
            <a href="#privacy" class="">Privacy</a>
            <a href="#terms" class="">Terms</a>
            <a href="#cookies" class="">Cookies</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>