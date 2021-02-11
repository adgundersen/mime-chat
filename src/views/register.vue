<template>
  <div id="login">
    <!-- login title -->
    <div id="loginTitle">Register</div>

    <!-- username and password forms -->
    <div id="loginBox">
      <!-- username -->
      <input class="input" type="text" v-model="email" placeholder="email" />

      <!-- password -->
      <input class="input" type="password" v-model="password" placeholder="Password" />

      <!-- firstName -->
      <input class="input" type="text" v-model="firstName" placeholder="First name" />

      <!-- lastName -->
      <input class="input" type="text" v-model="lastName" placeholder="Last name" />

      <input type="checkbox" id="checkbox" v-model="rememberMe" />
      <label for="checkbox">Remember Me</label>
    </div>

    <!-- submit button -->
    <button class="button" @click="submit">Submit</button>
  </div>
</template>

<script lang="ts">
import {
  computed,
  defineComponent,
  onErrorCaptured,
  reactive,
  ref,
  toRefs,
} from "vue";
import { useRouter } from "vue-router";
import { useIpc } from "@/modules/ipc";
import { useAuth } from "@/modules/auth";

interface RegisterPayload {
  email?: string;
  password?: string;
  firstName?: string;
  lastName?: string;
}

export default defineComponent({
  name: "Register",
  setup() {
    const email = ref("");
    const password = ref("");
    const firstName = ref("");
    const lastName = ref("");
    const rememberMe = ref("");

    const { invoke, data,} = useIpc("auth-user");
    const { setToken } = useAuth();
    const router = useRouter();

    const payload: RegisterPayload = {
      email: email.value,
      password: password.value,
      firstName: firstName.value,
      lastName: lastName.value,
    };

    const submit = async () => {
      try {
          await invoke(payload);
          setToken(data.value, true);
          router.push({ name: "home" });
      } catch(e) {
          console.log('Failed to register.')
      }
    };

    return {
      email,
      password,
      firstName,
      lastName,
      submit,
    };
  },
});
</script>
