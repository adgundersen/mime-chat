<template>
  <form id="login" @submit.prevent="submitForm">

    <!-- username and password forms -->
    <div id="form">
      <!-- username -->
      <div class="inputBox">
        <input class="input" type="text" v-model="usr" />
        <div class="inputModifier">Email</div>
      </div>


      <!-- password -->
      <div class="inputBox">
        <input class="input" type="password" v-model="pwd" />
        <div class="inputModifier">Password</div>
      </div>
    </div>

    <!-- submit button; position: fixed -->
    <button class="submit button" type="submit">Login</button>

  </form>

</template>

<script lang="ts">

import { defineComponent, ref } from "vue";
import { invokeLogin } from "@/render/ipc";

export default defineComponent({
  name: "Login",

  setup() {

    const usr = ref("");
    const pwd = ref("");

    // Submit login credentials to the backend.
    const submitForm = async () => {

      try {
          await invokeLogin({email: usr.value, password: pwd.value});
      } catch(e) {
          shake("form");
          console.log(e);
      }

    }

    const shake = (elementId: string) => {
      const el = document.getElementById(elementId);

      if (el) 
      el.classList.remove("shake");
      
      setTimeout(() => {
        if (el) el.classList.add("shake");
      }, 250);

    }

    return {
      usr,
      pwd,
      submitForm
    }

  },

});

</script>

<style lang="scss" scoped>
#login {
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

#form {
  font-family: "SF Compact Display";
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-bottom: 20px;
}

.inputBox {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
}

.input {
  background-color: #B9B9B9;
  border: none;
  outline: none;
  padding: 16px;
  text-decoration: none;
  margin: 4px 2px;
  cursor: pointer;
  border-radius: 10px;
}

.inputModifier {
  min-width: 181px;
  font-size: 12px;
  font-weight: bold;
  text-align: left;
  margin-left: 15px;
}

.submit {
  font-family: "SF Compact Display";
  position: fixed;
  margin-top: 260px;
  background-color: #58C4FD;
  color: white;
  padding: 10px 30px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: bold;
}

.submit:active {
  background-color: #4296C3;
}

.button {
  border: none;
  outline: none;
  text-decoration: none;
}

.button:hover {
  cursor: pointer;
}

.shake {
  animation: shake 0.82s cubic-bezier(.36,.07,.19,.97) both;
  transform: translate3d(0, 0, 0);
  backface-visibility: hidden;
  perspective: 1000px;
}

@keyframes shake {
  10%, 90% {
    transform: translate3d(-1px, 0, 0);
  }
  
  20%, 80% {
    transform: translate3d(2px, 0, 0);
  }

  30%, 50%, 70% {
    transform: translate3d(-4px, 0, 0);
  }

  40%, 60% {
    transform: translate3d(4px, 0, 0);
  }
}

</style>
