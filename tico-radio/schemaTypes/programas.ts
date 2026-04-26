export default {
  name: 'programa',
  title: 'Programas de Radio',
  type: 'document',
  fields: [
    {
      name: 'nombre',
      title: 'Nombre del Programa',
      type: 'string',
    },
    {
      name: 'horario',
      title: 'Horario',
      type: 'string',
    },
    {
      name: 'imagen',
      title: 'Imagen del programa',
      type: 'image',
      options: { hotspot: true },
    },
   {
      name: 'descripcion',
      title: 'Descripción',
      type: 'text', 
    },
    {
      name: 'locutor',
      title: 'Conducido por',
      type: 'string',
    },
    {
      name: 'dia',
      title: 'Día',
      type: 'string',
      options: {
        list: [
          {title: 'Lunes', value: 'lunes'},
          {title: 'Martes', value: 'martes'},
          {title: 'Miércoles', value: 'miercoles'},
          {title: 'Jueves', value: 'jueves'},
          {title: 'Viernes', value: 'viernes'},
          {title: 'Sábado', value: 'sabado'},
          {title: 'Domingo', value: 'domingo'},
        ],
      },
    },
  ],
}