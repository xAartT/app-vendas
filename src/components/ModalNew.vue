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
            input-debounce="400"
            @filter="buscarClientes"
            :options="clientesOpcoes"
            option-label="label"
            option-value="raw"
            class="q-mb-md"
            emit-value
            map-options
            clearable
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
                v-model="itemSelecionado"
                label="Item"
                use-input
                hide-selected
                fill-input
                input-debounce="400"
                @filter="buscarItens"
                :options="itemOpcoes"
                option-label="label"
                option-value="raw"
                class="q-mb-sm"
                emit-value
                map-options
                clearable
              />
            </div>

            <div class="col-2">
              <q-input filled label="Valor" v-model.number="itemAtual.valor" type="number" />
            </div>

            <div class="col-2">
              <q-input filled label="Qtd" v-model.number="itemAtual.quantidade" type="number" />
            </div>

            <div class="col-2">
              <q-input filled label="Desc" v-model.number="itemAtual.desconto" type="number" />
            </div>
          </div>

          <div class="row q-mt-md">
            <div class="col-12 flex justify-end">
              <q-btn color="primary" label="Adicionar Item" @click="adicionarItem" />
            </div>
          </div>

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
              <q-input
                filled
                label="Parcelas"
                type="number"
                v-model.number="pagamentoAtual.parcelas"
              />
            </div>

            <div class="col-4">
              <q-select
                filled
                v-model="pagamentoAtual.modo"
                label="Modo"
                :options="['À Vista', 'A Prazo']"
              />
            </div>

            <div class="col-12 q-mt-sm">
              <q-input
                filled
                label="Acréscimo"
                v-model.number="pagamentoAtual.acrescimo"
                type="number"
              />
            </div>
          </div>

          <div class="row q-mt-md">
            <div class="col-12 flex justify-end">
              <q-btn color="primary" label="Adicionar Pagamento" @click="adicionarPagamento" />
            </div>
          </div>

          <q-table
            title="Pagamentos"
            :rows="listaPagamentos"
            :columns="colunasPagamentos"
            row-key="idx"
            flat
            bordered
            class="q-mt-lg"
          />
        </div>
      </q-tab-panel>
    </q-tab-panels>

    <q-card-actions align="right">
      <q-btn flat label="Fechar" v-close-popup />
      <q-btn flat label="Salvar Venda" color="primary" @click="salvarVenda" />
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
        cliente: null,
        cfop: '',
        data: '',
        status: '',
        observacao: '',
      },

      clientesOpcoes: [],
      itemOpcoes: [],

      itemSelecionado: null,
      itemAtual: {
        id: '',
        descricao: '',
        valor: 0,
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

  watch: {
    itemSelecionado(newVal) {
      if (!newVal) {
        this.itemAtual = { id: '', descricao: '', valor: 0, quantidade: 1, desconto: 0 }
        return
      }
      this.itemAtual.id = newVal.id
      this.itemAtual.descricao = newVal.descricao
      this.itemAtual.valor = Number(newVal.vVenda || newVal.vVenda === 0 ? newVal.vVenda : 0)
    },
  },

  methods: {
    async buscarClientes(termo) {
      if (!termo || termo.length < 2) {
        this.clientesOpcoes = []
        return
      }

      try {
        const { data } = await axios.get(
          `http://localhost:3000/clientes?nome_like=${encodeURIComponent(termo)}`,
        )

        this.clientesOpcoes = data.map((c) => ({
          label: c.nome,
          raw: c,
        }))
      } catch (err) {
        console.error('Erro buscando clientes:', err)
        this.clientesOpcoes = []
      }
    },

    async buscarItens(termo) {
      if (!termo || termo.length < 2) {
        this.itemOpcoes = []
        return
      }

      try {
        const { data } = await axios.get(
          `http://localhost:3000/itens?descricao_like=${encodeURIComponent(termo)}`,
        )

        this.itemOpcoes = data.map((i) => ({
          label: `${i.descricao} (R$ ${i.vVenda})`,
          raw: i,
        }))
      } catch (err) {
        console.error('Erro buscando itens:', err)
        this.itemOpcoes = []
      }
    },

    adicionarItem() {
      if (!this.itemAtual.id) {
        this.$q.notify({ type: 'negative', message: 'Selecione um item válido.' })
        return
      }

      const novo = {
        id: String(this.itemAtual.id),
        descricao: this.itemAtual.descricao,
        valor: Number(this.itemAtual.valor) || 0,
        quantidade: Number(this.itemAtual.quantidade) || 1,
        desconto: Number(this.itemAtual.desconto) || 0,
      }

      this.listaItens.push(novo)

      this.itemSelecionado = null
      this.itemAtual = { id: '', descricao: '', valor: 0, quantidade: 1, desconto: 0 }
    },

    adicionarPagamento() {
      const novo = {
        idx: Date.now(),
        tipo: this.pagamentoAtual.tipo,
        parcelas: Number(this.pagamentoAtual.parcelas) || 1,
        modo: this.pagamentoAtual.modo,
        acrescimo: Number(this.pagamentoAtual.acrescimo) || 0,
      }

      this.listaPagamentos.push(novo)
      this.pagamentoAtual = { tipo: '', parcelas: 1, modo: '', acrescimo: 0 }
    },

    async salvarVenda() {
      const payload = {
        cliente: this.detalhes.cliente ? this.detalhes.cliente.nome : null,
        clienteId: this.detalhes.cliente ? this.detalhes.cliente.id : null,
        cfop: this.detalhes.cfop,
        data: this.detalhes.data,
        status: this.detalhes.status,
        observacao: this.detalhes.observacao,
        itens: this.listaItens,
        pagamentos: this.listaPagamentos,
      }

      try {
        await axios.post(`http://localhost:3000/vendas`, payload)
        this.$q.notify({ type: 'positive', message: 'Venda salva com sucesso.' })
        this.$emit('salva')
      } catch (err) {
        console.error('erro ao salvar venda', err)
        this.$q.notify({ type: 'negative', message: 'Erro ao salvar venda.' })
      }
    },
  },
}
</script>
