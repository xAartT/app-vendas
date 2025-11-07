<template>
  <div class="grid-page">
    <HeaderComponent :nome="userNome" />

    <main class="content-box">
      <div class="top-bar">
        <div class="search-area">
          <q-input
            filled
            dense
            label="Buscar"
            v-model="filter"
            color="grey-7"
            placeholder="Pesquisar..."
          />
        </div>

        <div class="button-area">
          <q-btn
            align="around"
            class="btn-fixed-width"
            color="grey-7"
            label="Novo item"
            icon="add"
            unelevated
          />
        </div>
      </div>

      <div class="grid-area">
        <div class="grid-container">
          <q-table
            :title="resource"
            :rows="rows"
            :columns="columns"
            :filter="filter"
            row-key="id"
          />
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import HeaderComponent from 'src/components/HeaderComponent.vue'
import axios from 'axios'

export default {
  name: 'GridPage',
  components: {
    HeaderComponent,
  },
  data() {
    return {
      userNome: null,
      resource: null,
      filter: '',
      columns: [
        { name: 'id', label: 'ID', field: 'id', align: 'left', sortable: true },
        {
          name: 'descricao',
          label: 'Descrição',
          field: 'descricao',
          align: 'center',
          sortable: true,
        },
        {
          name: 'dataCadastro',
          label: 'Data de Cadastro',
          field: 'dataCadastro',
          align: 'center',
          sortable: true,
        },
        {
          name: 'vCompra',
          label: 'Valor de Compra',
          field: 'vCompra',
          align: 'center',
          sortable: true,
        },
        {
          name: 'vVenda',
          label: 'Valor de Venda',
          field: 'vVenda',
          align: 'center',
          sortable: true,
        },
        { name: 'estoque', label: 'Estoque', field: 'estoque', align: 'center', sortable: true },
      ],
      rows: [],
    }
  },
  mounted() {
    this.resource = this.$route.query.resource
    this.userNome = this.$route.query.nome
    this.consulta()
  },

  methods: {
    async consulta() {
      this.rows = await (await axios.get(`http://localhost:3000/` + this.resource)).data
    },
  },
}
</script>

<style scoped>
.grid-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #eceff1;
  min-height: 100vh;
}

.content-box {
  background-color: #ffffff;
  width: 90%;
  max-width: 1200px;
  min-height: 580px;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  padding: 24px;
  display: flex;
  flex-direction: column;
  margin-top: 10px;
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  border-bottom: 1px solid #e0e0e0;
  padding-bottom: 10px;
}

.search-area {
  flex: 1;
  max-width: 600px;
}

.button-area {
  margin-left: 20px;
}

.grid-area {
  flex: 1;
  margin-top: 10px;
}

.grid-container {
  width: 100%;
  max-height: 450px;
  overflow-y: auto;
  padding-right: 6px;
}

/* Linha do grid: cada row com 10 colunas iguais */
.grid-row {
  display: grid;
  grid-template-columns: repeat(10, 1fr); /* 10 colunas iguais */
  background-color: #f8fafc;
  color: #37474f;
  width: 100%;
  height: 50px;
  margin-bottom: 8px;
  border-radius: 8px;
  align-items: center;
  padding: 0 10px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition:
    background-color 0.2s,
    transform 0.1s;
}

.grid-row:hover {
  background-color: #e3f2fd;
  transform: translateY(-1px);
}

/* Cada célula (slot) */
.grid-cell {
  padding: 4px 8px;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.9rem;
}

/* Botão */
.btn-fixed-width {
  min-width: 140px;
}
</style>
