export default {
  name: 'noticia',
  title: 'Noticias',
  type: 'document',
  fields: [
    {
      name: 'titulo',
      title: 'Título de la noticia',
      type: 'string',
    },
    {
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: {
        source: 'titulo',
        maxLength: 96,
      },
    },
    {
      name: 'fecha',
      title: 'Fecha de publicación',
      type: 'datetime',
    },
    {
      name: 'imagenPrincipal',
      title: 'Imagen de portada',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'cuerpo',
      title: 'Contenido',
      type: 'array',
      of: [{ type: 'block' }, { type: 'image' }], 
    },
    {
      name: 'categoria',
      title: 'Categoría',
      type: 'reference', 
      to: [{ type: 'categoria' }], 
    },
  ],
}