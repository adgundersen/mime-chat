<template>
  <form id="login" @submit.prevent="submit">


    <!-- login title -->
    <div id="loginTitle">
      <div>Login</div>
    </div>

    <!-- username and password forms -->
    <div id="loginBox">
      <!-- username -->
      <div class="inputBox">
        <input class="input" type="text" v-model="email" />
        <div class="inputModifier">Email</div>
      </div>


      <!-- password -->
      <div class="inputBox">
        <input class="input" type="password" v-model="password" />
        <div class="inputModifier">Password</div>
      </div>
    </div>

    <!-- submit button; position: fixed -->
    <button class="submitButton button" type="submit">Submit</button>

    <div class="invalid" v-if="invalid">
        Incorrect Credentials
    </div>
  </form>

    <!-- back to login button: position: fixed  -->
    <button class="createAccountButton button" @click.prevent="switchView">Create account</button>
</template>

<script lang="ts">

import { defineComponent, ref } from "vue";
import { useAuth } from "@/modules/auth";
import { useIpc } from "@/modules/ipc";
import { useRouter } from "vue-router";
import useMessages from "@/modules/messages";

export default defineComponent({
  name: "Login",

  setup() {

    const { setToken } = useAuth();
    const { resetMessages } = useMessages();
    const router = useRouter();

    const email = ref("");
    const password = ref("");
    const invalid = ref(false);

    const { invoke } = useIpc();

    const submit = async () => {

        const payload = {
          request: "login",
          email: email.value,
          password: password.value
        };

        try {
            const response = await invoke('auth-session', payload);

            // On login without token, we clear localStorage and messages.
            window.localStorage.clear();
            resetMessages();

            setToken(response);
            invalid.value = false;
            router.push({ name: "home" });
        } 

        catch(e) {
            invalid.value = true;
            console.log('Error loging in.');
        }

    };

    const switchView = () => {
      router.push({ name: "register" });
    };

    return {
      submit,
      email,
      password,
      switchView,
      invalid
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

#loginTitle {
  font-family: "SF Pro Text";
  min-width: 181px;
  font-size: 24px;
  font-weight: bold;
  text-align: left;
  padding-bottom: 10px;
}

#loginBox {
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

.submitButton {
  font-family: "SF Compact Display";
  position: fixed;
  margin-top: 141px;
  background-color: #58C4FD;
  color: white;
  padding: 10px 30px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: bold;
}

.submitButton:active {
  background-color: #4296C3;
}

.createAccountButton {
  position: absolute;
  border: none;
  background-color: #EBEBEB;
  text-decoration: none;
  color: #58C4FD;
  font-weight: bold;
  bottom: 20px;
  right: 20px;
}

.button {
  border: none;
  outline: none;
  text-decoration: none;
}

.button:hover {
  cursor: pointer;
}

.invalid {
    margin-bottom: 30px;
    font-family: "SF Compact Display";
    font-weight: bold;
    font-size: 14px;
    color: #F53737;
}

</style>
