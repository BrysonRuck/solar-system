import express from 'express';
const planets = (await import('npm-solarsystem')).default;

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));

//routes
//root route
app.get('/', async(req, res) => {

   let randomImageResponse = await fetch('https://pixabay.com/api/?key=20426927-497d14db9c234faf7d0df8317&per_page=50&orientation=horizontal&q=solar%20system');
   let randomImageData = await randomImageResponse.json();

   let random =(Math.random() * (498 - 0) + 0);
console.log(Math.floor(random));


   

// Math.random() * (max - min) + min;
   let randomImageURL = randomImageData.hits[5].previewURL;

   res.render('home.ejs', { image: randomImageURL }, );
});

app.get('/planetInfo', (req, res) => {
   let planet = req.query.planet;
   let planetInfo = planets[`get${planet}`]();
   res.render('planet.ejs', {planetInfo, planet});
   console.log(planetInfo);
});

// app.get('/mercury', (req, res) => {
//    let mercuryInfo = planets.getMercury();
//    console.log(mercuryInfo);
//    res.render('mercury.ejs', {mercuryInfo})
// });
app.get('/apodInfo',async(req,res)=>{

   let apod = await fetch('https://api.nasa.gov/planetary/apod?api_key=9mUzIkhlZCZaOoMfspg7jMmwZCZ4LiRHtkgkambD&date=2026-03-11');
   let apodData = await apod.json();
   let apodImg = apodData.url;
   console.log(apodImg);
   res.render('apod.ejs');

}
)

app.listen(3000, () => {
   console.log('server started');
});
