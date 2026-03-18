var express = require('express');
var router = express.Router();

/* GET cinema page. */
router.get('/', function(req, res, next) {
  res.render('cinema', { 
    title: 'Cinema',
    categorias: ['Marvel', 'Suspense', 'Drama', 'Comédia', 'Ação'],
    filmes: {
      marvel: ['Vingadores: Ultimato', 'Homem de Ferro', 'Pantera Negra', 'Thor: Ragnarok', 'Guardiões da Galáxia'],
      suspense: ['Ilha do Medo', 'Seven', 'Cisne Negro', 'Corra!', 'O Silêncio dos Inocentes']
    }
  });
});

/* GET categoria específica */
router.get('/categoria/:nome', function(req, res, next) {
  const categoria = req.params.nome;
  const categoriasPermitidas = ['marvel', 'suspense', 'drama', 'comedia', 'acao'];
  
  if (categoriasPermitidas.includes(categoria.toLowerCase())) {
    let categoriaData = {};
    
    if (categoria.toLowerCase() === 'marvel') {
      categoriaData = {
        nome: 'Marvel Studios',
        descricao: 'A Marvel Studios é responsável por algumas das maiores franquias de filmes de super-heróis da história do cinema.',
        filmes: [
          { titulo: 'Vingadores: Ultimato', ano: 2019, diretor: 'Anthony e Joe Russo', nota: 8.4 },
          { titulo: 'Homem de Ferro', ano: 2008, diretor: 'Jon Favreau', nota: 7.9 },
          { titulo: 'Pantera Negra', ano: 2018, diretor: 'Ryan Coogler', nota: 7.3 },
          { titulo: 'Thor: Ragnarok', ano: 2017, diretor: 'Taika Waititi', nota: 7.9 },
          { titulo: 'Guardiões da Galáxia', ano: 2014, diretor: 'James Gunn', nota: 8.0 },
          { titulo: 'Doutor Estranho', ano: 2016, diretor: 'Scott Derrickson', nota: 7.5 },
          { titulo: 'Capitão América: Soldado Invernal', ano: 2014, diretor: 'Anthony e Joe Russo', nota: 7.8 }
        ],
        curiosidades: [
          'O MCU (Universo Cinematográfico Marvel) é a franquia mais lucrativa da história',
          'Stan Lee fez participações especiais em todos os filmes até sua morte',
          'Homem de Ferro foi o primeiro filme do MCU, lançado em 2008'
        ]
      };
    } else if (categoria.toLowerCase() === 'suspense') {
      categoriaData = {
        nome: 'Filmes de Suspense',
        descricao: 'O gênero suspense é conhecido por manter o espectador tenso e ansioso pelo que vai acontecer.',
        filmes: [
          { titulo: 'Ilha do Medo', ano: 2010, diretor: 'Martin Scorsese', nota: 8.2 },
          { titulo: 'Seven', ano: 1995, diretor: 'David Fincher', nota: 8.6 },
          { titulo: 'Cisne Negro', ano: 2010, diretor: 'Darren Aronofsky', nota: 8.0 },
          { titulo: 'Corra!', ano: 2017, diretor: 'Jordan Peele', nota: 7.7 },
          { titulo: 'O Silêncio dos Inocentes', ano: 1991, diretor: 'Jonathan Demme', nota: 8.6 },
          { titulo: 'Clube da Luta', ano: 1999, diretor: 'David Fincher', nota: 8.8 },
          { titulo: 'O Sexto Sentido', ano: 1999, diretor: 'M. Night Shyamalan', nota: 8.2 }
        ],
        curiosidades: [
          'Seven foi o primeiro filme de David Fincher a receber indicação ao Oscar',
          'O Silêncio dos Inocentes venceu as 5 principais categorias do Oscar',
          'Corra! foi o primeiro filme de terror dirigido por Jordan Peele'
        ]
      };
    } else {
      categoriaData = {
        nome: categoria.charAt(0).toUpperCase() + categoria.slice(1),
        descricao: `Filmes da categoria ${categoria}.`,
        filmes: [],
        curiosidades: ['Em breve mais informações serão adicionadas!']
      };
    }
    
    res.render('categoria', { 
      title: categoriaData.nome,
      categoria: categoriaData
    });
  } else {
    res.status(404).render('error', { 
      message: 'Categoria não encontrada',
      error: { status: 404 }
    });
  }
});

module.exports = router;