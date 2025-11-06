<template>
  <HeaderComponent :nome="userNome" />
</template>
<script>
import HeaderComponent from 'src/components/HeaderComponent.vue'

export default {
  name: 'DashBoard',

  components: {
    HeaderComponent,
  },

  data() {
    return {
      userNome: '',
    }
  },

  mounted() {
    this.userNome = this.$route.query.nome
  },
}
</script>
