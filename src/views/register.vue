<template>
  <div id="login">
    <!-- login title -->
    <div id="loginTitle">Login</div>

    <!-- username and password forms -->
    <div id="loginBox">
      <!-- username -->
      <input class="input" type="text" v-model="login.username" placeholder="username" />

      <!-- password -->
      <input class="input" type="password" v-model="login.password" placeholder="Password" />
    </div>

    <!-- submit button -->
    <button class="button" @click="submitCreds">Submit</button>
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
    const payload = reactive<RegisterPayload>({
      email: undefined,
      password: undefined,
      firstName: undefined,
      lastName: undefined,
    });

    const { error, loading, invoke, data, errorMessage } = useIpc(
      "auth-register"
    );

    const { setToken } = useAuth();
    const router = useRouter();

    const submit = async () => {
      await invoke(payload);
      setToken(data.value, true);
      router.push({ name: "home" });
    };

    return {
      ...toRefs(payload),
      submit,
      loading,
      errorMessage,
    };
  },
});
</script>
