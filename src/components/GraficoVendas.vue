<template>
  <div class="q-pa-md">
    <q-card-section>
      <h6>Resumo de Vendas</h6>
    </q-card-section>

    <div class="q-gutter-md row">
      <q-card
        v-for="(total, cliente) in vendasPorCliente"
        :key="cliente"
        class="card-stats col-xs-12 col-sm-6 col-md-4 col-lg-3"
        bordered
        flat
        padding
      >
        <q-card-section>
          <div class="text-subtitle2">{{ cliente }}</div>
          <div class="text-h6 text-primary">R$ {{ total }}</div>
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script>
import { defineComponent } from 'vue'
import axios from 'axios'

export default defineComponent({
  name: 'SalesCards',
  data() {
    return {
      vendasPorCliente: {},
    }
  },
  async mounted() {
    const res = await axios.get('http://localhost:3000/vendas')
    const vendas = res.data

    const map = {}
    vendas.forEach((v) => {
      const cliente = v.cliente || v.clienteNome || 'Consumidor Final'
      const total =
        Number(v.total) || v.itens?.reduce((acc, i) => acc + i.valor * i.quantidade, 0) || 0

      if (map[cliente]) map[cliente] += total
      else map[cliente] = total
    })

    this.vendasPorCliente = map
  },
})
</script>

<style scoped>
.card-stats {
  min-height: 120px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
</style>
