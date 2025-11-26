<template>
  <div>
    <HeaderComponent :nome="userNome" />

    <div class="q-pa-md">
      <GraficoVendas />
    </div>
  </div>
</template>

<script>
import HeaderComponent from 'src/components/HeaderComponent.vue'
import GraficoVendas from '../components/GraficoVendas.vue'

export default {
  name: 'DashBoard',
  components: {
    HeaderComponent,
    GraficoVendas,
  },
  data() {
    return { userNome: '' }
  },
  mounted() {
    this.userNome = this.$route.query.nome
  },
}
</script>
