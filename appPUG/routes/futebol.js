var express = require('express');
var router = express.Router();

/* GET futebol page. */
router.get('/', function(req, res, next) {
  res.render('futebol', { 
    title: 'Futebol',
    times: ['Internacional', 'Barcelona']
  });
});

/* GET time específico */
router.get('/time/:nome', function(req, res, next) {
  const time = req.params.nome;
  const timesPermitidos = ['internacional', 'barcelona'];
  
  if (timesPermitidos.includes(time.toLowerCase())) {
    res.render('time', { 
      title: time.charAt(0).toUpperCase() + time.slice(1),
      nomeTime: time
    });
  } else {
    res.status(404).render('error', { 
      message: 'Time não encontrado',
      error: { status: 404 }
    });
  }
});

module.exports = router;