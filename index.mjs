import express from 'express';
// import dayjs from 'dayjs';
const planets = (await import('npm-solarsystem')).default;

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));

//routes
//root route
app.get('/', async(req, res) => {
   let randomImageResponse = await fetch('https://pixabay.com/api/?key=20426927-497d14db9c234faf7d0df8317&per_page=50&orientation=horizontal&q=solar%20system');
   let randomImageData = await randomImageResponse.json();
   
   let random = Math.floor(Math.random() * randomImageData.hits.length);
   
   let randomImageURL = randomImageData.hits[random].previewURL;
   
   res.render('home.ejs', { image: randomImageURL });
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
   const today = new Date();

   // Month (1–12)
   const month = today.getMonth() + 1; // getMonth() returns 0–11
   // Day of the month (1–31)
   const day = today.getDate();
   console.log(month);
   console.log(day);


   //loading day prior in order to make sure image actually apears
   let apod = await fetch(`https://api.nasa.gov/planetary/apod?api_key=9mUzIkhlZCZaOoMfspg7jMmwZCZ4LiRHtkgkambD&date=2026-${month}-${day-1}`);
   let apodData = await apod.json();
   let apodImg = apodData.url;
   res.render('apod.ejs',{image: apodImg});

}
)

app.listen(3000, () => {
   console.log('server started');
}
)
