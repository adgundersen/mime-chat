<template>
    <div>
        <div v-if="isAlive">Nominal</div>
        <div v-else>Connecting</div>
    </div>
</template>


<script lang="ts">

import { defineComponent } from 'vue'
import { isAlive } from "@/render/shared/connectionStatus";

export default defineComponent({
    name: "ConnectionStatus",

    setup() {
        return {
            isAlive
        }
    }

})

</script>

