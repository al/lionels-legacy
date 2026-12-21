<template>
  <div class="relative my-6 px-4 md:px-24 lg:px-8">
    <img
      class="absolute right-0 bottom-0 w-1/2 opacity-5"
      alt=""
      src="@/assets/images/paws.svg"
    />

    <div class="mx-auto sm:max-w-xl md:max-w-full lg:max-w-(--breakpoint-xl) lg:px-8">
      <div class="flex flex-col overflow-x-hidden sm:overflow-x-visible lg:flex-row">
        <div
          class="relative mt-6 mb-10 -ml-10 min-h-[550px] w-full max-w-xl flex-1 sm:ml-0 md:mx-auto md:mb-12 md:overflow-visible lg:w-1/2 lg:max-w-2xl lg:min-w-[580px]"
        >
          <div class="absolute top-3 left-8 w-64 rotate-12">
            <PolaroidImage
              :src="lionel3"
              alt="Picture of Lionel"
            />
          </div>
          <div class="absolute top-56 left-32 w-64 -rotate-3">
            <PolaroidImage
              :src="lionel4"
              alt="Picture of Lionel"
              text="May 2024"
              text-class="ml-[15%] rotate-2"
            />
          </div>
          <div class="absolute top-10 left-64 w-64 rotate-[-22deg]">
            <PolaroidImage
              :src="lionel2"
              alt="Picture of Lionel and Monty"
              text="Lionel with Monty"
              text-class="-rotate-3"
            />
          </div>
        </div>
        <div class="z-10 mb-10 max-w-xl flex-1 md:mx-auto md:mb-12 lg:w-1/2 lg:max-w-2xl">
          <h2
            id="about-lionel"
            class="my-6 max-w-full scroll-mt-[80px] font-sans text-3xl leading-none font-bold tracking-tight text-gray-800 sm:text-4xl sm:leading-10 md:mx-auto md:text-center"
          >
            About Lionel
          </h2>

          <p class="mb-6 text-base text-gray-700 md:text-lg">
            Lionel was a beautiful young cat loving his new life with his humans and three cat
            brothers in Grantez, St. Ouen until June 4<sup>th</sup> 2024 when he was the victim of a
            hit and run in broad daylight, on a Green Lane, where the speed should be no more than
            15 mph.
          </p>
          <p class="mb-6 text-base text-gray-700 md:text-lg">
            He was abandoned. The driver did not report the incident. Lionel was found dead alone in
            the field close to his home.
          </p>
          <p class="mb-6 text-base text-gray-700 md:text-lg">
            Lionel loved being outdoors and was a little adventurer. Lionel was a rescue cat, just
            like his three brothers. He was just learning to trust the world. Lionel was about to
            turn 2 years old.
          </p>
          <p class="mb-6 text-base text-gray-700 md:text-lg">
            Lionel&rsquo;s story is one which is alarmingly frequent on Jersey&rsquo;s
            &ldquo;safe&rdquo; roads. Driver&rsquo;s often fail to report such accidents. Out of 4
            cats killed in a 125m stretch of road in Rue de Grantez in the last 8 years, only one
            driver stopped to let somebody know.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import lionel2 from '@/assets/images/lionel-2.jpg'
import lionel3 from '@/assets/images/lionel-3.jpg'
import lionel4 from '@/assets/images/lionel-4.jpg'
import PolaroidImage from '../PolaroidImage.vue'
</script>
