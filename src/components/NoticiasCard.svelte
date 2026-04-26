<script>
  export let titulo;
  export let fecha;
  export let imagen;
  export let slug;  
  
  function formatearFecha(fechaString) {
    return new Date(fechaString).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }
</script>

<a href={`/noticias/${slug}`} class="block group">
  <article class="bg-[#1a1a1a] border border-gray-800 rounded-lg overflow-hidden flex flex-col h-full">
    {#if imagen}
      <img src={imagen} alt={titulo} class="w-full h-44 object-cover" />
    {/if}
    
    <div class="p-5 flex flex-col flex-grow">
      <span class="text-xs text-gray-500 font-mono">
        {formatearFecha(fecha)}
      </span>
      <h2 class="mt-2 text-xl font-semibold text-white leading-tight group-hover:text-blue-400">
        {titulo}
      </h2>
      
    </div>
  </article>
</a>