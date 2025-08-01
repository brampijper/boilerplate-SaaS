<script setup>
import AppNavbar from '@/components/AppNavbar.vue';
import AppFooter from '@/components/AppFooter.vue';
import HeroSection from '@/components/landing/HeroSection.vue';
import ProblemSection from '@/components/landing/ProblemSection.vue';
import PricingSection from '@/components/landing/PricingSection.vue';
import FaqSection from '@/components/landing/FaqSection.vue';
import SocialSection from '@/components/landing/SocialSection.vue';
</script>

<template>
    <div class="flex flex-col min-h-screen">
        <AppNavbar />
        <main class="grow flex flex-col items-center justify-center mt-20 gap-12">
            <HeroSection />
            <ProblemSection id="problem" />
            <PricingSection id="pricing" />
            <FaqSection id="faq"/>
            <SocialSection id="social"/>
        </main>
        <AppFooter />
    </div>
</template>