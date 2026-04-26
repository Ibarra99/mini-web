<script lang="ts">
  export let titulo: string = "Contador";
  export let inicial: number = 0;
  
  let count: number = inicial;
  let hitos: string[] = [];

  const sumar = () => {
    count += 1;
    
    if (count % 5 === 0) {
      hitos = [...hitos, `Alcanzaste los ${count} puntos` ];
    }
  };

  const reiniciar = () => {
    count = inicial;
    hitos = [];
  };
</script>

<div class="mt-8 p-6 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl w-80 mx-auto">
  <p class="text-zinc-500 text-xs uppercase tracking-widest font-bold mb-4 text-center">{titulo}</p>
  
  <div class="flex items-center justify-between bg-zinc-950 p-4 rounded-xl border border-zinc-800 mb-4">
    <span class="text-4xl font-mono font-black text-white">{count}</span>
    <button on:click={sumar} class="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg font-bold transition-colors">
      +1
    </button>
  </div>

  <div class="space-y-2">
    {#each hitos as hito}
      <div class="text-xs bg-zinc-800 p-2 rounded border-l-2 border-blue-500 animate-in fade-in slide-in-from-left-2">
        ✅ {hito}
      </div>
    {/each}
  </div>

  {#if hitos.length > 0}
    <button on:click={reiniciar} class="mt-4 text-xs text-zinc-500 hover:text-white underline w-full">
      Reiniciar historial
    </button>
  {/if}
</div>  