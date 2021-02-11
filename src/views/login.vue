<template>
  <form id="login" @submit.prevent="submit">
    <!-- login title -->
    <div id="loginTitle">Crimata Messenger</div>

    <!-- username and password forms -->
    <div id="loginBox">
      <!-- username -->
      <input class="input" type="text" v-model="email" placeholder="username" />

      <!-- password -->
      <input class="input" type="password" v-model="password" placeholder="Password" />
    </div>

    <input type="checkbox" id="checkbox" v-model="rememberMe" />
    <label for="checkbox">Remember Me</label>

    <!-- submit button -->
    <button class="button" type="submit">Login</button>
  </form>
</template>

<script lang="ts">
import { defineComponent, toRefs, reactive, watch, ref } from "vue";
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
    const { setToken, access_token } = useAuth();
    const router = useRouter();

    const email = ref("");
    const password = ref("");
    const rememberMe = ref(false);

    const { loading, error, data,  invoke, errorMessage  } = useIpc('auth-user');

    const submit = async () => {
        const payload = {
          email: email.value,
          password: password.value
        };
        try {
            await invoke(payload);
            console.log('testing incoke', data.value)
            setToken(data.value, rememberMe.value);
            router.push({ name: "home" });
        } catch(e){
            console.log('Error loging in.')
        }
    };

    return {
      loading,
      submit,
      errorMessage,
      email,
      password,
      rememberMe
    };
  },
});
</script>

<style lang="scss" scoped>
#login {
  width: 350px;
  height: 500px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #e6e6e6;
}

#loginBox {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.input {
  background-color: #B9B9B9;
  border: none;
  color: white;
  padding: 16px;
  text-decoration: none;
  margin: 4px 2px;
  cursor: pointer;
  border-radius: 10px;
}

.button {
  background-color: #58C4FD;
  border: none;
  color: white;
  padding: 10px 20px;
  text-decoration: none;
  border-radius: 20px;
  font-weight: bold;
}
</style>
