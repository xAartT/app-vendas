<template>
  <q-card style="width: 800px; max-width: 90vw">
    <q-card-section>
      <div class="text-h6">Nova Venda</div>
    </q-card-section>

    <q-tabs
      v-model="tab"
      dense
      class="text-primary"
      active-color="primary"
      indicator-color="primary"
      align="justify"
    >
      <q-tab name="detalhes" label="Detalhes" />
      <q-tab name="itens" label="Itens" />
      <q-tab name="pagamentos" label="Pagamentos" />
    </q-tabs>

    <q-separator />

    <q-tab-panels v-model="tab" animated>
      <q-tab-panel name="detalhes">
        <div class="q-pa-md">
          <q-select
            filled
            v-model="detalhes.cliente"
            label="Cliente"
            use-input
            hide-selected
            fill-input
            input-debounce="500"
            @filter="buscarClientes"
            :options="clientesOpcoes"
            @update:model-value="selecionarCliente"
            class="q-mb-md"
          />

          <q-input v-model="detalhes.cfop" label="CFOP" filled class="q-mb-md" />

          <q-input v-model="detalhes.data" label="Data" type="date" filled class="q-mb-md" />

          <q-select
            filled
            v-model="detalhes.status"
            label="Status"
            :options="['Pendente', 'Concluída', 'Cancelada']"
            class="q-mb-md"
          />

          <q-input
            type="textarea"
            filled
            v-model="detalhes.observacao"
            label="Observação"
            autogrow
          />
        </div>
      </q-tab-panel>

      <q-tab-panel name="itens">
        <div class="q-pa-md">
          <div class="row q-col-gutter-md">
            <div class="col-6">
              <q-select
                filled
                v-model="itemAtual.descricao"
                label="Item"
                use-input
                hide-selected
                fill-input
                input-debounce="500"
                @filter="buscarItens"
                :options="itemOpcoes"
                @update:model-value="selecionarItem"
              />
            </div>

            <div class="col-2">
              <q-input filled label="Valor" v-model="itemAtual.valor" type="number" />
            </div>

            <div class="col-2">
              <q-input filled label="Qtd" v-model="itemAtual.quantidade" type="number" />
            </div>

            <div class="col-2">
              <q-input filled label="Desc" v-model="itemAtual.desconto" type="number" />
            </div>
          </div>

          <q-btn color="primary" label="Adicionar Item" class="q-mt-md" @click="adicionarItem" />

          <q-table
            title="Itens da venda"
            :rows="listaItens"
            :columns="colunasItens"
            row-key="id"
            flat
            bordered
            class="q-mt-lg"
          />
        </div>
      </q-tab-panel>

      <q-tab-panel name="pagamentos">
        <div class="q-pa-md">
          <div class="row q-col-gutter-md">
            <div class="col-4">
              <q-select
                filled
                label="Tipo"
                v-model="pagamentoAtual.tipo"
                :options="['Dinheiro', 'Cartão', 'PIX', 'Boleto']"
              />
            </div>

            <div class="col-4">
              <q-input filled label="Parcelas" type="number" v-model="pagamentoAtual.parcelas" />
            </div>

            <div class="col-4">
              <q-select
                filled
                v-model="pagamentoAtual.modo"
                label="Modo"
                :options="['À Vista', 'A Prazo']"
              />
            </div>

            <div class="col-12">
              <q-input filled label="Acréscimo" v-model="pagamentoAtual.acrescimo" type="number" />
            </div>
          </div>

          <q-btn
            color="primary"
            label="Adicionar Pagamento"
            class="q-mt-md"
            @click="adicionarPagamento"
          />

          <q-table
            title="Pagamentos"
            :rows="listaPagamentos"
            :columns="colunasPagamentos"
            row-key="tipo"
            flat
            bordered
            class="q-mt-lg"
          />
        </div>
      </q-tab-panel>
    </q-tab-panels>

    <q-card-actions align="right">
      <q-btn flat label="Fechar" v-close-popup />
      <q-btn flat label="Salvar Venda" color="primary" />
    </q-card-actions>
  </q-card>
</template>

<script>
import axios from 'axios'

export default {
  name: 'ModalNewVenda',

  data() {
    return {
      tab: 'detalhes',

      detalhes: {
        cliente: '',
        cfop: '',
        data: '',
        status: '',
        observacao: '',
      },

      clientesOpcoes: [],
      itemOpcoes: [],

      itemAtual: {
        id: '',
        descricao: '',
        valor: '',
        quantidade: 1,
        desconto: 0,
      },
      listaItens: [],

      pagamentoAtual: {
        tipo: '',
        parcelas: 1,
        modo: '',
        acrescimo: 0,
      },
      listaPagamentos: [],

      colunasItens: [
        { name: 'id', label: 'ID', field: 'id', align: 'left' },
        { name: 'descricao', label: 'Descrição', field: 'descricao' },
        { name: 'valor', label: 'Valor', field: 'valor' },
        { name: 'quantidade', label: 'Qtd', field: 'quantidade' },
        { name: 'desconto', label: 'Desc', field: 'desconto' },
      ],

      colunasPagamentos: [
        { name: 'tipo', label: 'Tipo', field: 'tipo' },
        { name: 'parcelas', label: 'Parcelas', field: 'parcelas' },
        { name: 'modo', label: 'Modo', field: 'modo' },
        { name: 'acrescimo', label: 'Acréscimo', field: 'acrescimo' },
      ],
    }
  },

  methods: {
    async buscarClientes(termo) {
      if (!termo || termo.length < 2) return

      const { data } = await axios.get(`http://localhost:3000/clientes?nome_like=${termo}`)

      this.clientesOpcoes = data.map((c) => ({
        label: c.nome,
        value: c.id,
        raw: c,
      }))
    },

    selecionarCliente(opcao) {
      this.detalhes.cliente = opcao.label
    },

    async buscarItens(termo) {
      if (!termo || termo.length < 2) return

      const { data } = await axios.get(`http://localhost:3000/itens?descricao_like=${termo}`)

      this.itemOpcoes = data.map((i) => ({
        label: `${i.descricao} (R$ ${i.vVenda})`,
        value: i.id,
        raw: i,
      }))
    },

    selecionarItem(opcao) {
      const item = opcao.raw
      this.itemAtual.id = item.id
      this.itemAtual.descricao = item.descricao
      this.itemAtual.valor = item.vVenda
    },

    adicionarItem() {
      if (!this.itemAtual.id) return
      this.listaItens.push({ ...this.itemAtual })
      this.itemAtual = { id: '', descricao: '', valor: '', quantidade: 1, desconto: 0 }
    },

    adicionarPagamento() {
      this.listaPagamentos.push({ ...this.pagamentoAtual })
      this.pagamentoAtual = { tipo: '', parcelas: 1, modo: '', acrescimo: 0 }
    },
  },
}
</script>

<style scoped></style>
