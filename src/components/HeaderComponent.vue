<template>
  <div
    style="
      background: #005bc5;
      background: linear-gradient(127deg, rgba(0, 91, 197, 1) 0%, rgba(0, 180, 252, 1) 100%);
      width: 100%;
      height: 90px;
      display: flex;
    "
  >
    <div
      style="
        width: 60%;
        height: 100%;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        gap: 50px;
      "
    >
      <span @click="openCrud('itens')">ITENS</span>
      <span @click="openCrud('vendas')">VENDAS</span>
      <span @click="openCrud('clientes')">CLIENTES</span>
      <span @click="openCrud('fornecedores')">FRONECEDORES</span>
      <span @click="openCrud('categorias')">CAREGORIAS</span>
    </div>
    <div
      style="width: 40%; height: 100%; display: flex; align-items: center; justify-content: center"
    >
      <label
        style="
          color: white;
          font-size: 24px;
          text-align: end;
          margin-left: auto;
          margin-right: 15px;
        "
      >
        Olá, {{ nome }}</label
      >
    </div>
  </div>
</template>
<script>
export default {
  name: 'HeaderComponent',
  props: {
    nome: String,
  },
  methods: {
    openCrud(pagina) {
      this.$router.push({
        path: '/consulta',
        query: {
          nome: this.nome,
          resource: pagina,
        },
      })
    },
  },
}
</script>
<style scoped>
span {
  color: white;
  font-size: 24px;
  cursor: pointer;
  transition:
    color 0.3s,
    text-shadow 0.3s;
}

span:hover {
  text-shadow:
    0 0 5px #0ff,
    0 0 10px #0ff,
    0 0 20px #0ff,
    0 0 40px #0ff;
}
</style>
