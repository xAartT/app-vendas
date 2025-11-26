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
            @filter="filterClientes"
            :options="clientesOpcoes"
            class="q-mb-md"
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
                @filter="filterItens"
                :options="itemOpcoes"
                class="q-mb-sm"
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
            row-key="id"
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
        cliente: '',
        clienteObj: null,
        cfop: '',
        data: '',
        status: '',
        observacao: '',
      },

      clientesOpcoes: [],
      itemOpcoes: [],

      itemSelecionado: '',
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
        { name: 'id', label: 'ID', field: 'id' },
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
    'detalhes.cliente': async function (novo) {
      if (!novo) {
        this.detalhes.clienteObj = null
        return
      }

      try {
        const { data } = await axios.get(
          `http://localhost:3000/clientes?nome=${encodeURIComponent(novo)}`,
        )
        this.detalhes.clienteObj = data.length ? data[0] : null
      } catch (err) {
        console.error('Erro ao buscar cliente por nome:', err)
        this.detalhes.clienteObj = null
      }
    },

    itemSelecionado: async function (novo) {
      if (!novo) {
        this.itemAtual = { id: '', descricao: '', valor: 0, quantidade: 1, desconto: 0 }
        return
      }

      try {
        const { data } = await axios.get(
          `http://localhost:3000/itens?descricao=${encodeURIComponent(novo)}&estoque>0`,
        )
        const item = data.length ? data[0] : null

        if (item) {
          this.itemAtual.id = item.id
          this.itemAtual.descricao = item.descricao
          this.itemAtual.valor = Number(item.vVenda || 0)
        } else {
          this.itemAtual = { id: '', descricao: novo, valor: 0, quantidade: 1, desconto: 0 }
        }
      } catch (err) {
        console.error('Erro ao buscar item por descricao:', err)
        this.itemAtual = { id: '', descricao: novo, valor: 0, quantidade: 1, desconto: 0 }
      }
    },
  },

  methods: {
    async filterClientes(val, update) {
      if (!val || val.length < 2) {
        update(() => {
          this.clientesOpcoes = []
        })
        return
      }

      try {
        const { data } = await axios.get(`http://localhost:3000/clientes`)

        const nomes = data
          .filter((c) => c.nome && c.nome.toLowerCase().includes(val.toLowerCase()))
          .map((c) => c.nome)

        update(() => {
          this.clientesOpcoes = nomes
        })
      } catch (err) {
        console.error('Erro buscando clientes:', err)
        update(() => {
          this.clientesOpcoes = []
        })
      }
    },

    async filterItens(val, update) {
      if (!val || val.length < 2) {
        update(() => {
          this.itemOpcoes = []
        })
        return
      }

      try {
        const { data } = await axios.get(`http://localhost:3000/itens`)

        const descricoes = data
          .filter(
            (item) => item.estoque > 0 && item.descricao.toLowerCase().includes(val.toLowerCase()),
          )
          .map((item) => item.descricao)

        console.log(descricoes)
        update(() => {
          this.itemOpcoes = descricoes
        })
      } catch (err) {
        console.error('Erro buscando itens:', err)
        update(() => {
          this.itemOpcoes = []
        })
      }
    },

    adicionarItem() {
      if (!this.itemAtual.descricao) {
        return
      }

      const novo = {
        id: this.itemAtual.id ? String(this.itemAtual.id) : '',
        descricao: this.itemAtual.descricao,
        valor: Number(this.itemAtual.valor) || 0,
        quantidade: Number(this.itemAtual.quantidade) || 1,
        desconto: Number(this.itemAtual.desconto) || 0,
      }

      this.listaItens.push(novo)

      this.itemSelecionado = ''
      this.itemAtual = { id: '', descricao: '', valor: 0, quantidade: 1, desconto: 0 }
    },

    adicionarPagamento() {
      const novo = {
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
        clienteNome: this.detalhes.cliente || null,
        clienteId: this.detalhes.clienteObj ? this.detalhes.clienteObj.id : null,
        cfop: this.detalhes.cfop,
        data: this.detalhes.data,
        status: this.detalhes.status,
        observacao: this.detalhes.observacao,
        itens: this.listaItens,
        pagamentos: this.listaPagamentos,
      }

      try {
        await axios.post(`http://localhost:3000/vendas`, payload)

        this.listaItens.forEach((item) => {
          axios.get(`http://localhost:3000/itens/${item.id}`).then((res) => {
            const estoqueAtual = Number(res.data.estoque || 0)
            const novoEstoque = estoqueAtual - Number(item.quantidade || 0)
            axios.patch(`http://localhost:3000/itens/${item.id}`, {
              estoque: novoEstoque,
            })
          })
        })
      } catch (err) {
        console.error('Erro salvando venda:', err)
      }
    },
  },
}
</script>
