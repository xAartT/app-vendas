<template>
  <div
    style="
      background-image: linear-gradient(45deg, #005bc5, #00b4fc);
      width: 100vw;
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
    "
  >
    <div
      style="
        background-color: white;
        width: 27vw;
        height: 80vh;
        border-radius: 30px;
        box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.5);
      "
    >
      <div style="margin-top: 30px; text-align: center">
        <label style="color: #012677; font-weight: bold; font-size: 48px; font-family: 'istok web'">
          LOGIN
        </label>
      </div>

      <div style="margin-top: 35%; margin-left: 15px; margin-right: 15px">
        <q-input dense outlined v-model="login" label="Login" />
      </div>

      <div style="margin-top: 10%; margin-left: 15px; margin-right: 15px">
        <q-input type="password" dense outlined v-model="senha" label="Senha" />
      </div>

      <div
        style="
          margin-top: 20%;
          margin-left: 15px;
          margin-right: 15px;
          justify-content: center;
          display: flex;
        "
      >
        <q-btn style="background: #012677; color: white" label="Entrar" @click="logar" />
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  data() {
    return {
      login: '',
      senha: '',
    }
  },

  methods: {
    async logar() {
      let nome = ''
      const listaUsuarios = await axios.get(`http://localhost:8000/users`)

      let podeLogar = false
      listaUsuarios.data.forEach((user) => {
        if (user.login == this.login && user.senha == this.senha) {
          podeLogar = true

          nome = user.nome
        }
      })

      if (podeLogar) {
        this.$router.push('dashboard?nome=' + nome)
      }
    },
  },
}
</script>
