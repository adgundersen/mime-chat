<template>
  <svg 
    id="login"
    xmlns="http://www.w3.org/2000/svg" 
    width="350" 
    height="500" 
  >
    <g transform="translate(-4423 -283)">
      <rect 
        id="background"
        width="350" 
        height="500" 
        transform="translate(4423 283)" 
        fill="#ebebeb"
      />

      <!-- login Form -->
      <g id="loginForm" data-name="Group 540" transform="translate(-7 1)">

        <!-- email Box -->
        <rect 
          id="emailBox" 
          width="161" 
          height="41" 
          rx="10" 
          transform="translate(4525 470)" 
          fill="#b9b9b9"/>

        <!-- password Box -->
        <rect id="passwordBox" 
          width="161" 
          height="41" 
          rx="10" 
          transform="translate(4525 538)" 
          fill="#b9b9b9"
        />

        <text id="Email" transform="translate(4530 523)" font-size="11" font-family="SFCompactDisplay-Bold, SF Compact Display" font-weight="700"><tspan x="0" y="0">Email</tspan></text>
        <text id="Password" transform="translate(4530 591)" font-size="11" font-family="SFCompactDisplay-Bold, SF Compact Display" font-weight="700"><tspan x="0" y="0">Password</tspan></text>
      </g>
      <text id="Login" transform="translate(4518 450)" font-size="20" font-family="SFProText-Bold, SF Pro Text" font-weight="700"><tspan x="0" y="0">Login</tspan></text>
      <rect id="Rectangle_1493" data-name="Rectangle 1493" width="120" height="38" rx="19" transform="translate(4538 659)" fill="#58c4fd"/>
      <text id="Submit" transform="translate(4571 684)" fill="#fff" font-size="16" font-family="SFCompactDisplay-Bold, SF Compact Display" font-weight="700"><tspan x="0" y="0">Submit</tspan></text>
      <text id="Create_account" data-name="Create account" transform="translate(4560 628)" fill="#58c4fd" font-size="11" font-family="SFCompactDisplay-Bold, SF Compact Display" font-weight="700"><tspan x="0" y="0">Create account</tspan></text>
    </g>
  </svg>
</template>

<script lang="ts">

import { defineComponent } from "vue";

export default defineComponent({

  name: "Login",

});

</script>

<style lang="scss" scoped>

  #login {
  }
  
</style>