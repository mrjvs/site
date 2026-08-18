<template>
  <div class="grid grid-cols-1 grid-rows-[auto,1fr,auto] min-h-screen">
    <div class="h-14">
      <Container v-if="$slots.navigation">
        <slot name="navigation" />
      </Container>
    </div>

    <Container>
      <div class="mt-48">
        <slot />
      </div>
    </Container>

    <div>
      <Container v-if="$slots.footer">
        <div class="mt-48">
          <slot name="footer" />
        </div>
      </Container>
    </div>
  </div>
</template>