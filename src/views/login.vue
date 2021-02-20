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

<!--     <input type="checkbox" id="checkbox" v-model="rememberMe" />
    <label for="checkbox">Remember Me</label> -->

    <!-- submit button; position: fixed -->
    <button class="submitButton" @click.prevent="submit">Submit</button>

    <!-- back to login button: position: fixed  -->
    <button class="createAccountButton" @click.prevent="switchView">Create account</button>
  </form>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import { useAuth } from "@/modules/auth";
import { useIpc } from "@/modules/ipc";
import { useRouter } from "vue-router";

interface LoginPayload {
  email: string;
  password: string;
  rememberMe: boolean;
}

export default defineComponent({
  name: "Login",
  setup() {
    const { setToken } = useAuth();
    const router = useRouter();

    const email = ref("");
    const password = ref("");
    const rememberMe = ref(true);

    const {  data,  invoke  } = useIpc('auth-session');

    const submit = async () => {
        const payload = {
          request: "login",
          email: email.value,
          password: password.value
        };
        try {
            await invoke(payload);
            setToken(data.value);
            router.push({ name: "home" });
        } catch(e){
            console.log('Error loging in.')
        }
    };

    const switchView = () => {
      router.push({ name: "register" });
    };

    return {
      submit,
      email,
      password,
      rememberMe,
      switchView
    };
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
  min-width: 181px;
  font-size: 24px;
  font-weight: bold;
  text-align: left;
  padding-bottom: 10px;
}

#loginBox {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-bottom: 30px;
}

.inputBox {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.input {
  background-color: #B9B9B9;
  border: none;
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
  position: fixed;
  margin-top: 141px;
  background-color: #58C4FD;
  border: none;
  color: white;
  padding: 10px 30px;
  text-decoration: none;
  border-radius: 20px;
  font-size: 16px;
  font-weight: bold;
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
</style>
