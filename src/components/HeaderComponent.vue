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
      <span style="color: white; font-size: 24px; cursor: pointer">ITENS</span>
      <span style="color: white; font-size: 24px; cursor: pointer">VENDAS</span>
      <span style="color: white; font-size: 24px; cursor: pointer">CLIENTES</span>
      <span style="color: white; font-size: 24px; cursor: pointer">FRONECEDORES</span>
      <span style="color: white; font-size: 24px; cursor: pointer">CAREGORIAS</span>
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
}
</script>
