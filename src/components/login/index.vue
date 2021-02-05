<template>
  <div id="login">

    <!-- login title -->   
    <div id="loginTitle">Login</div>

    <!-- username and password forms --> 
    <div id="loginBox">   

      <!-- username -->   
      <input 
        class="input" 
        type="text" 
        v-model="login.username" 
        placeholder="username" 
      />

      <!-- password -->
      <input 
        class="input" 
        type="password" 
        v-model="login.password" 
        placeholder="Password" 
      />

    </div>

    <!-- submit button --> 
    <button class="button" v-on:click="submitCreds">Submit</button>

  </div>
</template>

<script lang="ts">

import { defineComponent } from "vue";

export default defineComponent({

  name: "Login",

  data: function() {
return {
    login: {
      username: "",
      password: ""
    }
  };
}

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