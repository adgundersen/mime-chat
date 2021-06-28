<template>
    <div class="statusContainer">
        <div>{{status}}</div>
    </div>

</template>


<script lang="ts">

import { defineComponent } from 'vue'
import { status } from "@/render/shared/connectionStatus";

export default defineComponent({
    name: "ConnectionStatus",

    setup() {
        return {
            status
        }
    }

});

</script>


<style lang="scss">
.statusContainer {
    width: 100vw;
    display: flex;
    justify-content: center;
    :first-child {
        margin-right: 2px;
    }
}
</style>
