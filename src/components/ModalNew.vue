<template>
  <q-card class="modal-card">
    <q-card-section class="row items-center q-pb-none">
      <div class="text-h6">Adicionar novo registro: {{ resource }}</div>
      <q-space />
    </q-card-section>

    <q-separator />
    <q-card-section>
      <q-form ref="formRef">
        <div class="q-gutter-md">
          <q-input
            v-for="campo in campos"
            :key="campo"
            v-model="form[campo]"
            :label="formatLabel(campo)"
            outlined
            dense
          />
        </div>
      </q-form>
    </q-card-section>

    <q-separator />
    <q-card-actions align="right">
      <q-btn label="Cancelar" flat v-close-popup />
      <q-btn label="Salvar" color="primary" unelevated @click="salvar" v-close-popup />
    </q-card-actions>
  </q-card>
</template>

<script>
import axios from 'axios'

export default {
  name: 'ModalNew',
  props: {
    resource: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      campos: [],
      form: {},
    }
  },

  methods: {
    formatLabel(label) {
      return label.charAt(0).toUpperCase() + label.slice(1)
    },

    async salvar() {
      try {
        await axios.post('http://localhost:3000/' + this.resource, this.form)
      } catch (e) {
        console.error(e)
      }
    },
  },

  async mounted() {
    const data = await axios.get('http://localhost:3000/' + this.resource)
    this.campos = Object.keys(data.data[0]).filter((el) => el !== 'id')

    this.campos.forEach((c) => (this.form[c] = ''))
  },
}
</script>

<style scoped>
.modal-card {
  min-width: 480px;
  max-width: 600px;
  border-radius: 12px;
  padding: 0;
}
</style>
