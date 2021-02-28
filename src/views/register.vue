<template>
  <div id="register">
    <!-- login title -->
    <div id="registerTitle">
      <div>Register</div>
    </div>

    <!-- username and password forms -->
    <form id="registerBox" @submit.prevent="submit">
      <!-- username -->
      <input class="input" type="text" v-model="email" placeholder="email" required/>

      <!-- password -->
      <input class="input" type="password" v-model="password" placeholder="Password" required/>

      <!-- re-enter passoword -->
      <input class="input" type="password" v-model="password2" placeholder="Re-enter password" required/>

      <!-- submit button; position: fixed -->
      <button class="button" type="submit">Submit</button>

      <div v-if="invalidEmail" class="invalid">Invalid Email.</div>
      <div v-else-if="weakPass" class="invalid">Password must be 8-15 characters long.
        <br>Password must have at least one:
        <br>&emsp; Upper case letter
        <br>&emsp; Lower case letter
        <br>&emsp; One numeric digit
        <br>&emsp; One special character
      </div>
      <div v-else-if="passUnMatch" class="invalid">Passwords dont match.</div>

    </form>

    <!-- back to login button: position: fixed  -->
    <button class="button2" @click.prevent="switchView">Back to login</button>

  </div>
</template>

<script lang="ts">
import {
  defineComponent,
  ref,
} from "vue";
import { useRouter } from "vue-router";
import { useIpc } from "@/modules/ipc";
import { useAuth } from "@/modules/auth";

interface RegisterPayload {
  request: string;
  email: string;
  password: string;
}

export default defineComponent({
  name: "Register",
  setup() {
    const router = useRouter();
    const { invoke } = useIpc();
    const { setToken } = useAuth();

    const email = ref("");
    const password = ref("");
    const password2 = ref("");
    const invalidEmail = ref(false);
    const weakPass = ref(false);
    const passUnMatch = ref(false);

    // emai must be in '@email.com' format
    const emailReg = /^(([^<>()\[\]\.,;:\s@\"]+(\.[^<>()\[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
    // password must be 8-15 chars, have one upper, lower, number, and special char
    const pwReg = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9])(?!.*\s).{8,15}$/;

    // call this function on form submit.
    const submit = async () => {
        // reset invalid credentials references.
        invalidEmail.value = false;
        weakPass.value = false;
        passUnMatch.value = false;

        // validate email.
        if (!emailReg.test(email.value)) {
            invalidEmail.value = true;
            return;
        }

        // validate password strength.
        if (!pwReg.test(password.value)) {
            weakPass.value = true;
            return;
        }

        // check password match
        if (password.value !== password2.value) {
            passUnMatch.value = true;
            return;
        }

        const payload: RegisterPayload = {
          request: "register",
          email: email.value,
          password: password.value,
        };

        try {
            const res = await invoke('auth-session', payload);
            setToken(res);
            router.push({ name: "home" });
        } catch(e) {
            console.log('Failed to register.')
        }

    };

    const switchView = () => {
      router.push({ name: "login" });
    };

    return {
      email,
      password,
      password2,
      switchView,
      submit,
      invalidEmail,
      weakPass,
      passUnMatch,
    };
  },
});
</script>

<style lang="scss" scoped>
#register {
  width: 350px;
  height: 500px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #e6e6e6;
}

#registerTitle {
  min-width: 181px;
  font-size: 24px;
  font-weight: bold;
  text-align: left;
}

#registerBox {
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
  position: fixed;
  margin-top: 165px;
  background-color: #58C4FD;
  border: none;
  color: white;
  padding: 10px 20px;
  text-decoration: none;
  border-radius: 20px;
  font-weight: bold;
}

.button2 {
  position: fixed;
  margin-top: 225px;
  border: none;
  background-color: #e6e6e6;
  text-decoration: none;
  color: #58C4FD;
  font-weight: bold;
}

.invalid {
    font-family: "SF Compact Display";
    font-weight: bold;
    font-size: 14px;
    color: #F53737;
}
</style>
