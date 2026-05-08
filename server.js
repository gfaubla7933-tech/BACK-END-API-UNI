const express = require('express');
const app = express();
const PORT = 3000;

app.get('/mensaje', (rep, res) => {
   res.json({
      mensaje: 'Hola Desde el Servidor :D'
   });
}); 
app.get('/materia', (rep, res) => {
   res.json({
      materia: 'Aplicaciones multiplataformas',
      nombre: 'Gary Gabriel Faubla Carrillo'
   });
});
app.listen(PORT, () => {
      console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
