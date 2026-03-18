var express = require('express');
var router = express.Router();

/* GET basquete page. */
router.get('/', function(req, res, next) {
  res.render('basquete', { 
    title: 'Basquete NBA',
    times: ['Lakers', 'Warriors', 'Bulls', 'Celtics', 'Heat']
  });
});

/* GET time específico */
router.get('/time/:nome', function(req, res, next) {
  const time = req.params.nome;
  const timesPermitidos = ['lakers', 'warriors', 'bulls', 'celtics', 'heat'];
  
  if (timesPermitidos.includes(time.toLowerCase())) {
    // Dados específicos para cada time
    let timeData = {};
    
    if (time.toLowerCase() === 'lakers') {
      timeData = {
        nome: 'Los Angeles Lakers',
        cor: 'lakers',
        titulos: ['2020', '2010', '2009', '2002', '2001', '2000', '1988', '1987', '1985', '1982', '1980', '1972', '1954', '1953', '1952', '1950', '1949'],
        idolos: ['Kobe Bryant', 'Magic Johnson', 'Kareem Abdul-Jabbar', 'Shaquille O\'Neal', 'LeBron James', 'Jerry West', 'Wilt Chamberlain', 'James Worthy', 'Elgin Baylor', 'George Mikan'],
        historia: 'O Los Angeles Lakers é uma das franquias mais bem-sucedidas da história da NBA. Fundado em 1947 em Minneapolis, mudou-se para Los Angeles em 1960. Com 17 títulos, é a segunda equipe com mais campeonatos da liga, atrás apenas do Boston Celtics.',
        curiosidades: ['Mandam seus jogos no Crypto.com Arena (antigo Staples Center)', 'As cores roxo e amarelo representam realeza e o sol da Califórnia', 'Kobe Bryant jogou 20 temporadas pelo Lakers (1996-2016)', 'Têm a segunda maior torcida do mundo']
      };
    } else if (time.toLowerCase() === 'warriors') {
      timeData = {
        nome: 'Golden State Warriors',
        cor: 'warriors',
        titulos: ['2022', '2018', '2017', '2015', '1975', '1956'],
        idolos: ['Stephen Curry', 'Klay Thompson', 'Draymond Green', 'Wilt Chamberlain', 'Rick Barry', 'Kevin Durant'],
        historia: 'O Golden State Warriors é conhecido pelo seu estilo de jogo baseado em arremessos de três pontos. A equipe revolucionou o basquete moderno com o "small ball" e é uma das dinastias mais recentes da NBA, com 4 títulos entre 2015 e 2022.',
        curiosidades: ['Stephen Curry é o maior cestinha de três pontos da história', 'Jogam no Chase Center em San Francisco', 'Antes se chamavam Philadelphia Warriors e San Francisco Warriors', 'Venceram o recorde de 73 vitórias em uma temporada regular em 2016']
      };
    } else if (time.toLowerCase() === 'bulls') {
      timeData = {
        nome: 'Chicago Bulls',
        cor: 'bulls',
        titulos: ['1998', '1997', '1996', '1993', '1992', '1991'],
        idolos: ['Michael Jordan', 'Scottie Pippen', 'Dennis Rodman', 'Derrick Rose', 'Joakim Noah', 'Steve Kerr'],
        historia: 'O Chicago Bulls ficou mundialmente famoso na década de 1990 com Michael Jordan e a dinastia que conquistou 6 títulos em 8 anos. A equipe é um dos times mais populares do mundo, mesmo após a era de ouro.',
        curiosidades: ['Michael Jordan é considerado por muitos o maior jogador de todos os tempos', 'Conquistaram dois três-peat (1991-93 e 1996-98)', 'O logo da equipe é um dos mais famosos do esporte mundial', 'Mandam seus jogos no United Center']
      };
    } else if (time.toLowerCase() === 'celtics') {
      timeData = {
        nome: 'Boston Celtics',
        cor: 'celtics',
        titulos: ['2024', '2008', '1986', '1984', '1981', '1976', '1974', '1969', '1968', '1966', '1965', '1964', '1963', '1962', '1961', '1960', '1959', '1957'],
        idolos: ['Bill Russell', 'Larry Bird', 'Paul Pierce', 'Kevin Garnett', 'Bob Cousy', 'John Havlicek', 'Dave Cowens'],
        historia: 'O Boston Celtics é a equipe mais vitoriosa da história da NBA, com 18 títulos. Dominou a liga nas décadas de 1950 e 1960 com Bill Russell, e voltou a brilhar nos anos 1980 com Larry Bird e recentemente em 2008 e 2024.',
        curiosidades: ['Bill Russell tem 11 títulos como jogador (recorde)', 'Maior rivalidade da NBA é com o Los Angeles Lakers', 'Jogam no TD Garden', 'O trevo de três folhas é o símbolo do time']
      };
    } else if (time.toLowerCase() === 'heat') {
      timeData = {
        nome: 'Miami Heat',
        cor: 'heat',
        titulos: ['2013', '2012', '2006'],
        idolos: ['Dwyane Wade', 'LeBron James', 'Chris Bosh', 'Alonzo Mourning', 'Shaquille O\'Neal', 'Pat Riley (técnico)'],
        historia: 'O Miami Heat é conhecido pela cultura de trabalho duro ("Heat Culture") e pela era do "Big Three" com LeBron James, Dwyane Wade e Chris Bosh, que conquistou dois títulos consecutivos em 2012 e 2013.',
        curiosidades: ['Pat Riley é o presidente e construiu todas as equipes campeãs', 'Dwyane Wade é o maior ídolo da história do time', 'Mandam seus jogos no Kaseya Center', 'Conhecidos pela defesa intensa e preparo físico']
      };
    }
    
    res.render('time-novo', { 
      title: timeData.nome,
      time: timeData
    });
  } else {
    res.status(404).render('error', { 
      message: 'Time não encontrado',
      error: { status: 404 }
    });
  }
});

module.exports = router;